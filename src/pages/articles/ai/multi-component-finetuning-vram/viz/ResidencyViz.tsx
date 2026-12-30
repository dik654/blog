import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: Overview.tsx — 추론과 학습의 상주 집합 차이 */
const SCENES = ["추론 순서", "잡음을 걷어 내는 동안", "매 학습 스텝의 계산", "세 부품을 함께 두는 경우"] as const;
const NOTES = [
  "문장 인코더가 조건을 만든다. 잡음 제거기를 여러 번 거친 잠재 표현을 디코더가 이미지로 바꾼다.",
  "문장 임베딩을 보관하고 문장 인코더를 내린다. 잡음 제거기는 이 단계가 끝날 때까지 장치에 둔다.",
  "학습에서는 문장 인코더와 오토인코더가 각각 조건과 잠재 표현을 만든다. 잡음 제거기는 이 조건과 잡음을 섞은 잠재 표현을 받는다.",
  "매 스텝 부품을 내렸다 올리면 전송 비용이 쌓인다. 이 예에서는 학습하지 않는 두 부품까지 장치에 함께 둔다.",
] as const;

const ENC = "#8b5cf6";
const VAE = "#f59e0b";
const DEN = "#6366f1";
const OFF = "#94a3b8";
const WARN = "#ef4444";

const PARTS = [
  { name: "문장 인코더", color: ENC },
  { name: "잡음 제거기", color: DEN },
  { name: "오토인코더", color: VAE },
];

export default function ResidencyViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  const parts = step < 2 ? PARTS : [PARTS[0], PARTS[2], PARTS[1]];
  return (
    <VizFrame
      eyebrow="상주 집합"
      title="같은 부품도 추론과 학습에서는 다르게 놓인다"
      description="부품 세 개짜리 파이프라인을 두 상황에서 비교한다."
      note="전송 시간과 스텝 수는 구성에 따라 달라지며 그림은 구조만 보여 준다."
    >
      <div
        id={scenes.playbackId}
        data-viz-scene="finetuning-residency-viz"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="추론과 학습의 상주 집합 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary sm:h-[min(30rem,calc(100svh-15rem))] sm:min-h-[23rem]"
      >
        <div key={step} data-viz-live-only className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">장면 {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <div className="mt-4 space-y-2 sm:hidden">
            {parts.map((part, index) => {
              const resident = step < 2 ? (step === 0 ? true : index === 1) : true;
              return <div key={part.name} className="flex items-center justify-between border-b border-border py-2 text-sm"><strong>{part.name}</strong><span className={resident ? "text-primary" : "text-muted-foreground"}>{resident ? "장치에 상주" : "필요할 때 올림"}</span></div>;
            })}
            <p className="pt-2 text-xs leading-5 text-muted-foreground">{step >= 2 ? "매 스텝 세 부품을 다시 쓰므로 장치에 함께 둔다." : "추론에서는 잡음을 여러 번 걷어 낸 뒤 이미지를 복원한다."}</p>
          </div>
          <svg viewBox="0 0 480 200" role="img" aria-label={SCENES[step]} className="mt-4 hidden w-full max-w-2xl sm:block">
            <text x={20} y={30} fontSize={9} fontWeight={700} fill={step < 2 ? OFF : WARN}>
              {step < 2 ? "추론" : "학습 (매 스텝)"}
            </text>
            {parts.map((p, i) => {
              const resident = step < 2 ? (step === 0 ? true : i === 1) : true;
              return (
                <g key={p.name}>
                  <rect
                    x={24 + i * 132}
                    y={44}
                    width={112}
                    height={44}
                    fill={resident ? p.color : OFF}
                    fillOpacity={resident ? 0.14 : 0.05}
                    stroke={resident ? p.color : OFF}
                    strokeWidth={resident ? 1.25 : 1}
                    strokeDasharray={resident ? "0" : "4 3"}
                  />
                  <text x={80 + i * 132} y={66} textAnchor="middle" fontSize={9} fontWeight={700} fill={resident ? p.color : OFF}>
                    {p.name}
                  </text>
                  <text x={80 + i * 132} y={80} textAnchor="middle" fontSize={8} fill={resident ? p.color : OFF}>
                    {resident ? "장치에 상주" : "내려둠"}
                  </text>
                  {i < 2 && <line x1={136 + i * 132} y1={66} x2={156 + i * 132} y2={66} stroke={OFF} strokeWidth={1} />}
                </g>
              );
            })}

            {step >= 2 && (
              <g>
                <path d="M 380 88 L 380 112 L 40 112 L 40 88" fill="none" stroke={WARN} strokeWidth={1} strokeDasharray="4 3" />
                <text x={240} y={128} textAnchor="middle" fontSize={9} fontWeight={700} fill={WARN}>
                  세 부품의 계산을 매 스텝 반복
                </text>
              </g>
            )}
            {step === 1 && (
              <text x={24} y={116} fontSize={9} fill={OFF}>
                잡음 제거기를 여러 번 쓰는 동안 다른 두 부품을 내릴 수 있다
              </text>
            )}
            {step === 3 && (
              <g>
                <rect x={24} y={144} width={432} height={30} fill={WARN} fillOpacity={0.06} stroke={WARN} strokeWidth={1.25} />
                <text x={240} y={163} textAnchor="middle" fontSize={9} fontWeight={700} fill={WARN}>
                  학습하지 않는 두 부품도 VRAM을 차지한다
                </text>
              </g>
            )}
          </svg>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <ol className="static-reading-only mt-4 list-decimal space-y-3 pl-5 text-sm leading-6">
          {SCENES.map((label, index) => <li key={label}><strong>{label}</strong><span className="mt-1 block text-muted-foreground">{NOTES[index]}</span></li>)}
        </ol>
      </div>
    </VizFrame>
  );
}
