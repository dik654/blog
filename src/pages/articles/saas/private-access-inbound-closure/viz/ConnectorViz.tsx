import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: OutboundConnector.tsx — 통로 수립, 요청 흐름, 중복, 신뢰 지점 이동 */
const SCENES = ["통로 수립", "요청이 흐르는 길", "커넥터 중복", "신뢰 지점의 이동"] as const;
const NOTES = [
  "커넥터는 시작하자마자 바깥 중계망에 연결한다. 들어오는 규칙은 하나도 추가하지 않는다.",
  "사용자 요청이 중계망에 닿으면 중계망은 이미 맺은 통로로 그 요청을 안쪽에 전달한다.",
  "한 통로에 여러 커넥터를 두고 각자 가까운 지점에 붙이면 하나가 멈춰도 나머지가 받는다.",
  "방화벽 규칙을 없앤 뒤에는 커넥터와 그 자격 증명을 신뢰해야 한다.",
] as const;

const TUNNEL = "#8b5cf6";
const FLOW = "#6366f1";
const OK = "#10b981";
const RISK = "#ef4444";
const MUTED = "#94a3b8";

export default function ConnectorViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="구현 1"
      title="먼저 나가서 연결하면 들어오는 규칙이 필요 없다"
      description="어떻게 통로를 만들며 그 대가로 무엇을 관리해야 할까?"
      note="커넥터 수와 배치는 예시다. 다시 연결하는 방식은 제품마다 다르다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="역방향 커넥터의 동작"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            {step <= 2 && (
              <g>
                <rect x={24} y={52} width={78} height={30} fill={MUTED} fillOpacity={0.08} stroke={MUTED} strokeWidth={1} />
                <text x={63} y={71} textAnchor="middle" fontSize={9} fill={MUTED}>
                  사용자
                </text>
                <rect x={160} y={52} width={96} height={30} fill={FLOW} fillOpacity={0.12} stroke={FLOW} strokeWidth={1.25} />
                <text x={208} y={71} textAnchor="middle" fontSize={9} fontWeight={700} fill={FLOW}>
                  중계망
                </text>
                <rect x={306} y={36} width={150} height={{ 0: 62, 1: 62, 2: 106 }[step]} fill={MUTED} fillOpacity={0.04} stroke={MUTED} strokeWidth={1} strokeDasharray="4 3" />
                <text x={381} y={30} textAnchor="middle" fontSize={9} fill={MUTED}>
                  안쪽 네트워크 · 방화벽 안
                </text>
                {(step === 2 ? [0, 1] : [0]).map((k) => (
                  <g key={k}>
                    <rect x={320} y={48 + k * 44} width={122} height={30} fill={TUNNEL} fillOpacity={0.14} stroke={TUNNEL} strokeWidth={1.25} />
                    <text x={381} y={67 + k * 44} textAnchor="middle" fontSize={9} fontWeight={700} fill={TUNNEL}>
                      커넥터 {k + 1}
                    </text>
                    <line x1={320} y1={63 + k * 44} x2={256} y2={67} stroke={TUNNEL} strokeWidth={1.25} />
                    <polygon points={`264,63 256,67 264,71`} fill={TUNNEL} />
                  </g>
                ))}
                {step === 0 && (
                  <g>
                    <text x={264} y={44} fontSize={8} fontWeight={700} fill={TUNNEL}>
                      안에서 바깥으로 먼저
                    </text>
                    <text x={24} y={126} fontSize={8} fill={OK}>
                      방화벽에 추가되는 들어오는 규칙: 0개
                    </text>
                    <text x={24} y={144} fontSize={8} fill={MUTED}>
                      대부분의 방화벽이 나가는 연결을 기본으로 허용하므로 따로 설정하지 않아도 된다.
                    </text>
                  </g>
                )}
                {step === 1 && (
                  <g>
                    <line x1={102} y1={67} x2={160} y2={67} stroke={FLOW} strokeWidth={1.25} />
                    <polygon points="152,63 160,67 152,71" fill={FLOW} />
                    <text x={106} y={58} fontSize={8} fontWeight={700} fill={FLOW}>
                      요청
                    </text>
                    <text x={264} y={90} fontSize={8} fill={FLOW}>
                      이미 맺어 둔 통로로 밀어 넣음
                    </text>
                    <text x={24} y={126} fontSize={8} fill={MUTED}>
                      응답도 같은 통로로 돌아온다. 안쪽에는 여전히 외부 연결을 받을 포트가 없다.
                    </text>
                  </g>
                )}
                {step === 2 && (
                  <g>
                    <text x={264} y={44} fontSize={8} fontWeight={700} fill={OK}>
                      각자 가까운 지점에
                    </text>
                    <text x={24} y={166} fontSize={8} fill={OK}>
                      커넥터 하나가 멈추거나 한 지점에 문제가 생겨도 나머지가 트래픽을 받는다.
                    </text>
                    <text x={24} y={184} fontSize={8} fill={RISK}>
                      중복이 없으면 통로 자체가 단일 장애 지점이 된다.
                    </text>
                  </g>
                )}
              </g>
            )}
            {step === 3 && (
              <g>
                <text x={24} y={26} fontSize={9} fill={MUTED}>
                  없어진 것과 새로 생긴 것
                </text>
                <rect x={24} y={44} width={200} height={54} fill={OK} fillOpacity={0.1} stroke={OK} strokeWidth={1.25} />
                <text x={124} y={64} textAnchor="middle" fontSize={9} fontWeight={700} fill={OK}>
                  사라진 것
                </text>
                <text x={124} y={80} textAnchor="middle" fontSize={8} fill={OK}>
                  인터넷에서 직접 두드릴 표면
                </text>
                <rect x={256} y={44} width={200} height={54} fill={RISK} fillOpacity={0.1} stroke={RISK} strokeWidth={1.25} />
                <text x={356} y={64} textAnchor="middle" fontSize={9} fontWeight={700} fill={RISK}>
                  새로 생긴 것
                </text>
                <text x={356} y={80} textAnchor="middle" fontSize={8} fill={RISK}>
                  커넥터와 그 자격 증명
                </text>
                <text x={24} y={128} fontSize={8} fill={MUTED}>
                  어느 계정으로 실행할까? 자격 증명은 어디에 두고 언제 바꿀까?
                </text>
                <text x={24} y={146} fontSize={8} fontWeight={700} fill={RISK}>
                  통로가 닿는 안쪽 대상이 무엇으로 제한되는가
                </text>
                <text x={24} y={170} fontSize={8} fill={MUTED}>
                  마지막 항목을 빼면 앞 절처럼 네트워크 전체를 허용하는 방식과 같아진다.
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
