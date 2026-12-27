import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "가정 고정",
  "한 잔 분해",
  "기준선",
  "1,500잔",
  "2,500잔",
  "배달 주문",
  "회수 목표",
] as const;

const NOTES = [
  "한 잔 6천 원, 잔당 추가 비용 2천 원, 월 고정비 800만 원으로 놓는다. 한 달에 30일 문을 연다고 가정한다.",
  "6천 원에서 주문 한 건 때문에 늘어난 비용 2천 원을 빼면 고정비에 보탤 4천 원이 남는다. 순이익을 알려면 고정비도 빼야 한다.",
  "월 고정비 800만 원을 잔당 4천 원으로 나누면 2천 잔이다. 30일 평균은 66.67잔이고 날마다 같은 수로 정하면 67잔이다.",
  "월 1,500잔을 팔면 공헌이익이 모두 600만 원이다. 이 카페의 고정비를 내려면 200만 원이 더 필요하다.",
  "월 2,500잔을 팔면 공헌이익이 모두 1천만 원이다. 이 카페의 고정비를 내고 200만 원이 남는다.",
  "모두 배달 주문이고 한 건마다 1천 원씩 더 든다면 잔당 공헌이익은 3천 원으로 줄어든다. 손익분기점에 이르려면 적어도 2,667잔을 팔아야 한다.",
  "시설비 6천만 원을 36개월에 단순 회수하는 목표만 더해도 최소 2,417잔이 필요하다. 점주의 노동과 세금, 이자와 주문 처리능력은 따로 고려해야 한다.",
] as const;

const SCENES = [
  {
    title: "카페에서 비교할 네 가지 조건",
    detail: "한 달 비용과 비교하기 전에 한 잔 가격에서 잔당 비용을 빼 얼마가 남는지 구한다.",
    price: 6000,
    variable: 2000,
    contribution: 4000,
    fixed: 8_000_000,
    units: 0,
    monthlyContribution: 0,
    result: "계산 전",
    formula: "가격 − 잔당 비용 = 잔당 공헌이익",
    boundary: "판매가와 비용은 부가세를 뺀 기준으로 맞춘다.",
  },
  {
    title: "한 잔의 6천 원을 2천 원과 4천 원으로 나눈다",
    detail: "재료비와 포장비, 결제비로 2천 원을 먼저 내고 남은 4천 원으로 월세와 인건비 같은 월 비용을 채운다.",
    price: 6000,
    variable: 2000,
    contribution: 4000,
    fixed: 8_000_000,
    units: 1,
    monthlyContribution: 4000,
    result: "잔당 4천 원",
    formula: "6,000 − 2,000 = 4,000원",
    boundary: "4천 원에서 고정비가 더 나가므로 이 금액을 순이익으로 볼 수 없다.",
  },
  {
    title: "4천 원을 2천 번 모으면 월 800만 원이 된다",
    detail: "고정비를 잔당 공헌이익으로 나누면 손익분기점에 필요한 판매량이 나온다.",
    price: 6000,
    variable: 2000,
    contribution: 4000,
    fixed: 8_000_000,
    units: 2000,
    monthlyContribution: 8_000_000,
    result: "잔액 0원",
    formula: "8,000,000 ÷ 4,000 = 2,000잔",
    boundary: "30일 평균은 66.67잔이다. 날마다 같은 정수로 목표를 잡으면 67잔이다.",
  },
  {
    title: "1,500잔을 팔면 고정비에 200만 원이 모자란다",
    detail: "매출 900만 원에서 주문별 비용 300만 원을 빼면 고정비에 보탤 수 있는 돈은 600만 원이다.",
    price: 6000,
    variable: 2000,
    contribution: 4000,
    fixed: 8_000_000,
    units: 1500,
    monthlyContribution: 6_000_000,
    result: "−200만 원",
    formula: "1,500 × 4,000 − 8,000,000 = −2,000,000원",
    boundary: "손익분기점보다 적게 팔면 매출이 있어도 이 카페의 월 비용을 전부 내지 못한다.",
  },
  {
    title: "2,500잔을 팔면 고정비를 내고 200만 원이 남는다",
    detail: "공헌이익을 다 더한 1천만 원에서 고정비 800만 원을 빼면 200만 원이 남는다.",
    price: 6000,
    variable: 2000,
    contribution: 4000,
    fixed: 8_000_000,
    units: 2500,
    monthlyContribution: 10_000_000,
    result: "+200만 원",
    formula: "2,500 × 4,000 − 8,000,000 = 2,000,000원",
    boundary: "점주가 일한 대가와 세금, 이자와 시설비 회수는 아직 계산하지 않았다.",
  },
  {
    title: "배달에 1천 원이 더 들면 최소 2,667잔이 필요하다",
    detail: "판매가가 같아도 주문 경로에 따라 잔당 비용과 필요한 판매량을 다시 구해야 한다.",
    price: 6000,
    variable: 3000,
    contribution: 3000,
    fixed: 8_000_000,
    units: 2667,
    monthlyContribution: 8_001_000,
    result: "최소 2,667잔",
    formula: "8,000,000 ÷ 3,000 = 2,666.67 → 2,667잔",
    boundary: "매장 주문도 있다면 경로별 공헌이익과 주문 비중을 따로 계산해 합친다.",
  },
  {
    title: "손익분기점을 넘어도 투자금 회수는 남는다",
    detail: "시설비 6천만 원을 36개월에 단순 회수한다는 목표만 월 비용에 더한다.",
    price: 6000,
    variable: 2000,
    contribution: 4000,
    fixed: 9_666_667,
    units: 2417,
    monthlyContribution: 9_668_000,
    result: "최소 2,417잔",
    formula: "(8,000,000 + 60,000,000 ÷ 36) ÷ 4,000 = 2,416.67 → 2,417잔",
    boundary: "점주의 노동과 세금, 이자와 잔존가치를 생략한 예다. 법정 감가상각을 계산한 값과 구분한다.",
  },
] as const;

const COMPARISONS = [
  { units: "1,500잔", result: "−200만 원" },
  { units: "2,000잔", result: "0원" },
  { units: "2,500잔", result: "+200만 원" },
] as const;

function money(value: number) {
  if (value >= 10_000) {
    const tenThousands = value / 10_000;
    return `${tenThousands.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}만 원`;
  }
  return `${value.toLocaleString("ko-KR")}원`;
}

export default function ShopUnitEconomicsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });
  const scene = SCENES[scenes.active];
  const fill = scene.fixed > 0
    ? Math.min(100, (scene.monthlyContribution / scene.fixed) * 100)
    : 0;

  return (
    <VizFrame
      eyebrow="한 가게 계산 · 설명용 가정"
      title="한 잔으로 월 800만 원을 채우는 계산"
      description="한 잔에서 남은 돈을 구하고 판매량을 바꿔 가며 적자와 손익분기점, 흑자와 투자금 회수를 구분한다."
      note="계산을 위해 정한 예다. 공헌이익과 손익분기점은 현금 잔액이나 순이익과 구분한다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        data-shop-unit-economics-viz
        data-scene={scenes.active + 1}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      >
        <div className="space-y-3 sm:space-y-4">
          <div className="border-b border-border pb-2.5 sm:pb-3">
            <p className="text-[10px] font-bold text-primary">
              {scenes.active + 1} / {SCENES.length} · {LABELS[scenes.active]}
            </p>
            <h4 className="mt-1.5 break-keep text-sm font-black leading-5 sm:mt-2 sm:text-lg sm:leading-6">
              {scene.title}
            </h4>
            <p className="mt-1 max-w-4xl break-keep text-[10px] leading-4 text-muted-foreground sm:mt-1.5 sm:text-sm sm:leading-6">
              {scene.detail}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-[0.9fr_1.1fr]">
            <article className="min-w-0 border border-border bg-background p-2.5 sm:p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="break-keep text-[10px] font-black sm:text-xs">한 잔의 6천 원</p>
                <p className="break-keep text-right font-mono text-[10px] font-black text-primary sm:text-xs">공헌 {money(scene.contribution)}</p>
              </div>
              <div className="mt-2 grid h-10 overflow-hidden border border-border sm:mt-3 sm:h-12" style={{ gridTemplateColumns: `${scene.variable}fr ${scene.contribution}fr` }} aria-label={`잔당 비용 ${money(scene.variable)}, 잔당 공헌이익 ${money(scene.contribution)}`}>
                <div className="flex items-center justify-center bg-muted px-0.5 text-[9px] font-bold sm:px-1 sm:text-xs">
                  비용 {money(scene.variable)}
                </div>
                <div className="flex items-center justify-center bg-primary/12 px-0.5 text-[9px] font-black text-primary sm:px-1 sm:text-xs">
                  공헌 {money(scene.contribution)}
                </div>
              </div>
              <dl className="mt-2 grid grid-cols-3 gap-px bg-border p-px text-center sm:mt-3">
                {[
                  ["판매가", money(scene.price)],
                  ["잔당 비용", money(scene.variable)],
                  ["잔당 공헌", money(scene.contribution)],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0 bg-background p-1.5 sm:p-2">
                    <dt className="break-keep text-[9px] font-bold text-muted-foreground">{label}</dt>
                    <dd className="mt-1 break-keep font-mono text-[10px] font-black sm:text-xs">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="min-w-0 border border-border bg-background p-2.5 sm:p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="break-keep text-[10px] font-black sm:text-xs">한 달 비용</p>
                <p className="break-keep text-right font-mono text-[10px] font-black text-primary sm:text-xs">{scene.result}</p>
              </div>
              <div className="relative mt-2 h-10 overflow-hidden border border-border bg-muted/35 sm:mt-3 sm:h-12" aria-label={`월 목표 비용 ${money(scene.fixed)} 중 ${money(scene.monthlyContribution)} 충당`}>
                <div className="absolute inset-y-0 left-0 bg-primary/18 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${fill}%` }} />
                <div className="absolute inset-y-0 right-0 border-l border-dashed border-foreground/45" aria-hidden="true" />
                <div className="relative flex h-full items-center justify-between gap-1 px-1.5 text-[9px] font-bold sm:gap-2 sm:px-3 sm:text-xs">
                  <span className="break-keep">{scene.units ? `${scene.units.toLocaleString("ko-KR")}잔 × ${money(scene.contribution)}` : "계산 전"}</span>
                  <span>{money(scene.fixed)}</span>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px text-center sm:mt-3">
                {[
                  ["판매량", scene.units ? `${scene.units.toLocaleString("ko-KR")}잔` : "미정"],
                  ["공헌 합계", money(scene.monthlyContribution)],
                  ["목표 비용", money(scene.fixed)],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0 bg-background p-1.5 sm:p-2">
                    <p className="break-keep text-[9px] font-bold text-muted-foreground">{label}</p>
                    <p className="mt-1 break-keep font-mono text-[10px] font-black sm:text-xs">{value}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="grid grid-cols-3 gap-px bg-border p-px" aria-label="판매량별 월 결과 비교">
            {COMPARISONS.map((item, index) => {
              const highlighted = scenes.active === index + 3 || (scenes.active === 2 && index === 1);
              return (
                <div key={item.units} className={`min-w-0 bg-background p-2 text-center sm:p-2.5 ${highlighted ? "text-primary" : "text-muted-foreground"}`}>
                  <p className="font-mono text-[10px] font-black sm:text-xs">{item.units}</p>
                  <p className="mt-1 text-[9px] font-bold sm:text-[10px]">{item.result}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-1 border-l border-primary pl-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-2 sm:pl-3">
            <p className="break-keep font-mono text-[10px] font-black leading-4 sm:text-xs sm:leading-5">
              {scene.formula}
            </p>
            <p className="break-keep text-[10px] leading-4 text-muted-foreground sm:text-right sm:text-xs sm:leading-5">
              {scene.boundary}
            </p>
          </div>
        </div>

        <AnimatedSceneControls
          {...scenes}
          labels={LABELS}
          controlLabels={LABELS}
          playLabel="손익분기 계산 과정 재생"
          compact
        />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
