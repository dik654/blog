import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절의 회사(1억 원 구축 일, 11월 10일 수령)의 한 해.
 * 숫자는 본문·계산 장부·연습문제와 같다: 하도급 상한 1월 9일, 1월 31일 지급 → 22일 초과·지연이자 약 93만 원(연 15.5%),
 * 지연발급 가산세 100만 원(1%)·미발급 200만 원(2%), 구독 1,200만 원 → 1월 통장 1,320만 원·매출 100만 원·선수금 1,100만 원,
 * 4월 말 해지 → 매출 400만 원·환불 800만 원, MRR 5,000만 → NRR 102%, 리셀러 960만 원, 일본 9,000만 원·떼인 900만 원.
 * 금액·날짜·비율 가운데 법령 값이 아닌 것은 모두 가정.
 */
type Row = { name: string; value: string; width: number; tone: "book" | "cash" | "cost" | "muted" };
type Scene = { label: string; rows: readonly Row[]; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "하도급 시계",
    rows: [
      { name: "수령일부터 법정 상한(1월 9일)", value: "60일", width: 73.2, tone: "muted" },
      { name: "수령일부터 실제 입금(1월 31일)", value: "82일", width: 100, tone: "cash" },
      { name: "상한을 넘긴 기간의 지연이자", value: "22일 · 약 93만 원", width: 26.8, tone: "cost" },
    ],
    verdict: "하도급에서는 합격이 늦어져도 지급기일을 수령일부터 센다",
  },
  {
    label: "청구서 기한",
    rows: [
      { name: "공급가액", value: "1억 원", width: 100, tone: "book" },
      { name: "기한 뒤 발급 가산세(1%)", value: "100만 원", width: 1, tone: "cost" },
      { name: "끝내 미발급 가산세(2%)", value: "200만 원", width: 2, tone: "cost" },
    ],
    verdict: "청구서 발급이 늦어져 생긴 비용은 우리 회사가 낸다",
  },
  {
    label: "구독 1월",
    rows: [
      { name: "1월 통장(부가가치세 포함)", value: "1,320만 원", width: 100, tone: "cash" },
      { name: "1월 매출", value: "100만 원", width: 7.6, tone: "book" },
      { name: "선수금(아직 줄 서비스)", value: "1,100만 원", width: 83.3, tone: "muted" },
    ],
    verdict: "현금을 먼저 받아도 매출은 달마다 나눠 기록한다",
  },
  {
    label: "4월 말 해지",
    rows: [
      { name: "1~4월에 잡힌 매출", value: "400만 원", width: 33.3, tone: "book" },
      { name: "돌려줄 돈(남은 8개월)", value: "800만 원", width: 66.7, tone: "cost" },
    ],
    verdict: "환불 조건이 있다면 선수금은 해지할 때 현금으로 돌려줄 빚이다",
  },
  {
    label: "반복 매출",
    rows: [
      { name: "기초 MRR", value: "5,000만 원", width: 98, tone: "book" },
      { name: "확장", value: "+400만 원", width: 7.8, tone: "book" },
      { name: "축소와 해지", value: "−300만 원", width: 5.9, tone: "cost" },
      { name: "한 해 뒤 기존 고객 MRR", value: "5,100만 원 · NRR 102%", width: 100, tone: "cash" },
    ],
    verdict: "새 고객을 빼고 기존 고객만으로 매출이 늘었는지 본다",
  },
  {
    label: "리셀러 경유",
    rows: [
      { name: "고객이 내는 가격", value: "1,200만 원", width: 100, tone: "muted" },
      { name: "우리가 리셀러에게 청구", value: "960만 원", width: 80, tone: "book" },
      { name: "리셀러 몫(할인 20%)", value: "240만 원", width: 20, tone: "cost" },
    ],
    verdict: "대금을 받을 수 있는지는 이제 리셀러의 신용에 달렸다",
  },
  {
    label: "일본 매출",
    rows: [
      { name: "장부 매출(1,000만 엔)", value: "9,000만 원", width: 100, tone: "book" },
      { name: "통장 입금(900만 엔)", value: "8,100만 원", width: 90, tone: "cash" },
      { name: "현지에서 떼인 세금", value: "900만 원 · 공제 신청", width: 10, tone: "cost" },
    ],
    verdict: "해외에서 뗀 세금을 한국 법인세에서 공제받으려면 영수증이 필요하다",
  },
];

const NOTES = [
  "11월 10일 수령일부터 60일째인 1월 9일이 상한이다. 1월 31일에 지급하면 22일을 넘기므로 1억 원에 연 15.5% 이자를 그 기간만큼 붙인다.",
  "기한을 넘겨 확정신고기한 전에 발급하면 1%, 끝내 발급하지 않으면 2%다. 막대는 1억 원에 대한 비율이다.",
  "1월 1일에 1년 치를 받으면 통장에 1,320만 원이 들어온다. 1월 매출은 100만 원뿐이다.",
  "남은 기간의 요금을 환불하는 조건이라면 4월 말에 해지할 때 800만 원을 돌려준다(조항은 가정).",
  "기초 MRR 5,000만 원은 ARR 6억 원이다. 확장 400만 원, 축소 100만 원, 해지 200만 원을 반영하면 NRR은 102%다.",
  "리셀러 할인율 20%를 가정했다. 누가 가격을 정하고 주된 책임을 지는지에 따라 총액을 매출로 적는 쪽이 정해진다.",
  "환율은 100엔당 900원(가정), 제한세율은 10%(2차 자료)로 계산했다. 이 해외 공급에는 한국 부가가치세가 붙지 않는다.",
] as const;

const TONE = {
  book: "bg-primary/70",
  cash: "bg-[#0f766e]/70",
  cost: "bg-[#b45309]/70",
  muted: "bg-[#64748b]/50",
} as const;

export default function RevenueCashLedgerViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="장부와 통장의 한 해"
      title="거래마다 매출을 기록한 날과 입금일이 다르고 금액도 차이 난다"
      description="법령의 기한과 비율(60일, 15.5%, 1%와 2%)은 원문을 따랐다. 금액과 날짜, 할인율과 환율은 가정이다."
      note="막대 길이는 같은 장면 안에서만 비교한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="하도급, 청구서, 구독, 해지, 반복 매출, 리셀러, 해외 매출에서 장부와 통장이 어긋나는 모습"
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
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.verdict}</p>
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
