import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: Overview.tsx — 두 인코더가 같은 공간을 공유하는 구조 */
const SCENES = ["두 인코더", "같은 공간으로", "짝은 가깝게", "범주도 문장으로"] as const;
const NOTES = [
  "이미지와 문장이 각각 다른 인코더를 지난다. 아직 두 출력은 서로 다른 공간에 있다.",
  "같은 차원으로 투영하고 정규화해 한 구면 위에 놓는다. 여기까지는 배치가 필요 없다.",
  "학습은 짝인 것끼리 가깝게, 아닌 것끼리 멀게 만든다. 이때 배치 구성이 신호의 일부가 된다.",
  "학습이 끝나면 범주 이름을 문장으로 넣어 분류기를 그 자리에서 만들 수 있다.",
] as const;

const IMG = "#6366f1";
const TXT = "#8b5cf6";
const OK = "#10b981";
const MUTED = "#94a3b8";

function CompactSharedSpace({
  step,
  pairs,
}: {
  step: number;
  pairs: readonly { ix: number; iy: number; tx: number; ty: number }[];
}) {
  const captions = [
    "이미지와 캡션을 따로 변환한다.",
    "투영 후 L2 정규화로 길이를 1로 맞춘다.",
    "서로 짝인 점끼리 선으로 이었다.",
    "범주 벡터가 분류기의 가중치가 된다.",
  ];
  const description = [
    "인코더 두 개가 이미지와 캡션을 각각 벡터로 바꾼다.",
    "원 세 개와 네모 세 개를 같은 구면에 놓았다.",
    "원과 네모가 한 쌍씩 가까워져 세 쌍을 이룬다.",
    "학습을 마친 텍스트 인코더로 세 범주의 벡터를 하나씩 만든다.",
  ][step];
  return (
    <div className="mx-auto w-full max-w-[296px] text-center text-xs leading-5">
      <p>원은 이미지, 네모는 캡션</p>
      <svg
        viewBox="0 0 236 140"
        className="h-auto w-full"
        role="img"
        aria-label={description}
        fill="currentColor"
        fontSize={13}
        textAnchor="middle"
      >
        {step < 3 ? (
          ["이미지 인코더", "텍스트 인코더"].map((label, i) => {
            const y = 42 + i * 56;
            const end = step === 0 ? 136 : 126;
            const color = i === 0 ? IMG : TXT;
            return (
              <g key={label}>
                <rect x={10} y={y - 16} width={90} height={32} rx={6} fill={color} fillOpacity={0.1} stroke={color} />
                <text x={55} y={y + 5} fontWeight={600}>{label}</text>
                <path d={`M100 ${y} H${end} m-5 -4 l5 4 -5 4`} fill="none" stroke="currentColor" />
              </g>
            );
          })
        ) : (
          <g>
            <text x={55} y={24} fontWeight={600}>범주 벡터</text>
            {pairs.map((_, i) => (
              <g key={i}>
                <text x={24} y={52 + i * 30}>w{i + 1}</text>
                <rect x={41} y={39 + i * 30} width={55} height={17} rx={3} fill={OK} fillOpacity={0.2} stroke={OK} />
              </g>
            ))}
          </g>
        )}
        {step >= 1 && <circle cx={172} cy={70} r={54} fill="none" stroke={MUTED} />}
        {pairs.map((p, i) => {
          // 넓은 그림과 같은 세 쌍을 쓰고, 첫 장면에서만 인코더별로 나란히 둔다.
          const tx = step === 0 ? 151 + i * 33 : p.tx - 140;
          const ty = step === 0 ? 98 : p.ty - 26;
          const ix = step === 0 ? tx : step === 1 ? p.ix - 140 : tx - 14;
          const iy = step === 0 ? 42 : step === 1 ? p.iy - 26 : ty - 8;
          return (
            <g key={i}>
              {step >= 2 && <line x1={ix} y1={iy} x2={tx} y2={ty} stroke={OK} strokeWidth={1.25} />}
              <circle cx={ix} cy={iy} r={5.5} fill={IMG} />
              <rect x={tx - 5} y={ty - 5} width={10} height={10} fill={TXT} />
            </g>
          );
        })}
      </svg>
      <p className="font-semibold">{captions[step]}</p>
    </div>
  );
}

export default function SharedSpaceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  const pairs = [
    { ix: 306, iy: 72, tx: 348, ty: 96 },
    { ix: 290, iy: 120, tx: 336, ty: 130 },
    { ix: 336, iy: 60, tx: 300, ty: 96 },
  ];
  return (
    <VizFrame
      eyebrow="공유 공간"
      title="같은 구면 위에 이미지와 문장을 함께 놓는다"
      description="학습이 끝나면 텍스트 인코더가 분류기 생성기가 된다."
      note="좌표는 개념 설명을 위한 배치이며 실제 투영이 아니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-text-shared-space"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="이미지·텍스트 공유 임베딩 공간"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-xs font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactSharedSpace step={step} pairs={pairs} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            <rect x={20} y={46} width={84} height={36} fill={IMG} fillOpacity={0.12} stroke={IMG} strokeWidth={1.25} />
            <text x={62} y={68} textAnchor="middle" fontSize={9} fontWeight={700} fill={IMG}>
              image encoder
            </text>
            <rect x={20} y={110} width={84} height={36} fill={TXT} fillOpacity={0.12} stroke={TXT} strokeWidth={1.25} />
            <text x={62} y={132} textAnchor="middle" fontSize={9} fontWeight={700} fill={TXT}>
              text encoder
            </text>

            {step >= 1 && (
              <g>
                <line x1={104} y1={64} x2={140} y2={90} stroke={MUTED} strokeWidth={1} />
                <line x1={104} y1={128} x2={140} y2={104} stroke={MUTED} strokeWidth={1} />
                <rect x={140} y={78} width={70} height={36} fill="none" stroke={MUTED} strokeWidth={1} />
                <text x={175} y={94} textAnchor="middle" fontSize={9} fill={MUTED}>
                  투영 + L2
                </text>
                <text x={175} y={107} textAnchor="middle" fontSize={8} fill={MUTED}>
                  정규화
                </text>
                <circle cx={312} cy={96} r={62} fill="none" stroke={MUTED} strokeWidth={1} />
              </g>
            )}

            {step >= 1 &&
              pairs.map((p, i) => {
                const close = step >= 2;
                const ix = close ? p.tx - 14 : p.ix;
                const iy = close ? p.ty - 8 : p.iy;
                return (
                  <g key={i}>
                    <circle cx={ix} cy={iy} r={5} fill={IMG} fillOpacity={0.5} stroke={IMG} strokeWidth={1} />
                    <rect x={p.tx - 4} y={p.ty - 4} width={8} height={8} fill={TXT} fillOpacity={0.5} stroke={TXT} strokeWidth={1} />
                    {close && <line x1={ix} y1={iy} x2={p.tx} y2={p.ty} stroke={OK} strokeWidth={1} />}
                  </g>
                );
              })}

            {step >= 3 && (
              <g>
                <rect x={392} y={54} width={72} height={84} fill={OK} fillOpacity={0.08} stroke={OK} strokeWidth={1.25} />
                <text x={428} y={74} textAnchor="middle" fontSize={9} fontWeight={700} fill={OK}>
                  범주 벡터
                </text>
                {[0, 1, 2].map((i) => (
                  <rect key={i} x={402} y={84 + i * 16} width={52} height={11} fill={OK} fillOpacity={0.25} stroke={OK} strokeWidth={0.75} />
                ))}
                <text x={428} y={150} textAnchor="middle" fontSize={8} fill={OK}>
                  선형 분류기와 같은 모양
                </text>
              </g>
            )}
            <text x={20} y={176} fontSize={9} fill={MUTED}>
              {step >= 2 ? "짝인 것은 당기고 아닌 것은 밀어낸다" : "두 출력이 같은 구면 위에 놓여야 비교가 된다"}
            </text>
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
