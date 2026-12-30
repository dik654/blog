import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: Overview.tsx — 사진이 벡터가 되기까지의 세 결정 */
const SCENES = ["원본 사진", "전처리", "토큰 출력", "벡터 하나"] as const;
const NOTES = [
  "해상도와 종횡비가 제각각인 상태다. 텍스트에는 없는 축이다.",
  "고정 크기로 맞추면서 무엇을 버릴지 결정한다. 이 설정이 색인 전체에 일관돼야 한다.",
  "출력에는 요약 토큰, 보조 토큰, 패치 토큰이 이 순서로 놓인다.",
  "무엇을 어떻게 합칠지, 그리고 정규화할지가 마지막 결정이다.",
] as const;

const IMG = "#6366f1";
const PRE = "#f59e0b";
const TOK = "#8b5cf6";
const VEC = "#10b981";
const MUTED = "#94a3b8";

function CompactPipeline({ step }: { step: number }) {
  const captions = ["1,920 × 1,080 화소", "224 × 224 화소", "요약 1 · 보조 4 · 패치 N개", "길이가 1인 벡터"];
  return (
    <div>
      <svg className="mx-auto h-auto w-full max-w-[20rem]" viewBox="0 0 256 76" role="img" aria-label={SCENES[step] + " · " + captions[step]}>
        <rect x={5} y={23} width={48} height={27} fill={IMG} fillOpacity={0.15} stroke={IMG} />
        <circle cx={15} cy={34} r={5} fill={IMG} />
        <path d="M9 46 L27 35 L35 41 L48 31" fill="none" stroke={IMG} />
        {[0, 1, 2].map((i) => (
          <path key={i} d="M55 37 H70 M66 33 L70 37 L66 41" transform={"translate(" + i * 64 + " 0)"} stroke={MUTED} fill="none" opacity={i < step ? 1 : 0.35} />
        ))}
        <g opacity={step >= 1 ? 1 : 0.24}>
          <rect x={75} y={18} width={38} height={38} fill={PRE} fillOpacity={0.15} stroke={PRE} />
          <path d="M78 48 L90 36 L102 44 L110 33" fill="none" stroke={PRE} />
        </g>
        <g opacity={step >= 2 ? 1 : 0.24} fill={TOK}>
          <rect x={139} y={13} width={10} height={9} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={139 + 10 * i} y={26} width={8} height={7} fillOpacity={0.7} />)}
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={139 + (i % 4) * 10} y={37 + Math.floor(i / 4) * 9} width={8} height={7} fillOpacity={0.4} />)}
        </g>
        <g opacity={step >= 3 ? 1 : 0.24}>
          {[12, 27, 44, 22, 32].map((h, i) => <rect key={i} x={204 + i * 9} y={58 - h} width={6} height={h} fill={VEC} />)}
        </g>
      </svg>
      <div className="mx-auto grid max-w-[20rem] grid-cols-4 text-center text-xs">
        {["사진", "전처리", "토큰", "벡터"].map((label, i) => (
          <span key={label} className={step === i ? "font-bold text-primary underline underline-offset-4" : "text-muted-foreground"}>{label}</span>
        ))}
      </div>
      <p className="mt-4 text-center font-bold tabular-nums">{captions[step]}</p>
    </div>
  );
}

export default function PipelineViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="임베딩 파이프라인"
      title="사진에서 검색용 벡터를 뽑는 네 단계"
      description="품질을 가르는 결정은 모델 앞뒤에 있다."
      note="패치 개수는 입력 해상도와 패치 크기로 정해지며 그림에서는 줄여 그렸다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-embedding-pipeline"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="이미지 임베딩 파이프라인"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactPipeline step={step} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            <rect x={20} y={56} width={96} height={54} fill={IMG} fillOpacity={0.12} stroke={IMG} strokeWidth={1.25} />
            <text x={68} y={86} textAnchor="middle" fontSize={9} fontWeight={700} fill={IMG}>
              1920 × 1080
            </text>
            <text x={68} y={126} textAnchor="middle" fontSize={8} fill={MUTED}>
              원본
            </text>

            {step >= 1 && (
              <g>
                <line x1={116} y1={83} x2={140} y2={83} stroke={MUTED} strokeWidth={1} />
                <rect x={140} y={59} width={54} height={48} fill={PRE} fillOpacity={0.14} stroke={PRE} strokeWidth={1.25} />
                <text x={167} y={80} textAnchor="middle" fontSize={9} fontWeight={700} fill={PRE}>
                  224²
                </text>
                <text x={167} y={95} textAnchor="middle" fontSize={8} fill={PRE}>
                  crop·norm
                </text>
                <text x={140} y={126} fontSize={8} fill={PRE}>
                  결정 1
                </text>
              </g>
            )}

            {step >= 2 && (
              <g>
                <line x1={194} y1={83} x2={218} y2={83} stroke={MUTED} strokeWidth={1} />
                <rect x={218} y={50} width={22} height={14} fill={TOK} fillOpacity={0.4} stroke={TOK} strokeWidth={1} />
                <text x={246} y={61} fontSize={8} fill={TOK}>
                  CLS
                </text>
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={218 + i * 14} y={70} width={12} height={12} fill={TOK} fillOpacity={0.2} stroke={TOK} strokeWidth={0.75} />
                ))}
                <text x={280} y={80} fontSize={8} fill={TOK}>
                  register ×4
                </text>
                {Array.from({ length: 12 }, (_, i) => i).map((i) => (
                  <rect key={i} x={218 + (i % 6) * 14} y={90 + Math.floor(i / 6) * 14} width={12} height={12} fill={TOK} fillOpacity={0.12} stroke={TOK} strokeWidth={0.75} />
                ))}
                <text x={308} y={106} fontSize={8} fill={TOK}>
                  patch × N
                </text>
              </g>
            )}

            {step >= 3 && (
              <g>
                <line x1={352} y1={83} x2={376} y2={83} stroke={MUTED} strokeWidth={1} />
                <rect x={376} y={66} width={84} height={34} fill={VEC} fillOpacity={0.15} stroke={VEC} strokeWidth={1.25} />
                <text x={418} y={86} textAnchor="middle" fontSize={9} fontWeight={700} fill={VEC}>
                  v ∈ R^d, |v| = 1
                </text>
                <text x={376} y={126} fontSize={8} fill={VEC}>
                  결정 2·3
                </text>
              </g>
            )}
            <text x={20} y={176} fontSize={9} fill={MUTED}>
              모델을 바꾸지 않아도 이 결정만으로 검색 결과가 달라진다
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
