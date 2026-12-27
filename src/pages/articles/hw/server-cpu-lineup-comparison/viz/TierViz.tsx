import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: ProductTiers.tsx — 제품군별 레인과 채널 수 */
const SCENES = ["레인으로 보면", "채널로 보면", "관리 기능까지"] as const;
const NOTES = [
  "한 소켓의 EPYC와 PRO에 WRX90을 조합한 구성은 PCIe 5.0을 최대 128레인까지 쓴다. Threadripper와 TRX50 조합은 최대 80레인으로 연결할 수 있는 가속기가 줄어든다.",
  "메모리 채널은 각각 12개, 8개, 4개다. 따라서 세 구성은 대역폭과 최대 용량의 상한도 다르다.",
  "사람이 장비 앞에 없어도 관리할 수 있는지, 장비가 이중화를 지원하는지 보드와 섀시에서 확인한다.",
] as const;

const SRV = "#6366f1";
const WS = "#10b981";
const HED = "#f59e0b";
const MUTED = "#94a3b8";

/** 본문 ProductTiers의 플랫폼 수치. 비율은 서버 1소켓(EPYC 9005) 대비다. */
const BASE = { lane: 128, ch: 12 };
const TIERS = [
  { n: "서버", p: "EPYC 9005 1소켓", c: SRV, lane: 128, ch: 12 },
  { n: "워크스테이션", p: "TR PRO 9000 WX + WRX90", c: WS, lane: 128, ch: 8 },
  { n: "고성능 데스크톱", p: "TR 9000 + TRX50", c: HED, lane: 80, ch: 4 },
];

export default function TierViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  const key = (["lane", "ch", "ch"] as const)[step];
  const label = ["PCIe 5.0 레인 (서버 1소켓 대비)", "메모리 채널 (서버 1소켓 대비)", "메모리 채널 (서버 1소켓 대비)"][step];
  const unit = key === "lane" ? "레인" : "채널";
  return (
    <VizFrame
      eyebrow="제품군 경계"
      title="제품군에 따라 레인과 메모리 채널 수가 달라진다"
      description="소켓이 하나인 EPYC 9005를 기준으로 다른 두 구성의 비율을 비교한다."
      note="막대 길이의 기준은 PCIe 5.0의 128레인과 메모리 12채널이다. 코어 수는 제품군끼리 겹쳐 비교에서 뺐다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="제품군 비교 축"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">장면 · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            <text x={24} y={34} fontSize={9} fontWeight={700} fill={MUTED}>
              {label}
            </text>
            {TIERS.map((t, i) => {
              const y = 48 + i * 40;
              const v = t[key] / BASE[key];
              return (
                <g key={t.n}>
                  <text x={24} y={y + 10} fontSize={9} fontWeight={700} fill={t.c}>
                    {t.n}
                  </text>
                  <text x={24} y={y + 21} fontSize={7} fill={MUTED}>
                    {t.p}
                  </text>
                  <rect x={150} y={y} width={v * 240} height={20} fill={t.c} fillOpacity={0.3} stroke={t.c} strokeWidth={1} />
                  <text x={150 + v * 240 + 6} y={y + 15} fontSize={8} fill={t.c}>
                    {t[key]}{unit} · ×{v.toFixed(2)}
                  </text>
                </g>
              );
            })}
            {step === 0 && (
              <text x={24} y={186} fontSize={9} fontWeight={700} fill={HED}>
                80레인으로는 가속기 8장을 제 폭으로 연결하기 어렵다
              </text>
            )}
            {step === 2 && (
              <g>
                <rect x={24} y={170} width={412} height={24} fill={SRV} fillOpacity={0.07} stroke={SRV} strokeWidth={1.25} />
                <text x={230} y={186} textAnchor="middle" fontSize={9} fontWeight={700} fill={SRV}>
                  원격 관리와 이중화, 핫스왑은 실제 장비에서 확인한다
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
