import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: SoftmaxLoss.tsx — 행 정규화와 대각선 정답 */
const SCENES = ["유사도 행렬", "온도 적용", "행마다 정규화", "대각선이 정답"] as const;
const NOTES = [
  "배치에 이미지와 문장이 N쌍 있으면 N×N 표가 나온다. 대각선이 원래 짝이다.",
  "코사인 값 범위가 좁아 그대로 쓰면 분포가 평평하다. 학습되는 배율을 곱해 차이를 벌린다.",
  "각 로짓에 지수 함수를 적용하고 같은 행의 합으로 나눈다. 한 칸의 확률이 다른 칸에도 달려 있다.",
  "대각선이 정답이다. 이미지로 문장을 찾을 때와 문장으로 이미지를 찾을 때의 교차 엔트로피를 평균한다.",
] as const;

const CELL = "#6366f1";
const DIAG = "#10b981";
const MUTED = "#94a3b8";
const N = 5;
const raw = (i: number, j: number) => (i === j ? 0.62 : 0.12 + ((i * 3 + j * 7) % 5) * 0.05);

function CompactSoftmax({
  step,
  scale,
  value,
}: {
  step: number;
  scale: number;
  value: (i: number, j: number) => number;
}) {
  const indices = Array.from({ length: N }, (_, i) => i);
  const caption = [
    "대각선의 다섯 칸이 원래 짝이다.",
    `${raw(0, 0)} × ${scale} = ${value(0, 0).toFixed(2)}`,
    "반올림 전에는 각 행의 합이 1이다.",
    "정답 열 번호는 0부터 4까지다.",
  ][step];
  return (
    <div className="mx-auto w-full max-w-[296px] text-center text-xs leading-5">
      <p>행은 이미지, 열은 문장</p>
      <svg
        viewBox="0 0 236 140"
        className="h-auto w-full"
        role="img"
        aria-label={`${SCENES[step]}, ${N}행 ${N}열. 첫 이미지와 첫 문장의 값 ${value(0, 0).toFixed(2)}`}
        fill="currentColor"
        fontSize={13}
        textAnchor="middle"
      >
        {indices.map((i) => (
          <g key={i}>
            <text x={43 + i * 41} y={16}>{i}</text>
            <text x={12} y={38 + i * 23}>{i}</text>
            {indices.map((j) => {
              const v = value(i, j);
              const selected = step === 3 && i === j;
              const color = selected ? DIAG : CELL;
              const intensity = step === 1 ? raw(i, j) : v;
              return (
                <g key={j}>
                  <rect
                    x={24 + j * 41} y={23 + i * 23} width={38} height={20} rx={3}
                    fill={color} fillOpacity={0.04 + 0.3 * intensity}
                    stroke={selected ? "currentColor" : color} strokeWidth={selected ? 1.25 : 0.5}
                  />
                  <text x={43 + j * 41} y={38 + i * 23} fontWeight={selected ? 700 : 400}>
                    {v.toFixed(2)}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        {step === 2 && <rect x={21} y={20} width={208} height={25} rx={4} fill="none" stroke="currentColor" />}
      </svg>
      <p className="font-semibold">{caption}</p>
    </div>
  );
}

export default function SoftmaxViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  const t = step >= 1 ? 14 : 1;
  const value = (i: number, j: number) => {
    if (step === 0) return raw(i, j);
    if (step === 1) return t * raw(i, j);
    const row = Array.from({ length: N }, (_, k) => Math.exp(t * raw(i, k)));
    const sum = row.reduce((a, b) => a + b, 0);
    return Math.exp(t * raw(i, j)) / sum;
  };
  return (
    <VizFrame
      eyebrow="정규화 손실"
      title="한 칸의 손실이 같은 행 전체에 묶인다"
      description="이미지와 캡션 5쌍의 값을 소수 둘째 자리까지 반올림했다. 값이 클수록 진하다."
      note="값은 구조를 보여 주기 위한 예시이며 실제 학습 로그가 아니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-text-softmax-loss"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="배치 정규화 대조 손실"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-xs font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactSoftmax step={step} scale={t} value={value} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            <text x={24} y={30} fontSize={9} fill={MUTED}>
              행 = 이미지, 열 = 문장
            </text>
            {Array.from({ length: N }, (_, i) => i).map((i) =>
              Array.from({ length: N }, (_, j) => j).map((j) => {
                const v = value(i, j);
                const shade = step === 1 ? raw(i, j) : v;
                const isDiag = i === j;
                const color = step >= 3 && isDiag ? DIAG : CELL;
                return (
                  <g key={`${i}-${j}`}>
                    <rect
                      x={24 + j * 30}
                      y={40 + i * 30}
                      width={28}
                      height={28}
                      fill={color}
                      fillOpacity={Math.min(0.85, shade * (step >= 2 ? 0.9 : 1.1))}
                      stroke={color}
                      strokeWidth={step >= 3 && isDiag ? 1.25 : 0.5}
                    />
                    <text
                      x={38 + j * 30}
                      y={58 + i * 30}
                      textAnchor="middle"
                      fontSize={7}
                      fill={shade > 0.5 ? "#ffffff" : color}
                    >
                      {v.toFixed(2)}
                    </text>
                  </g>
                );
              }),
            )}
            {step >= 2 && (
              <g>
                {Array.from({ length: N }, (_, i) => i).map((i) => (
                  <text key={i} x={182} y={58 + i * 30} fontSize={8} fill={MUTED}>
                    합 = 1
                  </text>
                ))}
              </g>
            )}
            {step >= 3 && (
              <g>
                <rect x={238} y={60} width={222} height={64} fill="none" stroke={DIAG} strokeWidth={1.25} />
                <text x={349} y={82} textAnchor="middle" fontSize={9} fontWeight={700} fill={DIAG}>
                  labels = arange(N)
                </text>
                <text x={349} y={100} textAnchor="middle" fontSize={9} fill={DIAG}>
                  cross_entropy(logits, labels)
                </text>
                <text x={349} y={116} textAnchor="middle" fontSize={8} fill={MUTED}>
                  두 방향 평균
                </text>
              </g>
            )}
            <text x={24} y={196} fontSize={9} fill={MUTED}>
              {step >= 2 ? "정규화 상수가 배치 구성에 의존한다" : "아직 정규화 전이다"}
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
