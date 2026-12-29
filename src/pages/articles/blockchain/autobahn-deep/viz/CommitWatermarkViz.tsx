import AutobahnSceneShell from "./AutobahnSceneShell";

/**
 * 본문 대응: #lanes-cut cut 문단 — 이전 cut [1,1,1,1] 뒤 cut [2,2,2,3]이면 A2, B2, C2, D2·D3을 처리하고,
 * 나중 cut에 더 낮은 과거 위치가 들어 있어도 차선별 마지막 커밋 위치 이하는 다시 출력하지 않는다.
 * 두 번째 cut [3,3,2,2]는 그 규칙을 보이려는 가정이다.
 * 계산: 차선마다 새로 출력할 위치 = (기록 위치, cut 위치]. cut 위치 ≤ 기록 위치면 출력 없음, 기록 위치는 그대로.
 */
const LANES = ["A", "B", "C", "D"] as const;
const MAX_POSITION = 3;

interface WatermarkScene {
  label: string;
  summary: string;
  note: string;
  /** 이 장면을 처리하기 전 차선별 마지막 커밋 위치 */
  before: readonly number[];
  /** 이 장면에서 받은 cut. null이면 아직 비교하지 않음 */
  cut: readonly number[] | null;
  /** 출력까지 반영했는지 */
  applied: boolean;
}

const SCENES: readonly WatermarkScene[] = [
  {
    label: "목록 [2,2,2,3] 도착",
    summary: "기록 [1,1,1,1]",
    note: "각 노드는 차선마다 마지막으로 확정한 위치를 적어 둔다. 현재 네 차선 모두 1이다. 새 목록은 A·B·C의 끝점으로 2를, D의 끝점으로 3을 가리킨다.",
    before: [1, 1, 1, 1],
    cut: [2, 2, 2, 3],
    applied: false,
  },
  {
    label: "기록 뒤 부분만 출력",
    summary: "A2 B2 C2 D2 D3 → 기록 [2,2,2,3]",
    note: "차선마다 기록한 다음 위치부터 목록의 끝점까지만 새로 처리한다. A·B·C에서 한 칸씩, D에서 두 칸을 처리하면 기록은 [2,2,2,3]이 된다. 다섯 칸을 한 줄로 엮는 순서는 논문의 zipper 규칙으로 정한다.",
    before: [1, 1, 1, 1],
    cut: [2, 2, 2, 3],
    applied: true,
  },
  {
    label: "다음 cut [3,3,2,2] 도착",
    summary: "D의 끝점 2 < 기록 3",
    note: "다음 목록이 [3,3,2,2]라고 가정하자. A·B는 기록보다 앞서고 C는 기록과 같다. D는 이미 확정한 3보다 낮은 과거 위치 2를 가리킨다.",
    before: [2, 2, 2, 3],
    cut: [3, 3, 2, 2],
    applied: false,
  },
  {
    label: "기록 이하는 다시 내지 않음",
    summary: "A3 B3만 출력 → 기록 [3,3,2,3]",
    note: "C와 D에는 새로 출력할 칸이 없다. D2를 다시 출력하면 같은 거래가 두 번 실행된다. D2는 건너뛰고 D의 기록도 2로 내리지 않고 3으로 유지한다. 최종 기록은 [3,3,2,3]이다.",
    before: [2, 2, 2, 3],
    cut: [3, 3, 2, 2],
    applied: true,
  },
];

function cellState(scene: WatermarkScene, laneIndex: number, position: number): "committed" | "new" | "pending" | "empty" {
  const before = scene.before[laneIndex];
  const cutPosition = scene.cut ? scene.cut[laneIndex] : 0;
  if (position <= before) return "committed";
  if (position <= cutPosition) return scene.applied ? "new" : "pending";
  return "empty";
}

const CELL_CLASS = {
  committed: "border-border bg-muted text-muted-foreground",
  new: "border-primary bg-primary text-primary-foreground",
  pending: "border-primary border-dashed text-primary",
  empty: "border-dashed border-border/40 text-muted-foreground/30",
} as const;

export default function CommitWatermarkViz() {
  return (
    <AutobahnSceneShell
      eyebrow="차선별 확정 기록 · 연이은 두 목록"
      title="다음 목록이 과거 위치를 가리켜도 같은 자동차를 두 번 출력하지 않는다"
      description="한 줄은 한 차선이고 칸 번호가 차선 위치다. 회색은 이미 확정한 칸, 점선 테두리는 목록이 새로 가리킨 칸, 진하게 채운 칸은 이번에 출력한 칸이다."
      note="두 번째 목록 [3,3,2,2]는 규칙을 설명하기 위한 가정이다. 각 차선이 출력한 칸들을 한 줄로 엮는 zipper 순서는 그림에서 생략했다."
      ariaLabel="목록 두 개를 연속으로 처리하며 차선별로 마지막에 확정한 위치까지 건너뛰는 네 장면"
      playLabel="확정 위치 비교 재생"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const after = scene.before.map((before, index) => (scene.cut && scene.applied ? Math.max(before, scene.cut[index]) : before));
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-[1.5rem_minmax(0,1fr)_3.25rem_3.25rem] items-center gap-x-2 text-[11px] font-semibold text-muted-foreground">
              <span />
              <span>위치 1 · 2 · 3</span>
              <span className="text-center">cut</span>
              <span className="text-center">기록</span>
            </div>
            {LANES.map((lane, laneIndex) => {
              const cutPosition = scene.cut ? scene.cut[laneIndex] : null;
              const stale = cutPosition !== null && cutPosition <= scene.before[laneIndex];
              return (
                <div key={lane} className="grid grid-cols-[1.5rem_minmax(0,1fr)_3.25rem_3.25rem] items-center gap-x-2">
                  <span className="text-center text-sm font-black">{lane}</span>
                  <div className="grid min-w-0 grid-cols-3 gap-1">
                    {Array.from({ length: MAX_POSITION }, (_, offset) => {
                      const position = offset + 1;
                      const state = cellState(scene, laneIndex, position);
                      return (
                        <span key={position} className={`rounded border px-1 py-1.5 text-center text-xs font-bold ${CELL_CLASS[state]}`}>
                          {lane}
                          {position}
                        </span>
                      );
                    })}
                  </div>
                  <span className={`rounded border px-1 py-1.5 text-center font-mono text-xs font-bold ${stale ? "border-red-600 text-red-700 dark:text-red-400" : "border-border"}`}>
                    {cutPosition ?? "−"}
                    {stale ? " ✕" : ""}
                  </span>
                  <span className="rounded border border-border bg-muted px-1 py-1.5 text-center font-mono text-xs font-bold">{after[laneIndex]}</span>
                </div>
              );
            })}
            <p className="text-[11px] leading-5 text-muted-foreground">✕는 끝점이 기록보다 낮거나 같아 이번에 내보낼 칸이 없다는 뜻이다.</p>
          </div>
        );
      }}
    />
  );
}
