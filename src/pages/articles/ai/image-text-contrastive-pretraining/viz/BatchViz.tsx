import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: BatchAndNegatives.tsx — 배치 크기와 비용·이득 */
const SCENES = ["작은 배치", "큰 배치", "포화", "가짜 음성"] as const;
const NOTES = [
  "음성이 적어 신호가 약하다. 정규화 없는 손실은 이 구간에서 상대적으로 잘 동작한다고 보고됐다.",
  "음성이 늘어 신호가 세진다. 대신 유사도 행렬과 통신 요구가 함께 커진다.",
  "원 논문은 배치를 백만까지 올려도 이득이 빠르게 줄고 3만 규모면 충분하다고 보고했다.",
  "배치가 커질수록 같은 내용의 다른 쌍이 함께 들어와 서로를 밀어내는 일이 늘어난다.",
] as const;

const GAIN = "#10b981";
const COST = "#f59e0b";
const BAD = "#ef4444";
const MUTED = "#94a3b8";

const POINTS = [
  { n: "1k", gain: 30, cost: 8 },
  { n: "4k", gain: 52, cost: 18 },
  { n: "16k", gain: 68, cost: 44 },
  { n: "32k", gain: 74, cost: 72 },
  { n: "256k", gain: 78, cost: 118 },
  { n: "1M", gain: 79, cost: 150 },
];

// 두 막대를 같은 비율로 그려 256k와 1M의 비용 차이도 남긴다.
const MAX_BAR = Math.max(...POINTS.flatMap(({ gain, cost }) => [gain, cost]));
const barHeight = (value: number, height: number) => (value / MAX_BAR) * height;

function CompactBatch({ step, visible }: { step: number; visible: number }) {
  const caption = [
    "양성 한 쌍마다 음성은 N−1개다.",
    "비교할 쌍과 통신량이 함께 늘어난다.",
    "32k부터 이득은 조금만 늘어난다.",
    "같은 상품도 다른 쌍이면 음성이 된다.",
  ][step];
  const points = POINTS.slice(0, visible);
  const sizes = points.map((p) => p.n).join(", ");
  return (
    <div className="mx-auto w-full max-w-[296px] text-center text-xs leading-5">
      <p>왼쪽은 이득, 오른쪽은 비용</p>
      <svg
        viewBox="0 0 236 140"
        className="h-auto w-full"
        role="img"
        aria-label={`배치 크기 ${sizes}에서 학습 신호의 이득과 메모리·통신 비용을 비교한다.`}
        fill="currentColor"
        fontSize={13}
        textAnchor="middle"
      >
        <line x1={10} y1={110} x2={226} y2={110} stroke={MUTED} />
        {points.map(({ n, gain, cost }, i) => {
          const x = 28 + i * 36;
          const a = barHeight(gain, 100);
          const b = barHeight(cost, 100);
          return (
            <g key={n}>
              <rect x={x - 12} y={110 - a} width={11} height={a} fill={GAIN} fillOpacity={0.68} stroke={GAIN} />
              <rect x={x + 1} y={110 - b} width={11} height={b} fill={COST} fillOpacity={0.15} stroke={COST} />
              <text x={x} y={130}>{n}</text>
            </g>
          );
        })}
        {step === 0 && (
          <g>
            <text x={152} y={42}>배치 N쌍</text>
            <text x={152} y={65} fontWeight={600}>한 행에 양성 1개</text>
          </g>
        )}
        {step === 1 && (
          <g>
            <text x={181} y={34}>유사도 표</text>
            <text x={181} y={55} fontWeight={600}>N × N</text>
          </g>
        )}
        {step === 2 && (
          <polyline
            points={points.slice(3).map((p, i) => `${129.5 + i * 36},${110 - barHeight(p.gain, 100)}`).join(" ")}
            fill="none" stroke="currentColor" strokeDasharray="3 2"
          />
        )}
        {step === 3 && (
          <g>
            <text x={74} y={20} fontWeight={600}>같은 상품의 사진</text>
            <rect x={11} y={28} width={46} height={23} rx={4} fill={BAD} fillOpacity={0.08} stroke={BAD} />
            <rect x={91} y={28} width={46} height={23} rx={4} fill={BAD} fillOpacity={0.08} stroke={BAD} />
            <text x={34} y={44}>사진 A</text>
            <text x={114} y={44}>사진 B</text>
            <path d="M60 40 H88 M66 35 L60 40 L66 45 M82 35 L88 40 L82 45" fill="none" stroke={BAD} />
          </g>
        )}
      </svg>
      <p className="font-semibold">{caption}</p>
    </div>
  );
}

export default function BatchViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  const visible = step === 0 ? 2 : step === 1 ? 4 : POINTS.length;
  return (
    <VizFrame
      eyebrow="배치 크기"
      title="이득은 포화하고 비용은 계속 오른다"
      description="가로축은 배치 크기, 두 막대는 학습 신호의 이득과 자원 비용의 개념적 추세다."
      note="막대 값은 추세를 보여 주기 위한 예시이며 특정 실험의 측정값이 아니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-text-batch-negatives"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="배치 크기와 이득·비용"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-xs font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactBatch step={step} visible={visible} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            <line x1={40} y1={150} x2={456} y2={150} stroke={MUTED} strokeWidth={1} />
            {POINTS.slice(0, visible).map((p, i) => (
              <g key={p.n}>
                <rect x={52 + i * 68} y={150 - barHeight(p.gain, 110)} width={24} height={barHeight(p.gain, 110)} fill={GAIN} fillOpacity={0.3} stroke={GAIN} strokeWidth={1} />
                <rect x={78 + i * 68} y={150 - barHeight(p.cost, 110)} width={24} height={barHeight(p.cost, 110)} fill={COST} fillOpacity={0.25} stroke={COST} strokeWidth={1} />
                <text x={77 + i * 68} y={164} textAnchor="middle" fontSize={9} fill={MUTED}>
                  {p.n}
                </text>
              </g>
            ))}
            <rect x={40} y={28} width={10} height={10} fill={GAIN} fillOpacity={0.3} stroke={GAIN} strokeWidth={1} />
            <text x={56} y={37} fontSize={9} fill={GAIN}>
              학습 신호 이득
            </text>
            <rect x={150} y={28} width={10} height={10} fill={COST} fillOpacity={0.25} stroke={COST} strokeWidth={1} />
            <text x={166} y={37} fontSize={9} fill={COST}>
              메모리·통신 비용
            </text>

            {step === 2 && (
              <g>
                <polyline
                  points={POINTS.slice(3).map((p, i) => `${268 + i * 68},${150 - barHeight(p.gain, 110)}`).join(" ")}
                  fill="none" stroke="currentColor" strokeDasharray="4 3"
                />
                <text x={360} y={25} textAnchor="middle" fontSize={9} fontWeight={700} fill="currentColor">
                  32k부터 이득은 조금만 늘어난다
                </text>
              </g>
            )}
            {step === 3 && (
              <g>
                <rect x={40} y={176} width={416} height={20} fill={BAD} fillOpacity={0.06} stroke={BAD} strokeWidth={1} />
                <text x={248} y={190} textAnchor="middle" fontSize={9} fontWeight={700} fill={BAD}>
                  같은 내용의 다른 쌍이 음성으로 섞여 서로를 밀어낸다
                </text>
              </g>
            )}
          </svg>
          </WideSvgViewport>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} active={step} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
