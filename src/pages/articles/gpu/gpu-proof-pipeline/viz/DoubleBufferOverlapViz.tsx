import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overlap — chunk k의 kernel 동안 chunk k+1을 전송할 수 있을 때만 double buffering이 유효하다.
 * 같은 buffer를 쓰거나 transcript barrier 뒤에만 생성되는 data는 겹칠 수 없고,
 * enqueue 시각과 실제 timeline은 다를 수 있다.
 * 모든 작업 길이를 한 칸으로 둔 것은 설명용 가정이다. 칸 수는 측정값이 아니다.
 */
type Lane = 0 | 1 | 2;

interface Block {
  lane: Lane;
  slot: number;
  label: string;
  ghost?: boolean;
}

const SLOTS = 7;
const LANES = ["전송", "계산", "대화 기록"] as const;

const COLORS: Record<string, string> = {
  A: "#7c3aed",
  B: "#0284c7",
  R: "#d97706",
  T: "#475569",
};

const SCENES = [
  {
    label: "겹치지 않을 때",
    summary: "6칸 (가정)",
    note: "버퍼 하나에 전송과 계산을 번갈아 배정한다. 모든 작업의 길이가 한 칸으로 같다고 가정하면 조각 세 개를 처리하는 데 여섯 칸이 든다.",
    blocks: [
      { lane: 0, slot: 0, label: "#0 A" },
      { lane: 1, slot: 1, label: "#0 A" },
      { lane: 0, slot: 2, label: "#1 A" },
      { lane: 1, slot: 3, label: "#1 A" },
      { lane: 0, slot: 4, label: "#2 A" },
      { lane: 1, slot: 5, label: "#2 A" },
    ] as Block[],
  },
  {
    label: "버퍼 두 개",
    summary: "4칸 (가정)",
    note: "A와 B를 번갈아 쓴다. 커널이 A에서 0번을 읽는 동안 1번을 B로 보낸다. 2번은 0번 계산이 끝난 뒤 A로 보내므로 아직 필요한 값을 덮어쓰지 않는다.",
    blocks: [
      { lane: 0, slot: 0, label: "#0 A" },
      { lane: 1, slot: 1, label: "#0 A" },
      { lane: 0, slot: 1, label: "#1 B" },
      { lane: 1, slot: 2, label: "#1 B" },
      { lane: 0, slot: 2, label: "#2 A" },
      { lane: 1, slot: 3, label: "#2 A" },
    ] as Block[],
  },
  {
    label: "같은 버퍼는 기다린다",
    summary: "다시 6칸 (가정)",
    note: "1번도 A로 보내야 한다면 0번을 아직 읽고 있는 A를 덮어쓸 수 없다. 점선 칸에서는 전송하지 못한다. 계산이 끝날 때까지 기다리므로 두 작업은 겹치지 않는다.",
    blocks: [
      { lane: 0, slot: 0, label: "#0 A" },
      { lane: 1, slot: 1, label: "#0 A" },
      { lane: 0, slot: 1, label: "#1 A", ghost: true },
      { lane: 0, slot: 2, label: "#1 A" },
      { lane: 1, slot: 3, label: "#1 A" },
      { lane: 0, slot: 4, label: "#2 A" },
      { lane: 1, slot: 5, label: "#2 A" },
    ] as Block[],
  },
  {
    label: "질문값 대기",
    summary: "β가 정해져야 R2가 생긴다",
    note: "R1의 커밋값을 대화 기록에 넣어야 질문값 β가 정해진다. 다음 차례인 R2는 β로 만드는 데이터다. 전송할 자리가 비었어도 아직 없는 R2를 미리 보낼 수 없다.",
    blocks: [
      { lane: 0, slot: 0, label: "R1" },
      { lane: 1, slot: 1, label: "R1" },
      { lane: 2, slot: 2, label: "β" },
      { lane: 0, slot: 1, label: "R2", ghost: true },
      { lane: 0, slot: 3, label: "R2" },
      { lane: 1, slot: 4, label: "R2" },
    ] as Block[],
  },
  {
    label: "예약과 실제 실행",
    summary: "예상 네 칸 · 실제 여섯 칸",
    note: "점선은 3번 칸에 끝내려던 계획이고 실선은 5번 칸에 끝난 예다. 두 표시가 겹치면 위가 예상이고 아래가 실행 결과다. 복사 장치 수와 메모리 고정 여부, 스트림 순서와 자원 경쟁에 따라 겹치는 시간이 줄 수 있다. 실제로는 실행 기록과 완료 이벤트를 확인한다.",
    blocks: [
      { lane: 0, slot: 0, label: "#0 A" },
      { lane: 1, slot: 1, label: "#0 A" },
      { lane: 0, slot: 1, label: "#1 B", ghost: true },
      { lane: 0, slot: 2, label: "#1 B" },
      { lane: 1, slot: 2, label: "#1 B", ghost: true },
      { lane: 1, slot: 3, label: "#1 B" },
      { lane: 0, slot: 2, label: "#2 A", ghost: true },
      { lane: 0, slot: 4, label: "#2 A" },
      { lane: 1, slot: 3, label: "#2 A", ghost: true },
      { lane: 1, slot: 5, label: "#2 A" },
    ] as Block[],
  },
] as const;

function colorOf(label: string) {
  if (label.startsWith("R")) return COLORS.R;
  if (label === "β") return COLORS.T;
  return label.endsWith("B") ? COLORS.B : COLORS.A;
}

export default function DoubleBufferOverlapViz() {
  return (
    <SceneShell
      eyebrow="버퍼 두 개"
      title="전송과 계산은 서로 기다리지 않을 때만 겹친다"
      description="가로 한 칸은 같은 길이의 작업 하나다. #0, #1, #2는 조각 번호이고 A와 B는 GPU 버퍼다. 점선은 실행하려 했지만 그때 실행하지 못한 자리다."
      note="칸의 길이와 개수는 실행 순서를 보여 주기 위해 가정했다."
      ariaLabel="전송과 계산이 겹치는 경우와 앞 작업의 완료를 기다리는 경우"
      scenes={SCENES}
      render={(active) => {
        const blocks = SCENES[active].blocks;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-end gap-2">
              <span className="text-[10px] font-bold text-muted-foreground">시간 칸</span>
              <div className="grid grid-cols-7 text-center font-mono text-[10px] text-muted-foreground">
                {Array.from({ length: SLOTS }, (_, i) => <span key={i}>{i}</span>)}
              </div>
            </div>
            <div className="mt-1 space-y-2">
              {LANES.map((lane, laneIndex) => (
                <div key={lane} className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-2">
                  <span className="text-xs font-bold">{lane}</span>
                  <div className="grid h-10 grid-cols-7 gap-0.5 rounded-md bg-muted/40 p-0.5">
                    {Array.from({ length: SLOTS }, (_, slot) => {
                      const solid = blocks.find((b) => b.lane === laneIndex && b.slot === slot && !b.ghost);
                      const ghost = blocks.find((b) => b.lane === laneIndex && b.slot === slot && b.ghost);
                      if (solid && ghost) {
                        const sc = colorOf(solid.label);
                        const gc = colorOf(ghost.label);
                        return (
                          <span key={slot} className="flex min-w-0 flex-col gap-px">
                            <span
                              className="flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden whitespace-nowrap rounded-sm border border-dashed font-mono text-[9px] leading-none tracking-tighter opacity-70 sm:tracking-normal"
                              style={{ borderColor: gc, color: gc }}
                            >
                              {ghost.label}
                            </span>
                            <span
                              className="flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden whitespace-nowrap rounded-sm border font-mono text-[9px] font-bold leading-none tracking-tighter sm:tracking-normal"
                              style={{ borderColor: sc, backgroundColor: `${sc}22`, color: sc }}
                            >
                              {solid.label}
                            </span>
                          </span>
                        );
                      }
                      if (solid) {
                        const color = colorOf(solid.label);
                        return (
                          <span
                            key={slot}
                            className="flex min-w-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-sm border font-mono text-[9px] font-bold leading-none tracking-tighter sm:text-[10px] sm:tracking-normal"
                            style={{ borderColor: color, backgroundColor: `${color}22`, color }}
                          >
                            {solid.label}
                          </span>
                        );
                      }
                      if (ghost) {
                        const color = colorOf(ghost.label);
                        return (
                          <span
                            key={slot}
                            className="flex min-w-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-sm border border-dashed font-mono text-[9px] leading-none tracking-tighter opacity-70 sm:text-[10px] sm:tracking-normal"
                            style={{ borderColor: color, color }}
                          >
                            {ghost.label}
                          </span>
                        );
                      }
                      return <span key={slot} />;
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span><span className="font-bold" style={{ color: COLORS.A }}>A</span> · <span className="font-bold" style={{ color: COLORS.B }}>B</span> GPU 버퍼</span>
              <span><span className="font-bold" style={{ color: COLORS.R }}>R1·R2</span>차례별 데이터</span>
              <span><span className="font-bold" style={{ color: COLORS.T }}>β</span>대화에서 얻은 질문값</span>
            </div>
          </div>
        );
      }}
    />
  );
}
