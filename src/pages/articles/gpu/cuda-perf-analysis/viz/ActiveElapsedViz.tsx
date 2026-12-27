import SceneShell from "./SceneShell";

/**
 * 본문 대응: #throughput-vs-peak — 같은 metric의 active 90%, elapsed 45%.
 * 같은 일의 양을 분모만 바꿔 나눈 두 값이므로 45 ÷ 90 = 0.5, 즉 unit이 일한 시간은 전체의 절반.
 * 칸 20개와 일한 칸의 위치는 그리기 위한 가정이다.
 */
const CELLS = 20;
const WORKED = new Set([0, 1, 2, 3, 7, 8, 9, 10, 14, 15]);
const ACTIVE_RATE = 0.9;

const W = 360;
const H = 132;
const LEFT = 11;
const GAP = 2;
const CELL_W = (W - 2 * LEFT - (CELLS - 1) * GAP) / CELLS;
const TOP = 30;
const CELL_H = 64;

const SCENES = [
  { label: "커널 전체에서 센 시간", summary: "20사이클을 가정", note: "경과 시간(elapsed)은 커널이 시작해서 끝날 때까지의 사이클 전체를 분모에 넣는다. 그림에서는 20칸으로 가정했다." },
  { label: "일한 시간만 골라내기", summary: "45 ÷ 90 = 0.5 → 10칸", note: "같은 일을 두고 active 기준 90%, elapsed 기준 45%가 나왔다면 일한 시간은 전체의 절반이다. 10칸을 어디에 놓을지는 그림을 위해 정했다." },
  { label: "활동 시간 기준(active)", summary: "일한 10칸에서 평균 90%", note: "일한 10칸만 보면 상한의 평균 90%를 썼다. 칸마다 높이를 같게 그린 것은 평균을 보여 주기 위해서다. 각각의 사용률은 다를 수 있다." },
  { label: "경과 시간 기준(elapsed)", summary: "90% × 10/20 = 45%", note: "같은 일을 20칸 전체로 나누면 45%다. 나머지 10칸 동안에는 일을 받지 못했으므로 처음 값의 절반이 된다." },
] as const;

export default function ActiveElapsedViz() {
  return (
    <SceneShell
      eyebrow="활동 시간과 경과 시간"
      title="같은 일을 두고 90%와 45%가 나오는 이유"
      description="한 칸이 커널 실행 중 한 사이클이다. 채운 높이는 그때 해당 부분이 최대 처리량의 몇 퍼센트를 썼는지 나타낸다."
      ariaLabel="20사이클 중 10사이클 동안 일하면 활동 시간 기준 90퍼센트와 경과 시간 기준 45퍼센트가 된다."
      scenes={SCENES}
      render={(active) => {
        const showWorked = active >= 1;
        const fill = active >= 2;
        const bracketAll = active === 0 || active === 3;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {Array.from({ length: CELLS }, (_, index) => {
              const x = LEFT + index * (CELL_W + GAP);
              const worked = WORKED.has(index);
              const highlight = showWorked && worked;
              const dim = showWorked && !worked;
              return (
                <g key={index}>
                  <rect x={x} y={TOP} width={CELL_W} height={CELL_H} rx={2} fill={dim ? "#f1f5f9" : "#ffffff"} stroke={highlight ? "#2563eb" : "#cbd5e1"} strokeWidth={1} />
                  {fill && worked && <rect x={x + 1} y={TOP + CELL_H * (1 - ACTIVE_RATE)} width={CELL_W - 2} height={CELL_H * ACTIVE_RATE - 1} fill="#2563eb" opacity={0.75} />}
                  {dim && <text x={x + CELL_W / 2} y={TOP + CELL_H / 2 + 4} textAnchor="middle" fontSize={9} fill="#94a3b8">–</text>}
                </g>
              );
            })}
            {fill && <text x={LEFT} y={TOP - 8} fontSize={12} fill="#2563eb">채운 높이 = 상한의 90% (평균값)</text>}
            {bracketAll ? (
              <g>
                <path d={`M${LEFT} ${TOP + CELL_H + 8} v6 H${W - LEFT} v-6`} fill="none" stroke="#0f766e" strokeWidth={1} />
                <text x={W / 2} y={TOP + CELL_H + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0f766e">
                  {active === 0 ? "분모 = 20칸 전체" : "일 ÷ 20칸 = 45%"}
                </text>
              </g>
            ) : (
              <text x={W / 2} y={TOP + CELL_H + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">
                {active === 1 ? "일을 받은 cycle = 10칸 · 회색 10칸은 대기" : "일 ÷ 일한 10칸 = 90%"}
              </text>
            )}
          </svg>
        );
      }}
    />
  );
}
