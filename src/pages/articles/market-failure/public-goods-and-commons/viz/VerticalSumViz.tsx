import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: vertical-sum 절 — 비경합재는 값을 세로로 더해야 한다 */
const SCENES = [
  "각자 얻는 가치는 얼마일까?",
  "가로등 한 개를 셋이 같이 쓴다",
  "합친 가치에서 비용을 뺀다",
  "혼자서는 아무도 세우지 않는다",
] as const;

/** 가로등 한 개씩 늘릴 때 세 사람이 각각 더 얻는 값 */
const VALUES = [
  { who: "가", v: [6, 5, 4, 3] },
  { who: "나", v: [4, 3, 2, 1] },
  { who: "다", v: [2, 2, 1, 1] },
] as const;
/** 가로등 한 개를 세우는 데 드는 값 */
const COST = 9;

const colSum = (i: number) => VALUES.reduce((a, r) => a + r.v[i], 0);
const SUMS = [0, 1, 2, 3].map(colSum);
const GAINS = SUMS.map((s) => s - COST);
const CUM = GAINS.map((_, i) => GAINS.slice(0, i + 1).reduce((a, b) => a + b, 0));
const Q_BEST = CUM.indexOf(Math.max(...CUM)) + 1;
const Q_ALONE = VALUES.filter((r) => r.v[0] >= COST).length;

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const COL = 68;
const X0 = 150;
const ROW_Y = [46, 64, 82] as const;

export default function VerticalSumViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;

  const NOTES = [
    `가로등을 한 개씩 더할 때마다 가는 ${VALUES[0].v.join(", ")}, 나는 ${VALUES[1].v.join(", ")}, 다는 ${VALUES[2].v.join(", ")}만큼 더 얻는다. 여기까지는 앞 글들에서 살 사람을 세울 때처럼 각자의 금액을 적었다.`,
    `한 가로등을 셋이 함께 쓴다. 가가 보아도 나의 몫이 줄지 않는다. 한 개를 기준으로 세 사람의 금액을 세로로 더하면 ${SUMS.join(", ")}가 된다.`,
    `한 개에 ${COST}가 든다. 세로로 더한 금액에서 비용을 빼면 ${GAINS.map((g) => (g > 0 ? `+${g}` : g)).join(", ")}다. ${Q_BEST}개째까지가 최대다. 셋째부터는 세 사람의 이득을 합쳐도 비용에 못 미친다.`,
    `첫 가로등에서 가는 ${VALUES[0].v[0]}, 나는 ${VALUES[1].v[0]}, 다는 ${VALUES[2].v[0]}를 얻지만 비용은 ${COST}다. 전액을 혼자 내고 세울 사람은 ${Q_ALONE}명이어서 한 개도 세워지지 않는다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="같이 쓰는 것의 값"
      title="같은 불빛을 볼 세 사람의 이득을 더한다"
      description="여럿이 동시에 쓰는 물건 한 개의 가치를 알려면 그 물건에서 각자 얻는 몫을 모두 더한다."
      note="세 사람이 가로등 네 개를 검토하는 예다. 각자의 금액을 정확히 안다고 가정했다. 다음 절에서는 이 가정을 푼다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="세로로 더한 값과 드는 값"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              <text x={14} y={24} fontSize={8} fontWeight={700} fill={MUTED}>
                가로등 몇째 개
              </text>
              {[0, 1, 2, 3].map((i) => (
                <text
                  key={`h${i}`}
                  x={X0 + i * COL}
                  y={24}
                  fontSize={8}
                  fontWeight={700}
                  fill={MUTED}
                >
                  {i + 1}째
                </text>
              ))}

              {VALUES.map((row, r) => (
                <g key={row.who}>
                  <text x={14} y={ROW_Y[r]} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    {row.who}가 더 얻는 값
                  </text>
                  {row.v.map((v, i) => (
                    <text
                      key={`v${r}${i}`}
                      x={X0 + i * COL}
                      y={ROW_Y[r]}
                      fontSize={10}
                      fontWeight={700}
                      fill={s === 3 && i === 0 ? WARN : ACCENT}
                      fillOpacity={s === 3 && i > 0 ? 0.25 : 1}
                    >
                      {v}
                    </text>
                  ))}
                </g>
              ))}

              {s === 1 && (
                <>
                  {[0, 1, 2, 3].map((i) => (
                    <line
                      key={`ar${i}`}
                      x1={X0 + i * COL - 9}
                      y1={34}
                      x2={X0 + i * COL - 9}
                      y2={110}
                      stroke={OK}
                      strokeWidth={1.25}
                      strokeDasharray="3 3"
                    />
                  ))}
                </>
              )}

              <line
                x1={14}
                y1={98}
                x2={456}
                y2={98}
                stroke={MUTED}
                strokeWidth={0.75}
                strokeOpacity={0.4}
              />

              <g opacity={s >= 1 && s < 3 ? 1 : 0.25}>
                <text x={14} y={118} fontSize={8.5} fontWeight={700} fill={OK}>
                  세로로 더한 값
                </text>
                {SUMS.map((v, i) => (
                  <text
                    key={`s${i}`}
                    x={X0 + i * COL}
                    y={118}
                    fontSize={11}
                    fontWeight={700}
                    fill={OK}
                  >
                    {v}
                  </text>
                ))}
              </g>

              <g opacity={s === 2 ? 1 : 0.25} display={s === 3 ? "none" : undefined}>
                <text x={14} y={140} fontSize={8.5} fontWeight={700} fill={MUTED}>
                  드는 값
                </text>
                {SUMS.map((_, i) => (
                  <text
                    key={`c${i}`}
                    x={X0 + i * COL}
                    y={140}
                    fontSize={10}
                    fontWeight={700}
                    fill={MUTED}
                  >
                    {COST}
                  </text>
                ))}
              </g>

              {s === 2 && (
                <>
                  <text x={14} y={162} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    차이
                  </text>
                  {GAINS.map((g, i) => (
                    <text
                      key={`g${i}`}
                      x={X0 + i * COL}
                      y={162}
                      fontSize={10.5}
                      fontWeight={700}
                      fill={g > 0 ? OK : WARN}
                    >
                      {g > 0 ? "+" : ""}
                      {g}
                    </text>
                  ))}
                </>
              )}

              {s === 3 && (
                <>
                  <text x={14} y={140} fontSize={8.5} fontWeight={700} fill={WARN}>
                    혼자 세우면
                  </text>
                  {VALUES.map((row, r) => (
                    <text
                      key={`a${r}`}
                      x={X0 + r * COL}
                      y={140}
                      fontSize={9}
                      fontWeight={700}
                      fill={WARN}
                    >
                      {row.who} {row.v[0]} &lt; {COST}
                    </text>
                  ))}
                  <text x={14} y={162} fontSize={9} fontWeight={700} fill={WARN}>
                    셋이 합쳐 {SUMS[0]}을 얻어도 혼자서는 아무도 세우지 않는다
                  </text>
                </>
              )}

              <text
                x={14}
                y={186}
                fontSize={9}
                fontWeight={700}
                fill={s === 3 ? WARN : s === 2 ? OK : MUTED}
              >
                {s === 3
                  ? `만들어지는 개수 ${Q_ALONE}개 · 맞는 개수 ${Q_BEST}개`
                  : s === 2
                    ? `가로등 ${Q_BEST}개에서 최대 · 누적 차이 ${CUM.map((v) => (v > 0 ? `+${v}` : v)).join(", ")}`
                    : s === 1
                      ? "한 개를 셋이 누려서 같은 열의 금액을 더한다"
                      : "아직은 각자가 얻는 값만 적었다"}
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
