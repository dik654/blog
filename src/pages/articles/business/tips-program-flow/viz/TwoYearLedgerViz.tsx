import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절의 회사가 정부 8억 원을 받는 2년을 따라간다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 총 연구개발비 약 10.67억 원, 회사 몫 약 2.67억 원
 * (현금 약 0.27억 원, 현물 약 2.4억 원), 직접비 잔액 2,000만 원·기준 밖 사용 300만 원(가정),
 * 매출 20억 원·기술기여도 30%(가정) → 기술료 한 해 1,500만 원, 상한 8,000만 원.
 */
type Row = { name: string; value: string; width: number; tone: "gov" | "cash" | "kind" | "back" | "fee" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "협약: 돈이 들어오는 자리",
    rows: [
      { name: "정부 몫", value: "8억 원", width: 75, tone: "gov" },
      { name: "회사 현금", value: "약 0.27억 원", width: 2.5, tone: "cash" },
      { name: "회사 현물(기존 인력 인건비)", value: "약 2.4억 원", width: 22.5, tone: "kind" },
    ],
    left: "계획서 총액 약 10.67억 원 · 정부 75%, 회사 25%",
  },
  {
    label: "집행: 항목대로 씀",
    rows: [
      { name: "계획 항목대로 쓴 돈", value: "약 10.44억 원", width: 97.8, tone: "gov" },
      { name: "직접비 남은 돈", value: "2,000만 원(가정)", width: 1.9, tone: "back" },
      { name: "과제와 무관하게 쓴 돈", value: "300만 원(가정)", width: 0.3, tone: "back" },
    ],
    left: "연구비 계좌에서 지출한 내역마다 증빙을 붙인다",
  },
  {
    label: "정산: 돌려줄 돈",
    rows: [
      { name: "직접비 잔액 반환", value: "2,000만 원", width: 25, tone: "back" },
      { name: "기준 밖 사용 전액 회수", value: "300만 원", width: 3.75, tone: "back" },
      { name: "기업의 간접비 잔액", value: "남으면 전부 회수", width: 10, tone: "back" },
    ],
    left: "남긴 연구비도 회수 대상이다",
  },
  {
    label: "사업화: 기술료",
    rows: [
      { name: "매출 20억 원인 해의 기술료", value: "1,500만 원", width: 18.75, tone: "fee" },
      { name: "5년 같은 매출이면 합계", value: "7,500만 원", width: 93.75, tone: "fee" },
      { name: "중소기업 상한(정부 몫의 10%)", value: "8,000만 원", width: 100, tone: "kind" },
    ],
    left: "수익이 생기면 상한 안에서 기술료를 낸다",
  },
];

const NOTES = [
  "정부 몫 8억 원을 75%로 놓으면 총액은 약 10.67억 원이다. 회사가 낼 약 2.67억 원에서 현금을 약 0.27억 원으로 잡고 나머지는 기존 인력의 인건비로 채운 예다.",
  "계획서 항목에 따라 연구비 계좌에서 지출한다. 2년 뒤 직접비 2,000만 원이 남고 과제와 무관한 물건을 300만 원어치 샀다고 가정한다.",
  "정산 때 직접비 잔액과 기준 밖 사용액을 회수 대상으로 분류한다. 기업은 남은 간접비도 회수 대상이라 아껴 남긴 돈이 회사 이익이 되지는 않는다.",
  "개발한 제품의 매출이 20억 원이고 기술기여도가 30%라면 한 해 기술료는 1,500만 원이다. 상한 8,000만 원에 닿기 전에 납부 기간이 끝날 수도 있다.",
] as const;

const TONE = {
  gov: "bg-primary/70",
  cash: "bg-[#b45309]/80",
  kind: "bg-[#64748b]/60",
  back: "bg-[#b45309]/60",
  fee: "bg-primary/50",
} as const;

export default function TwoYearLedgerViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="연구비 계좌의 2년"
      title="정부 연구비를 쓰고 남기거나 매출이 생기면 어떻게 될까?"
      description="정부 8억 원과 75% 대 25%의 분담, 기술료 2.5%와 상한 10%는 2026년 공고와 국가연구개발혁신법 시행령을 기준으로 삼았다. 잔액과 매출, 기술기여도는 가정이다."
      note="막대 길이는 같은 장면 안에서만 비교한다. 정산 장면에서는 잔액끼리 비교하고 기술료 장면에서는 상한에 견줘 본다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="정부 연구비가 협약, 집행, 정산, 사업화를 지나며 어떻게 움직이는지"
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
