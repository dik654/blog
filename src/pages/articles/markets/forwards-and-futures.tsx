import ShortExplainer from "@/components/viz/ShortExplainer";
import { WHEAT_COST, WHEAT_TERMS, WHEAT_CASH, WHEAT_MOVE, WHEAT_EARLY, WHEAT_KIND, WHEAT_DAY, WHEAT_FARM } from "./forwards-and-futures/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CashTimingViz from "./forwards-and-futures/viz/CashTimingViz";
import FxForwardViz from "./forwards-and-futures/viz/FxForwardViz";
import HarvestCoverViz from "./forwards-and-futures/viz/HarvestCoverViz";
import HedgeNetViz from "./forwards-and-futures/viz/HedgeNetViz";
import RollCurveViz from "./forwards-and-futures/viz/RollCurveViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 석 달 뒤 밀값이 오르면 빵집은 어떻게 될까?</h2>
        <ShortExplainer spec={WHEAT_COST} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">빵값은 정해 놨는데 석 달 뒤에 살 밀값은 모른다. 원료비가 많이 오르면 빵집에 이익이 남지 않을 수 있다. 반대로 농가는 수확할 때 밀값이 내릴까 걱정한다. 두 사람이 미리 거래가격을 정하면 각자 감당하기 힘든 가격 변동을 줄일 수 있다.</p>
<p className="leading-8">약속한 가격과 그날의 시장가격에 차이가 나면 누가 얼마를 부담할까? 밀을 건네기 전에 먼저 내야 할 돈과 실제 밀값이 계약 가격과 다르게 움직일 가능성까지 살펴보자.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">두 사람이 밀값을 정한 뒤 약속이 지켜지는지는 누가 관리할까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 밀을 사고파는 두 사람과 계약 이행을 관리하는 곳</h2>
        <ShortExplainer spec={WHEAT_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">둘이 직접 계약하면 밀의 품질과 인도 날짜를 각자 필요한 조건에 맞출 수 있다. 반면 여러 사람이 같은 계약을 사고팔려면 규격을 통일하고 계약 상대가 바뀐 뒤에도 누가 돈을 지급할지 정해야 한다.</p>
<p className="leading-8">중간의 관리자는 가격 변화에 따라 돈을 주고받게 할 수 있다. 덕분에 손실을 뒤로만 미루지 않지만 실제 물건 대금보다 먼저 현금을 준비해야 한다.</p>
        </div>
<FlowRail title="원료 가격을 정하는 약속" steps={[{"actor": "제빵업자", "movement": "나중에 밀을 살 값을 정한다.", "receives": "원료비 계획"}, {"actor": "농가", "movement": "나중에 밀을 팔 값을 정한다.", "receives": "판매대금 계획"}, {"actor": "이행 관리자", "movement": "지급 능력과 중간 정산을 확인한다.", "receives": "계약 지속 여부"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">밀 100톤을 거래하기로 한 두 사람에게 정산 시점이 왜 중요한지 살펴보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 밀 100톤을 톤당 30만 원에 사기로 했다</h2>
        <ShortExplainer spec={WHEAT_CASH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">제빵업자와 농가가 3개월 뒤 밀 100톤을 톤당 30만 원에 사고팔기로 했다. 만기 시장가격은 35만 원이나 25만 원이고 수량은 그대로라고 하자. 중간에 가격이 31만 원까지 오른 날도 있었다고 가정한다.</p>
<p className="leading-8">약속한 총대금은 3000만 원이다. 35만 원이면 시장대금은 3500만 원이라 구매자는 500만 원 유리하다. 25만 원이면 시장대금은 2500만 원이라 구매자가 500만 원 더 낸다. 농가의 차이는 정확히 반대이다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 500만 원이 한 사람에게는 이익이고 상대에게는 손실이다. 이 금액을 계산하려면 계약서 어디를 봐야 할까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 밀 거래 계약에서 먼저 정할 다섯 가지</h2>
        <ShortExplainer spec={WHEAT_MOVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">계약서에는 어떤 물건을 얼마나 거래할지, 적용할 가격과 계산 날짜는 무엇인지, 마지막에 무엇을 건넬지 적는다. 밀은 품질이나 인도 장소에 따라서도 가격이 달라진다.</p>
<p className="leading-8">실물 100톤을 넘길 수도 있고, 비교 가격과 30만 원의 차액만 주고받을 수도 있다. 차액으로 끝내더라도 제빵업자는 실제 밀을 별도로 사야 한다.</p>
        </div>
<FlowRail title="하나의 가격 약속 안에서 확인할 질문" steps={[{"actor": "어떤 물건인가?", "movement": "품질과 장소, 100톤을 적는다.", "receives": "실제 구매와 대응"}, {"actor": "언제 얼마인가?", "movement": "3개월 뒤 톤당 30만 원을 적는다.", "receives": "약정대금 3000만 원"}, {"actor": "어떻게 끝내나?", "movement": "실물 또는 차액 정산을 정한다.", "receives": "인도와 현금 준비"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">차액을 주고받는 일과 실제 밀을 사는 일은 별개다. 계약 조건을 통일하고 만기 전에 정산하면 무엇이 달라질까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 규격을 맞추면 거래가 쉽고 매일 정산하면 현금이 필요하다</h2>
        <ShortExplainer spec={WHEAT_EARLY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">맞춤 약속은 공장에 필요한 품질과 날짜를 정확히 넣을 수 있다. 하지만 상대방이 못 갚으면 다른 거래를 구해야 한다. 공통 규격은 기존 계약을 반대 거래로 줄이기 쉽지만 내 물건과 완전히 맞지 않을 수 있다.</p>
<p className="leading-8">밀 100톤을 팔기로 한 뒤 하루에 톤당 1만 원 오르면 매도자는 100만 원을 잃는다. 그날 정산하면 미지급액이 쌓이는 일을 줄일 수 있다. 다만 아직 수확대금을 받지 않은 농가는 100만 원을 따로 마련해야 한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">규격에 맞춰 거래할 수 있지만 중간에 현금이 필요할 수도 있다. 이런 계약과 맞춤 계약을 어떻게 구별할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 선도와 선물은 계약 방식이고 헤지는 거래 목적이다</h2>
        <ShortExplainer spec={WHEAT_KIND} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">거래할 가격과 조건을 당사자끼리 정하는 계약이 선도(forward)다. 선물(futures)은 거래소 규격에 맞춰 거래하며 청산기관이 이행을 관리한다. 선물의 손익을 날마다 반영하는 절차가 일일 정산이다.</p>
<p className="leading-8">기존에 가진 위험을 다른 거래로 줄이는 행동이 헤지이다. 이행을 뒷받침하려고 맡기는 돈은 증거금이며 물건값의 선납액과 다르다. 실제 현물가격과 계약이 참조하는 가격의 차이를 베이시스라고 한다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계약 방식과 목적을 알았으니 처음의 100톤을 사는 데 실제로 얼마를 냈는지 계산해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 현물 대금에 계약 손익을 더하면 실제로 얼마를 냈을까?</h2>
        <HedgeNetViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">

<p className="leading-8">만기에 밀값이 35만 원이면 제빵업자는 현물 100톤에 3500만 원을 내고 선도 계약에서 차액 500만 원을 받는다. 순지출은 3000만 원이다. 밀값이 25만 원이면 현물 대금 2500만 원에 계약 손실 500만 원을 더 내므로 지출은 똑같이 3000만 원이다.</p>
<CashTimingViz />
<p className="leading-8">선물 가격이 30만→31만 원으로 오른 날 매수자는 100만 원을 받고 매도자는 100만 원을 낸다. 그 뒤 31만→35만 원으로 오르면 어떻게 될까? 매도자가 매수자에게 추가로 내는 돈은 그 기간을 합쳐 400만 원이다. 전체 차액 500만 원은 같아도 돈이 오가는 날짜는 다르다.</p>
<p className="leading-8">마지막 실제 밀값이 36만 원인데 정산 기준은 35만 원이라면 구매자는 3600만−500만=3100만 원을 낸다. 위치나 품질의 차이가 고정하려던 대금에 100만 원을 남긴 것이다.</p>
<RollCurveViz />
<p className="leading-8">선물형 펀드가 만기 직전의 밀 100톤 계약을 닫고 다음 만기 100톤으로 바꾸는 경우도 보자. 가까운 계약이 톤당 30만 원이고 다음 계약이 31만5000원이라고 가정한다. 그다음 만기까지 현물이 30만 원에 머물고 새 선물도 그 가격에 수렴하면 매수 계약은 100×(30만−31만5000)=−150만 원이다. 현물 가격이 제자리여도 계약 보유 손익은 음수다.</p>
<p className="leading-8">만기가 다른 계약으로 바꾸는 일을 롤오버라고 한다. 교체하면서 새 계약이 어떤 가격을 거치느냐에 따라 달라지는 수익을 롤 수익이라고 부른다. CME는 현물보다 선물 가격이 높으면 콘탱고, 낮으면 백워데이션이라고 설명한다. 이 예에서는 먼 만기일수록 가격이 높아지는 곡선과 그 반대의 곡선을 비교한다. 31만5000원에 새로 계약하는 순간 1만5000원의 차이가 곧바로 손실로 확정될까? 이 예의 손실은 새 계약의 가격이 이후 30만 원으로 내려온다고 가정했기 때문에 생긴다. 펀드 전체 성과에는 담보로 둔 현금의 이자와 보수도 반영한다.</p>
        </div>

<CitationBlock source="CME · Contango, Backwardation and Convergence" citeKey={4} href="https://www.cmegroup.com/education/courses/introduction-to-ferrous-metals/what-is-contango-and-backwardation">“When a market is in contango, the forward price of a futures contract is higher than the spot price.” 만기 수렴은 “as the futures contract approaches maturity, the futures price will converge with the spot price, otherwise an arbitrage opportunity would exist.” CME Institute 철강(ferrous) 과정 2강 · 2026-10-09 브라우저로 렌더링한 페이지 원문과 대조했다.</CitationBlock>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">최종 지출은 3000만 원이고 중간에 주고받은 돈은 100만 원이었다. 거래소는 왜 만기 전에 정산할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 거래소는 왜 만기 전에 가격을 다시 매길까?</h2>
        <ShortExplainer spec={WHEAT_DAY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">CME는 손실이 쌓이지 않도록 만기 전에 계약 가치를 다시 평가한다. 실제로 얼마나 자주 평가하고 고객이 언제까지 돈을 내야 하는지는 상품과 청산 조건, 중개 계약을 확인해야 한다.</p>
<p className="leading-8">예시의 100만 원은 손실이 확정되어 영원히 회복되지 않는다는 뜻이 아니다. 가격이 되돌아오면 반대 방향 정산이 생길 수 있어도 오늘 요구된 돈은 오늘 필요하다.</p>
        </div>
<SourceApplication source="CME · Understanding Margin Changes, margin philosophies" excerpt="We mark positions to market twice a day" application="100톤×(31만−30만)=100만 원이다. 가정한 매수 포지션은 100만 원을 받고 매도 포지션은 낸다. 실제 계약 승수와 정산가는 거래소 명세를 따른다." />
<CitationBlock source="CME · Understanding Margin Changes, margin philosophies" citeKey={1} href="https://www.cmegroup.com/education/articles-and-reports/understanding-margin-changes">“We mark positions to market twice a day to prevent losses from accumulating over time.” Matthew Waldis(CME Clearing), 2020-03-25 글 · 2026-10-09 브라우저로 렌더링한 페이지 원문과 대조했다. 미국 CME Clearing의 관행이며, 예시의 금액은 별도 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">밀값이 오를 때 농가가 중간에 낸 100만 원은 나중에 밀을 팔아 받을 돈과 어떤 관계가 있을까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 같은 매도 계약이 농가와 투기자에게 가져오는 차이</h2>
        <ShortExplainer spec={WHEAT_FARM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">밀값이 35만 원이면 농가는 밀을 팔아 3500만 원을 받고 선물에서 500만 원을 잃어 3000만 원을 남긴다. 밀을 보유하지 않은 매도자는 어떨까? 상쇄할 매출이 없어 500만 원을 잃는다. 같은 매도 계약도 원래 가진 위험에 따라 헤지가 될 수도 있고 투기가 될 수도 있다.</p>
<FxForwardViz />
<p className="leading-8">한국과 미국의 거래소 상품은 계약 단위·최종결제·증거금 통화가 각각 다르다. 특히 외환 선도는 두 통화의 돈을 빌리고 맡기는 비용도 반영한다. 달러당 1000원, 원화 연 4%, 달러 연 2%라면 1년 뒤 비용이 맞는 단순 가격은 1000×1.04÷1.02≈1019.61원이다. 이는 자유로운 차입·예치와 거래비용 없음이라는 가정이며 실제 환율 예측값이 아니다.</p>
        </div>
<SourceApplication source="CME · Performance Bonds/Margins FAQ" excerpt="debited and credited accordingly" application="30만 원에서 31만 원으로 변할 때 농가의 선물 계좌는 100만 원 감소한다. 수확대금은 아직 없으므로 계좌 잔고와 납부 시한을 별도로 맞춰야 한다." />
<CitationBlock source="CME · Performance Bonds/Margins FAQ" citeKey={2} href="https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins/faq-performance-bonds-margins.html">원문 위치: CME · Performance Bonds/Margins FAQ · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><CitationBlock source="BIS · Covered interest parity lost" citeKey={3} href="https://www.bis.org/publ/qtrpdf/r_qt1609e.htm">BIS · Covered interest parity lost</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 매도 계약도 기존 사업과 합쳐야 위험이 줄었는지 알 수 있다. 수량과 지급 시기까지 맞아야 하는 이유를 살펴보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 수확량이 줄거나 정산할 돈이 부족하면 위험이 남는다</h2>
        <HarvestCoverViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">

<p className="leading-8">가뭄으로 60톤만 수확했는데 100톤을 팔기로 했다면 팔 밀이 없는 40톤이 문제다. 밀값이 크게 오르면 수확한 밀을 판 돈만으로 선물 손실을 메우기 어렵다. 수확량 전망과 계약 수량을 함께 다시 살펴야 한다.</p>
<p className="leading-8">중간 증거금을 못 내서 매도 계약을 닫으면 만기까지 계산했던 고정 대금은 실현되지 않는다. 이 위험은 <Link to="/finance/risk/margin-collateral-and-leverage">담보와 현금 시점</Link>에서 더 자세히 살펴본다. 만기 연장을 위해 계약을 교체할 때도 새 가격과 거래비용을 다시 부담한다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">가격과 수량, 지급 시기가 어긋나면 어느 쪽에 위험이 남을까? 아래에서 같은 100톤을 거래한 두 사람의 장부를 대조해 보자.</p>
        <ReviewPrompts questions={["밀값 25만 원일 때 현물 구매와 계약 손익을 합한 지출은 얼마일까? (답: 7절)", "실제 밀값 36만 원과 정산가 35만 원이 다르면 얼마의 위험이 남을까? (답: 7절)", "농가의 수확량이 60톤으로 줄면 100톤 매도가 왜 위험해질까? (답: 10절)"]} />
      </section>
    </div>
  );
}
