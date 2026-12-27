import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXPECTED, STORY_ORDER, THREE_BOOKS, STORY_TERMS } from "./narratives-and-market-regimes/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CashSourceSortViz from "./narratives-and-market-regimes/viz/CashSourceSortViz";
import CashVsRateViz from "./narratives-and-market-regimes/viz/CashVsRateViz";
import CollateralChainViz from "./narratives-and-market-regimes/viz/CollateralChainViz";
import DilutionShareViz from "./narratives-and-market-regimes/viz/DilutionShareViz";
import DiscountedStreamViz from "./narratives-and-market-regimes/viz/DiscountedStreamViz";
import FeedbackBranchViz from "./narratives-and-market-regimes/viz/FeedbackBranchViz";
import ForecastRevisionViz from "./narratives-and-market-regimes/viz/ForecastRevisionViz";
import ValueRecursionViz from "./narratives-and-market-regimes/viz/ValueRecursionViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 수치는 설명을 위한 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 새 기술에 대한 기대가 언제 사업비로 이어질까?</h2>
        <ShortExplainer spec={EXPECTED} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">새 기술이 세상을 바꾼다고 많은 사람이 믿어도 모든 회사의 가치가 똑같이 오르지는 않는다. 어떤 회사가 그 기술로 돈을 벌고 그 돈이 누구에게 남을까? 그때까지 사업을 이어 갈 자금은 있을까? 답을 얻으려면 이야기가 실제로 매수 주문과 사업 자금으로 이어지는 과정을 살펴야 한다.</p>
<p className="leading-8">한 회사에서 기대와 자산가격, 새로 조달한 돈, 실제 생산 결과를 차례로 살펴보자. 가격이 오른 사실과 약속한 현금을 벌어들인 사실은 각각 다른 증거가 필요하다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계획을 발표한 사람과 실제로 돈을 낸 사람부터 따라가 보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 발표는 주문을 바꾸고 사업 결과는 기대를 바꾼다</h2>
        <ShortExplainer spec={STORY_ORDER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">기업이 미래 계획을 설명하면 투자자는 그 계획을 얼마나 믿는지에 따라 얼마에 살지 다시 정한다. 가격이 오르면 기업이 새 지분을 팔아 사업비를 마련하기 쉬워질 수 있다. 사업 결과가 나오면 투자자는 기대를 고친다.</p>
<p className="leading-8">언론과 대중은 이 과정의 일부를 널리 알린다. 하지만 이야기가 널리 퍼졌다고 해서 돈이 저절로 움직이지는 않는다. 실제 주문이 들어왔는지, 누가 돈을 댔는지 따로 확인해야 한다.</p>
        </div>
<FlowRail title="계획 발표에서 사업 결과까지" steps={[{"actor": "기업과 정책 담당자", "movement": "계획과 지원 조건을 발표한다.", "receives": "투자자가 보이는 반응"}, {"actor": "투자자와 자금 공급자", "movement": "얼마에 살지 정하고 자금을 댄다.", "receives": "회사에 대한 청구권"}, {"actor": "사업 현장", "movement": "설비를 갖추고 제품을 판다.", "receives": "실제로 번 돈과 다음 판단의 근거"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">기대가 바뀐 때와 실제로 돈이 들어온 때를 구별해 각각 숫자를 붙여 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 매년 남길 현금을 100에서 150으로 고쳐 본다</h2>
        <DiscountedStreamViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">한 회사가 주주 전체에게 남길 현금의 전망이 매년 100에서 150으로 바뀌었다고 하자. 기다림과 위험을 감수하는 대가로 요구하는 연 수익률은 10%에서 8%로 낮아졌다. 첫 지급은 1년 뒤이고 같은 금액이 매년 영원히 이어진다는 가정이다.</p>
<p className="leading-8">이 조건에서 회사 평가액은 100÷0.10=1000에서 150÷0.08=1875로 늘어난다. 그런데 첫해가 끝나고 보니 현금이 105였다고 하자. 150은 전망이다. 105는 이 예에서 관측했다고 가정한 결과다. 둘은 같은 사실이 아니다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">1875는 회사 전체의 평가액이고 105는 첫해 실적이다. 회사가 새로 자금을 조달한다면 주주 한 사람이 받을 몫은 어떻게 달라질까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 미래의 현금, 오늘 가치, 한 주의 몫</h2>
        <ShortExplainer spec={THREE_BOOKS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">첫째, 회사가 언제 얼마를 벌어서 주주에게 남길지 적는다. 둘째, 불확실한 미래의 돈이 오늘 얼마의 가치가 있는지 구한다. 셋째, 새로 돈을 댄 사람과 기존 주주가 그 돈을 어떻게 나눌지 적는다.</p>
<p className="leading-8">사업이 실제로 좋아져도 새 투자자에게 큰 몫을 넘겼다면 기존 한 주의 몫은 조금만 늘 수 있다. 회사 전체 가치가 얼마나 늘었는지와 한 주에 돌아가는 몫이 얼마나 늘었는지 나눠 보는 이유다.</p>
        </div>
<FlowRail title="평가액을 읽을 때 던지는 세 질문" steps={[{"actor": "매년 얼마나 남길까?", "movement": "매년 100이던 전망을 150으로 높인다.", "receives": "앞으로 지급할 예상액"}, {"actor": "오늘 가치는 얼마일까?", "movement": "요구하는 연 수익률도 10%에서 8%로 바꾼다.", "receives": "1000에서 1875로 늘어난 평가액"}, {"actor": "누구와 나눌까?", "movement": "회사가 새 지분을 발행할 수 있다.", "receives": "기존 한 주가 차지하는 몫"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">그런데 회사는 미래의 현금이 들어오기 전에 사업비부터 마련해야 한다. 누가 그 돈을 댈까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 공장이 돈을 벌기 전에 건설비를 내려면</h2>
        <FeedbackBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">제품을 팔아 현금을 벌기 전에 공장을 지어야 한다면 전망을 믿고 먼저 돈을 댈 사람이 필요하다. 좋은 기술을 알아봐도 투자한 돈을 회수할 때까지 사업을 이어 가야 한다.</p>
<p className="leading-8">가격이 오르면 자금을 마련하기 쉬워지고 그 돈으로 생산을 늘려 처음 기대를 일부 실현할 수 있다. 반대로 과장된 계획을 믿고 수요보다 큰 설비를 지으면 나중에 실제로 남는 돈이 기대보다 적을 수 있다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">기대에서 시작한 사업이 다시 기대를 바꾼다. 이 과정에서 쓰는 용어와 숫자를 짝지어 보자.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 시장 서사와 할인율, 지분 희석을 구별한다</h2>
        <ShortExplainer spec={STORY_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">미래를 설명하며 시장에 퍼지는 이야기를 시장 서사라고 한다. 미래의 현금을 오늘 가치로 바꿀 때 쓰는 요구 수익률은 할인율이다. 새 지분을 발행해 기존 한 주가 차지하는 소유 비율이 줄어드는 일을 희석이라고 한다.</p>
<p className="leading-8">가격이 자금조달을 바꾸고 그 돈이 다시 실적과 기대를 바꾸는 과정을 되먹임이라고 한다. 돈을 빌려 자기자본의 손익이 커지는 레버리지와 자금이 모자라는 과정은 <Link to="/finance/risk/margin-collateral-and-leverage">담보와 현금 시점</Link>에서 이어진다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">매년 150을 예상했고 할인율은 8%였다. 첫해에 105만 남았다면 회사 가치와 주주의 몫을 어떻게 계산할까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 200을 마련하는 데 지분을 얼마나 넘길까?</h2>
        <ValueRecursionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">매년 같은 현금이 계속되면 1년 뒤 첫 지급액 C를 받은 다음에도 지금과 같은 흐름이 남는다. 따라서 오늘 가치 V는 그 돈 C와 이후의 가치 V를 합쳐 할인한 값이다. V=(C+V)÷(1+r)를 정리하면 rV=C가 되고 V=C÷r이다. 같은 현금이 매년 이어지고 할인율 r이 양수라는 가정에서 나온 식이다.</p>
<DilutionShareViz />
<p className="leading-8">가치 1000인 회사가 공정한 가격으로 새 지분을 발행해 200을 받으면 새 투자자의 몫은 200÷1200≈16.67%다. 회사의 기존 가치를 1875로 평가하면 같은 200의 몫은 200÷2075≈9.64%다. 평가액이 높아지면 더 적은 비율의 지분으로 같은 투자비를 마련할 수 있다.</p>
<ForecastRevisionViz />
<p className="leading-8">첫해에는 105만 남고 그 뒤로 다시 매년 150이 남는다고 보면 오늘 가치는 (105+1875)÷1.08≈1833.33이다. 앞으로도 매년 105가 남는다고 전망을 바꾸면 105÷0.08=1312.5다. 첫해 실적이 낮았다는 사실과 그 차이가 영구히 이어지리라는 예상은 구별해야 한다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">그러면 회사에 실제로 들어온 돈 중 어느 부분을 실적으로 볼까? 회계 기준의 원문과 견줘 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 들어온 현금을 영업과 투자, 자금조달로 나눈다</h2>
        <CashSourceSortViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">IAS 7은 현금흐름을 활동별로 구분한다. 실제로 남은 105가 제품을 팔아 번 돈일 수도 있고 자산을 판 돈일 수도 있다. 새 투자자에게서 받은 200은 따로 봐야 한다. 어떤 활동에서 왔느냐에 따라 앞으로도 같은 돈이 들어올 가능성이 다르다.</p>
<p className="leading-8">주주에게 남길 현금 105가 표에 적힌 영업현금흐름과 같다고 단정할 수 없다. 유지 투자와 이자, 세금, 부채 상환과 새 차입을 어디까지 반영했는지 밝혀야 평가식의 분자에 주주 몫을 넣을 수 있다.</p>
        </div>
<SourceApplication source="IFRS · IAS 7, About" excerpt="investing or financing cash flows" application="첫해에 실제로 남은 105와 증자로 받은 200은 다른 활동에서 온 돈이다. 200을 반복해서 얻을 영업 성과로 세면 매년 150이 남는다는 가설을 잘못 뒷받침한다." />
<CitationBlock source="IFRS · IAS 7, About" citeKey={1} href="https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/">IFRS의 IAS 7, About에서 2026-10-04에 문구를 확인했다. 예시의 금액은 따로 가정했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">돈이 어디서 왔는지 구분했다. 이번에는 가격이 내려가 새 자금을 마련하기 어려워질 조건을 살펴보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 담보를 다시 평가할 때 가격 하락이 더 커질 수 있다</h2>
        <CollateralChainViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">BIS에 실린 뉴욕 연방준비은행 총재의 연설에서는 시장 유동성이 나빠지면 자금조달이 더 어려워질 수 있다고 설명한다. 거래와 자금조달이 연결되는 과정에 관한 설명이다. 개별 기술이 실패했다는 사실을 증명하는 연구로 쓸 수는 없다.</p>
<p className="leading-8">처음 담보를 평가한 금액이 1875였다가 전망을 고쳐 1312.5로 낮췄다고 하자. 담보로 인정하는 비율이 같아도 빌릴 수 있는 금액은 30% 줄어든다. 대출자가 이 가격을 실제로 담보에 적용해 다시 평가한다면 강제 매각이 이어질 수 있다.</p>
<p className="leading-8">나라마다 누가 보조금을 정하고 예산을 집행하는지, 기관투자자에게 어떤 투자 의무가 있는지, 외국 자금이 어떤 조건에서 움직이는지가 다르다. 같은 기술 소식에 대한 반응을 비교하려면 먼저 누가 가격을 보고 자금을 늘리거나 줄일 수 있는지 살핀다.</p>
        </div>
<SourceApplication source="BIS · Market and funding liquidity, overview" excerpt="creating a negative feedback dynamic" application="매년 남을 현금의 전망이 150에서 105로 바뀔 때 할인율 8%로 구한 가치는 1875에서 1312.5로 30% 줄어든다. 실제로 이 가격에 따라 담보 인정액이 줄고 자금이 모자라면 추가 매도로 이어질 수 있다." />
<CitationBlock source="BIS · Market and funding liquidity, overview" citeKey={2} href="https://www.bis.org/speeches/20160502-market-and-funding-liquidity-overview">BIS의 Market and funding liquidity, overview에서 2026-10-04에 문구를 확인했다. 예시의 금액은 따로 가정했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이제 가격이 내린 이유가 처음 전망이 틀렸기 때문인지 확인할 수 있는 자료부터 정해 보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 가격을 보지 않고도 전망이 틀렸는지 확인하려면</h2>
        <CashVsRateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">매년 150이 남으리라는 전망은 고객 수, 고객당 실제 회수액, 생산 원가, 유지 투자와 지급 시점으로 점검한다. 정부가 시장을 키우리라는 전망은 발표한 금액과 실제 예산 통과, 집행, 허가를 구별해 본다. 가격이 올랐다는 사실만으로 이 조건들을 확인했다고 볼 수 없다.</p>
<p className="leading-8">첫해에 105만 남은 이유가 단순한 지연인지 앞으로도 수익이 계속 낮을지 두 가설을 나눈다. 다음 기간에 수주한 물량을 얼마나 납품하고 돈을 얼마나 회수했는지 비교할 시점을 정한다. 할인율이 다시 10%가 되면 매년 105가 남을 때의 가치는 1050이다. 실적과 할인율의 변화도 따로 계산해야 한다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">어떤 기록이 전망과 어긋나는지 미리 정해 뒀다. 아래 질문으로 첫해 실적과 이후의 전망을 구별해 보자.</p>
        <ReviewPrompts questions={["같은 200을 조달할 때 회사 가치가 1000인 경우와 1875인 경우 새 투자자 몫은 각각 얼마일까? (7절 참고)", "첫해에만 105가 남을 때와 앞으로 매년 105가 남을 때 평가액은 왜 다를까? (7절 참고)", "증자로 받은 200을 영업 성과로 세면 어떤 가설을 잘못 뒷받침할까? (8절 참고)"]} />
      </section>
    </div>
  );
}
