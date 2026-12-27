import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: Overview.tsx — 가속기 서버에서 CPU가 맡는 역할 */
const SCENES = ["데이터 읽기", "전처리", "장치 연결", "그래서 고르는 기준"] as const;
const NOTES = [
  "CPU가 저장 장치에서 데이터를 읽는다. 속도는 레인 수와 저장 장치 성능에 달렸다.",
  "데이터를 디코딩하고 증강해 가속기에 넘긴다. 메모리 대역폭에 따라 전처리 속도에 한계가 생긴다.",
  "가속기와 네트워크 카드, 저장 장치가 쓸 레인을 제공한다. 레인 수가 연결 가능한 장치 수를 제한한다.",
  "가속기에 데이터를 제때 공급하려면 CPU가 제공하는 레인과 메모리 채널을 살펴야 한다.",
] as const;

const IO = "#6366f1";
const PRE = "#f59e0b";
const LANE = "#10b981";
const MUTED = "#94a3b8";

export default function RoleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="CPU의 역할"
      title="CPU는 가속기에 데이터를 공급한다"
      description="데이터를 읽고 가공한 뒤 보내는 세 단계에서 무엇이 속도를 정하는지 살핀다."
      note="그림은 학습용 서버의 예다. 추론 전용 서버는 CPU에 요구하는 작업량이 다르다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="가속기 서버에서 CPU의 역할"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">장면 · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            {[
              { n: "저장장치", x: 20, c: IO, on: step >= 0 },
              { n: "CPU", x: 150, c: PRE, on: step >= 1 },
              { n: "메모리", x: 150, c: PRE, on: step >= 1, y: 126 },
              { n: "가속기", x: 300, c: LANE, on: step >= 2 },
            ].map((b) => (
              <g key={b.n + b.x + (b.y ?? 0)}>
                <rect
                  x={b.x}
                  y={b.y ?? 56}
                  width={100}
                  height={44}
                  fill={b.c}
                  fillOpacity={b.on ? 0.14 : 0.05}
                  stroke={b.on ? b.c : MUTED}
                  strokeWidth={b.on ? 1.25 : 1}
                />
                <text x={b.x + 50} y={(b.y ?? 56) + 27} textAnchor="middle" fontSize={10} fontWeight={700} fill={b.on ? b.c : MUTED}>
                  {b.n}
                </text>
              </g>
            ))}
            <line x1={120} y1={78} x2={150} y2={78} stroke={step >= 0 ? IO : MUTED} strokeWidth={1} />
            <line x1={200} y1={100} x2={200} y2={126} stroke={step >= 1 ? PRE : MUTED} strokeWidth={1} />
            <line x1={250} y1={78} x2={300} y2={78} stroke={step >= 2 ? LANE : MUTED} strokeWidth={1} />

            <text x={20} y={40} fontSize={9} fill={step === 0 ? IO : MUTED}>
              레인 · 저장장치 성능
            </text>
            <text x={150} y={192} fontSize={9} fill={step === 1 ? PRE : MUTED}>
              메모리 채널 대역폭
            </text>
            <text x={300} y={40} fontSize={9} fill={step >= 2 ? LANE : MUTED}>
              레인 수 = 붙일 수 있는 장치 수
            </text>
            {step === 3 && (
              <g>
                <rect x={20} y={150} width={120} height={30} fill={LANE} fillOpacity={0.1} stroke={LANE} strokeWidth={1.25} />
                <text x={80} y={169} textAnchor="middle" fontSize={9} fontWeight={700} fill={LANE}>
                  레인과 채널로 선택
                </text>
              </g>
            )}
          </svg>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
