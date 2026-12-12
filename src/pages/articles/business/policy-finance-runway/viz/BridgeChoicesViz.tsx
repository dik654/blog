import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절의 회사를 9개월 뒤(현금 12억 원, 순유출 월 2억 원 → 6개월)에 다시 본다.
 * 숫자는 본문·계산 장부·연습문제와 같다(금액·금리·주식 수는 가정): 보증 대출 10억 원, 이자 4.5%·보증료 1%
 * → 월 약 0.046억 원, 런웨이 약 10.8개월 / 비용 절감 → 순유출 1.5억 원, 8개월 /
 * 다운라운드 15억 원·주당 5,000원 → 300,000주, 시리즈 A 250,000주 → 400,000주, 창업팀 85.7% → 73.2% → 약 68.2%, 13.5개월.
 */
type Row = { name: string; value: string; width: number; tone: "cash" | "debt" | "time" | "owner" | "dilute" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "9개월 뒤의 통장",
    rows: [
      { name: "처음 현금", value: "30억 원", width: 100, tone: "cash" },
      { name: "지금 현금", value: "12억 원", width: 40, tone: "cash" },
      { name: "남은 런웨이", value: "6개월", width: 44.4, tone: "time" },
    ],
    left: "앞장설 투자사를 못 찾은 채 6개월이 남았습니다",
  },
  {
    label: "보증 대출 10억 원",
    rows: [
      { name: "창업팀 지분", value: "85.7% 그대로", width: 85.7, tone: "owner" },
      { name: "이자와 보증료(월)", value: "약 0.046억 원", width: 2.3, tone: "debt" },
      { name: "런웨이", value: "6개월 → 약 10.8개월", width: 80, tone: "time" },
    ],
    left: "지분을 지키며 약 4.8개월을 사지만 빚과 상환 일정이 남습니다",
  },
  {
    label: "비용을 줄임",
    rows: [
      { name: "월 지출", value: "2.5억 원 → 2억 원", width: 80, tone: "debt" },
      { name: "순유출", value: "2억 원 → 1.5억 원", width: 75, tone: "debt" },
      { name: "런웨이", value: "6개월 → 8개월", width: 59.3, tone: "time" },
    ],
    left: "갚을 돈도 희석도 없지만 줄인 만큼 성장 속도도 줄어듭니다",
  },
  {
    label: "주당 5,000원 다운라운드 15억 원",
    rows: [
      { name: "리픽싱 없을 때 창업팀", value: "약 73.2%", width: 73.2, tone: "owner" },
      { name: "새 가격까지 리픽싱할 때 창업팀", value: "약 68.2%", width: 68.2, tone: "dilute" },
      { name: "런웨이", value: "6개월 → 13.5개월", width: 100, tone: "time" },
    ],
    left: "새 주식 300,000주에 시리즈 A가 150,000주 더 늘어 두 번 희석됩니다",
  },
];

const NOTES = [
  "30억 원에서 매달 2억 원씩 9개월이 빠져 12억 원이 남았습니다. 같은 순유출이면 6개월입니다.",
  "이자 4.5%와 보증료 1%는 가정입니다. 거치가 끝나 원금을 갚기 시작하면 런웨이가 다시 줄어듭니다.",
  "월 지출을 0.5억 원 줄이면 같은 12억 원이 8개월이 됩니다. 채용 중단과 마케팅 축소가 흔한 수단입니다.",
  "창업팀 1,500,000주, 시리즈 A 250,000주(주당 8,000원)는 가정입니다. 가중평균 방식이면 희석이 이보다 작습니다.",
] as const;

const TONE = {
  cash: "bg-primary/70",
  debt: "bg-[#b45309]/60",
  time: "bg-primary/50",
  owner: "bg-[#64748b]/60",
  dilute: "bg-[#b45309]/80",
} as const;

export default function BridgeChoicesViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="6개월 남은 회사의 세 갈래"
      title="빚은 지분을 지키고, 다운라운드는 시간을 더 주고 지분을 가져갑니다"
      description="연대보증 폐지는 2018년 중소벤처기업부 발표 기준입니다. 현금, 금리, 보증료, 주식 수, 가격은 모두 가정입니다."
      note="막대 길이는 장면 안에서만 비교합니다. 런웨이 막대는 13.5개월을 가장 긴 값으로 두고 그렸습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="런웨이 6개월 회사가 보증 대출, 비용 절감, 다운라운드를 고를 때 지분과 개월 수의 변화"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ul className="grid gap-3">
                {s.rows.map((row) => (
                  <li key={row.name} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-foreground">{row.name}</span>
                      <span className="tabular-nums text-muted-foreground">{row.value}</span>
                    </div>
                    <div className="mt-1 h-5 border border-border bg-background">
                      <div className={`h-full ${TONE[row.tone]}`} style={{ width: `${Math.max(row.width, 1)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.left}</p>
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
