import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOSS_TIME, LOSS_LEFT, LOSS_RISK, LOSS_TIER, LOSS_TOTAL } from "./securitization-and-tranches/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import CorrelatedDefaultViz from "./securitization-and-tranches/viz/CorrelatedDefaultViz";
import RiskRetentionShapeViz from "./securitization-and-tranches/viz/RiskRetentionShapeViz";
import SpvMoneyFlowViz from "./securitization-and-tranches/viz/SpvMoneyFlowViz";
import TrancheLossStackViz from "./securitization-and-tranches/viz/TrancheLossStackViz";
import TriggerWaterfallViz from "./securitization-and-tranches/viz/TriggerWaterfallViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 앞으로 받을 대출 상환금으로 지금 자금을 마련하는 법</h2>
        <ShortExplainer spec={LOSS_TIME} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">은행이 대출한 돈은 오랜 기간 조금씩 돌아온다. 은행이 앞으로 받을 상환금을 기다려 줄 투자자에게 그 권리를 넘기면 지금 쓸 돈을 마련할 수 있다. 투자자도 돈을 빌린 사람들을 직접 찾아다니지 않고 여러 대출에서 나오는 돈을 받는다.</p>
<p className="leading-8">대출을 한데 묶어도 빚을 갚지 못하는 사람이 생길 수 있다. 누가 상환금을 먼저 받고 돈이 모자라면 누구 몫부터 줄어드는지 같은 장부에서 계산해 보자.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">은행에 지금 들어오는 돈과 나중에 투자자에게 돌아갈 돈은 각각 어디에서 올까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 대출을 갚는 사람과 투자자 사이에서 누가 돈을 받을까?</h2>
        <SpvMoneyFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">은행이 대출금을 돌려받을 권리를 별도 기구에 넘긴다. 이 기구는 그 권리를 바탕으로 투자자에게 증권을 팔고, 받은 돈으로 은행에서 대출 자산을 산다. 상환금은 원래 은행 등이 계속 걷을 수도 있다.</p>
<p className="leading-8">원리금을 걷는 창구와 그 돈을 최종적으로 받을 주체가 다를 수 있다. 투자자는 어떤 권리가 법적으로 유효하게 넘어갔는지부터 확인해야 한다.</p>
        </div>
<FlowRail title="미래 대출 상환액의 이동" steps={[{"actor": "돈을 빌린 사람들", "movement": "약속한 원리금을 갚는다.", "receives": "대출 잔액 감소"}, {"actor": "별도 보유 기구", "movement": "넘겨받은 대출에서 돈을 모은다.", "receives": "정해진 순서로 지급"}, {"actor": "투자자들", "movement": "처음에 증권 매수대금을 낸다.", "receives": "미래 지급 청구권"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">별도 기구가 사들인 대출 원금이 총 100억 원이라면 세 순위의 투자자는 얼마씩 받을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 원금 100억 원을 70·20·10으로 나누면 누가 먼저 잃을까?</h2>
        <ShortExplainer spec={LOSS_LEFT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">은행이 원금 합계 100억 원인 대출을 별도 기구에 넘겼다. 먼저 받을 투자자 몫을 70억 원, 그다음을 20억 원, 마지막을 10억 원으로 정했다고 하자. 수수료와 이자, 지급 시점은 생략하고 최종 원금 손실만 계산하는 가정이다.</p>
<p className="leading-8">대출에서 8억 원을 회수하지 못했다. 마지막 몫 10억 원에서 8억 원을 빼면 2억 원만 남는다. 앞의 70억 원과 20억 원은 그대로이므로 전체 손실은 여전히 8억 원이다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">마지막 투자자가 손실을 모두 떠안은 이유는 무엇일까? 돈을 나누는 계약 조건을 확인해 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 돈을 받을 권리와 지급 순서는 서로 다른 계약 조건이다</h2>
        <TriggerWaterfallViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">우선 대출을 원래 금융회사 재산에서 법적으로 분리했는지 살핀다. 다음은 들어온 돈에서 수금 비용과 이자를 어떤 순서로 처리하는지 볼 차례다. 끝으로 원금이 모자라면 누구 몫부터 줄일지 확인한다.</p>
</div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">실제 계약은 일정 조건을 넘으면 뒤 순서 지급을 멈추고 앞 순서 원금부터 갚도록 할 수 있다. 원금 손실 모형 하나만으로 매달 분배 현금을 설명할 수 없는 이유이다.</p>
        </div>
<FlowRail title="묶음 안에서 확인할 질문" steps={[{"actor": "누구 재산인가?", "movement": "대출 권리의 이전을 확인한다.", "receives": "원래 회사 부도와 분리"}, {"actor": "어떤 순서로 주나?", "movement": "70 다음 20 다음 10을 적는다.", "receives": "지급 우선순위"}, {"actor": "부족하면 누가 잃나?", "movement": "10부터 손실을 흡수한다.", "receives": "8 손실 후 마지막 몫 2"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">재산을 넘기는 계약과 현금을 나누는 계약은 별개다. 투자자는 왜 뒤로 밀리는 조건을 받아들일까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 먼저 손실을 감수하는 쪽이 더 높은 수익을 기대하는 이유</h2>
        <ShortExplainer spec={LOSS_RISK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">먼저 돈을 받는 투자자는 기대 수익이 낮아도 받아들일 수 있다. 마지막에 받는 쪽은 손실을 먼저 감수하는 대가로 더 높은 수익을 기대한다.</p>
<p className="leading-8">원래 대출을 만든 곳이 위험을 전부 넘기고 수수료만 받으면 대출 심사를 느슨하게 할 유인이 생길 수 있다. 그래서 누가 어떤 위험을 계속 보유하는지와 대출 심사 자료가 중요하다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">누가 먼저 받고 누가 먼저 잃는지가 대출 심사에도 영향을 준다. 이때 재산과 지급 순위를 계약서에서 어떤 이름으로 구별할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 대출을 증권으로 바꾸는 유동화와 순위별 몫인 트랜치</h2>
        <ShortExplainer spec={LOSS_TIER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">미래에 들어올 돈을 바탕으로 거래할 수 있는 증권을 만드는 일을 유동화라고 한다. 자산을 따로 보유하는 기구는 특수목적기구(SPV)다. 처음에 대출을 내준 곳을 자산보유자 또는 기초자산을 만든 주체라고 부른다.</p>
<p className="leading-8">지급 순서와 손실 부담 순서에 따라 나눈 몫이 트랜치다. 먼저 받는 쪽을 선순위, 중간을 중순위, 마지막을 후순위라고 한다. 계약에 정해 둔 현금 배분 순서를 워터폴이라고 부른다.</p>
<p className="leading-8">대출 원금과 이자를 걷는 곳은 자산관리자(servicer)다. 기초자산이 주택담보대출이면 MBS, 다른 대출·채권 등이면 구조에 따라 ABS 등의 이름을 쓴다. 이 명칭만으로 보증이나 손실 순서를 알 수는 없다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 100억 원에서 대출 손실이 늘어날 때 어느 트랜치부터 얼마나 잃을까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 손실이 15억 원에서 35억 원으로 늘면 누가 더 잃을까?</h2>
        <TrancheLossStackViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">손실 8억 원은 후순위 10억 원 안에서 감당할 수 있다. 손실이 15억 원으로 늘면 후순위 10억 원을 모두 잃고 중순위에서도 5억 원을 잃는다. 선순위 70억 원은 그대로여서 남는 원금은 모두 85억 원이다.</p>
<p className="leading-8">손실이 35억 원이면 후순위 10억 원과 중순위 20억 원을 모두 잃고도 5억 원이 모자란다. 선순위는 65억 원을 회수한다. 손실률은 5÷70≈7.14%다. 선순위는 앞선 손실을 다른 몫에서 다 감당하지 못할 때부터 손실을 입는다.</p>
<p className="leading-8">대출자들이 빚을 일찍 갚으면 원금 손실이 없어도 받을 이자와 재투자 시점이 달라진다. 가격 위험, 조기상환, 실제 지급 순서와 최종 원금 손실을 구분해야 한다.</p>
        </div>
<AlgorithmBlock title="최종 원금 손실을 나누는 절차 (의사코드)" input={["총손실 L, 후순위 10, 중순위 20, 선순위 70 (억원)"]} steps={[{code:"후순위손실 ← min(L, 10)"},{code:"남은손실 ← max(L − 10, 0)"},{code:"중순위손실 ← min(남은손실, 20)"},{code:"선순위손실 ← min(max(L − 30, 0), 70)"}]} output="각 원금에서 해당 손실을 빼 회수액 계산; 총손실 합계는 min(L, 100)" />
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">세 순위가 잃은 돈을 더하면 대출에서 생긴 손실과 같다. 국제통화기금(IMF)이 설명한 순서에도 같은 계산을 적용해 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. IMF가 설명한 세 순위에 손실을 나눠 본다</h2>
        <ShortExplainer spec={LOSS_TOTAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">IMF는 유동화 구조를 후순위와 중순위, 선순위로 나눠 설명한다. 앞에서는 이 지급 순서에 따라 원금을 70·20·10으로 나눴다. 계산에 쓴 손실률은 설명용 가정이다. IMF가 실제 상품에서 관측한 손실률을 인용한 값으로 볼 수 없다.</p>
<p className="leading-8">설계가 순서를 바꾸어도 100억 원 자산에서 발생한 35억 원 손실은 총 35억 원으로 남는다. 계약 안에 외부 보증이나 초과 담보가 있으면 손실 부담 주체를 추가해 다시 계산해야 한다.</p>
        </div>
<SourceApplication source="IMF F&D · What Is Securitization?, three-tier structure" excerpt="junior, mezzanine, and senior tranches" application="가정한 70·20·10 구조의 손실 35억 원은 후순위 10, 중순위 20, 선순위 5로 배분된다. 순서를 나누어도 총손실은 줄지 않는다." />
<CitationBlock source="IMF F&D · What Is Securitization?, three-tier structure" citeKey={1} href="https://www.imf.org/external/pubs/ft/fandd/2008/09/basics.htm">원문 위치: IMF F&amp;D · What Is Securitization?, three-tier structure · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">35억 원을 누가 잃는지 살펴봤다. 처음 대출을 만든 회사도 그 위험을 일부 남겨 둬야 한다면 어떤 방식으로 나눠 가질까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 위험을 일부 보유하면 투자자의 원금도 보장될까?</h2>
        <RiskRetentionShapeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">EU 유동화 규정 Article 6은 적용 대상자가 경제적 이해관계를 원칙적으로 최소 5% 계속 보유하도록 하고 보유 방식도 정한다. 100억 원 사례에서 각 트랜치의 5%를 남기면 70억 원 중 3.5억 원, 20억 원 중 1억 원, 10억 원 중 0.5억 원으로 합계 5억 원이다. 같은 금액을 후순위로만 보유하면 손실을 입는 양상이 달라진다.</p>
<p className="leading-8">한국 금융위원회의 개정 자산유동화법 시행 자료도 원칙적으로 유동화증권 발행잔액의 5%를 보유할 의무와 예외 대상을 설명한다. 면제와 공시, 자산이 실제로 넘어갔다고 인정할 조건은 나라마다 달라 EU 조문을 그대로 적용할 수 없다. 일부 위험을 보유해도 투자자의 손실을 전부 보상한다는 보장은 없다.</p>
        </div>
<SourceApplication source="ESMA · Securitisation Regulation Article 6(3)(a)" excerpt="not less than 5 % of the nominal value of each of the tranches" application="100억 원의 70·20·10 각 몫을 5%씩 보유하면 3.5+1+0.5=5억 원이다. 후순위 5억 원 보유와는 손실 노출이 다르다." />
<CitationBlock source="ESMA · Securitisation Regulation Article 6(3)(a)" citeKey={2} href="https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/secr/article-6-risk-retention">원문 위치: ESMA · Securitisation Regulation Article 6(3)(a) · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><CitationBlock source="금융위원회 · 개정 자산유동화법 시행" citeKey={3} href="https://www.fsc.go.kr/po010102/81349">금융위원회 · 개정 자산유동화법 시행</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">위험을 나눠 갖는다고 원금이 보장되지는 않는다. 많은 사람이 한꺼번에 대출금을 못 갚으면 누가 손실을 떠안을까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 여러 대출이 동시에 부실해지면 선순위도 손실을 본다</h2>
        <CorrelatedDefaultViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">100개 대출이 산업과 지역에 따라 서로 독립적으로 영향을 받는다면 손실이 흩어질 수 있다. 반면 빌린 사람들이 같은 지역의 집값과 고용 사정에 의존한다면 어떨까? 불황에 여럿이 함께 빚을 못 갚을 수 있어 평소의 평균 부도율만 보고 30억 원이면 손실을 충분히 감당한다고 단정하기 어렵다.</p>
<p className="leading-8">법적 자산 이전이 무효일 수 있고 수금자가 받은 돈을 따로 보관하지 않을 수도 있다. 이때는 원래 회사의 부도가 현금 회수에 영향을 줄 수 있다. 기초대출 자료·동시 부도·회수율·지급 조건을 함께 검토해야 한다. 유동화증권을 다시 단기 차입으로 사면 <Link to="/finance/banking/repo-and-collateral-funding">레포 조달</Link>의 만기 위험도 추가된다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">누구의 재산인지, 어느 순위에서 먼저 손실을 보는지, 대출이 한꺼번에 부실해질 수 있는지 살펴봤다. 아래 질문에서 선순위까지 손실을 입는 조건을 다시 계산해 보자.</p>
        <ReviewPrompts questions={["100억 원을 70·20·10으로 나눴을 때 손실 15억 원은 누가 얼마씩 감당할까? (답: 7절)", "손실 35억 원이면 선순위 원금 손실률은 얼마일까? (답: 7절)", "각 트랜치 5% 보유와 후순위 5억 원 보유를 같은 위험으로 볼 수 있을까? (답: 9절)"]} />
      </section>
    </div>
  );
}
