import { CitationBlock } from "@/components/ui/citation";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPENDING, MONTHLY, BY_CUP, DELIVERY, BREAKEVEN, VOLUME, SUPPLIES, RENT, PAYBACK } from "./shop-unit-economics/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ShopUnitEconomicsViz from "./ShopUnitEconomicsViz";

/** 공식 자료 확인: 2026-11-01. 금액 사례는 본문에 표시한 가정이다. */
export default function ShopUnitEconomicsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 카페는 하루에 몇 잔을 팔아야 월세와 인건비를 낼까?</h2>
        <ShopUnitEconomicsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">카페는 손님이 없는 날에도 자리를 쓰고 사람을 고용한 대가를 낸다. 한 달 장사가 될지 가늠하려면 한 잔을 팔 때마다 월세와 인건비에 보탤 돈이 얼마나 남는지 알아야 한다.</p>
          <p className="leading-7">한 잔 가격에서 출발해 하루에 몇 잔을 팔아야 하는지 계산해 보자. 가게를 유지할 비용을 내고 나서 개업비와 점주가 일한 대가까지 회수할 수 있을까?</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          그림에서 한 달 비용을 채우려면 월 2천 잔이 필요하다. 한 잔에 받은 6천 원을 전부 월 비용에 쓸 수 없는 이유부터 보자.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 한 잔을 팔 때마다 드는 비용부터 뺀다</h2>
        <ShortExplainer spec={SPENDING} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">손님이 낸 돈에서 그 주문에 쓴 재료비와 포장비를 뺀다. 남은 돈을 모아 한 달 동안 공간을 쓰고 사람을 고용한 대가를 낸다. 그 뒤에야 점주가 가져가거나 투자금을 회수하는 데 쓸 몫을 따질 수 있다.</p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 잔을 팔아 남은 돈으로 한 달 비용을 얼마나 채울 수 있을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 6천 원짜리 커피로 한 달 비용 800만 원을 채우려면</h2>
        <ShortExplainer spec={MONTHLY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">커피 한 잔에 6천 원을 받는 카페가 있다. 주문 한 건이 들어올 때마다 재료비와 포장비, 결제비로 2천 원이 더 든다. 판매량에 상관없이 매달 800만 원이 나가고 한 달에 30일 문을 연다. 점주가 일한 대가와 이자, 세금, 시설의 감가상각과 투자금 회수는 800만 원에서 제외했다. 모든 금액과 날짜는 계산을 위해 정했다(가정).</p>
          <p className="leading-7">한 주문에 한 잔을 팔고 판매가와 비용은 모두 부가세를 뺀 기준으로 맞춘다. 비교하는 범위에서는 가격과 잔당 비용, 월 비용이 일정하고 들어오는 주문을 처리할 수 있다고 하자. 판매대금과 비용도 같은 달에 주고받는다고 가정한다. 실제로 정산이 늦거나 재료를 미리 사면 손익과 그달 통장에 남은 돈은 달라진다.</p>
          <p className="leading-7">
            한 잔을 팔면 한 달 비용에 보탤 돈은 4천 원이다. 800만 원을 4천 원씩 채우려면 월 2천 잔, 하루 평균 66.67잔이 필요하다. 날마다 같은 정수로 목표를 잡으면 하루 67잔이고 매일 67잔을 팔면 월 2,010잔이 된다.
          </p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 달 2천 잔을 팔 때 잔마다 남긴 돈을 모두 더해 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 잔당 4천 원을 한 달 동안 모은다</h2>
        <ShortExplainer spec={BY_CUP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한 잔에 남는 금액과 한 달 총액은 단위가 다르다. 잔당 4천 원에 한 달 동안 팔린 잔 수를 곱해야 월 800만 원과 비교할 수 있다.</p>
        </div>
        <div className="not-prose mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["한 잔", "6,000 − 2,000", "4,000원"],
            ["한 달", "4,000 × 2,000", "800만 원"],
            ["월 비용을 낸 뒤", "800만 − 800만", "0원"],
          ].map(([label, expression, result]) => (
            <div key={label} className="border border-border bg-background p-4">
              <p className="text-xs font-bold text-muted-foreground">{label}</p>
              <p className="mt-2 font-mono text-sm font-black">{expression}</p>
              <p className="mt-1 font-mono text-sm font-black text-primary">= {result}</p>
            </div>
          ))}
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          같은 가격으로 팔아도 배달 주문이면 한 잔에 얼마가 남을까?
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 배달 주문은 한 잔을 팔아도 남는 돈이 다르다</h2>
        <ShortExplainer spec={DELIVERY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">배달 한 잔에는 2천 원 외에 1천 원이 더 든다고 하자. 월 비용에 보태는 돈은 3천 원으로 줄어든다. 매출은 같은 6천 원이지만 필요한 판매량은 주문 경로마다 다르다. 추가 비용 1천 원은 비교를 위해 정했다(가정).</p>
          <p className="leading-7">주문이 모두 배달이고 월 비용이 그대로라면 800만 원을 3천 원씩 채워야 한다. 8,000,000 ÷ 3,000 = 2,666.67잔이므로 한 달에 최소 2,667잔을 팔아야 한다. 매장 주문도 받는다면 경로별로 남긴 돈을 따로 구해 더하고 두 주문의 비율이 유지되는지 살핀다.</p>
          <p className="leading-7">같은 인원으로 처리할 수 있는 주문에도 한계가 있다. 하루 주문이 일정 수준을 넘어 직원을 더 뽑아야 하면 월 비용 800만 원도 올라간다. 판매량을 늘린 계산이 가능한지는 실제 근무표와 대조해야 알 수 있다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주문이 들어올 때마다 더 드는 돈과 일정한 범위에서 그대로인 돈을 구분해 보자.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 한 잔의 공헌이익으로 고정비를 채우는 손익분기점</h2>
        <ShortExplainer spec={BREAKEVEN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매량이 달라져도 정해진 범위 안에서 일정한 월 비용이 고정비다. 판매량과 함께 총액이 늘어나는 비용은 변동비다. 이 카페에서는 고정비가 월 800만 원이고 변동비는 한 잔에 2천 원이다.</p>
          <p className="leading-7">한 잔 가격에서 잔당 변동비를 뺀 4천 원이 한 잔의 공헌이익이다. 이 돈을 모아 고정비를 먼저 내고 남은 돈이 이익이 된다.</p>
          <p className="leading-7">공헌이익 합계가 고정비와 같아지는 판매량이 손익분기점이다. 어떤 비용을 포함하느냐에 따라 결과가 바뀌므로 2천 잔은 여기서 정한 비용에만 해당한다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주문 2천 건의 총매출부터 고정비를 내기까지 직접 계산해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 2천 잔을 팔 때와 1,500잔을 팔 때 한 달 손익은?</h2>
        <ShortExplainer spec={VOLUME} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한 잔에 6천 원을 받고 2천 건을 팔면 매출이 1,200만 원이다. 잔당 2천 원씩 400만 원을 쓰고 남은 800만 원으로 월 고정비를 낸다. 원 단위로 쓰면 6,000 × 2,000 − 2,000 × 2,000 − 8,000,000 = 0이다.</p>
          <p className="leading-7">1,500잔을 팔면 매출 900만 원에서 주문별 비용 300만 원을 빼고 600만 원이 남는다. 같은 고정비 800만 원을 내려면 200만 원이 부족하다. 반대로 2,500잔을 팔면 공헌이익 1천만 원에서 고정비를 빼고 200만 원이 남는다. 점주가 일한 대가와 개업비까지 회수했다는 뜻은 아니다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">월 2천 잔을 팔 때 뺀 재료비가 맞는지 재고를 다룬 원문과 견줘 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 팔린 커피에 쓴 재료와 남은 재료를 구분한다</h2>
        <ShortExplainer spec={SUPPLIES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">이번 달에 산 재료가 모두 이번 달 매출의 비용이 되지는 않는다. 잔당 2천 원에는 재료비와 포장비, 결제비가 함께 들어 있다. 재고 회계의 문구로 2천 원 전체를 설명할 수 없는 이유다.</p>
        </div>
        <SourceApplication source="IAS 2 · About, expense recognition" excerpt="When inventories are sold" application="2천 원 중 재료비는 공급 명세와 실제 사용량을 맞춰 확인한다. 비용을 빠뜨리지 않도록 남은 재료와 버린 재료를 따로 센다. 결제 수수료는 재고와 구분해 별도 비용으로 더한다." />
        <CitationBlock source="IAS 2 · About, expense recognition" citeKey={1} href="https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/">2026-11-01에 확인했다. 공식 설명은 팔린 재고의 장부금액을 관련 매출이 인식되는 기간의 비용으로 인식한다고 밝힌다. 이 예에서 2천 원 중 재료비에만 이 원칙을 적용한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이제 카페의 계산을 공식 안내에서 설명하는 손익분기점과 대조해 보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 같은 가게에서도 점주와 건물주의 손익은 다르다</h2>
        <ShortExplainer spec={RENT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">손님이 줄면 점주는 공헌이익을 덜 벌어도 계약한 임대료를 낸다. 건물주는 공간이 비어 있을 때 임대료를 받지 못하고 보증금을 돌려주거나 수리비를 내야 한다. 같은 거리의 같은 가게라도 두 사람의 손익표가 다르다.</p>
          <p className="leading-7">임금과 세금, 영업시간과 부동산 비용의 범위는 나라마다 다르다. GOV.UK 안내에 따르면 대부분의 비주거 부동산에 business rates가 부과될 수 있다. 지역과 감면·면제 조건에 따라 적용 방식은 달라진다.</p>
          <p className="leading-7">월 부동산 비용이 늘면 나눗셈의 분자인 고정비 800만 원을 고친다. 주문마다 드는 비용이 달라지면 분모인 잔당 공헌이익 4천 원을 고친다. 현지 계약과 제도는 두 금액 모두에 영향을 줄 수 있다.</p>
        </div>
        <SourceApplication source="Business Queensland · Break-even point" excerpt="This is the point where your total revenue (sales or turnover) equals total costs." application="월 2천 잔을 팔면 매출은 1,200만 원이고 주문별 비용은 400만 원, 고정비는 800만 원이다. 두 비용을 합한 1,200만 원과 매출이 같으므로 이 사례에 넣은 비용을 정확히 충당한다." />
        <CitationBlock source="Business Queensland · Break-even point" citeKey={2} href="https://www.business.qld.gov.au/running-business/finance/essentials/break-even-profit">2026-11-01에 확인했다. 공식 안내는 총수익과 총비용이 같아 이익도 손실도 없는 지점을 손익분기점이라고 설명한다. 실제 판단에서는 점주 본인의 임금이나 인출액도 비용에 포함하라고 안내한다.</CitationBlock>
        <CitationBlock source="GOV.UK · Business rates overview" citeKey={3} href="https://www.gov.uk/introduction-to-business-rates">2026-11-01에 비주거 사용의 과세와 감면·면제 안내를 확인했다. 스코틀랜드와 북아일랜드의 처리 차이, 잉글랜드와 웨일스의 감면 절차를 구분한다. 모든 점포가 같은 세액을 낸다는 뜻은 아니다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">여기에 점주의 노동과 투자금 회수까지 넣으면 기준이 어떻게 달라질까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 가게 유지비를 낸 뒤 개업비도 회수하려면</h2>
        <ShortExplainer spec={PAYBACK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">인테리어에 6천만 원을 쓰고 36개월 동안 단순 회수하려면 월 약 166만7천 원을 더 남겨야 한다. 세금과 할인율, 잔존가치를 뺀 계산이다(가정). 법정 감가상각을 계산한 값은 아니다. 점주가 일한 대가까지 더해도 필요한 판매량은 월 2천 잔보다 많아진다.</p>
          <p className="leading-7">기존 월 비용에 이 회수 목표만 더해 보자. 필요한 잔 수는 (8,000,000 + 60,000,000 ÷ 36) ÷ 4,000 = 2,416.67잔이고 정수로는 최소 2,417잔이다. 감가상각이나 투자 회수 몫을 이미 넣었다면 같은 돈을 또 더하지 않도록 계산 목적과 항목을 맞춘다. 점주의 무급 노동을 평가한 기회비용도 실제 지급한 급여나 세무상 비용과 구분한다.</p>
          <p className="leading-7">잔당 공헌이익이 0원이면 아무리 팔아도 양수인 고정비를 채울 수 없다. 음수라면 더 팔수록 부족액이 커진다. 가격과 비용이 그대로라면 두 경우 모두 앞의 나눗셈으로 달성할 수 있는 판매 목표를 구할 수 없다.</p>
          <p className="leading-7">하루 67잔이라는 목표만 보지 말고 평일과 주말, 날씨와 계절, 시간대별로 주문을 나눠 기록하자. 한 시간에 손님이 몰리면 생산능력과 좌석 수의 한계로 수요를 전부 매출로 바꾸기 어렵다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">판매 목표를 정해도 투자금 회수와 시간대별 처리능력은 따로 따져야 한다. 다음 글에서는 가게 앞을 지나는 사람 중 몇 명이 실제로 구매하는지 살펴본다.</p>

        <ReviewPrompts questions={["월 2천 잔을 팔면 800만 원을 어떻게 채우며, 1,500잔일 때 부족한 돈은 얼마일까? (7절 참고)", "모든 주문에 배달비 1천 원이 더 들고 월 고정비가 그대로면 한 달에 최소 몇 잔을 팔아야 할까? (5절 참고)", "기존 월 비용에 인테리어 6천만 원의 36개월 회수 목표만 더하면 몇 잔이 필요할까? 점주의 노동은 어떻게 구분할까? (10절 참고)"]} />
      </section>
    </div>
  );
}
