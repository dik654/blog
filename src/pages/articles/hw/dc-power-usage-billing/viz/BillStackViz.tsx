import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 서버 10대 방(가정)의 한 달 청구서를 몫별로 쌓는다.
 * 숫자는 본문·계산 장부·연습문제와 같다: IT 80kW × PUE 1.4 = 112kW, 81,760kWh,
 * 사용량 요금 12,525,632원(153.2원/kWh), 최대치 요금 1,275,300원(130kW × 9,810원),
 * 부가세·기금 ×1.127 → 15,553,650원, 실효 약 190원/kWh.
 */
const TOTAL = 15_553_650;

type Part = { key: string; name: string; won: number; color: string };

const PARTS: readonly Part[] = [
  { key: "energy", name: "사용량 요금", won: 12_525_632, color: "bg-primary/70" },
  { key: "demand", name: "최대치 요금", won: 1_275_300, color: "bg-[#b45309]" },
  { key: "tax", name: "부가세·기금", won: 1_752_718, color: "bg-muted-foreground/50" },
];

type Scene = { label: string; shown: number; headline: string; sub: string };

const SCENES: readonly Scene[] = [
  { label: "쓴 양", shown: 0, headline: "81,760kWh", sub: "서버 80kW · 건물 112kW · 730시간" },
  { label: "사용량 요금", shown: 1, headline: "1,253만 원", sub: "81,760kWh × 153.2원" },
  { label: "최대치 요금", shown: 2, headline: "128만 원", sub: "가장 많이 쓴 15분 130kW × 9,810원" },
  { label: "청구액과 실효 단가", shown: 3, headline: "약 1,555만 원 · kWh당 약 190원", sub: "부가세 10%와 기금 2.7%를 더함" },
];

const NOTES = [
  "서버 10대가 평균 80kW를 쓰고, 냉방과 변환 손실을 더한 건물은 112kW입니다. 한 달 730시간이면 81,760kWh입니다.",
  "쓴 양에 kWh당 153.2원을 곱한 몫이 청구서의 대부분을 차지합니다.",
  "가장 많이 쓴 15분 평균 130kW에 붙는 몫은 10분의 1이 안 됩니다. 하지만 GPU가 놀아도 그대로 나갑니다.",
  "두 몫을 더하고 부가세와 기금을 얹으면 약 1,555만 원입니다. 쓴 kWh로 나누면 실제로 낸 단가는 약 190원입니다.",
] as const;

function wonLabel(won: number) {
  return `${Math.round(won / 10_000).toLocaleString("ko-KR")}만 원`;
}

export default function BillStackViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="서버 10대 방의 한 달"
      title="청구서는 쓴 양의 몫과 가장 많이 쓴 15분의 몫으로 쌓입니다"
      description="서버 평균 8kW, PUE 1.4, 15분 최대 130kW는 계산을 보이려고 정한 값입니다(가정). 단가는 2026-12-11 고압A 선택III입니다."
      note="막대 길이는 금액 비율대로 그렸고, 기후환경요금 9원은 보도 기준 값입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="한 달 전기요금이 몫별로 쌓이는 순서"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-2xl font-bold tabular-nums text-foreground">{s.headline}</span>
                <span className="text-xs text-muted-foreground">{s.sub}</span>
              </div>
              <div className="mt-4 flex h-8 w-full border border-border bg-background">
                {PARTS.map((part, partIndex) => (
                  <div
                    key={part.key}
                    className={`h-full ${partIndex < s.shown ? part.color : "bg-transparent"}`}
                    style={{ width: `${(part.won / TOTAL) * 100}%` }}
                  />
                ))}
              </div>
              <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
                {PARTS.map((part, partIndex) => (
                  <div
                    key={part.key}
                    className={`flex items-center justify-between gap-2 border px-2 py-1.5 ${
                      partIndex < s.shown ? "border-primary/60 text-foreground" : "border-border text-muted-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`inline-block h-3 w-3 ${part.color}`} aria-hidden="true" />
                      {part.name}
                    </span>
                    <span className="tabular-nums">{partIndex < s.shown ? wonLabel(part.won) : "-"}</span>
                  </div>
                ))}
              </div>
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
