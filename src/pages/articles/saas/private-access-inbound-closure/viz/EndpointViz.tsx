import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: PrivateEndpoint.tsx — 인터페이스 생성, 주소 겹침, 단방향, 승인과 정책 */
const SCENES = ["두 네트워크를 붙이면", "인터페이스만 만들면", "단방향", "승인과 정책"] as const;
const NOTES = [
  "대역이 겹치면 붙일 수 없다. 일단 붙이면 양쪽이 서로의 주소로 오갈 수 있다.",
  "소비자 서브넷 안에 그 서비스만 대신할 인터페이스를 두고 소비자 대역의 사설 주소를 붙인다.",
  "소비자가 서비스에 닿을 뿐 제공자가 소비자 안을 들여다볼 수는 없다.",
  "소비자가 요청하면 제공자가 승인한다. 인터페이스 정책으로 허용 범위를 한 번 더 좁힌다.",
] as const;

const PEER = "#ef4444";
const CONSUMER = "#6366f1";
const PROVIDER = "#10b981";
const POLICY = "#f59e0b";
const MUTED = "#94a3b8";

export default function EndpointViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="구현 2"
      title="네트워크 전체를 잇지 않고 인터페이스 하나만 연결한다"
      description="두 네트워크를 붙이는 방식과 어떻게 다른지 네 장면으로 비교한다."
      note="주소 대역은 설명용 예시다. 실제 구성은 계정과 리전마다 다르다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="사설 엔드포인트의 구조"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            <rect x={24} y={40} width={190} height={84} fill={CONSUMER} fillOpacity={0.05} stroke={CONSUMER} strokeWidth={1} strokeDasharray="4 3" />
            <text x={119} y={34} textAnchor="middle" fontSize={9} fontWeight={700} fill={CONSUMER}>
              소비자 네트워크 · 10.0.0.0/16
            </text>
            <rect x={266} y={40} width={190} height={84} fill={PROVIDER} fillOpacity={0.05} stroke={PROVIDER} strokeWidth={1} strokeDasharray="4 3" />
            <text x={361} y={34} textAnchor="middle" fontSize={9} fontWeight={700} fill={PROVIDER}>
              제공자 네트워크 · 10.0.0.0/16
            </text>
            <rect x={40} y={56} width={90} height={28} fill={CONSUMER} fillOpacity={0.12} stroke={CONSUMER} strokeWidth={1} />
            <text x={85} y={74} textAnchor="middle" fontSize={8} fill={CONSUMER}>
              클라이언트
            </text>
            <rect x={350} y={56} width={90} height={28} fill={PROVIDER} fillOpacity={0.12} stroke={PROVIDER} strokeWidth={1} />
            <text x={395} y={74} textAnchor="middle" fontSize={8} fill={PROVIDER}>
              대상 서비스
            </text>

            {step === 0 && (
              <g>
                <line x1={214} y1={82} x2={266} y2={82} stroke={PEER} strokeWidth={1.25} />
                <line x1={228} y1={74} x2={252} y2={90} stroke={PEER} strokeWidth={1.25} />
                <line x1={252} y1={74} x2={228} y2={90} stroke={PEER} strokeWidth={1.25} />
                <text x={240} y={110} textAnchor="middle" fontSize={8} fontWeight={700} fill={PEER}>
                  대역이 같아 붙일 수 없음
                </text>
                <text x={24} y={160} fontSize={8} fill={PEER}>
                  붙일 수 있어도 경로가 양방향으로 생겨 제공자 쪽에서도 소비자 안이 보인다.
                </text>
              </g>
            )}
            {step >= 1 && (
              <g>
                <rect x={140} y={86} width={66} height={30} fill={PROVIDER} fillOpacity={0.16} stroke={PROVIDER} strokeWidth={1.25} />
                <text x={173} y={100} textAnchor="middle" fontSize={8} fontWeight={700} fill={PROVIDER}>
                  인터페이스
                </text>
                <text x={173} y={111} textAnchor="middle" fontSize={7} fill={PROVIDER}>
                  10.0.3.14
                </text>
                <line x1={130} y1={70} x2={173} y2={86} stroke={CONSUMER} strokeWidth={1.25} />
                <path d="M 206 96 L 266 82 L 350 70" fill="none" stroke={PROVIDER} strokeWidth={1.25} strokeDasharray="4 3" />
                {step <= 2 && (
                  <text x={236} y={140} textAnchor="middle" fontSize={8} fill={PROVIDER}>
                    제공자 내부망 · 인터넷 경유 없음
                  </text>
                )}
              </g>
            )}
            {step === 1 && (
              <text x={24} y={162} fontSize={8} fill={MUTED}>
                소비자 대역에서 주소를 뽑으니 상대 네트워크의 주소 체계까지 알 필요는 없다.
              </text>
            )}
            {step === 2 && (
              <g>
                <path d="M 350 100 L 266 100" fill="none" stroke={PEER} strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
                <line x1={296} y1={92} x2={312} y2={108} stroke={PEER} strokeWidth={1.25} />
                <line x1={312} y1={92} x2={296} y2={108} stroke={PEER} strokeWidth={1.25} />
                <text x={24} y={162} fontSize={8} fontWeight={700} fill={PROVIDER}>
                  소비자에서 서비스로만 닿는다.
                </text>
                <text x={24} y={180} fontSize={8} fill={MUTED}>
                  제공자가 소비자 네트워크 안을 살필 경로는 생기지 않는다.
                </text>
              </g>
            )}
            {step === 3 && (
              <g>
                <rect x={24} y={148} width={130} height={26} fill={CONSUMER} fillOpacity={0.12} stroke={CONSUMER} strokeWidth={1} />
                <text x={89} y={165} textAnchor="middle" fontSize={8} fontWeight={700} fill={CONSUMER}>
                  소비자가 연결 요청
                </text>
                <line x1={154} y1={161} x2={180} y2={161} stroke={MUTED} strokeWidth={1} />
                <rect x={180} y={148} width={130} height={26} fill={PROVIDER} fillOpacity={0.12} stroke={PROVIDER} strokeWidth={1} />
                <text x={245} y={165} textAnchor="middle" fontSize={8} fontWeight={700} fill={PROVIDER}>
                  제공자가 수락·거절
                </text>
                <line x1={310} y1={161} x2={336} y2={161} stroke={MUTED} strokeWidth={1} />
                <rect x={336} y={148} width={120} height={26} fill={POLICY} fillOpacity={0.12} stroke={POLICY} strokeWidth={1} />
                <text x={396} y={165} textAnchor="middle" fontSize={8} fontWeight={700} fill={POLICY}>
                  정책으로 범위 제한
                </text>
                <text x={24} y={192} fontSize={8} fill={MUTED}>
                  앞에서는 붙어도 되는지, 뒤에서는 붙은 뒤 무엇을 허용할지 정한다.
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
