import ShortExplainer from "@/components/viz/ShortExplainer";
import { CLAIM_DESK, CLAIM_ISSUER, CLAIM_EXIT, CLAIM_TIME, CLAIM_PENSION, CLAIM_TERM, CLAIM_FLOW } from "./financial-products-and-claims/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import AmortizationSplitViz from "./financial-products-and-claims/viz/AmortizationSplitViz";
import ConditionalPayoffViz from "./financial-products-and-claims/viz/ConditionalPayoffViz";
import ContractCashflowViz from "./financial-products-and-claims/viz/ContractCashflowViz";
import DcDbLossViz from "./financial-products-and-claims/viz/DcDbLossViz";
import DepositLatticeViz from "./financial-products-and-claims/viz/DepositLatticeViz";
import DepositLimitUnitsViz from "./financial-products-and-claims/viz/DepositLimitUnitsViz";
import DerivativeNamesGridViz from "./financial-products-and-claims/viz/DerivativeNamesGridViz";
import ElbExitsViz from "./financial-products-and-claims/viz/ElbExitsViz";
import GlidePathLossViz from "./financial-products-and-claims/viz/GlidePathLossViz";
import MmfFeeBranchViz from "./financial-products-and-claims/viz/MmfFeeBranchViz";
import ReitWaterfallViz from "./financial-products-and-claims/viz/ReitWaterfallViz";
import RepaymentCellsViz from "./financial-products-and-claims/viz/RepaymentCellsViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 창구에서 가입해도 받을 권리는 다르다</h2>
        <ShortExplainer spec={CLAIM_DESK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">같은 은행 창구에서 가입한 두 상품이 모두 해마다 돈을 준다고 하자. 원금을 돌려받을 조건도 같을까? 은행이 갚는 돈인지, 여러 자산을 운용한 결과로 받는 돈인지, 정해진 사건이 일어나야 받을 수 있는 돈인지부터 확인해야 한다.</p>
<p className="leading-8">돈을 맡기거나 빌리는 계약을 놓고 먼저 묻는다. 누구에게 지급할 의무가 있을까? 언제 얼마를 주고받고 약속을 못 지키면 누가 손실을 먼저 질까? 낯선 나라에서 처음 보는 상품도 광고에 나온 이름보다 그 뒤의 지급 조건부터 살필 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">돈을 청구할 권리가 있다면 가입 화면에 나온 회사와 실제 돈을 줄 회사가 같은지부터 살펴보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 상품을 판 곳이 돈도 갚을까?</h2>
        <ShortExplainer spec={CLAIM_ISSUER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">판매 창구는 계약을 소개한 대가로 수수료를 받을 수 있다. 돈을 실제로 갚는 곳이나 자산을 보관하는 곳은 따로 있기도 하다. 약속한 사건이 일어났는지 확인하는 관리자도 필요할 수 있다.</p>
<p className="leading-8">투자자는 이 연결을 보며 어느 회사가 실패하면 자기 돈에 영향이 오는지 찾는다. 돈을 빌리는 사람은 같은 장부의 반대편에서 언제 얼마를 지급해야 하는지 적는다.</p>
        </div>
<FlowRail title="판매 화면에서 실제 지급자까지" steps={[{"actor": "고객", "movement": "1000만 원을 내거나 빌린다.", "receives": "지급받을 권리 또는 갚을 의무"}, {"actor": "판매 창구", "movement": "상품과 계약 조건을 연결한다.", "receives": "판매 보수"}, {"actor": "지급자와 보관처", "movement": "약정 또는 보유 자산에 따라 지급한다.", "receives": "계약 조건과 손실 부담"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">판매와 지급, 자산 보관의 역할을 구분했다면 1000만 원이 누구에게서 누구에게로 가는지 따라가 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 1000만 원을 맡길 때와 1000만 원을 빌릴 때</h2>
        <ContractCashflowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">

<p className="leading-8">1000만 원을 연 4%로 1년 맡기면 약속대로 지급될 때 1040만 원을 받는다. 같은 1000만 원을 연 6%로 1년 빌려 만기에 한꺼번에 갚는다면 1060만 원을 낼 차례다. 세금과 수수료, 월별 날짜 차이를 생략한 가정이다.</p>
<p className="leading-8">또 다른 계약은 1000만 원으로 산 자산이 900만 원이 되면 그 결과를 고객이 받는다. 마지막 계약은 정해진 사고가 생겨야 지급한다. 같은 1000만 원이지만 돈이 생기는 조건이 네 가지로 다르다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">확정한 금액을 받을 때와 원리금을 갚을 때, 운용 결과를 나눌 때와 사고가 생겼을 때를 나눠 봤다. 계약서 어디에서 이 조건을 확인할 수 있을까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 계약서에서 만기와 중도 해지 조건을 찾는다</h2>
        <ShortExplainer spec={CLAIM_EXIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">계약서에서 법적으로 돈을 지급할 주체와 내가 가진 권리를 찾는다. 언제 얼마를 받거나 내는지, 금액을 어떻게 정하며 그 전에 계약을 끝낼 방법이 있는지 적어 보자. 부도나 해지 때 남는 몫도 확인해야 한다.</p>
<p className="leading-8">연 4%라는 숫자만으로는 1년 중간에 돈을 찾아도 같은 이자를 받는지 알 수 없다. 주기적으로 지급하는 상품도 재원을 확인해야 한다. 새로 번 돈을 주는지 내 원금 일부를 돌려주는지 본다.</p>
        </div>
<FlowRail title="1000만 원 계약에서 여는 질문" steps={[{"actor": "누가 지급하나?", "movement": "은행·발행자·보유 자산을 구별한다.", "receives": "청구 대상"}, {"actor": "언제 얼마인가?", "movement": "만기·분할 지급·사건을 적는다.", "receives": "현금 일정"}, {"actor": "일찍 나가면?", "movement": "매도·환매·해지 조건을 본다.", "receives": "받는 금액과 비용"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">수익률 외에도 지급자와 금액, 지급일, 중도에 나갈 조건이 다르다. 같은 돈을 두고 다양한 계약이 생기는 데는 이유가 있다.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 생활비와 사고 비용은 언제 필요할까?</h2>
        <ShortExplainer spec={CLAIM_TIME} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">다음 달에 쓸 생활비라면 곧바로 꺼낼 수 있어야 한다. 수십 년 뒤에 쓸 돈은 다른 자산에 오래 둘 수도 있다. 가족에게 사고가 날 때 필요한 비용은 시기를 미리 정하기 어려워 여럿이 나눠 부담하는 계약이 쓰인다.</p>
<p className="leading-8">같은 자산도 법적 계좌와 세금 규칙에 따라 인출 시점이나 비용이 달라진다. 계좌에 세제 혜택이 있어도 안에 든 자산의 가격 위험이 자동으로 사라지지는 않는다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">돈이 필요한 시점과 감당할 위험을 구분하면 상품마다 어떤 역할을 맡는지도 달라진다.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 예금부터 연금까지 돈을 지급하는 조건</h2>
        <ShortExplainer spec={CLAIM_PENSION} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">은행이 약정대로 갚는 고객 돈은 예금이고 고객이 금융회사에 갚을 돈은 대출이다. 발행자의 원리금 지급 약속은 채권, 남는 이익과 재산을 나누는 몫은 주식이다. 은행 장부와 주식·채권의 원리는 각각 <Link to="/finance/banking/bank-balance-sheet-and-deposit-creation">예금 생성</Link>, <Link to="/finance/markets/equity-claims-and-valuation">주식 청구권</Link>, <Link to="/finance/markets/bond-pricing-and-yield-curve">채권 가치</Link>에서 더 살펴볼 수 있다.</p>
<p className="leading-8">여러 자산을 모아 운용한 몫은 펀드이다. ETF·ETN의 법적 차이는 <Link to="/finance/markets/funds-etfs-and-etns">상장상품 글</Link>에서 다룬다. 부동산을 보유·운영하거나 관련 금융에 투자하는 회사의 구조는 리츠, REIT이다. 임대수입이 있더라도 주주의 지급은 부채·운영비·투자 지출을 거친다.</p>
<p className="leading-8">보험은 정해진 사고가 일어나면 돈을 지급한다. 연금은 노후 소득을 마련할 제도나 계좌다. 급여 산식을 약속하면 DB(확정급여), 적립한 돈과 운용 결과가 급여를 좌우하면 DC(확정기여)라고 한다. 개인 연금계좌에도 예금이나 펀드를 담을 수 있다.</p>
<p className="leading-8">채권의 지급 약속에 지수 등에 따른 조건을 결합한 것은 구조화증권이다. 현금과 가까워 보이는 MMF는 단기 금융자산을 담은 펀드이며 은행 예금과 다르다. 사모펀드는 모집과 거래 방식의 분류이고 그 안의 자산·부채·환매 제약을 따로 읽어야 한다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">누가 언제 얼마를 주는지에 따라 상품을 구별했다. 이번에는 1000만 원을 언제 갚느냐에 따라 이자와 손익이 얼마나 달라지는지 계산해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 연 6%로 빌려도 갚는 일정에 따라 총이자가 달라진다</h2>
        <RepaymentCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">1000만 원을 만기에 갚으면 1년 내내 그 금액에 이자가 붙어 총이자는 60만 원이다. 원금을 매달 똑같이 나눠 갚으면 어떨까? 첫 달에는 1000만 원에 이자가 붙지만 마지막 달에는 83만3333원에만 붙는다. 월 이율을 0.5%로 단순화하면 총이자는 0.5%×1000만×(12+11+…+1)÷12=32만5000원이다.</p>
<AmortizationSplitViz />
<p className="leading-8">매달 원금과 이자를 합친 지급액을 같게 만드는 방식은 또 다르다. 남은 원금에 이자를 먼저 계산하고 같은 지급액에서 이를 뺀 나머지가 원금을 줄인다. 금리뿐 아니라 총지급액·중도상환 비용·변동금리 재설정과 월별 감당 가능액을 비교해야 한다.</p>
<p className="leading-8">1000만 원짜리 구조화증권이 만기에 원금과 지수 상승의 50%를 지급하되 수익 상한이 10%라는 가정을 둔다. 지수가 30% 올라도 계산 수익 15%에 상한을 적용해 지급액은 1100만 원이다. 발행자 부도나 중도 매각 가격은 이 만기 계산으로 해결되지 않는다.</p>
        </div>
<CitationBlock source="CFPB · How does paying down a mortgage work?" citeKey={1} href="https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/">CFPB · How does paying down a mortgage work?</CitationBlock>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">상환 일정과 지급 조건에 따라 금액이 달라졌다. 공식 자료에서 설명하는 구조화증권의 두 요소가 이 계약에서는 어디에 해당할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 원금을 주겠다는 약속은 누가 지킬까?</h2>
        <ShortExplainer spec={CLAIM_TERM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">SEC는 구조화증권에 채권과 파생상품 요소가 함께 들어 있다고 설명한다. 이 예에서 1000만 원을 돌려주겠다는 약속은 채권에 해당한다. 지수 상승 참여율과 상한은 파생 조건이다. 발행자가 약속을 지킬 능력과 지수 조건을 함께 살펴야 한다.</p>
<DcDbLossViz />
<p className="leading-8">연금도 같은 방식으로 읽는다. DOL이 구분하는 DB는 산식으로 약속한 급여, DC는 계좌 적립액과 운용 결과가 중심이다. 가정한 DC 적립금 1000만 원이 900만 원으로 줄면 미래 지급 재원이 줄어든다. DB의 약속한 급여가 같은 운용 손실만큼 자동으로 줄지는 않는다. 다만 적립 부족과 지급 주체의 건전성을 봐야 한다.</p>
<DerivativeNamesGridViz />
<p className="leading-8">한국의 ELS는 주식·주가지수 등의 조건으로 지급액이 달라지는 주가연계증권이다. DLS는 금리나 환율, 원자재·신용 사건 등 다른 조건을 붙이는 파생결합증권을 가리킨다. ELB·DLB는 만기 원금 지급을 약속하는 파생결합사채로 구별하지만 그 약속은 발행자의 지급 능력에 의존한다. 미국 문서의 ELN은 주가연계 채무라는 표현이다. 한국의 어느 한 상품 분류와 이름만으로 같다고 볼 수 없다.</p>
<ConditionalPayoffViz />
<p className="leading-8">손실 문턱을 가진 설명용 계약을 생각해 보자. 투자액은 1000만 원이다. 최종 기준가격이 처음의 60% 이상이면 1060만 원을 받는다. 60% 미만이면 원금에 최종 가격 비율을 곱해 받는다고 정한다. 최종 61%에서는 1060만 원이지만 59%에서는 590만 원이다. 두 가격의 작은 차이가 지급액 470만 원 차이를 만든다. 이는 단순화한 가정이다. 실제 ELS는 중간 관측일의 조기상환이나 기간 중 장벽 통과 조건이 붙을 수 있다. 여러 자산 중 최저 성과를 쓰기도 한다.</p>
<ElbExitsViz />
<p className="leading-8">앞의 50% 참여·10% 상한 계약과 이 손실 문턱 계약은 모두 조건부 지급이지만 손실 모습은 다르다. 한국거래소에 공시된 2026년 DB 드림빅 제92회 ELB 설명서도 발행자 지급불능과 만기 전 현금화 위험을 구분한다. 만기에 1000만 원을 약속받아도 급한 중도상환 때는 960만 원으로 평가될 수 있다. 발행자가 갚지 못하면 원금을 잃을 수도 있다. 960만 원은 설명용 가정이다.</p>
<GlidePathLossViz />
<p className="leading-8">연금 안의 TDF, 타깃데이트펀드는 목표 연도에 가까워지며 자산 배분을 바꾸는 상품이다. 가정한 배분이 주식 80%·채권 20%에서 40%·60%로 바뀐다고 하자. 주식이 20% 하락하고 채권이 그대로일 때 단순 손실은 16%에서 8%로 줄어든다. 배분 변화 경로가 글라이드패스이다. 같은 목표 연도라도 경로와 보수가 다르고 목표일의 원금이나 생활비를 보장하지 않는다. 계좌의 세제 혜택과 안에 담긴 상품의 손실은 별개다.</p>
        </div>
<SourceApplication source="SEC · Investor Bulletin: Structured Notes, What are Structured Notes?" excerpt="a bond component and an embedded derivative" application="1000만 원의 원금 지급 약속과 지수 상승 50% 참여·수익 상한 10% 조건을 구별한다. 지수가 30% 올라도 지급액은 1100만 원이다. 발행자의 신용 위험은 따로 살핀다." />
<CitationBlock source="SEC · Investor Bulletin: Structured Notes, What are Structured Notes?" citeKey={2} href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-76">원문 위치: SEC · Investor Bulletin: Structured Notes, What are Structured Notes? · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><CitationBlock source="US DOL · Types of Retirement Plans" citeKey={3} href="https://www.dol.gov/general/topic/retirement/typesofplans">US DOL · Types of Retirement Plans</CitationBlock>
<CitationBlock source="DB증권 · 제92회 ELB 투자설명서, 2026-07-30" citeKey={8} href="https://kind.krx.co.kr/external/2026/07/30/000632/20260730001461/10603.htm">DB증권 · 제92회 ELB 투자설명서, 2026-07-30</CitationBlock>
<CitationBlock source="SEC · Target Date Funds, 2025-03-25" citeKey={9} href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/target-date-funds-investor-bulletin">SEC · Target Date Funds, 2025-03-25</CitationBlock>
<CitationBlock source="신한투자증권 · ELS/DLS 기초자산 분류" citeKey={11} href="https://www.shinhansec.com/wts/wealth-management/els/els_guide_invest_tab1/contents.do">기초자산에 따른 분류(주식·주가지수는 ELS·ELB, 원자재·환율·금리·신용 등은 DLS·DLB)와 “낙아웃형 ELB는 주가가 하락하더라도 만기까지 보유 시 원금이 지급된다” 문구를 확인한다. 페이지는 자바스크립트 렌더링이 필요해 브라우저로 열어 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">상품의 약속과 자산 성과를 분리했다. 예금 보호 문구가 나라별로 어디까지 적용되는지 대조한다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 예금보호 한도를 적용할 때 합쳐서 세는 돈</h2>
        <DepositLimitUnitsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">한국에서는 2025년 9월 1일부터 일반적인 보호 대상 예금의 한도가 원금과 소정의 이자를 합쳐 1억 원으로 올랐다. 한 사람의 보호 대상 예금을 같은 금융회사 안에서 합산한다. 같은 은행에 계좌를 여러 개 만들어도 한도는 늘지 않고 금융회사가 다르면 회사별 한도를 적용한다.</p>
<p className="leading-8">다만 같은 금융회사 안에서도 퇴직연금(DC형과 IRP 등에서 예금 같은 보호상품으로 운용하는 금액), 연금저축, 사고보험금은 사회보장적 성격 때문에 일반 예금과 별도로 각각 1억 원 한도를 적용한다(금융위원회 2025-07-22 보도자료). 펀드처럼 지급액이 운용실적에 연동되는 상품은 보호 대상이 아니다.</p>
<p className="leading-8">1000만 원 1년 4% 예금의 1040만 원은 해당 보호 대상이고 다른 합산 예금이 없다는 조건에서 한도 안에 든다. 원금 9900만 원과 보호 대상 이자 400만 원이면 합계는 1억300만 원이다. 기본 한도를 넘는 300만 원은 그 한도 안에 포함되지 않는다.</p>
<DepositLatticeViz />
<p className="leading-8">미국 FDIC의 기본 한도 25만 달러는 예금자와 가입 은행, 소유권 범주를 기준으로 적용한다. EU의 10만 유로 보호도 해당 예금자와 은행을 기준으로 따진다. 자격을 갖춘 예금에 적용하는 제도이므로 같은 은행에서 산 펀드나 주식, 구조화증권의 시장 손실에는 적용되지 않는다.</p>
        </div>
<SourceApplication source="금융위원회 · 2025-09-01 예금보호한도 시행" excerpt="예금보호한도 1억원(원금 및 이자 포함)" application="1000만 원 예금과 이자 40만 원은 다른 합산 상품이 없다면 1040만 원이다. 원금만 보고 보호 여부를 판단하지 않고 같은 회사의 보호 대상 금액을 합산한다." />
<CitationBlock source="금융위원회 · 2025-09-01 예금보호한도 시행" citeKey={4} href="https://www.fsc.go.kr/po010105/85200">원문 위치: 금융위원회 · 2025-09-01 예금보호한도 시행 · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><CitationBlock source="금융위원회 · ’25.9.1일부터 예금을 1억원까지 보호합니다 (2025-07-22 보도자료)" citeKey={12} href="https://fsc.go.kr/edu/news/85077">“동일한 금융회사나 상호조합·금고 안에서도 사회보장적인 성격을 감안하여 일반 예금과 별도로 보호한도를 적용하고 있는 퇴직연금, 연금저축, 사고보험금 역시 올해 9.1일부터 1억원까지 보호된다.” 한국 관할 · 2026-10-09 원문 확인.</CitationBlock><CitationBlock source="FDIC · Deposit insurance calculator rules" citeKey={5} href="https://edie.fdic.gov/print.html">FDIC · Deposit insurance calculator rules</CitationBlock><CitationBlock source="EBA · Deposit Guarantee Schemes data" citeKey={6} href="https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/depositor-protection/deposit-guarantee-schemes-data">EBA · Deposit Guarantee Schemes data</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">어디까지 합쳐서 보호하는지 확인했다면 높은 지급률의 재원이 무엇인지도 살펴보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 배당률이나 약정금리만으로 위험을 비교하기 어려운 이유</h2>
        <ShortExplainer spec={CLAIM_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<ReitWaterfallViz />
<p className="leading-8">리츠가 임대료로 100을 받았다. 운영비 30과 이자 20, 수선 지출 25를 내면 현금은 25가 남는다. 비교를 위한 가정이다. 법적 배당 기준이나 세무상 이익은 이 계산과 다를 수 있다. 빌린 돈이나 자산을 판 돈까지 배당했다면 같은 지급률을 유지할 수 있을지도 따져야 한다.</p>
<p className="leading-8">보험에서는 <Link to="/economics/institutions/insurance-risk-pooling">사건·면책·공동 부담</Link>을 확인한다. 연금계좌는 인출 조건과 담긴 상품을 보고, 구조화증권은 만기 지급과 중도 매각, 발행자 부도를 따로 본다. 예금으로 묶인 돈도 생활비에 필요한 날짜보다 늦게 풀리면 비용이 생긴다. 권리와 손실, 필요한 날짜를 맞춘 뒤 수익을 비교해야 한다.</p>
<p className="leading-8">단기 국채나 기업의 단기 채무를 담는 MMF는 보유 자산의 이자에서 비용을 뺀 결과를 투자자에게 돌려준다. 1000만 원어치 펀드 지분이 신용 손실 등으로 995만 원이 되면 5만 원 손실이다. 단기라는 사실만으로 은행 예금 보호가 붙지 않는다. 예금형 현금 계좌와 이름이 비슷해도 실제 법적 상품을 확인한다.</p>
<MmfFeeBranchViz />
<p className="leading-8">미국 MMF도 유형에 따라 고정 또는 변동 NAV를 쓴다. 개인용·정부 MMF 대부분은 좌당 1.00달러의 고정 NAV를 목표로 하고, 기관용 prime·tax-exempt MMF는 NAV를 변동시켜야 한다. 환매 조건도 유형마다 다르다.</p>
<p className="leading-8">SEC가 2023년 7월 12일 채택한 개정은 환매를 일시 중단하는 게이트 조항을 없애고, 기관용 prime·tax-exempt MMF에는 하루 순환매가 순자산의 5%를 넘으면 유동성 수수료를 의무로 물리게 했다(유동성 비용이 미미한 경우 제외). 정부 MMF가 아닌 펀드는 이사회가 판단하면 재량으로 수수료를 물릴 수 있다.</p>
<p className="leading-8">채권 펀드의 <Link to="/finance/markets/bond-pricing-and-yield-curve#duration">금리 민감도</Link>와 해외 자산의 <Link to="/finance/markets/funds-etfs-and-etns#limits">환헤지 여부</Link>는 지급 통화를 읽는 과정에서 확인한다. 지급률을 높인 <Link to="/finance/markets/covered-calls-and-income-funds">커버드콜</Link>은 상승 권리를 판 대가가 섞이고, <Link to="/finance/markets/securitization-and-tranches">유동화</Link>는 같은 대출 손실을 받는 순서를 나눈다. 상품명이 달라도 어떤 돈에서 지급받는지로 연결할 수 있다.</p>
        </div>
<CitationBlock source="SEC · Publicly Traded REITs" citeKey={7} href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-65">SEC · Publicly Traded REITs</CitationBlock>
<CitationBlock source="SEC · Money Market Funds" citeKey={10} href="https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-5">고정 NAV(“seek to keep their NAV at a stable $1.00 per share”)와 기관용 prime·tax-exempt MMF의 변동 NAV를 확인한다. 이 페이지에는 유동성 수수료 설명이 없어 아래 SEC 보도자료로 따로 확인했다.</CitationBlock>
<CitationBlock source="SEC · Press Release 2023-129, Money Market Fund Reforms (2023-07-12)" citeKey={13} href="https://www.sec.gov/newsroom/press-releases/2023-129">“the amendments will require institutional prime and institutional tax-exempt money market funds to impose liquidity fees when a fund experiences daily net redemptions that exceed 5 percent of net assets, unless the fund’s liquidity costs are de minimis.” 미국 관할 · 2026-10-09 원문 확인.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">낯선 상품에도 같은 질문을 던져 보자. 아래 사례에서 지급 조건과 상환 일정을 직접 비교할 수 있다.</p>
        <ReviewPrompts questions={["1000만 원을 연 6%로 빌리면 만기 일시상환과 월 원금균등 상환의 총이자는 각각 얼마일까? (답: 7절)", "지수가 30% 올라도 50% 참여·10% 상한 상품이 1150만 원을 주지 않는 이유는 무엇일까? (답: 7절)", "같은 은행에 보호 대상 예금 계좌를 둘로 나누면 기본 보호 한도가 두 배가 될까? (답: 9절)"]} />
      </section>
    </div>
  );
}
