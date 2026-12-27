import { CitationBlock } from "@/components/ui/citation";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROLES, SALE_DATES, FLOAT, SALE_TERMS, LEDGERS, CONTROL, STANDARDS, GROWTH } from "./business-model-cashflow/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import BusinessCashflowViz from "./BusinessCashflowViz";
import GoodsMoneyRouteViz from "./business-model-cashflow/viz/GoodsMoneyRouteViz";

/** 공식 자료 확인: 2026-11-01. 금액 사례는 본문에 표시한 가정이다. */
export default function BusinessModelCashflowArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 물건이 다 팔렸는데 다음 주문을 받지 못하는 이유</h2>
        <BusinessCashflowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">상품 100개가 모두 팔렸다. 고객은 결제까지 마쳤지만 판매자의 통장에는 아직 돈이 들어오지 않았다. 이때 다음 주문이 오면 판매자는 상품을 더 살 수 있을까? 고객이 낸 돈과 회사가 오늘 쓸 수 있는 돈은 다를 수 있다.</p>
          <p className="leading-7">작은 판매자가 주문 한 묶음을 처리하는 과정을 따라가 보자. 고객에게 약속한 일을 언제 마쳤고 그 일을 위해 얼마를 먼저 썼을까? 돈이 언제 돌아오는지까지 따져 보면 판매와 구독, 중개와 임대도 같은 기준으로 비교할 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          같은 거래라도 매출과 일부 비용을 뺀 이익, 날짜별로 오간 현금은 다르다. 누가 언제 무엇을 주고받았는지 살펴보자.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 주문을 받고 물건을 보내고 결제를 처리하는 사람들</h2>
        <ShortExplainer spec={ROLES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">주문을 받는 쪽은 고객에게 무엇을 언제 전달할지 정한다. 물건을 준비하는 쪽은 고객이 받기 전에 돈과 노동을 들인다. 결제를 처리하는 쪽은 취소와 수수료를 반영한 뒤 대금을 받을 사람에게 보낸다.</p>
          <p className="leading-7">한 회사가 세 역할을 모두 맡을 수도 있고 여러 회사가 나눠 맡을 수도 있다. 돈을 받은 회사와 물건을 책임진 회사가 같은지 확인해야 어느 회사의 매출이 얼마인지 잘못 짚지 않는다.</p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">판매자와 결제업체가 다른 주문에 날짜를 붙여 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100건을 판매하기 7일 전에 120만 원을 먼저 쓴다</h2>
        <ShortExplainer spec={SALE_DATES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매자와 고객, 결제업체가 참여하는 예를 보자. 판매자는 상품 100개를 개당 1만2천 원에 사서 7일 뒤 개당 2만 원에 모두 판다. 물건값은 120만 원이고 고객 결제액은 200만 원이다. 결제업체는 6만 원을 떼고 판매일에서 14일 뒤에 194만 원을 보낸다. 숫자와 날짜는 모두 가정이다. 세금과 배송비, 반품은 계산에서 빼고 상품의 통제는 판매일에 고객에게 넘어간다고 하자.</p>
          <p className="leading-7">물건을 산 날부터 대금을 받기까지 21일 동안 120만 원이 묶인다. 입금된 194만 원에서 물건값을 빼면 74만 원이 남는다. 배송비와 임금, 세금과 반품 비용을 아직 반영하지 않았으므로 최종 이익은 알 수 없다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">120만 원이 묶인 21일 동안 물건과 돈은 어디로 움직였을까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 고객이 상품 100개를 받은 뒤 판매자에게 194만 원이 들어온다</h2>
        <GoodsMoneyRouteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">물건은 판매자에게서 고객에게 가고 돈은 결제업체를 거쳐 판매자에게 돌아온다. 그림에서 두 날짜의 간격을 지우면 판매가 늘어날 때 미리 준비해야 할 돈이 보이지 않는다.</p>
        </div>

        <p className="mt-4 border-l border-border pl-4 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          1절 그림에서 판매 7일 전인 D−7에는 재고가 생기고 돈이 나갔다. 판매일 D0에는 매출과 정산받을 권리가 생겼다. 실제로 돈이 들어온 날은 D+14다. 같은 상품 한 묶음을 다루는 세 기록이 서로 다른 날에 바뀐다.
        </p>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">대금이 들어오기 전에 다음 묶음을 준비해야 한다면 돈이 얼마나 더 필요할까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 첫 입금 전에 주문이 또 들어오면 240만 원이 필요하다</h2>
        <ShortExplainer spec={FLOAT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">첫 대금을 받기 전에 다음 100개를 준비하려면 120만 원을 한 번 더 내야 한다. 상품이 잘 팔려도 두 묶음에 필요한 240만 원을 마련하지 못하면 두 번째 주문을 거절해야 한다.</p>
          <p className="leading-7">주문 취소도 생각해 보자. 이 예에서는 결제업체가 고객의 200만 원을 먼저 받아서 판매자는 바로 쓸 수 없다. 고객에게 돌려줄 책임을 진 쪽이 돈을 다른 데 썼다면 환불할 돈을 다시 구해야 한다. 돈을 어떻게 보관하고 언제 지급할지, 정산 후에 누가 환불을 부담할지는 계약을 살펴야 알 수 있다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">상품이 팔려도 다음 주문을 받지 못할 수 있다. 이런 차이를 장부에서는 어떻게 구분할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 매출과 이익을 기록할 때 실제 입출금도 따로 살핀다</h2>
        <ShortExplainer spec={SALE_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">고객에게 약속한 일을 마치고 얻는 금액을 매출이라고 한다. 이 사례에서는 판매자가 상품을 책임지고 팔았으므로 고객이 낸 200만 원에서 출발한다.</p>
          <p className="leading-7">매출에서 그 기간의 비용을 뺀 값이 이익이다. 74만 원은 물건값과 결제비만 뺀 중간 결과다. 다른 비용까지 뺀 순이익과 구분해야 한다.</p>
          <p className="leading-7">날짜별로 실제 들어오고 나간 돈이 현금흐름이다. 거래를 이어 가느라 재고와 아직 받지 못한 판매대금에 묶이는 돈을 운전자금이라고 한다. 물건이 팔려도 운전자금이 곧바로 돌아오지는 않는다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 100건의 매출과 비용, 현금흐름을 매입부터 입금까지 순서대로 적어 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 판매일의 매출과 14일 뒤 통장에 찍힌 금액</h2>
        <ShortExplainer spec={LEDGERS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매 7일 전에는 상품 100개를 들이고 현금 120만 원을 내보냈다고 적는다. 판매일에는 고객이 결제한 200만 원과 결제업체에서 받을 194만 원을 연결한다. 수수료 6만 원은 별도 비용이므로 매출을 194만 원으로 줄여 적지 않는다. 14일 뒤 실제로 194만 원이 들어온 것을 확인하면 받을 돈에서 지운다.</p>
          <p className="leading-7">다른 사업도 고객에게 한 약속과 날짜부터 확인한다. 선불 구독은 먼저 돈을 받고 나중에 서비스를 제공한다. 광고는 서비스를 이용하는 사람과 돈을 내는 광고주가 다를 수 있다. 임대는 물건을 팔지 않고 일정 기간 쓸 권리를 주므로 구입비와 수선비를 오랜 기간에 걸쳐 회수한다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">120만 원을 낸 날과 194만 원을 받은 날을 적었다. 그렇다면 수익을 기록할 날짜는 어떻게 정할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 상품의 통제가 고객에게 넘어간 날을 확인한다</h2>
        <ShortExplainer spec={CONTROL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">고객이 200만 원을 낸 날짜만으로 매출을 인식할 시점을 정할 수 없다. 약속한 상품의 통제가 언제 고객에게 넘어갔는지 확인해야 한다. 물건을 배송한 날과 통제가 넘어간 날이 늘 같지는 않다. 여기서는 판매일에 통제가 넘어간다고 가정했다. 다음은 IFRS 15 공식 안내에 나온 수익 인식 5단계 중 마지막 단계다.</p>
        </div>
        <SourceApplication source="IFRS 15 · About, step 5" excerpt="recognise revenue when a performance obligation is satisfied by transferring a promised good or service" application="고객에게 상품 100개의 통제를 넘긴 시점과 은행에 194만 원이 들어온 시점을 따로 기록한다. 단순 중개회사가 잠시 200만 원을 받았다면 상품 전체 금액과 중개 보수를 구분하고 누가 본인이고 누가 대리인인지 판단해야 한다." />
        <CitationBlock source="IFRS 15 · About, step 5" citeKey={1} href="https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/">2026-11-01에 공식 안내에서 인용 문구와 위 사례에 적용한 근거를 확인했다.</CitationBlock>
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          <p className="leading-7">플랫폼이 200만 원을 받았다는 사실만으로 본인인지 대리인인지 정할 수도 없다. 고객에게 약속한 상품이나 서비스를 특정한 뒤 고객에게 넘기기 전에 누가 통제했는지 살핀다. 이행 책임과 재고 위험, 가격을 정할 재량은 판단을 돕는 지표다. 한 가지만 보고 결론을 내리지는 않는다.</p>
          <p className="leading-7">이 사례에서 판매자가 상품을 통제해 파는 본인이고 결제업체는 결제 서비스만 약속했다고 하자. 판매자의 상품 매출은 200만 원이고 업체가 서비스를 제공하고 받는 보수는 6만 원이다. 이 6만 원이 곧 상품 판매를 대리한 보수라는 뜻은 아니다. 실제 중개 계약이라면 그 계약에서 한 약속과 통제를 따로 살펴야 한다.</p>
        </div>
        <CitationBlock source="IFRS Interpretations Committee · Principal versus Agent: Software Reseller (2022년 5월)" citeKey={5} href="https://www.ifrs.org/news-and-events/updates/ifric/2022/ifric-update-april-2022/">B34~B38에서 통제 판단과 보조 지표를 확인했다. 소프트웨어 사례의 결론을 여기 나온 판매자와 결제업체에 그대로 적용하지 않는다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          상품을 넘긴 날과 돈을 받은 날이 다른 거래를 현금흐름에서는 어떻게 다룰까?
        </p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 거래를 다른 나라나 다른 계약과 비교하려면</h2>
        <ShortExplainer spec={STANDARDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">수익은 언제 생겼고 현금은 언제 오갔을까? IFRS를 적용하는 기업의 장부를 읽을 때 던지는 이 두 질문은 나라가 달라도 유용하다. 다만 모든 소상공인에게 같은 회계기준을 적용할 의무가 있는 것은 아니다. 미국의 회계기준과 한국에서 기업별로 적용하는 기준, 현지 세법을 따로 확인한다.</p>
          <p className="leading-7">부가세나 판매세, 반품 규칙이 다르면 실제 받는 돈도 달라진다. 다른 나라와 비교할 때는 세금 포함 여부와 통화, 정산 기한을 정한 뒤 같은 100건의 날짜별 지급액을 다시 적는다.</p>
        </div>
        <p className="mt-5 leading-7">임대에서 자금을 회수하는 과정도 같은 질문으로 비교할 수 있다. 다만 임대 회계가 모두 IFRS 15를 따르지는 않는다. IFRS를 적용하는 리스 계약은 IFRS 16 등 해당 기준을 확인한다. 선불 구독료와 임대료, 상품 판매대금에 하나의 매출 인식 규칙을 적용하지 않는다.</p>
        <SourceApplication source="IAS 7 · About, indirect method" excerpt="any deferrals or accruals of past or future operating cash receipts or payments" application="IAS 7의 간접법에서는 영업 입출금의 시차도 조정한다. 판매일에 매출과 원가, 수수료를 인식해도 194만 원이 아직 들어오지 않았다면 그날의 이익과 입금액이 다르다. 날짜를 직접 적으면 120만 원을 내고 194만 원을 받기까지 21일이 걸린다." />
        <CitationBlock source="IAS 7 · About, indirect method" citeKey={2} href="https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/">2026-11-01에 원문 문구와 이 절에 적용한 범위를 확인했다.</CitationBlock>
        <CitationBlock source="IFRS 15 Revenue from Contracts with Customers" citeKey={3} href="https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/">고객 계약에서 수익을 인식하고 통제 이전을 판단하는 기준이다. 세법이나 현금 수령일을 정하는 문서는 아니다.</CitationBlock>
        <CitationBlock source="IFRS 16 Leases" citeKey={4} href="https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/">리스의 인식과 측정, 표시와 공시를 다룬다. 여러 사업에 공통으로 던질 질문과 개별 기준의 적용 범위를 구분하는 데 썼다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주문이 빠르게 늘어나면 먼저 내야 할 돈과 나중에 이행할 약속은 어떻게 달라질까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 주문이 두 배가 되면 먼저 나갈 돈도 늘어난다</h2>
        <ShortExplainer spec={GROWTH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">주문이 200만 원에서 400만 원으로 늘어 재고에 120만 원이 더 들고 정산 기간까지 길어지면 자금조달 비용도 커진다. 반대로 구독료를 미리 받으면 당장 쓸 현금이 늘지만 나중에 서비스를 제공할 의무가 남는다.</p>
          <p className="leading-7">사업이 잘되는지 판단하려면 같은 고객 집단에서 고객당 반복 구매와 취소율, 공헌이익과 현금 회수 기간을 함께 추적해야 한다. 성장률이나 평균값 하나로 모든 고객을 설명할 수는 없다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주문 한 묶음에서 얼마나 남고 돈이 얼마 동안 묶이는지 함께 봐야 성장의 비용을 알 수 있다. 다음 글에서는 카페가 한 잔을 팔 때 남는 돈으로 한 달 고정비를 얼마나 감당할 수 있는지 계산한다.</p>

        <ReviewPrompts questions={["같은 100건을 두 번 연속 준비한다. 첫 입금 전에 두 번째 120만 원까지 내면 얼마를 미리 써야 할까? (5절 참고)", "고객이 결제한 200만 원과 판매자에게 입금된 194만 원 중 누구의 매출이 얼마인지는 무엇으로 판단할까? (8절 참고)", "다음 달에 제공할 서비스의 구독료를 오늘 받았다. 오늘 그 돈을 전부 벌었다고 볼 수 있을까? (10절 참고)"]} />
      </section>
    </div>
  );
}
