import SceneShell from "./SceneShell";

/**
 * 본문 대응: #tile-hierarchy — m16n8k16 의 C의 결과 조각 16×8 을 32 lane 이 4개씩 나눠 드는 자리.
 * lane = 4·(행 mod 8) + 열 쌍. lane 5 → 몫 1(행 1), 나머지 1(열 2·3), 그리고 행 9 의 열 2·3.
 */
const ROWS = 16;
const COLS = 8;
const CELL_W = 34;
const CELL_H = 17;
const X0 = 40;
const Y0 = 28;
const LANE = 5;

const laneOf = (r: number, c: number) => 4 * (r % 8) + Math.floor(c / 2);

const SCENES = [
  { label: "몫 → 행", summary: "5 ÷ 4 = 1 … 1", focus: "row", note: "칸마다 그 원소를 든 레인 번호를 적었다. 4로 나눈 몫이 첫 행을 정하므로 4~7번 레인은 모두 1번 행을 맡는다." },
  { label: "나머지 → 열 쌍", summary: "나머지 1 → 열 2·3", focus: "pair", note: "나머지가 0이면 0, 1번 열을 맡는다. 1이면 2, 3번 열이고 2와 3이면 차례로 4, 5번과 6, 7번 열이다. 5번 레인은 1번 행의 2, 3번 열을 맡는다." },
  { label: "8행 아래 한 번 더", summary: "(1,2) (1,3) (9,2) (9,3)", focus: "lane", note: "같은 열의 두 칸을 여덟 행 아래에서도 맡는다. 5번 레인의 값 네 개는 1번 행과 9번 행에 흩어져 있다." },
  { label: "레인 32개 × 4 = 128", summary: "16 × 8 = 128칸", focus: "all", note: "같은 규칙을 32개 레인에 적용하면 128칸을 빠짐없이 한 번씩 맡는다. 명령이 정한 배치를 CuTe에서 스레드와 값의 레이아웃으로 나타낸다." },
] as const;

export default function LaneFragmentViz() {
  return (
    <SceneShell
      eyebrow="C의 결과 조각"
      title="16×8칸에서 한 레인이 맡은 네 칸"
      description="mma.sync.m16n8k16의 결과 C는 16행과 8열에 FP32 값을 담는다. 각 칸에는 해당 값을 레지스터에 담는 레인 번호를 적었다."
      ariaLabel="C의 1번과 9번 행, 2번과 3번 열을 맡은 5번 레인의 배치"
      scenes={SCENES}
      render={(active) => {
        const focus = SCENES[active].focus;
        const hit = (r: number, c: number) => {
          const lane = laneOf(r, c);
          if (focus === "row") return r === 1;
          if (focus === "pair") return r === 1 && lane === LANE;
          if (focus === "lane") return lane === LANE;
          return true;
        };
        const strong = (r: number, c: number) => focus !== "row" && focus !== "all" && laneOf(r, c) === LANE;
        return (
          <svg viewBox={`0 0 ${X0 + COLS * CELL_W + 12} ${Y0 + ROWS * CELL_H + 30}`} className="mx-auto block w-full max-w-[26rem]" role="img" aria-label="C의 레인 배치">
            {Array.from({ length: COLS }, (_, c) => (
              <text key={`c${c}`} x={X0 + c * CELL_W + CELL_W / 2} y={Y0 - 8} textAnchor="middle" fontSize={10} className="fill-muted-foreground">
                열{c}
              </text>
            ))}
            {Array.from({ length: ROWS }, (_, r) => (
              <text key={`r${r}`} x={X0 - 6} y={Y0 + r * CELL_H + 12} textAnchor="end" fontSize={10} className="fill-muted-foreground">
                행{r}
              </text>
            ))}
            {Array.from({ length: ROWS }, (_, r) =>
              Array.from({ length: COLS }, (_, c) => {
                const on = hit(r, c);
                const s = strong(r, c);
                const color = s ? "#dc2626" : "#2563eb";
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={X0 + c * CELL_W + 1}
                      y={Y0 + r * CELL_H + 1}
                      width={CELL_W - 2}
                      height={CELL_H - 2}
                      rx={2}
                      fill={on ? color : "#94a3b8"}
                      fillOpacity={on ? (s ? 0.3 : 0.16) : 0.08}
                      stroke={s ? "#dc2626" : "#94a3b8"}
                      strokeOpacity={s ? 1 : 0.35}
                      strokeWidth={s ? 1.25 : 1}
                    />
                    <text x={X0 + c * CELL_W + CELL_W / 2} y={Y0 + r * CELL_H + 12} textAnchor="middle" fontSize={9} fontWeight={s ? 700 : 400} className={on ? "fill-foreground" : "fill-muted-foreground"} opacity={on ? 1 : 0.55}>
                      {laneOf(r, c)}
                    </text>
                  </g>
                );
              }),
            )}
            <line x1={X0} x2={X0 + COLS * CELL_W} y1={Y0 + 8 * CELL_H} y2={Y0 + 8 * CELL_H} stroke="#64748b" strokeWidth={1} strokeDasharray="3 3" />
            <text x={X0 + (COLS * CELL_W) / 2} y={Y0 + ROWS * CELL_H + 20} textAnchor="middle" fontSize={10} className="fill-muted-foreground">
              점선 아래 8~15번 행은 위의 0~7번 행과 배치가 같다.
            </text>
          </svg>
        );
      }}
    />
  );
}
