import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 같은 원본 분포에 온도, top-k, top-p를 각각 적용한다.
 * 후보를 추린 뒤 남은 확률을 다시 정규화한다. 점선은 제외한 토큰의 원래 확률을 남긴다.
 */
const SCENES = ["T=1인 원본 분포", "T=0.5에서 A에 집중", "T=2에서 고르게 분산", "T=1에서 top-k=2 절단·재정규화", "T=1에서 top-p=0.8 절단·재정규화"] as const;
const CONTROL_LABELS = ["원본", "T=0.5", "T=2", "top-k", "top-p"] as const;

const NOTES = [
  "T=1일 때의 원래 확률은 [0.50, 0.20, 0.15, 0.10, 0.05]다. 각 장면은 앞 장면의 결과가 아니라 이 분포에서 다시 시작한다.",
  "logit을 T=0.5로 나누고 softmax를 적용하면 원래 확률을 p^(1/0.5)=p²로 바꿔 정규화한 값과 같다. [0.769, 0.123, 0.069, 0.031, 0.008]로 A에 더 몰린다.",
  "T=2일 때는 원래 확률을 p^(1/2)=√p로 바꿔 정규화한 값과 같다. [0.340, 0.215, 0.186, 0.152, 0.107]로 다섯 확률이 서로 가까워진다.",
  "앞 장면의 T=2 결과가 아니라 T=1인 원본 분포를 다시 가져온다. Top-k=2를 적용하면 A, B 칸만 남고(점선은 폐기) 합 0.70으로 나눠 0.714, 0.286이 된다. C는 B와 큰 차이가 없어도 버려진다.",
  "같은 T=1 분포에 top-p=0.8을 적용하면 앞 장면에서 점선이던 C 칸이 다시 채워진다. 누적 확률이 0.8에 처음 닿거나 넘는 곳이 C까지 더한 0.85이기 때문이다. A, B, C의 확률을 0.85로 나누면 0.588, 0.235, 0.176이 되며, 반올림한 값이라 더하면 0.999로 보인다. Top-k=2보다 하나 더 남는다.",
] as const;

const MOBILE_NOTES = [
  "각 장면은 이 T=1 확률에서 다시 시작한다.",
  "T=0.5이면 1등 A가 0.769까지 커진다.",
  "T=2이면 다섯 확률의 차이가 줄어든다.",
  "T=1 원본의 A와 B를 합계 0.70으로 나누면 0.714와 0.286이 된다.",
  "같은 T=1 원본에서 top-p=0.8은 누적 0.85인 A·B·C까지 남긴다.",
] as const;

const LABELS = ["A", "B", "C", "D", "E"] as const;
const ORIGINAL = [0.5, 0.2, 0.15, 0.1, 0.05];
const T_SHARP = [0.769, 0.123, 0.069, 0.031, 0.008];
const T_FLAT = [0.34, 0.215, 0.186, 0.152, 0.107];
const TOPK2 = [0.714, 0.286, 0, 0, 0];
const TOPP8 = [0.588, 0.235, 0.176, 0, 0];

const BY_SCENE: readonly (readonly number[])[] = [ORIGINAL, T_SHARP, T_FLAT, TOPK2, TOPP8];
const KEPT_COUNT = [5, 5, 5, 2, 3];
const SUBTITLE = [
  "T=1 · 합 1.00 · 원본",
  "합 1.00 · logit/0.5",
  "합 1.00 · logit/2",
  "T=1 · 합 0.70→1.00 · k=2 고정",
  "T=1 · 합 0.85→1.00 · p=0.8 가변",
];

const BAR_W = 26;
const GAP = 12;
const CHART_H = 96;
const ORIGIN_X = 20;
const ORIGIN_Y = 112;

function Distribution({ scene }: { scene: number }) {
  const values = BY_SCENE[scene];
  const isTruncation = scene >= 3;
  // 원본은 주어진 값이라 소수 둘째 자리, 계산한 값은 반올림해 셋째 자리까지 쓴다.
  const digits = scene === 0 ? 2 : 3;

  return (
    <div className="flex min-w-0 flex-col">
      <p className="text-xs font-bold text-primary">
        장면 {String(scene + 1).padStart(2, "0")}
      </p>
      <h4 className="mt-2 text-base font-bold">{SCENES[scene]}</h4>
      <div className="mt-4 border border-border p-1 sm:p-3">
        <svg
          viewBox={`0 0 ${ORIGIN_X + 5 * (BAR_W + GAP)} 130`}
          className="mx-auto h-auto w-full max-w-[16rem] sm:max-w-[22rem]"
          role="img"
          aria-label={`${SCENES[scene]} 막대 그래프. ${values.map((v, i) => `${LABELS[i]} ${v ? v.toFixed(digits) : `제외, 원래 확률 ${ORIGINAL[i].toFixed(2)}`}`).join(", ")}`}
        >
          <line x1={ORIGIN_X - 4} y1={ORIGIN_Y} x2={ORIGIN_X + 5 * (BAR_W + GAP) - GAP + 4} y2={ORIGIN_Y} strokeWidth={1} className="stroke-border" />
          {values.map((v, i) => {
            const kept = v > 0;
            const barH = v * CHART_H;
            const x = ORIGIN_X + i * (BAR_W + GAP);
            const discardedH = isTruncation && !kept ? ORIGINAL[i] * CHART_H : 0;
            return (
              <g key={LABELS[i]}>
                {isTruncation && !kept && (
                  <rect
                    x={x}
                    y={ORIGIN_Y - discardedH}
                    width={BAR_W}
                    height={discardedH}
                    strokeWidth={1}
                    strokeDasharray="2 3"
                    className="fill-transparent stroke-muted-foreground"
                  />
                )}
                {kept && (
                  <rect
                    x={x}
                    y={ORIGIN_Y - barH}
                    width={BAR_W}
                    height={barH}
                    strokeWidth={1}
                    className={i < KEPT_COUNT[scene] && isTruncation ? "fill-primary/25 stroke-primary" : "fill-muted-foreground/15 stroke-muted-foreground"}
                  />
                )}
                <text x={x + BAR_W / 2} y={ORIGIN_Y + 12} textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
                  {LABELS[i]}
                </text>
                <text
                  x={x + BAR_W / 2}
                  y={kept ? ORIGIN_Y - barH - 4 : ORIGIN_Y - discardedH - 4}
                  textAnchor="middle"
                  className={`font-mono text-[10px] ${kept ? "fill-foreground" : "fill-muted-foreground"}`}
                >
                  {v > 0 ? v.toFixed(digits) : `(${ORIGINAL[i].toFixed(2)})`}
                </text>
              </g>
            );
          })}
        </svg>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm sm:hidden">
          {values.map((v, i) => (
            <li key={LABELS[i]}>
              {LABELS[i]} {v ? v.toFixed(digits) : `제외 (${ORIGINAL[i].toFixed(2)})`}
            </li>
          ))}
        </ul>
        <p className="mt-1 text-center font-mono text-xs text-muted-foreground">{SUBTITLE[scene]}</p>
      </div>
      <p className="mt-3 border-l border-primary/50 pl-3 text-sm leading-6 text-muted-foreground sm:mt-4 sm:pl-4 sm:leading-7">
        <span className="sm:hidden">{MOBILE_NOTES[scene]}</span>
        <span className="hidden sm:inline">{NOTES[scene]}</span>
      </p>
    </div>
  );
}

export default function LlmSamplingStrategiesViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false, scenesStacked: true });

  return (
    <VizFrame
      className="viz-room-for-steps"
      eyebrow="Temperature · top-k · top-p"
      title="같은 분포에 온도, top-k, top-p를 각각 적용한다"
      description="막대 높이는 토큰의 확률이다. 점선은 제외한 토큰의 원래 확률을 나타낸다."
      note="토큰 다섯 개로 줄인 예다. 어휘가 수만 개여도 같은 규칙을 쓴다."
    >
      <div
        id={scenes.playbackId}
        data-viz="llm-sampling-strategies"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="온도, top-k, top-p가 토큰 다섯 개의 확률에 미치는 영향"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((label, index) => <Distribution key={label} scene={index} />)}
        />
        <noscript>
          <ol className="space-y-2 text-sm leading-6">
            {SCENES.map((label, index) => <li key={label}><strong>{label}:</strong> {NOTES[index]}</li>)}
          </ol>
        </noscript>
        <AnimatedSceneControls {...scenes} labels={CONTROL_LABELS} />
      </div>
    </VizFrame>
  );
}
