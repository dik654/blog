import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: one-number 절. 프로이센 숫자는 Lorenz(1905) 214쪽 표 */
const SCENES = [
  "모두 똑같이 나누면 대각선이 된다",
  "프로이센의 두 해를 같은 축에서 비교한다",
  "대각선과 곡선 사이의 넓이를 잰다",
  "삼각형 넓이로 나눠 한 값으로 요약한다",
] as const;

/** Lorenz 214쪽: 계급별 인원 %와 소득 %를 가난한 쪽부터 쌓은 값 */
const PRUSSIA = {
  1892: {
    people: [70.1, 96.1, 98.6, 99.3, 99.9, 100],
    income: [41.2, 71.2, 79.8, 84.0, 91.4, 100],
  },
  1901: {
    people: [60.5, 95.3, 98.3, 99.1, 99.8, 100],
    income: [31.7, 67.0, 76.3, 80.8, 88.9, 100],
  },
} as const;

/** 대각선과 곡선 사이 넓이를 삼각형 넓이로 나눈 값 — 사다리꼴로 적분합니다 */
const ratio = (people: readonly number[], income: readonly number[]) => {
  let under = 0;
  let px = 0;
  let py = 0;
  for (let i = 0; i < people.length; i += 1) {
    under += ((py + income[i]) / 2) * (people[i] - px);
    px = people[i];
    py = income[i];
  }
  return (5000 - under) / 5000;
};
const R92 = ratio(PRUSSIA[1892].people, PRUSSIA[1892].income);
const R01 = ratio(PRUSSIA[1901].people, PRUSSIA[1901].income);

const EVEN = "#94a3b8";
const Y92 = "#6366f1";
const Y01 = "#ef4444";
const AREA = "#ef4444";
const MUTED = "#94a3b8";
const INK = "#334155";

const X0 = 66;
const X1 = 286;
const Y0 = 158;
const Y1 = 30;
const xOf = (p: number) => X0 + (p / 100) * (X1 - X0);
const yOf = (p: number) => Y0 - (p / 100) * (Y0 - Y1);
const line = (c: { people: readonly number[]; income: readonly number[] }) =>
  [`${xOf(0)},${yOf(0)}`, ...c.people.map((p, i) => `${xOf(p)},${yOf(c.income[i])}`)].join(" ");

export default function BowAndAreaViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5000);
  const s = scenes.active;

  const NOTES = [
    `모두가 똑같이 받으면 하위 10%가 전체의 10%를, 하위 50%가 50%를 받는다. 점은 모두 대각선 위에 놓인다. 다르게 나눠도 시작점과 끝점은 이 직선과 같다.`,
    `로렌츠가 그린 자료다. 1892년에는 하위 ${PRUSSIA[1892].people[0]}%가 전체 소득의 ${PRUSSIA[1892].income[0]}%를, 1901년에는 하위 ${PRUSSIA[1901].people[0]}%가 ${PRUSSIA[1901].income[0]}%를 받았다. 두 해의 구간 경계가 다르다. 같은 인구 비율에서 보면 대체로 1901년 선이 더 낮다.`,
    `대각선과 곡선 사이가 넓을수록 소득이 더 쏠렸다. 로렌츠의 비유로는 활이 더 많이 휜 셈이다. 다만 넓이 자체는 그림 크기에 따라 달라져 그대로 비교하기 어렵다.`,
    `대각선과 곡선 사이의 넓이를 대각선 아래 삼각형 전체의 넓이로 나눈다. 똑같이 나누면 0이고, 한 사람이 다 가지면 인구가 클수록 1에 가까워진다. 프로이센은 ${R92.toFixed(3)}에서 ${R01.toFixed(3)}로 커졌다. 이 나눗셈은 로렌츠의 글에는 없다. 여기서 그의 곡선을 바탕으로 계산했다.`,
  ] as const;

  const cur = s === 0 ? null : PRUSSIA[1901];

  return (
    <VizFrame
      eyebrow="한 숫자로 줄이기"
      title="대각선과 곡선 사이의 넓이를 삼각형 넓이로 나눈다"
      description="똑같이 나누면 0이다. 한 사람이 다 가질 때는 인구가 클수록 1에 가깝다. 이 비율로 나라나 시점이 다른 두 분배를 견줄 수 있다."
      note="로렌츠(1905)의 214쪽 표에서 프로이센의 소득을 적은 순으로 더했다. 넓이 비는 이 글에서 그 곡선으로 계산했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="대각선과 곡선 사이 넓이로 쏠린 정도를 한 숫자로 만드는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col [&_[data-viz-mobile-controls]>p]:min-h-[3rem] overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold min-h-[3rem] sm:min-h-0">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              {/* 휜 넓이 */}
              {s >= 2 && cur && (
                <polygon
                  points={`${xOf(0)},${yOf(0)} ${xOf(100)},${yOf(100)} ${[...cur.people]
                    .map((p, i) => `${xOf(p)},${yOf(cur.income[i])}`)
                    .reverse()
                    .join(" ")}`}
                  fill={AREA}
                  opacity={0.18}
                />
              )}

              <line x1={X0} y1={Y0} x2={X1 + 8} y2={Y0} stroke={MUTED} strokeWidth={0.75} />
              <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 6} stroke={MUTED} strokeWidth={0.75} />
              <text x={X0 - 6} y={Y1 - 10} fontSize={8} fontWeight={700} fill={MUTED}>
                소득의 누적 %
              </text>
              <text x={(X0 + X1) / 2} y={Y0 + 27} fontSize={8} fontWeight={700} fill={MUTED} textAnchor="middle">
                사람의 누적 %
              </text>
              {[0, 50, 100].map((p) => (
                <text key={p} x={xOf(p)} y={Y0 + 13} fontSize={7.5} fill={MUTED} textAnchor="middle">
                  {p}
                </text>
              ))}

              <line x1={xOf(0)} y1={yOf(0)} x2={xOf(100)} y2={yOf(100)} stroke={EVEN} strokeWidth={1.25} strokeDasharray="4 3" />

              {s === 0 &&
                [10, 30, 50, 70, 90].map((p) => (
                  <g key={p}>
                    <circle cx={xOf(p)} cy={yOf(p)} r={2.5} fill={EVEN} />
                    <text x={xOf(p) + 5} y={yOf(p) - 4} fontSize={7.5} fill={MUTED}>
                      {p}·{p}
                    </text>
                  </g>
                ))}

              {s >= 1 && (
                <g>
                  <polyline points={line(PRUSSIA[1892])} fill="none" stroke={Y92} strokeWidth={1.25} />
                  <polyline points={line(PRUSSIA[1901])} fill="none" stroke={Y01} strokeWidth={1.25} />
                </g>
              )}

              {/* 범례 */}
              <g>
                {[
                  { on: true, color: EVEN, label: "똑같이 나눈 경우", dash: true },
                  { on: s >= 1, color: Y92, label: "프로이센 1892", dash: false },
                  { on: s >= 1, color: Y01, label: "프로이센 1901", dash: false },
                ].map((row, i) =>
                  row.on ? (
                    <g key={row.label}>
                      <line x1={316} y1={46 + i * 18} x2={338} y2={46 + i * 18} stroke={row.color} strokeWidth={1.25} strokeDasharray={row.dash ? "4 3" : undefined} />
                      <text x={344} y={49 + i * 18} fontSize={8} fontWeight={700} fill={row.color}>
                        {row.label}
                      </text>
                    </g>
                  ) : null,
                )}
              </g>

              {s === 3 && (
                <g>
                  <text x={316} y={116} fontSize={8} fontWeight={700} fill={MUTED}>
                    넓이 ÷ 삼각형
                  </text>
                  <text x={316} y={136} fontSize={12} fontWeight={700} fill={Y92}>
                    1892 · {R92.toFixed(3)}
                  </text>
                  <text x={316} y={154} fontSize={12} fontWeight={700} fill={Y01}>
                    1901 · {R01.toFixed(3)}
                  </text>
                </g>
              )}

              <text x={14} y={190} fontSize={8.5} fontWeight={700} fill={INK}>
                {s === 0
                  ? "하위 50%가 소득의 50%를 받으면 대각선 위에 놓인다"
                  : s === 1
                    ? `1892년 하위 ${PRUSSIA[1892].people[0]}%는 ${PRUSSIA[1892].income[0]}%, 1901년 하위 ${PRUSSIA[1901].people[0]}%는 ${PRUSSIA[1901].income[0]}%를 받았다`
                    : s === 2
                      ? "그림 크기에 따라 넓이도 달라진다"
                      : `${R92.toFixed(3)} → ${R01.toFixed(3)} · 0이면 똑같이 나눈 경우다`}
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-h-[14rem] min-[390px]:min-h-[10.5rem] sm:min-h-0">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
