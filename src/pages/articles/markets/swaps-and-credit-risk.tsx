import ShortExplainer from "@/components/viz/ShortExplainer";
import { SWAP_RATE, SWAP_LEGS, SWAP_BASE, SWAP_CDS, SWAP_YEAR } from "./swaps-and-credit-risk/viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import BasisResidualViz from "./swaps-and-credit-risk/viz/BasisResidualViz";
import CashLegsViz from "./swaps-and-credit-risk/viz/CashLegsViz";
import CdsPayoutViz from "./swaps-and-credit-risk/viz/CdsPayoutViz";
import FixedTotalViz from "./swaps-and-credit-risk/viz/FixedTotalViz";
import PrincipalTimelineViz from "./swaps-and-credit-risk/viz/PrincipalTimelineViz";
import ThreeAmountsViz from "./swaps-and-credit-risk/viz/ThreeAmountsViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 공장 설비를 팔지 않고 이자 부담을 고정하는 법</h2>
        <ShortExplainer spec={SWAP_RATE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">공장 설비를 사려고 변동금리로 대출을 받은 회사가 있다. 매출은 천천히 변하는데 이자만 갑자기 늘면 공장을 운영하기 어렵다. 은행 대출을 그대로 둔 채 다른 계약에서 받는 돈으로 그 변화를 상쇄할 방법이 있을까?</p>
<p className="leading-8">은행에 내는 돈과 별도 계약으로 주고받는 돈을 한 장부에 적어 보자. 이자를 계산하는 기준액과 정기적으로 오가는 차액, 상대가 지급하지 못할 때의 손실이 얼마나 다른지 계산할 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">회사와 은행, 별도 계약 상대가 각각 어느 쪽에 돈을 낼까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 은행에 내는 이자와 다른 계약에서 받는 이자</h2>
        <ShortExplainer spec={SWAP_LEGS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">회사는 은행에 변동금리로 이자를 낸다. 다른 계약에서는 상대에게 고정금리로 계산한 돈을 내고 변동금리로 계산한 돈을 받는다. 은행에 내는 변동 이자와 상대에게 받는 변동 이자의 기준과 금액, 날짜가 맞으면 고정된 이자만 남는다.</p>
<p className="leading-8">은행 대출과 교환 계약은 다른 약속이다. 한쪽에서 받을 돈이 늦어져도 다른 쪽에 낼 의무는 그대로일 수 있다.</p>
        </div>
<FlowRail title="기존 빚과 별도 지급 교환" steps={[{"actor": "회사", "movement": "은행에 변하는 이자를 낸다.", "receives": "설비 자금 유지"}, {"actor": "교환 상대", "movement": "변하는 이자를 회사에 지급한다.", "receives": "회사에서 정해진 이자 수취"}, {"actor": "은행", "movement": "회사의 대출 이자를 받는다.", "receives": "원금과 이자 청구"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">회사에서 나간 돈과 들어온 돈을 10억 원 기준으로 같은 기간에 맞춰 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 10억 원의 이율 4%와 6%는 연간 이자 2000만 원 차이다</h2>
        <CashLegsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">회사가 10억 원을 빌렸다. 해당 1년의 대출금리가 6%이고 별도 계약에서는 같은 10억 원에 대해 4%를 내고 6%를 받는다고 하자. 계산 기간과 날짜가 같고 대출 가산금리는 없다는 가정이다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">은행에 6000만 원을 낸다. 다른 계약에서는 6000만−4000만=2000만 원을 받으니 회사의 순지출은 4000만 원이다. 이 계산을 하려고 10억 원을 다시 빌리거나 받을 필요는 없다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">원금과 실제로 오간 돈은 달랐다. 계약에서 무엇이 일치해야 이자 부담이 고정될까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 기준금리나 지급 날짜가 다르면 어떤 비용이 남을까?</h2>
        <BasisResidualViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">지급액을 계산할 때는 기준 금액과 이율, 적용 기간과 지급 날짜를 확인한다. 은행에 내는 이자와 스왑에서 받는 이자가 서로 다른 금리를 기준으로 하면 변동분이 완전히 상쇄되지는 않는다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">대출 6% 안에는 회사의 신용 때문에 추가된 1%가 있다고 하자. 교환 계약에서 기준 5%만 받는다면 고정 4% 외에 1%가 남는다. 똑같이 변하는 이자라고 부르는 것만으로 상쇄가 성립하지 않는다.</p>
        </div>
<FlowRail title="지급 약속의 내부 조건" steps={[{"actor": "얼마를 기준으로 하나?", "movement": "10억 원을 적는다.", "receives": "이자 계산의 크기"}, {"actor": "어떤 비율을 쓰나?", "movement": "고정 4%와 같은 기준의 변동을 적는다.", "receives": "두 지급액"}, {"actor": "언제 지급하나?", "movement": "같은 기간과 날짜를 맞춘다.", "receives": "순지급 가능 여부"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이율 이름이 같다고 이자가 모두 상쇄되지는 않는다. 원금을 다시 조달하지 않고 이자만 맞바꾸는 이유를 살펴보자.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 이자만 바꾸는 계약과 원금도 바꾸는 계약</h2>
        <ShortExplainer spec={SWAP_BASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">회사가 설비에 이미 10억 원을 썼다고 하자. 이자를 고정하고 싶다고 설비를 팔아 빚부터 갚을 필요는 없다. 별도 계약에서 변동 이자만큼 받으면 기존 대출을 유지하며 공장을 운영할 수 있다.</p>
<p className="leading-8">회사가 외화 원금도 필요하다면 시작과 끝에 서로 다른 통화의 원금을 바꾸는 계약이 필요할 수 있다. 원금 교환 여부는 교환 계약이라는 이름 하나로 정해지지 않는다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이자와 원금 가운데 무엇이 오가는지에 따라 계약을 구별할 수 있다.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 금리 스왑과 통화스왑, 신용부도스왑을 구별한다</h2>
        <ShortExplainer spec={SWAP_CDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">조건이 다른 두 지급 흐름을 맞바꾸는 계약이 스왑(swap)이다. 한쪽의 지급 흐름을 다리(leg)라고 부르고 이자를 계산하는 기준 금액은 명목원금이라고 한다. 같은 통화로 이자를 맞바꾸는 금리 스왑에서는 보통 명목원금이 오가지 않는다.</p>
<p className="leading-8">서로 다른 통화의 원금과 이자를 바꾸는 계약은 통화스왑이다. 정해진 신용 사건이 생기면 보상을 받는 대가로 일정한 간격으로 돈을 내는 계약을 신용부도스왑(CDS)이라고 한다. 여기서 신용 사건은 계약이 정한 부도·지급 불이행 등의 조건이다.</p>
<p className="leading-8">받을 돈과 낼 돈을 법적으로 합쳐 차액을 남기는 것은 상계이다. 현재 계약을 새 상대와 대체할 때의 가치는 시가이며 지급액을 계산하는 명목원금과 다르다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">지급 기준과 차액, 대체 가치를 구별했다. 같은 대출에서 기준금리가 바뀌면 누가 누구에게 돈을 줄까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 변동금리가 6%에서 2%로 내려가도 부담은 4%다</h2>
        <FixedTotalViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">처음에 은행에 6000만 원을 내고 스왑으로 2000만 원을 받아 순지출은 4000만 원이었다. 다음 기간에 기준금리가 2%로 내리면 어떨까? 은행에 2000만 원, 스왑 상대에게 4000만−2000만=2000만 원을 내므로 합계는 여전히 4000만 원이다.</p>
<p className="leading-8">따라서 금리 상승을 막는 대가로 금리 하락의 이득도 포기한다. 대출 원금·기준금리·기간이 같다는 조건이 깨지면 고정된 합계가 달라진다. 분기마다 계산하면 연이율에 실제 기간 비율을 곱해야 한다.</p>
<p className="leading-8">대출 가산금리가 1%라면 첫 기간 은행에 7000만 원을 내고 스왑에서 2000만 원을 받아 순지출은 5000만 원이다. 스왑이 회사 신용에 붙은 비용까지 지워 주지는 않는다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">10억 원을 기준으로 두 지급액을 계산했다. 공식 정의에서는 고정금리로 지급하는 금액을 어떻게 정할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 고정 이자 계산에 필요한 명목원금과 기간</h2>
        <ShortExplainer spec={SWAP_YEAR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">미국 상품선물거래위원회(CFTC) 사전의 Fixed-Float 설명은 고정금리에 명목원금을 곱해 지급액을 구한다. 사례의 10억 원에 연 4%를 적용하면 1년 동안 낼 돈은 4000만 원이다.</p>
<p className="leading-8">사전의 오래된 설명 예에는 지금 쓰지 않는 기준금리 명칭이 남아 있을 수 있다. 실제 신규 계약의 기준과 대체 조항은 현재 계약서를 읽어야 한다. 이 글의 6%는 특정 지표의 현재 수준이 아니다.</p>
        </div>
<SourceApplication source="CFTC · Swaps Report Data Dictionary, Fixed-Float" excerpt="a fixed rate of interest multiplied by a notional amount" application="10억 원×4%×1년=4000만 원이다. 같은 기간 변동 수취 6000만 원과 상계하면 회사가 2000만 원을 받는다." />
<CitationBlock source="CFTC · Swaps Report Data Dictionary, Fixed-Float" citeKey={1} href="https://www.cftc.gov/MarketReports/SwapsReports/DataDictionary/index.htm">원문 위치: CFTC · Swaps Report Data Dictionary, Fixed-Float · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이자율에 따라 정기적으로 내는 4000만 원과 신용 사건이 생길 때 지급하는 금액은 무엇이 다를까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 채권 손실을 보상받으려면 계약의 어떤 조건이 맞아야 할까?</h2>
        <CdsPayoutViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">10억 원어치 채권을 보유하고 CDS로 보호를 산 사람이 있다. 신용 사건이 난 뒤 채권 회수율을 40%라고 가정하자. 현금결제에 이 회수율을 쓰면 채권에서 4억 원, CDS에서 6억 원을 받는다. 정기 지급액과 보호를 판 상대가 부도날 가능성은 따로 살펴야 한다.</p>
        </div>
        <PrincipalTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">통화스왑에서는 10억 원과 약정 외화를 시작에 교환하고 만기에 되돌리는 구조가 있을 수 있다. 금리 스왑에서 원금이 움직이지 않는다는 설명을 통화스왑에 그대로 옮길 수 없다. 미국과 EU 모두 상품과 참여자에 따라 청산·담보 규칙이 다르므로 거래소 상장 여부만으로 규제 범위를 판단하지 않는다.</p>
        </div>
<SourceApplication source="CFTC · Swaps Report Data Dictionary, Credit Default Swaps" excerpt="should a credit event occur" application="10억 원 채권의 가정 회수율 40%에서 손실은 6억 원이다. 계약이 정한 신용 사건과 결제 조건이 충족되고 보호 매도자가 지급해야 6억 원 보상이 실현된다." />
<CitationBlock source="CFTC · Swaps Report Data Dictionary, Credit Default Swaps" citeKey={1} href="https://www.cftc.gov/MarketReports/SwapsReports/DataDictionary/index.htm">원문 위치: CFTC · Swaps Report Data Dictionary, Credit Default Swaps · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><CitationBlock source="ESMA · Clearing obligation and risk mitigation techniques under EMIR" citeKey={2} href="https://www.esma.europa.eu/post-trading/clearing-obligation-and-risk-mitigation-techniques-under-emir">ESMA · Clearing obligation and risk mitigation techniques under EMIR</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">신용 사건으로 받을 금액을 계산했더라도 실제로 얼마를 회수할지는 별개다. 상대방도 지급하지 못할 때를 살펴보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 명목원금과 시가만으로 최대 손실을 알 수 없는 이유</h2>
        <ThreeAmountsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">10억 원은 이자를 계산하는 기준이고 2000만 원은 이번 기간에 받을 차액이다. 오늘 계약을 다시 맺으려면 앞으로 남은 지급액의 현재가치를 구해야 한다. 국제결제은행(BIS)은 명목원금과 총시가, 상계 후 신용노출을 따로 집계한다. 여기서 신용노출은 총시가에 법적으로 유효한 양자 상계 계약을 반영한 값이다. 담보는 빼지 않는다.</p>
<p className="leading-8">CDS 매도자가 지급하지 못하면 6억 원 보호는 약정에만 남는다. 담보가 있어도 처분 가격·지급 지연·상계의 법적 효력을 확인해야 한다. 채권 부도와 보호 매도자 부도가 함께 발생할 수도 있다. 두 위험을 따로 더한 계산으로는 이때의 손실을 놓칠 수 있다.</p>
        </div>
<CitationBlock source="BIS · OTC derivatives statistics" citeKey={3} href="https://data.bis.org/topics/OTC_DER">BIS · OTC derivatives statistics</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">아래에서 10억 원을 기준으로 지급액을 계산하고 실현되는 손실과 구별해 보자.</p>
        <ReviewPrompts questions={["변동금리가 2%로 내려가면 회사가 은행과 스왑에 각각 내는 금액은 얼마일까? (답: 7절)", "10억 원 채권의 회수율 40%에서 CDS는 어떤 조건 아래 6억 원을 보상할까? (답: 9절)", "명목원금·당기 지급액·현재 시가를 하나의 손실액으로 읽으면 왜 틀릴까? (답: 10절)"]} />
      </section>
    </div>
  );
}
