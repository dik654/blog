import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: ZeroShot.tsx — 범주 이름에서 분류기를 만드는 절차 */
const SCENES = ["범주 이름", "문장 틀 적용", "평균과 정규화", "내적으로 예측"] as const;
const NOTES = [
  "분류하려는 범주 목록만 있으면 시작할 수 있다. 학습은 다시 하지 않는다.",
  "범주마다 여러 형태의 문장을 만든다. 학습 캡션과 비슷한 형태일수록 유리하다.",
  "길이를 1로 맞춘 문장 벡터를 범주별로 평균 내고 다시 정규화하면 분류기의 가중치가 된다.",
  "이미지 벡터와의 내적이 가장 큰 범주를 고른다. 온도는 순위를 바꾸지 않는다.",
] as const;

const NAME = "#8b5cf6";
const VEC = "#6366f1";
const PICK = "#10b981";
const MUTED = "#94a3b8";
const LABELS = ["고양이", "강아지", "자전거"];

function CompactZeroShot({ step, scores }: { step: number; scores: readonly number[] }) {
  const max = Math.max(...scores);
  const winner = scores.indexOf(max);
  const header = [
    "분류할 범주 3개",
    "범주마다 문장 틀 3개",
    "문장 벡터 → 범주 벡터",
    "이미지와 범주 벡터의 내적",
  ][step];
  const caption = [
    "목록을 바꿔도 다시 학습하지 않는다.",
    "오른쪽은 세 문장 중 한 예다.",
    "벡터를 평균 내고 다시 정규화한다.",
    `가장 큰 내적은 ${max.toFixed(2)} · ${LABELS[winner]} 선택`,
  ][step];
  return (
    <div className="mx-auto w-full max-w-[296px] text-center text-xs leading-5">
      <p>{header}</p>
      <svg
        viewBox="0 0 236 140"
        className="h-auto w-full"
        role="img"
        aria-label={`${header}. ${LABELS.map((label, i) => step === 3 ? `${label} ${scores[i].toFixed(2)}` : label).join(", ")}`}
        fill="currentColor"
        fontSize={13}
        textAnchor="middle"
      >
        {LABELS.map((label, i) => {
          const y = 26 + i * 44;
          const selected = step === 3 && i === winner;
          const color = selected ? PICK : NAME;
          const left = step === 0 ? 58 : 10;
          return (
            <g key={label}>
              <rect x={left} y={y - 15} width={step === 0 ? 120 : 58} height={30} rx={6} fill={color} fillOpacity={0.1} stroke={color} />
              <text x={step === 0 ? 118 : 39} y={y + 5} fontWeight={600}>{label}</text>
              {(step === 1 || step === 2) && (
                <g>
                  <line x1={68} x2={85} y1={y} y2={y} stroke={MUTED} />
                  {[0, 1, 2].map((k) => (
                    <rect
                      key={k} x={85} y={y - 14 + k * 11} width={step === 1 ? 52 : 42}
                      height={6} rx={2} fill={NAME} fillOpacity={0.23} stroke={NAME}
                    />
                  ))}
                  {step === 1 ? (
                    <text x={187} y={y + 5}>{label} 사진</text>
                  ) : (
                    <g>
                      <path d={`M127 ${y - 11} L152 ${y} L127 ${y + 11} M127 ${y} H174`} stroke={MUTED} fill="none" />
                      <rect x={174} y={y - 13} width={50} height={26} rx={5} fill={VEC} fillOpacity={0.15} stroke={VEC} />
                      <text x={199} y={y + 5} fontWeight={600}>w{i + 1}</text>
                    </g>
                  )}
                </g>
              )}
              {step === 3 && (
                <g>
                  <text x={98} y={y + 5}>v · w{i + 1}</text>
                  <rect x={126} y={y - 8} width={(scores[i] / max) * 58} height={16} fill={selected ? PICK : VEC} fillOpacity={0.55} />
                  <text x={210} y={y + 5} fontWeight={selected ? 700 : 400}>{scores[i].toFixed(2)}</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <p className="font-semibold">{caption}</p>
    </div>
  );
}

export default function ZeroShotViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  const scores = [0.31, 0.22, 0.47];
  return (
    <VizFrame
      eyebrow="zero-shot 분류"
      title="텍스트 인코더가 분류기를 그 자리에서 만든다"
      description="범주 세 개로 줄인 예시다."
      note="점수는 절차를 보여 주기 위한 예시이며 실제 모델 출력이 아니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-text-zero-shot"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="zero-shot 분류기 구성"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-xs font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactZeroShot step={step} scores={scores} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            {LABELS.map((l, i) => (
              <g key={l}>
                <rect x={20} y={44 + i * 42} width={70} height={28} fill={NAME} fillOpacity={0.12} stroke={NAME} strokeWidth={1} />
                <text x={55} y={62 + i * 42} textAnchor="middle" fontSize={9} fontWeight={700} fill={NAME}>
                  {l}
                </text>
                {step >= 1 && (
                  <g>
                    <line x1={90} y1={58 + i * 42} x2={110} y2={58 + i * 42} stroke={MUTED} strokeWidth={1} />
                    {[0, 1, 2].map((k) => (
                      <rect key={k} x={110} y={44 + i * 42 + k * 9} width={92} height={7} fill={NAME} fillOpacity={0.2} stroke={NAME} strokeWidth={0.5} />
                    ))}
                  </g>
                )}
                {step >= 2 && (
                  <g>
                    <line x1={202} y1={58 + i * 42} x2={222} y2={58 + i * 42} stroke={MUTED} strokeWidth={1} />
                    <rect
                      x={222}
                      y={48 + i * 42}
                      width={80}
                      height={20}
                      fill={step >= 3 && i === 2 ? PICK : VEC}
                      fillOpacity={0.25}
                      stroke={step >= 3 && i === 2 ? PICK : VEC}
                      strokeWidth={1}
                    />
                    <text x={262} y={62 + i * 42} textAnchor="middle" fontSize={8} fill={step >= 3 && i === 2 ? PICK : VEC}>
                      w{i + 1}
                    </text>
                  </g>
                )}
                {step >= 3 && (
                  <text x={312} y={62 + i * 42} fontSize={9} fontWeight={i === 2 ? 700 : 400} fill={i === 2 ? PICK : MUTED}>
                    v · w{i + 1} = {scores[i].toFixed(2)}
                  </text>
                )}
              </g>
            ))}
            {step >= 1 && (
              <text x={110} y={38} fontSize={8} fill={NAME}>
                문장 틀 3개
              </text>
            )}
            {step >= 2 && (
              <text x={222} y={38} fontSize={8} fill={VEC}>
                평균 후 정규화
              </text>
            )}
            {step >= 3 && (
              <g>
                <rect x={380} y={44} width={80} height={112} fill="none" stroke={PICK} strokeWidth={1.25} />
                <text x={420} y={92} textAnchor="middle" fontSize={9} fontWeight={700} fill={PICK}>
                  예측
                </text>
                <text x={420} y={110} textAnchor="middle" fontSize={10} fontWeight={700} fill={PICK}>
                  자전거
                </text>
              </g>
            )}
            <text x={20} y={186} fontSize={9} fill={MUTED}>
              범주 목록을 바꾸면 분류기도 바로 바뀐다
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
