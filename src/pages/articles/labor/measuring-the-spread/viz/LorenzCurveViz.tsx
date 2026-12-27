import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: overview·cumulate-and-draw·what-one-number-loses 절. 숫자는 Lorenz(1905) 218쪽의 반례 */
const SCENES = [
  "열 사람이 100달러를 나눈다",
  "적게 받은 사람부터 더한다",
  "누적한 값을 곡선으로 그린다",
  "가운데에서 두 곡선이 엇갈린다",
] as const;

/** Lorenz 218쪽 — 두 시점의 분배. 가난한 쪽부터 적혀 있습니다. */
const CASE_I = [6, 7, 8, 9, 10, 12, 12, 12, 12, 12] as const;
const CASE_II = [8, 8, 8, 8, 8, 8, 8, 14, 14, 16] as const;

const cumulate = (xs: readonly number[]) => {
  const out: number[] = [];
  xs.reduce((acc, v) => {
    out.push(acc + v);
    return acc + v;
  }, 0);
  return out;
};
const CUM_I = cumulate(CASE_I);
const CUM_II = cumulate(CASE_II);
/** 두 곡선이 같아지는 지점 */
const CROSS = CUM_I.findIndex((v, i) => v === CUM_II[i]) + 1;

const ONE = "#6366f1";
const TWO = "#ef4444";
const EVEN = "#94a3b8";
const MUTED = "#94a3b8";
const INK = "#334155";

const X0 = 66;
const X1 = 300;
const Y0 = 158;
const Y1 = 28;
const xOf = (p: number) => X0 + (p / 100) * (X1 - X0);
const yOf = (p: number) => Y0 - (p / 100) * (Y0 - Y1);
const path = (cum: readonly number[]) =>
  [`${xOf(0)},${yOf(0)}`, ...cum.map((v, i) => `${xOf((i + 1) * 10)},${yOf(v)}`)].join(" ");

export default function LorenzCurveViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5000);
  const s = scenes.active;

  const NOTES = [
    `열 사람이 100달러를 나누는 두 가지 방법이다. 가장 적게 받은 사람은 위에서 ${CASE_I[0]}달러, 아래에서 ${CASE_II[0]}달러를 받았다. 가장 많이 받은 사람은 위에서 ${CASE_I[9]}달러, 아래에서 ${CASE_II[9]}달러를 받았다. 어느 쪽이 더 고르게 나눈 걸까?`,
    `적게 받은 사람부터 더하면 위에서는 ${CASE_I[0]}, ${CUM_I[1]}, ${CUM_I[2]}이고 아래에서는 ${CASE_II[0]}, ${CUM_II[1]}, ${CUM_II[2]}이다. 두 경우 모두 열 사람의 합이 100이므로 시작점과 끝점이 같다.`,
    `가로에는 사람의 비율을, 세로에는 그들이 받은 몫의 비율을 누적해 점을 찍는다. 모두 똑같이 나누면 회색 대각선이 된다. 두 분배는 모두 그보다 아래에 있다. 대각선에서 더 멀수록 몫이 더 쏠렸다.`,
    `두 곡선은 ${CROSS * 10}% 지점에서 만난다. 누적 인구가 ${CROSS * 10}%에 이르기 전에는 빨간 쪽의 누적액이 더 크고 그 뒤로는 파란 쪽이 앞서다가 끝에서 다시 만난다. 어느 쪽에 더 쏠렸다고 할 수 있을까?`,
  ] as const;

  return (
    <VizFrame
      eyebrow="쌓아서 그리기"
      title="적게 받은 사람부터 더해 그리면 소득이 쏠릴수록 곡선이 처진다"
      description="어떤 분배에서도 시작점과 끝점은 같다. 중간에서 얼마나 처지는지를 보면 두 분배의 차이를 알 수 있다."
      note="로렌츠(1905)가 218쪽에서 제시한 반례다. 열 사람이 100달러를 나눈 두 경우의 숫자를 그대로 썼다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="두 분배를 가난한 쪽부터 쌓아 그린 곡선과 그 교차"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col max-[389px]:[&_[data-viz-mobile-controls]>p]:min-h-[3rem] overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold min-h-[3rem] min-[390px]:min-h-0">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              {s <= 1 && (
                <g>
                  {[
                    { label: "첫째 경우", xs: CASE_I, cum: CUM_I, y: 60, color: ONE },
                    { label: "둘째 경우", xs: CASE_II, cum: CUM_II, y: 118, color: TWO },
                  ].map((row) => (
                    <g key={row.label}>
                      <text x={14} y={row.y - 22} fontSize={8.5} fontWeight={700} fill={row.color}>
                        {row.label}
                      </text>
                      {row.xs.map((v, i) => (
                        <g key={i}>
                          <rect
                            x={74 + i * 38}
                            y={row.y - v * 1.1}
                            width={30}
                            height={v * 1.1}
                            rx={2}
                            fill={row.color}
                            opacity={0.65}
                          />
                          <text x={89 + i * 38} y={row.y + 11} fontSize={8} fontWeight={700} fill={INK} textAnchor="middle">
                            {v}
                          </text>
                          {s === 1 && (
                            <text x={89 + i * 38} y={row.y + 22} fontSize={7.5} fill={row.color} textAnchor="middle">
                              {row.cum[i]}
                            </text>
                          )}
                        </g>
                      ))}
                    </g>
                  ))}
                  <text x={14} y={178} fontSize={8} fill={MUTED}>
                    {s === 0
                      ? "왼쪽부터 적게 받은 순서로 놓았다"
                      : "아래의 작은 숫자는 왼쪽부터 더한 합이다"}
                  </text>
                </g>
              )}

              {s >= 2 && (
                <g>
                  {/* 축 */}
                  <line x1={X0} y1={Y0} x2={X1 + 8} y2={Y0} stroke={MUTED} strokeWidth={0.75} />
                  <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 6} stroke={MUTED} strokeWidth={0.75} />
                  <text x={X0 - 6} y={Y1 - 10} fontSize={8} fontWeight={700} fill={MUTED}>
                    가진 몫의 누적 %
                  </text>
                  <text x={(X0 + X1) / 2} y={Y0 + 27} fontSize={8} fontWeight={700} fill={MUTED} textAnchor="middle">
                    사람의 누적 %
                  </text>
                  {[0, 50, 100].map((p) => (
                    <text key={p} x={xOf(p)} y={Y0 + 13} fontSize={7.5} fill={MUTED} textAnchor="middle">
                      {p}
                    </text>
                  ))}

                  {/* 고르게 나눈 경우 */}
                  <line x1={xOf(0)} y1={yOf(0)} x2={xOf(100)} y2={yOf(100)} stroke={EVEN} strokeWidth={1.25} strokeDasharray="4 3" />

                  <polyline points={path(CUM_I)} fill="none" stroke={ONE} strokeWidth={1.25} />
                  <polyline points={path(CUM_II)} fill="none" stroke={TWO} strokeWidth={1.25} />

                  {s === 3 && (
                    <g>
                      <circle cx={xOf(CROSS * 10)} cy={yOf(CUM_I[CROSS - 1])} r={3.5} fill={INK} />
                      <line
                        x1={xOf(CROSS * 10)}
                        y1={yOf(CUM_I[CROSS - 1])}
                        x2={xOf(CROSS * 10)}
                        y2={Y0}
                        stroke={INK}
                        strokeWidth={1}
                        strokeDasharray="3 2"
                      />
                      <text x={xOf(CROSS * 10) + 7} y={yOf(CUM_I[CROSS - 1]) - 7} fontSize={8} fontWeight={700} fill={INK}>
                        {CROSS * 10}%에서 만남
                      </text>
                    </g>
                  )}

                  {/* 범례 */}
                  <g>
                    {[
                      { on: true, color: EVEN, label: "똑같이 나눈 경우", dash: true },
                      { on: true, color: ONE, label: "첫째 경우", dash: false },
                      { on: true, color: TWO, label: "둘째 경우", dash: false },
                    ].map((row, i) => (
                      <g key={row.label}>
                        <line
                          x1={330}
                          y1={48 + i * 18}
                          x2={352}
                          y2={48 + i * 18}
                          stroke={row.color}
                          strokeWidth={1.25}
                          strokeDasharray={row.dash ? "4 3" : undefined}
                        />
                        <text x={358} y={51 + i * 18} fontSize={8} fontWeight={700} fill={row.color}>
                          {row.label}
                        </text>
                      </g>
                    ))}
                  </g>

                  {s === 3 && (
                    <g>
                      <text x={330} y={120} fontSize={8} fill={TWO}>
                        아래 {CROSS * 10}%는 둘째가 더 가짐
                      </text>
                      <text x={330} y={134} fontSize={8} fill={ONE}>
                        위 {100 - CROSS * 10}%는 첫째가 더 가짐
                      </text>
                    </g>
                  )}
                </g>
              )}

              <text x={14} y={190} fontSize={8.5} fontWeight={700} fill={INK}>
                {s === 0
                  ? "가장 적게 받은 사람도 가장 많이 받은 사람도 둘째 쪽이 더 받았다"
                  : s === 1
                    ? "둘 다 마지막에 100이 되므로 끝점이 같다"
                    : s === 2
                      ? "대각선에서 멀수록 더 쏠렸다"
                      : `${CROSS * 10}% 앞뒤로 더 처진 쪽이 바뀐다`}
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-h-[10.5rem] min-[390px]:min-h-[8.75rem] sm:min-h-0">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
