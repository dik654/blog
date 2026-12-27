import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FX_START, POLICY_TO_FIRM, DATES, CREDIT_SCOPE } from "./global-capital-and-policy/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import FxInterestAreaViz from "./global-capital-and-policy/viz/FxInterestAreaViz";
import AdjustmentChannelViz from "./global-capital-and-policy/viz/AdjustmentChannelViz";
import BalanceOfPaymentsSortViz from "./global-capital-and-policy/viz/BalanceOfPaymentsSortViz";
import RolloverGapViz from "./global-capital-and-policy/viz/RolloverGapViz";
import RegimeLanesViz from "./global-capital-and-policy/viz/RegimeLanesViz";
import FactorIsolationViz from "./global-capital-and-policy/viz/FactorIsolationViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 수치는 설명을 위한 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 달러 빚인데 원화로 얼마를 더 내야 할까?</h2>
        <ShortExplainer spec={FX_START} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">국내에서 물건을 팔아 원화를 벌고 해외에서 빌린 달러를 갚는 회사가 있다. 판매량은 그대로여도 환율과 이자율이 달라지면 가진 돈으로 버틸 수 있는 기간이 짧아진다. 나라의 정책을 살필 때도 돈을 빌려 쓰는 회사의 장부까지 볼 이유다.</p>
<p className="leading-8">해외의 결정이 은행의 자금 사정과 회사의 지급액을 거쳐 투자와 고용에 얼마나 영향을 줄까? 같은 변화도 나라마다 결과가 다를 수 있으니 먼저 어떤 통화로 빌렸고 언제 갚아야 하는지 적어 보자.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">정책을 정하는 곳부터 회사가 돈을 갚는 곳까지 따라가 보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 누가 조건을 정하고 누가 돈을 갚을까?</h2>
        <ShortExplainer spec={POLICY_TO_FIRM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">정책을 정하는 곳은 돈을 빌리는 비용과 거래 규칙에 영향을 준다. 은행과 투자자는 그 조건을 보고 돈을 댄다. 회사는 빌려 쓴 돈을 사업으로 번 돈으로 갚는다.</p>
<p className="leading-8">버는 돈과 갚을 돈의 통화가 다르면 중간에 환전해야 한다. 정책 발표 뒤 환전 비용이 오르거나 외화를 구하기 어려워지면 회사가 실제로 행동을 바꿀 수 있다.</p>
        </div>
<FlowRail title="국제 자금이 회사에 들어와 상환으로 이어지는 과정" steps={[{"actor": "정책을 정하는 곳", "movement": "돈을 빌리는 비용과 거래 조건에 영향을 준다.", "receives": "은행과 투자자가 따를 조건"}, {"actor": "돈을 빌려주는 곳", "movement": "통화와 만기를 정해 돈을 빌려준다.", "receives": "훗날 상환을 청구할 권리"}, {"actor": "돈을 빌린 회사", "movement": "판매 대금을 바꿔 빚을 갚는다.", "receives": "투자와 고용에 쓸 여력"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이제 회사가 1억 달러를 빌렸다고 가정하고 얼마를 갚아야 할지 계산해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 원금 1억 달러가 1000억 원에서 1200억 원이 된다</h2>
        <FxInterestAreaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">회사가 1억 달러를 빌렸고 수입은 모두 원화로 들어온다. 환율이 달러당 1000원에서 1200원으로 오르고 연 이자율은 4%에서 6%로 바뀐다. 원금은 전액 다음 해 만기라고 가정한다. 특정 국가나 회사의 실제 수치가 아니다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">원금을 원화로 바꿔 계산하면 1000억 원에서 1200억 원으로 200억 원 늘어난다. 연 4%일 때 이자 400만 달러는 처음 환율로 40억 원이다. 바뀐 조건의 이자 600만 달러는 72억 원이다. 원금을 환산한 금액과 해마다 낼 이자가 얼마나 늘었는지 따로 적는다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">원금 환산액은 200억 원, 연 이자는 32억 원 늘었다. 이 차이를 만든 계약 조건은 무엇일까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 빌린 통화와 만기, 이자율을 다시 정하는 날</h2>
        <ShortExplainer spec={DATES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">수입과 지급에 각각 어떤 통화를 쓰는지, 원금을 언제 갚는지, 이자율을 언제 다시 정하는지 살핀다. 고정 이자율 계약이라면 시장금리가 올라도 이미 빌린 돈의 이자가 곧바로 바뀌지 않는다.</p>
<p className="leading-8">이 회사가 원금 상환일에 수출대금 1억 달러를 확실히 받는다면 어떨까? 그 돈을 원금 상환에 쓸 수 있다. 원화로 환산한 빚은 늘어도 따로 사야 하는 달러는 줄어든다. 수출대금이 제때 확실하게 들어온다는 조건이 중요하다.</p>
        </div>
<FlowRail title="외화로 빌릴 때 확인할 세 가지" steps={[{"actor": "어떤 통화로 벌까?", "movement": "들어오는 원화와 지급할 달러를 비교한다.", "receives": "환전할 금액"}, {"actor": "언제 갚을까?", "movement": "1년 뒤 만기와 판매 대금이 들어오는 날을 맞춰 본다.", "receives": "만기를 연장할 필요"}, {"actor": "이자는 언제 바뀔까?", "movement": "계약상 금리를 4%에서 6%로 다시 정하는 날을 확인한다.", "receives": "연 이자 72억 원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">회사 장부에서는 통화와 날짜가 중요했다. 나라에서는 환율을 안정시키는 비용을 어디에서 치를까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 환율을 유지하려면 무엇을 조정해야 할까?</h2>
        <AdjustmentChannelViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">시장에서 환율이 움직이면 외화 수요와 공급의 차이가 가격에 나타난다. 일정한 환율을 지키려면 외화를 직접 내놓거나 국내 통화량과 금리를 조정해야 할 수 있다.</p>
<p className="leading-8">자금이 국경을 넘는 일을 제한하면 돈이 급히 빠져나가는 속도를 늦출 수 있다. 대신 기업과 투자자는 그만큼 거래하기 어려워진다. 정책을 고르는 일에는 무엇을 조정하고 그 비용을 어디서 치를지 정하는 일도 들어 있다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">환율과 자금 이동이 달라질 때 회사 장부와 나라의 통계는 무엇을 기록할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 버는 통화가 다른 경우와 빚을 연장하지 못하는 경우</h2>
        <BalanceOfPaymentsSortViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">수입과 빚의 통화가 다르면 통화 불일치라고 한다. 만기가 된 빚을 새 빚으로 갚는 일은 차환이고, 그렇게 하지 못할 위험은 차환 위험이다. 통화당국이 필요할 때 쓸 수 있는 대외 자산인 외환보유액은 충격을 줄이는 주요 수단이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">해외와 오간 거래를 모은 장부가 국제수지다. 경상수지에는 상품과 서비스, 소득 등의 거래를 적는다. 금융계정에는 대외 금융자산과 부채의 거래를 적는다. 기존 자산이나 부채를 환율에 따라 다시 평가하면서 생긴 차이는 실제로 오간 거래와 구별한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">앞으로 쓸 외화를 미리 정한 가격에 사는 계약은 <Link to="/finance/markets/forwards-and-futures">선도와 선물</Link>에서 다룬다. 기준금리 변화가 전달되는 과정은 <Link to="/finance/banking/central-bank-and-policy-transmission">중앙은행을 다룬 글</Link>로 이어진다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">통화와 날짜, 거래와 평가를 구별했으니 처음 회사가 언제 현금이 모자랄지 살펴보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 은행이 8000만 달러만 연장하면 투자 예산은 어떻게 될까?</h2>
        <RolloverGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">다음 해에 은행이 1억 달러 가운데 8000만 달러만 연장한다고 하자. 회사는 나머지 2000만 달러를 구해야 한다. 환율이 달러당 1200원이면 240억 원이다. 이와 별도로 1억 달러 전액에 대한 연 이자 72억 원도 지급일에 맞춰 내야 한다.</p>
<p className="leading-8">쓸 수 있는 현금이 200억 원이라면 원금에서만 40억 원이 모자란다. 설비투자를 미루거나 자산을 팔 수도 있다. 여러 회사가 동시에 그렇게 하면 관련 산업의 수요와 자산가격도 바뀔 수 있다. 가능한 경우를 짚은 것이므로 금리가 오를 때마다 이런 일이 벌어진다고 단정할 수 없다.</p>
<p className="leading-8">반대로 같은 날 2000만 달러가 확실히 들어온다면 모자란 달러 원금을 채울 수 있다. 나라 전체의 외화 부채를 더한 값만으로는 회사마다 실제로 남는 위험을 알 수 없다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">빚은 1억 달러지만 연장하지 못한 원금으로 당장 필요한 돈은 240억 원이다. 국제 통계에서는 이 장부의 어느 부분까지 보일까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 국제 신용 통계로는 회사에 남은 위험을 다 알 수 없다</h2>
        <ShortExplainer spec={CREDIT_SCOPE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">BIS 글로벌 유동성 지표는 은행 대출과 국제채를 통해 비은행 차입자에게 공급한 신용을 추적한다. 아래 문구처럼 외화로 빌린 돈을 볼 때는 어떤 통화로 표시했는지가 중요하다.</p>
<p className="leading-8">예시의 1억 달러는 회사가 외화로 얼마나 빌렸는지 나타낸다. 하지만 통계 합계만으로 회사의 수출대금과 선도 계약은 알 수 없다. 부채 중 얼마를 상쇄할 수 있는지 알려면 별도 장부가 필요하다.</p>
        </div>
<SourceApplication source="BIS GLI · About" excerpt="The main focus is on foreign currency credit" application="1억 달러 빚은 환율 1000원에서 1000억 원, 1200원에서 1200억 원이다. 외화 신용 통계는 차입 규모를 보여 주지만 수출대금 2000만 달러로 얼마를 상쇄하는지까지는 알 수 없다." />
<CitationBlock source="BIS GLI · About" citeKey={1} href="https://data.bis.org/topics/GLI">BIS GLI의 About에서 2026-10-04에 문구를 확인했다. 예시의 금액은 이 글에서 따로 가정했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">통계에 잡힌 금액과 회사에 남는 위험을 구별했다. 이번에는 통화 제도가 다른 곳에서 같은 빚을 갚는다고 해 보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 달러 빚은 같아도 통화 제도가 다르면</h2>
        <RegimeLanesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">ECB는 유로 지역의 통화정책을 공동으로 정한다고 설명한다. 예시의 회사가 유로로 벌고 달러로 갚는다면 유로와 달러 사이의 환율은 여전히 중요하다. 다만 회원국 정부가 자기 나라에만 적용할 정책금리를 정해 해결할 수는 없다.</p>
<p className="leading-8">홍콩의 연계환율제는 달러와의 교환 비율을 정해진 범위에서 유지한다. 환율 움직임이 제한되므로 은행 자금과 금리가 어떻게 조정되는지 함께 봐야 한다. 원화가 달러당 1000원에서 1200원으로 움직인다고 놓은 예와 정책의 반응이 다르다.</p>
<p className="leading-8">미국·유로 지역·일본처럼 국제적으로 많이 빌리는 통화를 발행하는 곳과 한국·인도·브라질·남아공의 개별 차입자는 외화를 구하는 조건이 다르다. 비교할 때는 중앙은행의 발표만 보지 말고 외채의 통화, 단기 만기, 수출대금과 자금 이동 제한도 같은 기준일에 맞춰 살핀다.</p>
        </div>
<SourceApplication source="ECB · ECB, ESCB and the Eurosystem" excerpt="responsibility for monetary policy was transferred" application="유로 지역의 회사가 빌린 1억 달러는 여전히 달러로 갚아야 한다. 회원국의 통화정책 권한이 공동 체계로 넘어갔으므로 회사가 속한 국가가 독자적으로 금리를 바꾼다고 가정할 수 없다." />
<CitationBlock source="ECB · ECB, ESCB and the Eurosystem" citeKey={2} href="https://www.ecb.europa.eu/ecb/orga/escb/html/index.en.html">ECB의 ECB, ESCB and the Eurosystem에서 2026-10-04에 확인했다. 예시의 금액은 따로 가정했다.</CitationBlock><CitationBlock source="HKMA · Linked Exchange Rate System" citeKey={3} href="https://www.hkma.gov.hk/eng/key-functions/money/linked-exchange-rate-system/">HKMA · Linked Exchange Rate System</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">통화 제도와 회사 장부를 함께 봤다. 이제 정책 발표 뒤에 생긴 변화가 실제로 그 발표 때문인지 따져 보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 발표 뒤 가격이 움직였다면 발표가 원인일까?</h2>
        <FactorIsolationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">예상보다 금리를 적게 올리면 인상 당일에도 자산가격이 오를 수 있다. 원자재값과 기업 실적이 바뀌거나 지정학적 사건이 함께 일어날 수도 있다. 발표 전에 예상한 내용과 발표 뒤 새로 알게 된 내용의 차이를 봐야 한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">정책이 미친 영향을 검증하려면 결정 시각, 실제 차입 금리와 대출량, 환율, 영향을 덜 받는 회사의 반응을 함께 기록한다. 1억 달러 사례에서도 환율과 금리, 차환 거절을 하나씩 따로 바꿔야 무엇 때문에 현금이 모자랐는지 알 수 있다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">장부상 가능한 설명과 실제로 그 일이 일어났다는 증거를 구별했다. 아래 질문에서 지급액과 정책 결정 권한을 다시 짚어 보자.</p>
        <ReviewPrompts questions={["1억 달러 원금의 환산액과 연 이자는 각각 얼마나 늘었을까? (3절 참고)", "은행이 8000만 달러만 연장한다면 환율 1200원에서 원금을 갚을 돈이 얼마나 필요할까? (7절 참고)", "유로 지역 회원국과 홍콩에 원화 변동 사례를 그대로 적용할 수 없는 이유는 무엇일까? (9절 참고)"]} />
      </section>
    </div>
  );
}
