import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: overview·two-ratios·per-head 절. 숫자는 Malthus(1798) 초판 24~26쪽 */
const SCENES = [
  "섬의 100년을 따라가 보자",
  "인구에는 곱하고 식량에는 더한다",
  "식량을 인구로 나눠 한 사람 몫을 구한다",
  "시간이 지날수록 차이가 벌어진다",
] as const;

/** Malthus 21~24쪽: 섬 인구 700만에서 시작해 25년마다 두 배(100년 뒤 숫자는 24쪽) */
const START = 7;
const STEPS = [0, 25, 50, 75, 100] as const;
const people = (i: number) => START * 2 ** i;
/** 식량은 25년마다 처음 거둔 양을 더한다 */
const food = (i: number) => START * (i + 1);

/** Malthus 25쪽("512 to 10"은 26쪽 첫 줄): 세계로 넓혔을 때의 두 수열 */
const WORLD_P = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512] as const;
const WORLD_F = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

const POP = "#ef4444";
const FOOD = "#0ea5e9";
const SHORT = "#ef4444";
const MUTED = "#94a3b8";
const INK = "#334155";

/** 100만 단위의 수를 한국어 자릿수로 적는다. 112 → 1억 1,200만 */
const man = (n: number) =>
  n >= 100
    ? `${Math.floor(n / 100)}억 ${((n % 100) * 100).toLocaleString("ko-KR")}만`
    : `${(n * 100).toLocaleString("ko-KR")}만`;

const X0 = 74;
const COL = 56;
const BASE = 150;

export default function TwoRatiosViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5000);
  const s = scenes.active;

  const last = STEPS.length - 1;
  const SHORTFALL = people(last) - food(last);

  const NOTES = [
    `섬에 ${man(START)} 명이 살고 지금 거두는 식량이 모두를 먹이기에 딱 맞는다고 가정한다. 처음에는 모자라지 않는다. 여기서 100년을 계산한다.`,
    `인구는 25년마다 두 배가 돼 ${man(people(1))}, ${man(people(2))}, ${man(people(3))}, ${man(people(4))} 명으로 늘어난다. 식량은 25년마다 처음 거둔 양을 더해 ${man(food(1))}, ${man(food(2))}, ${man(food(3))}, ${man(food(4))} 명분으로 늘어난다. 두 수가 늘어나는 방식이 다르다.`,
    `100년 뒤 인구는 ${man(people(last))} 명인데 식량은 ${man(food(last))} 명분이다. ${man(SHORTFALL)} 명분이 모자란다. 둘 다 늘었지만 한 사람 몫은 1에서 약 ${(food(last) / people(last)).toFixed(2)}로 줄었다.`,
    `범위를 세계로 넓히면 인구가 1·2·4·8로 늘 때 식량은 1·2·3·4로 늘어난다. 225년 뒤에는 ${WORLD_P[9]} 대 ${WORLD_F[9]}이다. 이 규칙이 이어지면 두 수의 차이는 좁혀지지 않는다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="두 줄의 늘어남"
      title="인구와 식량은 모두 늘었지만 한 사람 몫은 줄었다"
      description="인구에 같은 배수를 곱하고 식량에는 같은 양을 더한다. 이 예에서는 인구가 식량보다 빠르게 늘어 두 수를 나눈 값이 작아진다."
      note="Malthus(1798) 초판 21~26쪽의 예시다. 단위는 원문처럼 100만 명이다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="인구와 식량이 다른 방식으로 늘어날 때 한 사람 몫의 변화"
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
              {s <= 2 && (
                <g>
                  <text x={14} y={34} fontSize={8} fontWeight={700} fill={MUTED}>
                    지난 햇수
                  </text>
                  {STEPS.map((y, i) => (
                    <text key={y} x={X0 + i * COL} y={34} fontSize={8} fontWeight={700} fill={MUTED} textAnchor="middle">
                      {y}년
                    </text>
                  ))}

                  {STEPS.map((_, i) => {
                    const show = s === 0 ? i === 0 : true;
                    if (!show) return null;
                    const ph = people(i) * 0.75;
                    const fh = food(i) * 0.75;
                    return (
                      <g key={i}>
                        <rect x={X0 + i * COL - 20} y={BASE - ph} width={18} height={ph} rx={2} fill={POP} opacity={0.75} />
                        <rect x={X0 + i * COL + 2} y={BASE - fh} width={18} height={fh} rx={2} fill={FOOD} opacity={0.75} />
                        <text x={X0 + i * COL - 11} y={BASE - ph - 5} fontSize={7.5} fontWeight={700} fill={POP} textAnchor="middle">
                          {people(i)}
                        </text>
                        <text x={X0 + i * COL + 11} y={BASE - fh - 5} fontSize={7.5} fontWeight={700} fill={FOOD} textAnchor="middle">
                          {food(i)}
                        </text>
                        {s === 2 && (
                          <text x={X0 + i * COL} y={BASE + 14} fontSize={8} fontWeight={700} fill={INK} textAnchor="middle">
                            {(food(i) / people(i)).toFixed(2)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <line x1={X0 - 30} y1={BASE} x2={X0 + 4 * COL + 26} y2={BASE} stroke={MUTED} strokeWidth={0.75} />
                  {s === 2 && (
                    <text x={14} y={BASE + 14} fontSize={8} fontWeight={700} fill={INK}>
                      한 사람 몫
                    </text>
                  )}
                </g>
              )}

              {s === 3 && (
                <g>
                  <text x={14} y={40} fontSize={8} fontWeight={700} fill={POP}>
                    사람
                  </text>
                  <text x={14} y={68} fontSize={8} fontWeight={700} fill={FOOD}>
                    먹일 수 있는 양
                  </text>
                  {WORLD_P.map((v, i) => (
                    <text key={`p${i}`} x={96 + i * 33} y={40} fontSize={8.5} fontWeight={700} fill={POP} textAnchor="middle">
                      {v}
                    </text>
                  ))}
                  {WORLD_F.map((v, i) => (
                    <text key={`f${i}`} x={96 + i * 33} y={68} fontSize={8.5} fontWeight={700} fill={FOOD} textAnchor="middle">
                      {v}
                    </text>
                  ))}
                  <text x={96} y={90} fontSize={7.5} fill={MUTED} textAnchor="middle">
                    지금
                  </text>
                  <text x={96 + 9 * 33} y={90} fontSize={7.5} fill={MUTED} textAnchor="middle">
                    225년 뒤
                  </text>
                  <text x={240} y={124} fontSize={15} fontWeight={700} fill={SHORT} textAnchor="middle">
                    {WORLD_P[9]} 대 {WORLD_F[9]}
                  </text>
                  <text x={240} y={144} fontSize={8} fill={MUTED} textAnchor="middle">
                    한 사람 몫은 {(WORLD_F[9] / WORLD_P[9]).toFixed(3)}
                  </text>
                </g>
              )}

              {/* 범례 */}
              {s <= 2 && (
                <g>
                  {[
                    { color: POP, label: "사람" },
                    { color: FOOD, label: "먹일 수 있는 양" },
                  ].map((row, i) => (
                    <g key={row.label}>
                      <rect x={372} y={42 + i * 18} width={12} height={8} rx={2} fill={row.color} opacity={0.75} />
                      <text x={390} y={50 + i * 18} fontSize={8} fontWeight={700} fill={row.color}>
                        {row.label}
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {s === 2 && (
                <g>
                  <text x={372} y={96} fontSize={8} fontWeight={700} fill={MUTED}>
                    100년 뒤 모자람
                  </text>
                  <text x={372} y={118} fontSize={14} fontWeight={700} fill={SHORT}>
                    {man(SHORTFALL)} 명
                  </text>
                </g>
              )}

              <text x={14} y={186} fontSize={8.5} fontWeight={700} fill={INK}>
                {s === 0
                  ? `처음에는 ${man(START)} 명과 ${man(START)} 명분이 딱 맞는다`
                  : s === 1
                    ? "둘 다 늘지만 늘어나는 방식이 다르다"
                    : s === 2
                      ? `한 사람 몫이 1에서 약 ${(food(last) / people(last)).toFixed(2)}로 줄었다`
                      : "곱하고 더하는 두 방식의 차이가 점점 커진다"}
              </text>
              <text x={14} y={196} fontSize={7.5} fill={MUTED}>
                단위는 100만 명과 100만 명분이다
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-h-[12.25rem] min-[390px]:min-h-[10.5rem] sm:min-h-0">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
