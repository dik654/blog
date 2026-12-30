import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: SigmoidLoss.tsx — 칸마다 독립인 이진 손실 */
const SCENES = ["부호 라벨", "칸마다 독립 계산", "편향의 역할", "장치별 조각"] as const;
const NOTES = [
  "대각선은 +1, 나머지는 -1이다. 구현은 -ones + 2·eye 한 줄이다.",
  "양성은 로짓이 클수록, 음성은 작을수록 손실이 작아진다. 행의 합으로 나누지 않는다.",
  "한 행에 음성이 N−1개라 초반 기울기가 음성에 쏠린다. 음수 편향은 순서를 유지하며 로짓을 낮춘다.",
  "장치마다 한 번에 한 조각씩 계산한다. 모든 조각의 손실을 더하고 배치 크기로 나누면 된다.",
] as const;

const POS = "#10b981";
const NEG = "#94a3b8";
const BIAS = "#f59e0b";
const DEV = "#6366f1";
const N = 5;

function CompactSigmoid({ step }: { step: number }) {
  const indices = Array.from({ length: N }, (_, i) => i);
  const details = [
    ["양성", `${N}칸`, "음성", `${N * (N - 1)}칸`],
    ["양성", "로짓 ↑", "음성", "로짓 ↓"],
    ["N = 1,024", "한 행", "양성 1개", "음성 1,023개"],
    ["한 조각", "3 × 3", "손실", "9칸의 합"],
  ][step];
  const description = [
    "다섯 쌍의 부호 표에서 대각선 다섯 칸은 양성이고 나머지 스무 칸은 음성이다.",
    "양성은 로짓이 클수록, 음성은 작을수록 손실이 작다.",
    "왼쪽 표는 다섯 쌍이다. 오른쪽의 1,024쌍인 배치에는 한 행에 양성 한 칸과 음성 1,023칸이 있다.",
    "부호 표의 왼쪽 위에서 세 행과 세 열이 만나는 아홉 칸이 한 조각이다.",
  ][step];
  const caption = [
    "대각선만 +1, 나머지는 −1",
    "한 칸의 손실 = −log σ(z · (t · s + b))",
    "음수 편향은 모든 로짓을 낮춘다.",
    "조각마다 구한 손실을 더한다.",
  ][step];
  return (
    <div className="mx-auto w-full max-w-[296px] text-center text-xs leading-5">
      <p>{step === 2 ? "왼쪽은 5쌍, 오른쪽은 1,024쌍" : "이미지 5장 × 문장 5개"}</p>
      <svg
        viewBox="0 0 236 140"
        className="h-auto w-full"
        role="img"
        aria-label={description}
        fill="currentColor"
        fontSize={13}
        textAnchor="middle"
      >
        {indices.map((i) =>
          indices.map((j) => {
            const paired = i === j;
            const emphasis = step === 1 && i === 0 && j < 2;
            const inChunk = step === 3 && i < 3 && j < 3;
            const color = paired ? POS : NEG;
            return (
              <g key={`${i}-${j}`}>
                <rect
                  x={11 + j * 25} y={10 + i * 25} width={23} height={21} rx={3}
                  fill={color} fillOpacity={paired ? 0.26 : 0.1}
                  stroke={emphasis ? "currentColor" : inChunk ? DEV : color}
                  strokeWidth={emphasis || inChunk ? 1.25 : 0.5}
                />
                <text x={22.5 + j * 25} y={25 + i * 25} fontWeight={paired || emphasis ? 700 : 400}>
                  {paired ? "+1" : "−1"}
                </text>
              </g>
            );
          }),
        )}
        {step === 3 && <rect x={8} y={7} width={79} height={77} rx={5} fill="none" stroke={DEV} strokeWidth={1.25} />}
        <line x1={153} x2={220} y1={70} y2={70} stroke={step === 2 ? BIAS : NEG} />
        {details.map((part, i) => (
          <text key={i} x={186} y={[32, 53, 96, 117][i]} fontWeight={i % 2 ? 700 : 400}>
            {part}
          </text>
        ))}
      </svg>
      <p className="font-semibold">{caption}</p>
    </div>
  );
}

export default function SigmoidViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="시그모이드 손실"
      title="행을 묶는 상수가 사라지면 계산이 쪼개진다"
      description="같은 5×5 행렬을 칸 단위 이진 분류로 다시 본다."
      note="장치 배치는 개념도이며 실제 구현의 통신 순서를 그대로 나타내지 않는다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-text-sigmoid-loss"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="쌍 단위 시그모이드 손실"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-xs font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactSigmoid step={step} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            {Array.from({ length: N }, (_, i) => i).map((i) =>
              Array.from({ length: N }, (_, j) => j).map((j) => {
                const isDiag = i === j;
                const inDevice = step >= 3 && i < 3 && j < 3;
                const color = isDiag ? POS : NEG;
                return (
                  <g key={`${i}-${j}`}>
                    <rect
                      x={24 + j * 30}
                      y={38 + i * 30}
                      width={28}
                      height={28}
                      fill={color}
                      fillOpacity={isDiag ? 0.35 : 0.12}
                      stroke={inDevice ? DEV : color}
                      strokeWidth={inDevice ? 1.25 : 0.5}
                    />
                    <text x={38 + j * 30} y={56 + i * 30} textAnchor="middle" fontSize={8} fontWeight={700} fill={color}>
                      {isDiag ? "+1" : "−1"}
                    </text>
                  </g>
                );
              }),
            )}
            <text x={24} y={30} fontSize={9} fill={NEG}>
              부호 라벨 행렬
            </text>

            {step >= 1 && (
              <g>
                <rect x={200} y={40} width={256} height={44} fill="none" stroke={POS} strokeWidth={1.25} />
                <text x={328} y={60} textAnchor="middle" fontSize={9} fontWeight={700} fill={POS}>
                  한 칸의 손실 = −logsigmoid(z · (t·s + b))
                </text>
                <text x={328} y={76} textAnchor="middle" fontSize={8} fill={NEG}>
                  칸마다 독립 · 행 합으로 나누지 않음
                </text>
              </g>
            )}

            {step >= 2 && (
              <g>
                <text x={200} y={104} fontSize={9} fontWeight={700} fill={BIAS}>
                  배치 N=1024일 때 한 행의 구성
                </text>
                <rect x={200} y={112} width={10} height={10} fill={POS} fillOpacity={0.5} stroke={POS} />
                <text x={216} y={121} fontSize={9} fill="currentColor">양성 1개</text>
                <rect x={294} y={112} width={10} height={10} fill={NEG} fillOpacity={0.25} stroke={NEG} />
                <text x={310} y={121} fontSize={9} fill="currentColor">음성 1,023개</text>
                <text x={200} y={140} fontSize={9} fill="currentColor">
                  초기에 음수 편향을 더해 모든 로짓을 낮춘다.
                </text>
              </g>
            )}

            {step >= 3 && (
              <g>
                <rect x={200} y={152} width={256} height={34} fill={DEV} fillOpacity={0.08} stroke={DEV} strokeWidth={1.25} />
                <text x={328} y={173} textAnchor="middle" fontSize={9} fontWeight={700} fill={DEV}>
                  장치는 b×b 조각만 동시에 보유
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
