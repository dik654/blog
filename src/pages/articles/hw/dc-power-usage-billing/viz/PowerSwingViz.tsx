import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: operations 절. 동기 학습의 계산·통신 반복이 만드는 전력 출렁임과 대응책.
 * 막대 모양은 단순화한 것(가정)이고, 장면의 수치는 출처 값이다:
 * 0.2~3Hz·수십 MW(Choukse 외), 2.4MW 발전기 전압 ±10%·주파수 −10% → 평활 20%로 ±0.5%·−4%(Vertiv 공동 백서),
 * 최저 전력 하한 90% → 에너지 +10.5%(시뮬레이션), GB200 1200→1000W → GPU당 −5%·클러스터 +9%(Meta).
 */
const RAW = [100, 100, 100, 100, 32, 30, 100, 100, 100, 100, 30, 32, 100, 100, 100, 100, 31, 30, 100, 100, 100, 100, 30, 31] as const;
const AVERAGE = Math.round(RAW.reduce((a, b) => a + b, 0) / RAW.length);

type Scene = {
  label: string;
  bars: readonly number[];
  faded?: boolean;
  line?: number;
  metric: string;
  cost: string;
  warn?: boolean;
};

const SCENES: readonly Scene[] = [
  {
    label: "같은 박자의 출렁임",
    bars: RAW,
    metric: "센터 전체로 수십 MW · 0.2~3Hz",
    cost: "송전선 공진(1Hz 미만), 발전기 간 진동(1~2.5Hz) 대역과 겹침",
    warn: true,
  },
  {
    label: "계량기가 보는 것",
    bars: RAW,
    faded: true,
    line: AVERAGE,
    metric: "15분 평균은 평평한 선 하나",
    cost: "청구서에는 출렁임이 거의 남지 않음",
  },
  {
    label: "발전기 혼자 받을 때",
    bars: RAW,
    metric: "2.4MW 발전기 전압 약 ±10% · 주파수 약 −10%",
    cost: "UPS 기본 설정에서는 배터리가 개입하지 않음(벤더 시험)",
    warn: true,
  },
  {
    label: "배터리로 피크 깎기",
    bars: RAW.map((v) => Math.min(v, 80)),
    metric: "전압 ±0.5% · 주파수 −4%",
    cost: "피크를 최대 20% 깎음. AI 부하가 약 75%를 넘으면 바이패스 복귀 불가",
  },
  {
    label: "골을 일부러 채우기",
    bars: RAW.map((v) => Math.max(v, 90)),
    metric: "출렁임 폭이 10% 안으로",
    cost: "최저 전력 하한 90%면 총 에너지 +10.5%(시뮬레이션)",
  },
  {
    label: "모두 같이 상한",
    bars: RAW.map((v) => Math.round(v * (1000 / 1200))),
    metric: "GB200 1200W → 1000W · GPU당 성능 −5%",
    cost: "같은 전력에 GPU를 더 넣어 클러스터 처리량 +9%",
  },
];

const NOTES = [
  "모든 GPU가 같은 순간에 계산하고 같은 순간에 통신하므로, 센터 전체 전력이 최대와 유휴 사이를 함께 오갑니다.",
  "15분 평균 계량기에는 평평한 선 하나로 보입니다. 문제는 돈이 아니라 이 출렁임을 받는 설비입니다.",
  "발전기 한 대는 회전자 관성과 조속기 응답이 유한해, 1.5배씩 오르내리는 부하를 그대로 받으면 전압과 주파수가 흔들립니다.",
  "배터리가 피크를 미리 깎으면 발전기 쪽 흔들림이 크게 줄지만, 배터리는 그만큼 충방전을 겪습니다.",
  "통신 구간에 일부러 전력을 더 써서 내려가는 폭과 속도를 줄입니다. 계통 연계 조건이 평균이 아니라 변동폭과 램프율이라서입니다.",
  "모든 GPU를 같이 조금씩 내리면 낙오자 없이 피크가 내려가고, 남은 전력에 GPU를 더 넣을 수 있습니다.",
] as const;

export default function PowerSwingViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="수천 개 GPU가 같은 박자로"
      title="청구서에 안 보이는 출렁임은 깎거나, 채우거나, 함께 낮춰서 받습니다"
      description="막대 모양은 계산과 통신이 번갈아 오는 모습을 단순화한 것입니다(가정). 장면의 수치는 각각 논문과 벤더 백서의 값입니다."
      note="발전기 수치는 부하 뱅크로 실측 파형을 재현한 벤더 시험의 값이고, 한 시험대 조건에서만 성립합니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="GPU 전력 출렁임과 그 대응책을 장면별로 보기"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="relative h-32 border-b border-l border-border">
                <div className="absolute inset-0 flex items-end gap-[2px] px-1">
                  {s.bars.map((value, barIndex) => (
                    <div
                      key={barIndex}
                      className={`flex-1 ${s.faded ? "bg-primary/20" : s.warn ? "bg-[#b45309]/80" : "bg-primary/70"}`}
                      style={{ height: `${value}%` }}
                    />
                  ))}
                </div>
                {s.line !== undefined ? (
                  <div
                    className="absolute left-0 right-0 border-t-2 border-foreground"
                    style={{ bottom: `${s.line}%` }}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <div className="mt-1 flex justify-between text-[11px] text-muted-foreground" aria-hidden="true">
                <span>계산 · 통신 반복</span>
                <span>약 몇 초</span>
              </div>
              <p
                className={`mt-3 border-l-2 pl-3 text-sm font-bold ${
                  s.warn ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.metric}
              </p>
              <p className="mt-1 pl-3 text-xs text-muted-foreground">{s.cost}</p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
