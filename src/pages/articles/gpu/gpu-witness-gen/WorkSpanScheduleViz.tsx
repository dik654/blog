import SceneShell from "./SceneShell";

/**
 * 본문 대응: #frontier-schedule — T_P ≥ max(W/P, D), 예제 W=8, D=3, P=4.
 * 8개 연산의 모양(사슬 c1→c2→c3 + 서로 독립인 i1..i5)과 연산 1개 = 1 step은 설명용 가정.
 * P=4: max(2,3)=3 · P=8: max(1,3)=3 · P=2: max(4,3)=4. 아래 배치는 각 하한에 도달하는 한 가지 예.
 */
type Op = "c1" | "c2" | "c3" | "i1" | "i2" | "i3" | "i4" | "i5";

const MAX_WORKERS = 8;
const MAX_STEPS = 4;

const SCENES = [
  {
    label: "작업자 넷",
    summary: "max(8/4=2, 3) = 3단계",
    workers: 4,
    columns: [["c1", "i1", "i2", "i3"], ["c2", "i4", "i5"], ["c3"]] as Op[][],
    note: "여덟 개를 넷이 나누면 두 단계지만 c2는 c1을, c3는 c2를 기다린다. 셋째 단계에는 c3만 남아도 세 단계가 필요하다.",
  },
  {
    label: "작업자가 여덟이라면",
    summary: "max(8/8=1, 3) = 3단계",
    workers: 8,
    columns: [["c1", "i1", "i2", "i3", "i4", "i5"], ["c2"], ["c3"]] as Op[][],
    note: "독립된 연산 다섯 개를 첫 단계에 모두 배치해도 c1부터 c3까지는 세 단계다. 스레드를 늘려도 이 순서는 바뀌지 않는다.",
  },
  {
    label: "작업자가 둘이라면",
    summary: "max(8/2=4, 3) = 4단계",
    workers: 2,
    columns: [["c1", "i1"], ["c2", "i2"], ["c3", "i3"], ["i4", "i5"]] as Op[][],
    note: "작업량 여덟 개를 둘이 나누면 네 단계가 걸린다. 세 예시 모두 커널 시작과 전송, 메모리 대기 시간을 뺀 하한이다.",
  },
] as const;

const W = 360;
const LEFT = 64;
const TOP = 30;
const COL_W = (W - LEFT - 8) / MAX_STEPS;
const CELL_H = 16;
const ROW_GAP = 2;
const H = TOP + MAX_WORKERS * (CELL_H + ROW_GAP) + 8;

const isChain = (op: string) => op.startsWith("c");

export default function WorkSpanScheduleViz() {
  return (
    <SceneShell
      eyebrow="작업량과 최장 경로"
      title="작업자를 늘려도 세 단계는 차례로 계산해야 한다"
      description="가로 한 칸이 한 단계이고 세로 한 줄이 한 작업자다. 여덟 연산 가운데 c1부터 c3까지는 앞 결과가 필요하고 i1부터 i5까지는 서로 독립이다. 한 연산에 한 단계가 걸린다고 하자."
      ariaLabel="작업자가 넷과 여덟, 둘일 때 여덟 연산에 필요한 단계 수 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const steps = scene.columns.length;
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block w-full max-w-[520px]" role="img" aria-label={`작업자 ${scene.workers}명이 ${steps}단계에 나눠 계산하는 순서`}>
              {Array.from({ length: MAX_STEPS }, (_, step) => (
                <text key={step} x={LEFT + step * COL_W + COL_W / 2} y={TOP - 10} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor" opacity={step < steps ? 1 : 0.35}>
                  {step + 1}단계
                </text>
              ))}
              {Array.from({ length: MAX_WORKERS }, (_, worker) => {
                const y = TOP + worker * (CELL_H + ROW_GAP);
                const exists = worker < scene.workers;
                return (
                  <g key={worker}>
                    <text x={LEFT - 8} y={y + 12} textAnchor="end" fontSize="12" fill="currentColor" opacity={exists ? 0.8 : 0.3}>
                      {exists ? `작업자 ${worker + 1}` : "없음"}
                    </text>
                    {Array.from({ length: MAX_STEPS }, (_, step) => {
                      const x = LEFT + step * COL_W + 2;
                      const op = step < steps ? scene.columns[step][worker] : undefined;
                      if (!exists) return null;
                      if (!op) {
                        return step < steps ? (
                          <rect key={step} x={x} y={y} width={COL_W - 4} height={CELL_H} rx="3" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                        ) : null;
                      }
                      const chain = isChain(op);
                      return (
                        <g key={step}>
                          <rect x={x} y={y} width={COL_W - 4} height={CELL_H} rx="3" fill={chain ? "#7c3aed" : "#0ea5e9"} fillOpacity={chain ? 0.9 : 0.35} stroke={chain ? "#7c3aed" : "#0284c7"} strokeWidth="1" />
                          <text x={x + (COL_W - 4) / 2} y={y + 12} textAnchor="middle" fontSize="12" fontWeight="700" fill={chain ? "#ffffff" : "currentColor"}>
                            {op}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
              {Array.from({ length: steps - 1 }, (_, step) => {
                const x = LEFT + (step + 1) * COL_W;
                return <line key={step} x1={x} x2={x} y1={TOP - 4} y2={TOP + scene.workers * (CELL_H + ROW_GAP) - ROW_GAP + 2} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />;
              })}
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#7c3aed" }} />순서가 있는 c1→c2→c3</span>
              <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-sm border" style={{ backgroundColor: "#bae6fd", borderColor: "#0284c7" }} />독립 연산 i1–i5</span>
              <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-sm border border-dashed" style={{ borderColor: "#94a3b8" }} />쉬는 작업자</span>
            </div>
          </div>
        );
      }}
    />
  );
}
