import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: LaneBudget.tsx — 레인 예산과 나눠 쓰기 */
const SCENES = ["가속기만", "NIC·NVMe 추가", "예산 초과", "스위치로 나누기"] as const;
const NOTES = [
  "가속기 여덟 장에 각각 16레인을 배정하면 총 128레인이다. 이 예에서는 소켓 하나의 레인을 모두 쓴다.",
  "고속 네트워크 카드 두 장과 저장 장치 네 개를 더하면 48레인이 더 필요하다.",
  "176레인이 필요해 128레인으로는 부족하다. 소켓 추가와 레인 공유, 연결 폭 축소를 검토한다.",
  "스위치로 네 장을 묶으면 연결할 수 있다. 네 장이 함께 전송하면 상위 통로를 나눠 쓴다.",
] as const;

const GPU = "#6366f1";
const NIC = "#8b5cf6";
const SSD = "#f59e0b";
const OVER = "#ef4444";
const OKC = "#10b981";
const MUTED = "#94a3b8";

export default function LaneViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  const budget = 128;
  const need = [128, 128 + 32 + 16, 128 + 32 + 16, 128 + 32 + 16][step];
  const px = 400 / 200;
  return (
    <VizFrame
      eyebrow="레인 예산"
      title="GPU 여덟 장을 연결하면 128레인을 다 쓴다"
      description="여기에 네트워크 카드와 저장 장치를 추가한다."
      note="장치당 레인 수와 소켓당 레인 수는 제품마다 다르다. 그림은 한 가지 예다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="PCIe 레인 예산 계산"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">장면 · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            <text x={24} y={34} fontSize={9} fontWeight={700} fill={MUTED}>
              소켓당 예산 {budget}레인
            </text>
            <rect x={24} y={42} width={budget * px} height={22} fill="none" stroke={MUTED} strokeWidth={1.25} />
            <rect x={24} y={72} width={128 * px} height={22} fill={GPU} fillOpacity={0.28} stroke={GPU} strokeWidth={1} />
            <text x={30} y={88} fontSize={8} fontWeight={700} fill="#3730a3">
              가속기 8 × 16 = 128
            </text>
            {step >= 1 && (
              <g>
                <rect x={24 + 128 * px} y={72} width={32 * px} height={22} fill={NIC} fillOpacity={0.28} stroke={NIC} strokeWidth={1} />
                <rect x={24 + 160 * px} y={72} width={16 * px} height={22} fill={SSD} fillOpacity={0.28} stroke={SSD} strokeWidth={1} />
                <text x={24 + 128 * px} y={110} fontSize={8} fill={NIC}>
                  NIC 2 × 16
                </text>
                <text x={24 + 160 * px} y={110} fontSize={8} fill={SSD}>
                  NVMe 4 × 4
                </text>
              </g>
            )}
            {step >= 2 && (
              <g>
                <line x1={24 + budget * px} y1={38} x2={24 + budget * px} y2={100} stroke={OVER} strokeWidth={1.25} strokeDasharray="4 3" />
                <text x={24 + budget * px + 6} y={128} fontSize={9} fontWeight={700} fill={OVER}>
                  초과 {need - budget}레인
                </text>
              </g>
            )}
            {step >= 3 && (
              <g>
                <rect x={24} y={144} width={412} height={40} fill={OKC} fillOpacity={0.07} stroke={OKC} strokeWidth={1.25} />
                <text x={230} y={162} textAnchor="middle" fontSize={9} fontWeight={700} fill={OKC}>
                  스위치 아래 4장을 묶어 16레인 공유
                </text>
                <text x={230} y={176} textAnchor="middle" fontSize={8} fill={OKC}>
                  네 장이 균등하게 나눠 쓰면 장당 4레인 분량이다
                </text>
              </g>
            )}
            <text x={24} y={132} fontSize={9} fill={MUTED}>
              합계 {need}레인 요구
            </text>
          </svg>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
