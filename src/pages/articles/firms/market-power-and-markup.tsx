import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PRICE_PLANS, PROFIT_INPUT, TWO_TOTALS, MORE_REVENUE, PRICE_TAKER, COURNOT, ELASTICITY, SELLING_EXIT } from "./market-power-and-markup/viz/sectionHeads.shorts";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import PriceChoiceViz from "./market-power-and-markup/viz/PriceChoiceViz";
import MarkupViz from "./market-power-and-markup/viz/MarkupViz";
import MarkupDenominatorViz from "./market-power-and-markup/viz/MarkupDenominatorViz";
import RevenueChordViz from "./market-power-and-markup/viz/RevenueChordViz";
import ProfitCurveViz from "./market-power-and-markup/viz/ProfitCurveViz";
import DemandPointsViz from "./market-power-and-markup/viz/DemandPointsViz";
import SurplusAreaViz from "./market-power-and-markup/viz/SurplusAreaViz";
import ProfitLimitsViz from "./market-power-and-markup/viz/ProfitLimitsViz";
import { sale, welfare } from "./market-power-and-markup/model";
function SalesTable({ quantities }: { quantities: number[] }) {
  return <div className="my-6 overflow-x-auto"><table className="w-full text-left text-sm">
    <caption className="mb-3 text-left leading-6">(가정) 같은 수요·단위 비용 7 · 같은 기간의 대안 비교</caption>
    <thead><tr>{["수량", "가격", "매출", "비용", "이익"].map(t => <th scope="col" className="p-2" key={t}>{t}</th>)}</tr></thead>
    <tbody>{quantities.map(q => { const s = sale(q); return <tr key={q} className="border-t border-border"><th scope="row" className="p-2">{q}</th>{[s.price, s.revenue, s.cost, s.profit].map((v, i) => <td className="p-2" key={i}>{v}</td>)}</tr>; })}</tbody>
  </table></div>;
}
function SurplusTable() {
  return <div className="my-6 overflow-x-auto"><table className="w-full text-left text-sm">
    <caption className="mb-3 text-left leading-6">(가정) 동일 수요·비용·고정비 0 · 소비자와 생산자의 잉여</caption>
    <thead><tr>{["수량", "소비자", "생산자", "합계", "손실"].map(t => <th scope="col" className="p-2" key={t}>{t}</th>)}</tr></thead>
    <tbody>{[6, 3].map(q => { const s = welfare(q); return <tr key={q} className="border-t border-border"><th scope="row" className="p-2">{q}</th>{[s.consumer, s.producer, s.total, s.lost].map((v, i) => <td className="p-2" key={i}>{v}</td>)}</tr>; })}</tbody>
  </table></div>;
}
/** 동일 가격·선형 수요·비용의 가정 사례. 원문의 수치나 실제 업체의 관측값은 아니다. */
export default function MarketPowerAndMarkupArticle() {
  return <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 하나 더 팔았는데 남는 돈이 줄었다</h2>
        <ShortExplainer spec={PRICE_PLANS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 물건을 파는 업체가 가격을 10에서 9로 내릴지 고민한다. 10을 받으면 3개, 9를 받으면 4개가 팔릴 것 같다. 더 팔면 매출은 늘겠지만 만드는 데 드는 비용도 늘어난다. 가격을 내려서 이익이 늘어날지 알려면 두 변화를 함께 계산해야 한다.</p>
          <p className="leading-7">같은 기간에 한 가지 물건을 모두에게 같은 가격으로 파는 두 계획을 견줘 보자. 가격마다 몇 개가 팔리고 하나 만드는 데 얼마가 드는지 적으면 실제로 남는 돈을 계산할 수 있다. 이어서 수량을 조금씩 바꿀 때의 식과 가격에 수요가 반응하는 정도, 성사되지 않은 거래의 가치를 살핀다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-muted-foreground">가격을 정하기 전에 업체가 알아야 할 값은 무엇일까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 가격마다 몇 개가 팔리고 얼마가 들까?</h2>
        <ShortExplainer spec={PROFIT_INPUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            이 업체는 가격마다 팔릴 개수와 그만큼 만드는 비용을 알아야 한다. 가격에 판매량을 곱하면 매출이고 매출에서 비용을 빼면 이익이다. 같은 기간의 판매 계획 가운데 가장 큰 이익이 남는 쪽을 찾는다. 팔지 않아도 된다면 그 선택도 함께 비교한다.
          </p>
          <p className="leading-7">설명을 위해 숫자를 정했다(가정). 한 개 만드는 데 7이 들고 처음에 따로 내는 비용은 없다. 필요한 만큼 만들 수 있다고 본다. 세금과 외부 피해, 품질 차이와 미래 수요 변화는 뺐다. 실제 매장에서는 가격을 바꿀 때 수요표 자체도 달라질 수 있다.</p>
          <p className="leading-7">이번에는 업체가 가격을 정해 판매량에 영향을 줄 수 있다고 가정한다. 어느 설비가 유리해지는 최소 수량 하나로 그 힘이 어디서 나왔는지 설명할 수는 없다. 앞 글에서 비교한 생산비와 지금 살피는 판매 조건을 각각 확인해야 한다.</p>
        </div>
        <FlowRail title="가격 선택에서 이익 비교까지" steps={[
          { actor: "가격별 주문", movement: "같은 기간에 팔릴 수량과 그만큼 생산할 여력이 있는지 살핀다.", receives: "비교할 가격과 수량" },
          { actor: "매출과 비용", movement: "가격 × 수량에서 그만큼 만드는 비용을 뺀다.", receives: "대안별 이익" },
          { actor: "전체 선택 비교", movement: "다른 수량과 생산 한도, 팔지 않는 선택도 함께 살핀다.", receives: "조건 안에서 가장 큰 이익" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-muted-foreground">10을 받는 경우와 9를 받는 경우에 같은 비용표를 써 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 3개와 4개를 팔 때 매출과 이익</h2>
        <ShortExplainer spec={TWO_TOTALS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">10을 받고 3개를 팔면 매출은 10 × 3 = 30이다. 비용이 7 × 3 = 21이므로 9가 남는다. 9를 받고 4개를 팔면 매출은 9 × 4 = 36이고 비용은 7 × 4 = 28이다. 남는 돈은 8이다.</p>
          <p className="leading-7">가격을 내리면 매출이 6 늘지만 비용은 7이 더 든다. 이익은 오히려 1 줄어든다. 네 번째 물건에서 받을 9와 비용 7만 비교하면 이 차이가 보이지 않는다. 같은 가격을 받는 앞의 세 개에서도 매출이 달라졌기 때문이다.</p>
          <p className="leading-7">두 경우는 같은 기간의 판매 계획이다. 이미 판 물건의 가격을 고쳐 고객에게 환불하는 상황은 아니다. 계속 10을 받으면 세 개에 30을 받을 수 있었고 처음부터 9를 받으면 네 개에 36이 들어온다고 비교한다.</p>
        </div>
        <SalesTable quantities={[3, 4]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-muted-foreground">한 개 더 팔아 받은 돈과 앞의 세 개에서 덜 받은 돈을 나눠 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 새로 받은 9에서 앞의 세 개로 덜 받은 3을 뺀다</h2>
        <PriceChoiceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">10을 받을 때보다 가격을 9로 낮추면 한 개를 더 팔아 매출이 9만큼 늘어난다. 앞의 세 개에서는 하나마다 1씩 덜 받아 총 3이 줄어든다. 두 변화를 합치면 매출은 9 − 3 = 6만큼 늘어난다.</p>
          <p className="leading-7">그림에서는 두 계획을 놓고 매출을 구한 뒤 더 받은 9와 덜 받은 3을 합친다. 네 단계 중 마지막에 늘어난 비용 7을 빼면 이익이 1 줄어든 까닭을 알 수 있다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-muted-foreground">매출이 가장 큰 가격을 고르면 이익도 가장 많이 남을까?</p>
      </section>
      <section id="why" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 매출만 보거나 한 개 더 팔 가격만 보면</h2>
        <ShortExplainer spec={MORE_REVENUE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가격을 8로 내려 5개를 팔면 매출은 40으로 더 커진다. 하지만 비용도 35나 들어 이익은 5로 줄어든다. 10을 받고 3개를 팔 때 남는 9보다 적다. 매출이 커지는 것과 이익이 커지는 것을 구분해야 한다.</p>
          <p className="leading-7">반대로 11을 받고 2개를 팔면 매출은 22, 비용은 14여서 8이 남는다. 2개에서 3개로 늘릴 때는 매출이 8, 비용이 7 늘어 이익이 1 커진다. 3개에서 4개로 늘릴 때와 반대다.</p>
          <p className="leading-7">이 예에서 3개를 팔 때의 이익은 앞뒤보다 크다. 그렇다고 모든 비용표에서 앞뒤만 견줘도 된다는 규칙을 세울 수는 없다. 뒤에서 전체 이익식의 모양을 살피고 만들 수량에 한도가 있을 때도 따로 비교한다.</p>
        </div>
        <SalesTable quantities={[2, 3, 4, 5]} />
        <p data-stage-bridge="why" className="mt-5 text-sm leading-7 text-muted-foreground">가격과 매출, 이익을 구별했다. 수량을 조금 늘릴 때 무엇이 바뀌는지 부르는 말도 있다.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 수요와 한계수입, 한계비용은 각각 무엇을 셀까?</h2>
        <MarkupDenominatorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가격과 그 가격에 팔리는 양 사이의 관계를 수요라고 한다. 이번에는 13에서 판매량을 빼면 가격이 된다고 가정한다. 판매량을 q, 가격을 p로 쓰면 p = 13 − q다. 가격이 음수가 되지 않도록 0부터 13까지의 수량만 살핀다.</p>
          <p className="leading-7">
            매출은 가격과 수량을 곱한 값이고 이익은 매출에서 비용을 뺀 값이다. 수량을 아주 조금 늘릴 때 매출이 바뀌는 비율을 한계수입, 비용이 바뀌는 비율을 한계비용이라고 한다. 여기서는 한계비용이 7이다.
          </p>
          <p className="leading-7">정수로만 파는 물건을 한 개 더 팔 때의 매출 차이에 연속적인 수량에서 구한 미분값을 그대로 넣을 수는 없다. 3개에서 4개로 갈 때 늘어난 매출은 6이었다. 미분으로 구한 두 값 7과 5가 이 차이와 왜 다른지 뒤에서 확인한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">여기서 쓰는 마크업 지표는 가격에서 한계비용을 뺀 뒤 가격으로 나눈 값이다. 10과 7의 차이 3을 가격 10으로 나누면 30%다. 같은 3을 비용 7로 나눈 원가 가산율은 3 ÷ 7로 약 42.9%다. 어느 쪽을 분모로 썼는지 구별해야 한다.</p>
          <p className="leading-7">30%가 나온 쪽을 러너 지수(Lerner index)라고 한다. 아바 러너(Abba Lerner)가 1934년 논문(The Review of Economic Studies 1권 3호, 157~175쪽)에서 독점력의 척도로 제시했다.</p>
          <p className="leading-7">실증 연구에서는 가격이 한계비용의 몇 배인지 적기도 한다. μ = 가격 ÷ 한계비용이라고 쓰면 이 예에서 μ = 10 ÷ 7 ≈ 1.43이다. 러너 지수 = 1 − 1/μ = 1 − 7/10 = 0.3으로 두 지표를 서로 바꿀 수 있다.</p>
          <p className="leading-7">이 환산법으로 연구 수치도 읽을 수 있다. De Loecker·Eeckhout·Unger의 2020년 QJE 논문은 집계 마크업이 1980년 한계비용보다 21% 높은 수준(μ = 1.21)에서 논문 시점에는 61% 높은 수준(μ = 1.61)으로 올랐다고 보고했다. 러너 지수로 바꾸면 1 − 1/1.21 ≈ 0.17에서 1 − 1/1.61 ≈ 0.38로 오른 셈이다.</p>
          <p className="leading-7">같은 연구의 NBER 작업논문판(w23687)에서는 18%에서 67%로 적어 판본에 따라 수치가 다르다. 저자들은 중앙값이 그대로였다고 덧붙였다. 평균이 올라도 모든 기업의 마크업이 올랐다고 볼 수는 없다. Lerner의 논문은 서지(Crossref)만 확인했다(2026-10-09).</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-muted-foreground">그러면 이 업체는 어떤 조건에서 자기 물건의 가격을 고를 수 있을까?</p>
      </section>
      <section id="facing-demand" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 판매자가 여럿이면 가격을 정할 힘이 없을까?</h2>
        <ShortExplainer spec={PRICE_TAKER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매량을 바꿔도 시장가격에 거의 영향을 주지 못한다고 보는 업체는 주어진 가격으로 계산한다. 모형에서는 이런 업체를 가격수용자라고 한다. 판매자가 여럿이어도 모든 업체가 반드시 이 조건에 맞지는 않는다. 상품이나 서비스가 다르면 각 업체가 정한 가격에 따라 주문도 달라질 수 있다.</p>
          <p className="leading-7">
            이 업체는 10을 받으면 3개, 9를 받으면 4개가 팔리는 수요를 마주한다. 이 관계가 그대로라면 10을 받으면서 4개를 팔겠다고 정할 수 없다. 가격이나 그에 맞는 수량 중 하나를 고르면 나머지는 수요에 따라 정해진다.
          </p>
          <p className="leading-7">한 판매자가 해당 시장의 공급을 전부 맡는 독점을 간단한 예로 쓴다. 실제 시장이 어디까지인지, 어떤 대체 상품이 있고 새로 들어올 수 있는지 따로 확인해야 한다. 생산비를 줄이는 방법만으로 독점이 생겼거나 계속되리라고 증명할 수 없다.</p>
        </div>
        <p data-stage-bridge="facing-demand" className="mt-5 text-sm leading-7 text-muted-foreground">모든 물건에 같은 가격을 매기면 매출이 어떻게 달라지는지 식으로 써 보자.</p>
      </section>
      <section id="marginal-revenue" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 한 개 더 팔 때의 차이와 한 점의 변화율</h2>
        <RevenueChordViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 기간 모든 물건에 같은 가격을 받고 수요가 오른쪽으로 내려간다고 하자. 하나 더 팔려고 가격을 낮추면 앞의 수량에서도 받을 돈이 줄어든다. 그래서 수량이 양수일 때 아주 조금 더 팔아 늘어나는 매출의 변화율은 현재 가격보다 작다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">매출 R(q) = q(13 − q)를 미분하면 R′(q) = 13 − 2q다. 수량 3에서의 미분값은 7, 4에서의 미분값은 5다. 3개에서 4개로 한 번에 늘릴 때의 차이 36 − 30 = 6은 두 끝점의 미분값과 다르다.</p>
          <p className="leading-7">이번에는 수요가 직선이고 구간 길이가 1이어서 양 끝의 미분값을 평균한 6이 그 구간의 매출 차이와 같다. 다른 수요에서도 이렇게 단순 평균을 쓰면 된다는 뜻은 아니다. 정수 단위로 수량을 견줄 때는 매출을 직접 빼면 된다.</p>
          <p className="leading-7">
            고객마다 가격을 다르게 받을 수 있다면 매출식부터 달라진다. 새 고객에게만 가격을 낮춰 주고 다른 물건의 가격을 그대로 유지할 수 있다면 앞서 계산한 감소분을 그대로 적용하기 어렵다. 가격을 달리 받는 모든 경우에 감소분이 없어지는 것도 아니다.
          </p>
        </div>
        <ExplainedFormula question="3개에서 4개로 늘릴 때의 매출 차이 6과 미분값은 어떻게 다를까?"
          idea="두 매출은 직접 뺀다. 아주 작은 변화의 비율은 따로 미분해서 구한다."
          formula={String.raw`R(q)=q(13-q),\quad R'(q)=13-2q`}
          annotatedFormula={String.raw`\begin{gathered}R'(q)=p(q)+qp'(q)\\R(q)=13q-q^2\\R'(q)=13-2q\\R(4)-R(3)=36-30=6\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}R'(q)=p(q)+qp'(q)\\R(q)=13q-q^2\\R'(q)=13-2q\\R(4)-R(3)\\=36-30=6\end{gathered}`}
          operations={[
            { expression: String.raw`R'(3)=7`, annotation: "수량 3에서 아주 조금 변할 때의 변화율이다." },
            { expression: String.raw`R'(4)=5`, annotation: "수량 4에서의 변화율이다. 한 구간의 매출 차이 6과 다르다." },
            { expression: String.raw`p(q)+qp'(q)`, annotation: "매출 pq를 미분한 일반식이다. p′가 음수이고 q가 양수라면 가격보다 작다." },
          ]}
          terms={[
            { symbol: "q", name: "같은 기간의 수량", description: "미분할 때는 수량이 연속적으로 변한다고 가정한다. 정수로 주문할 때는 두 총액을 견준다." },
            { symbol: "R", name: "매출", description: "모든 수량에 같은 가격을 곱한 값이다." },
            { symbol: String.raw`p'`, name: "수량에 따른 가격 변화율", description: "이 직선에서는 −1이다." },
          ]}
          assumptions={["같은 기간에 같은 상품을 같은 가격으로 판다. 수량과 가격의 관계는 미분할 수 있다.", "앞의 수량에서 덜 받은 돈은 두 대안 사이의 차이다. 지난 거래를 환불한다는 뜻은 아니다."]}
          interpretation="가격 9와 비용 7의 차이만 보면 이익이 줄어든 이유를 놓친다. 매출 증가 6에서 비용 증가 7을 빼면 이익 감소 1이 나온다." />
        <p data-stage-bridge="marginal-revenue" className="mt-5 text-sm leading-7 text-muted-foreground">매출식에서 비용을 빼면 어디에서 이익이 가장 클까?</p>
      </section>
      <section id="stopping-point" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이익이 가장 큰 수량은 왜 3일까?</h2>
        <ProfitCurveViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">매출 13q − q²에서 비용 7q를 빼면 이익은 6q − q²이다. 이 식을 9 − (q − 3)²로 바꾸면 수량이 3일 때 이익 9가 가장 크다는 점을 알 수 있다. 제곱한 값은 어느 수량에서도 음수가 되지 않기 때문이다. 앞뒤 몇 개만 비교한 결론보다 범위가 넓다.</p>
          <p className="leading-7">미분해도 같은 점이 나온다. 이익의 변화율 6 − 2q가 0이 되는 수량은 3이다. 한계수입은 13 − 2 × 3으로 한계비용 7과 같다. 가격은 수요식에 3을 넣어 10으로 읽는다. 이익을 두 번 미분하면 −2이므로 이 예에서는 범위 안쪽에서 변화율이 0인 이 점만 최대점이다.</p>
          <p className="leading-7">정수 개씩만 팔아도 수량 3을 고를 수 있어 답은 같다. 하지만 모든 모형에 한계수입과 한계비용이 정확히 같은 정수 수량이 있는 것은 아니다. 정수마다 전체 이익을 구하고 생산 한도와 생산하지 않는 선택도 확인해야 한다.</p>
        </div>
        <ExplainedFormula question="10을 받고 3개를 팔면 정말 이익이 가장 클까?"
          idea="미분값이 0인 후보를 찾고 이익식의 모양과 고를 수 있는 범위를 확인한다."
          formula={String.raw`\pi(q)=6q-q^2=9-(q-3)^2`}
          annotatedFormula={String.raw`\begin{gathered}\pi'(q)=MR-MC\\\pi(q)=6q-q^2\\=9-(q-3)^2\\q^*=3,\quad p^*=10\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\pi'(q)=MR-MC\\\pi(q)=6q-q^2\\=9-(q-3)^2\\q^*=3,\quad p^*=10\end{gathered}`}
          operations={[
            { expression: String.raw`\pi'(q)=MR-MC`, annotation: "매출의 변화율에서 비용의 변화율을 뺀다. 매끄러운 내부 최대점에서는 결과가 0이다." },
            { expression: String.raw`6-2q=0`, annotation: "이 이익식에서 후보 수량은 3이다." },
            { expression: String.raw`\pi''(q)=-2`, annotation: "아래로 굽는 이익식이므로 내부 후보가 전체 최대점이다." },
          ]}
          terms={[
            { symbol: String.raw`\pi`, name: "이익", description: "같은 기간 매출에서 계산에 포함한 비용을 모두 뺀 값이다." },
            { symbol: "MR", name: "한계수입", description: "수량을 아주 조금 늘릴 때의 매출 변화율이다." },
            { symbol: "MC", name: "한계비용", description: "이 모형에서는 7이다." },
          ]}
          assumptions={["0부터 13까지 연속적인 수량을 고를 수 있고 별도 고정비는 없다.", "일반적으로 매끄러운 내부 최적점에서는 MR=MC가 성립해야 한다. 경계와 다른 후보, 생산하지 않는 선택까지 견줘야 한다."]}
          interpretation="이 예는 완전제곱과 음수인 두 번째 미분값으로 최댓값을 확인했다. 어떤 판매 조건에서나 등식 하나로 계산을 마칠 수는 없다." />
        <p data-stage-bridge="stopping-point" className="mt-5 text-sm leading-7 text-muted-foreground">쿠르노는 가격을 기준으로 식을 썼다. 같은 답이 나올까?</p>
      </section>
      <section id="cournot-source" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 쿠르노의 식에서 매출과 생산비를 나누는 이유</h2>
        <ShortExplainer spec={COURNOT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">쿠르노(Cournot)의 1838년 논저를 베이컨(Bacon)의 1897년 영어 번역본으로 읽으면 56쪽에서 광천수 판매자가 가격을 고르는 예가 나온다. 처음에는 비용을 무시할 수 있어 가격과 판매량의 곱을 가장 크게 만든다. 57쪽은 재료와 노동에 비용이 들면 매출에서 비용을 뺀 수입을 가장 크게 해야 한다고 설명한다.</p>
          <p className="leading-7">원문의 판매량 D를 q로, 생산비 φ(D)의 미분을 MC로 쓰면 57쪽 식 (2)는 q + q′(p)(p − MC) = 0이 된다. 이 예에서 q(p) = 13 − p이고 q′(p) = −1이다. 대입하면 13 − p − (p − 7) = 0이므로 가격은 10, 수량은 3이다.</p>
          <p className="leading-7">56~57쪽에서는 샘의 공급량이 부족하면 앞에서 구한 내부 해를 그대로 적용하지 못한다고 밝힌다. 58쪽도 생산이나 수요의 한도에 막힐 때를 따로 다룬다. 59쪽에서 가격이 한계비용보다 크다고 설명할 때는 앞의 가격 결정식과 양의 수량, 내려가는 수요 관계를 썼다.</p>
        </div>
        <SourceApplication source="Cournot · Bacon 영어 번역 (1897), 인쇄 57쪽 식 (2)" excerpt="the net receipts" application="비교할 값은 매출에서 생산비를 뺀 수입이다. 이 글에서는 30−21=9와 36−28=8로 차이를 보여 줬다. 13·7·3·10은 원문의 관측 자료에 없는 가정값이다." />
        <CitationBlock source="A. Cournot · Researches into the Mathematical Principles of the Theory of Wealth, N. T. Bacon 번역(1897), 54~59쪽" citeKey={1} href="https://archive.org/details/researchesintom00fishgoog">공개 스캔의 관련 본문을 읽고 56·57·58·59쪽 이미지를 직접 확인했다. 57쪽 식 (2)와 56~58쪽의 생산 한도 조건을 같은 예에 적용했다. 프랑스어 초판 전체를 검증한 것은 아니다.</CitationBlock>
        <SourceApplication source="같은 번역본 · 인쇄 58쪽 §28" excerpt="there may be such a limitation" application="최대 2개만 만들 수 있다면 이익이 가장 큰 수량 3을 고를 수 없다. 뒤의 한계 절에서는 수량 2와 가격 11을 고르는 경우를 비교한다. 원문에서도 한도에 막히면 내부 해를 그대로 적용하지 못한다." />
        <p data-stage-bridge="cournot-source" className="mt-5 text-sm leading-7 text-muted-foreground">이 가격 결정식을 정리하면 가격과 한계비용의 차이를 비율로 나타낼 수 있다.</p>
      </section>
      <section id="markup-size" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 최적점에서 마크업과 탄력성은 어떻게 이어질까?</h2>
        <ShortExplainer spec={ELASTICITY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가격에 따른 수량 변화율에 가격과 수량의 비를 곱한 ε = q′(p)p/q를 수요의 가격탄력성이라고 한다. 가격이 아주 조금 달라질 때 수량이 비율로 얼마나 반응하는지를 나타낸다. 가격이 정확히 1% 움직일 때 생기는 유한한 변화와 늘 같지는 않다. 이 수요에서는 음수가 나오므로 크기는 절댓값으로 살핀다.</p>
          <p className="leading-7">
            앞에서 구한 q + q′(p)(p − MC) = 0을 q로 나누면 1 + ε(p − MC)/p = 0이다. 따라서 가격 기준 마크업은 (p − MC)/p = −1/ε = 1/|ε|다. 한 상품에 같은 가격을 받고 선택 범위 안쪽의 매끄러운 점에서 이익이 가장 클 때 적용하는 관계다.
          </p>
          <p className="leading-7">기본 사례의 가격 10과 수량 3에서 ε = −10/3이다. 절댓값의 역수는 3/10으로 실제 마크업 (10 − 7)/10인 30%와 같다. 한계비용이 양수라면 이 조건의 양의 최적점에서 |ε|는 1보다 크다. 한계비용이 0인 내부 해에서는 |ε| = 1일 수 있다.</p>
          <p className="leading-7">이 식을 보고 비용이 결과에 영향을 주지 않는다고 생각하기 쉽다. 비용이 달라지면 고르는 가격과 수량도 달라져 탄력성을 읽는 위치가 바뀐다. 식은 최적점에서 맞아야 하는 관계를 보여 준다. 그 자체로 가격이 변한 원인을 모두 알려 주지는 않는다.</p>
        </div>
        <ExplainedFormula question="가격 10에서 구한 30%는 수요의 반응과 어떤 관계일까?"
          idea="가격으로 쓴 최적 조건을 수량으로 나눈 뒤 탄력성의 정의를 넣는다."
          formula={String.raw`\frac{p-MC}{p}=-\frac1\varepsilon=\frac1{|\varepsilon|}`}
          annotatedFormula={String.raw`\begin{gathered}\varepsilon=q'(p)\frac pq\\\frac{p-MC}{p}=-\frac1\varepsilon\\\frac{10-7}{10}=\frac3{10}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\varepsilon=q'(p)\frac pq\\\frac{p-MC}{p}=-\frac1\varepsilon\\\frac{10-7}{10}=\frac3{10}\end{gathered}`}
          operations={[
            { expression: String.raw`q+q'(p)(p-MC)=0`, annotation: "생산 한도에 막히지 않는 매끄러운 내부 이익 최대점의 조건이다." },
            { expression: String.raw`1+\varepsilon\frac{p-MC}{p}=0`, annotation: "양의 수량 q로 나누고 ε=q′p/q를 대입했다." },
            { expression: String.raw`\varepsilon=-\frac{10}{3}`, annotation: "q′=−1, 가격 10, 수량 3인 점에서 구한 탄력성이다." },
          ]}
          terms={[
            { symbol: String.raw`\varepsilon`, name: "해당 점의 가격탄력성", description: "다른 가격에서 읽으면 값이 달라질 수 있다. 단순히 선의 기울기를 읽는 것과도 다르다." },
            { symbol: String.raw`q'(p)`, name: "가격에 따른 수량 변화율", description: "여기서는 유한한 음수다. 가격과 수량의 관계를 미분할 수 있다고 본다." },
            { symbol: String.raw`(p-MC)/p`, name: "가격을 분모로 한 마크업", description: "원가 가산율이나 매출 대비 순이익률과 구분해야 한다." },
          ]}
          assumptions={["p와 q가 양수이고 한 가지 상품을 같은 가격으로 팔아 이익을 가장 크게 한다.", "선택이 매끄러운 내부에 있고 가격에 따라 수요를 미분한 값이 유한한 음수다. 정수 주문이나 용량과 규제의 경계에는 이 등식을 바로 대입하지 않는다."]}
          interpretation="최적점에서 탄력성의 절댓값이 클수록 이 식의 마크업은 작다. 비용이 달라지면 최적점과 그 점의 탄력성이 함께 바뀔 수 있다." />
        <p data-stage-bridge="markup-size" className="mt-5 text-sm leading-7 text-muted-foreground">수요와 비용을 한 번에 하나씩 바꿔서 같은 계산을 해 보자.</p>
      </section>
      <section id="elasticity-comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 수요가 달라질 때와 비용이 달라질 때</h2>
        <DemandPointsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            한계비용을 7로 두고 기본 수요 p = 13 − q와 다른 수요 p = 19 − 2q를 견준다. 두 수요는 수량 6, 가격 7에서 만나지만 서로 다른 직선이다. 이번에 고른 두 식에서는 이익이 가장 큰 수량이 3으로 같고 가격은 각각 10과 13이다.
          </p>
          <p className="leading-7">두 최적점에서 탄력성의 절댓값은 각각 10/3과 13/6이다. 가격 기준 마크업은 30%와 6/13, 즉 약 46.15%다. 두 수요를 따로 골라 비교한 결과다. 기울기만 보고 모든 가격에서 탄력성이 같다고 할 수도, 실제 대체 상품의 효과를 측정했다고 할 수도 없다.</p>
          <p className="leading-7">이번에는 수요 p = 13 − q를 유지하고 한계비용만 7에서 9로 바꾼다. 이익이 가장 큰 수량은 2, 가격은 11이고 탄력성의 절댓값은 11/2다. 마크업은 (11 − 9)/11 = 2/11로 약 18.18%가 된다. 같은 수요에서도 비용이 바뀌면 선택하는 점과 마크업이 함께 달라진다.</p>
        </div>
        <MarkupViz />
        <p data-stage-bridge="elasticity-comparison" className="mt-5 text-sm leading-7 text-muted-foreground">기본 수요와 비용으로 돌아가자. 가격이 오르고 거래량이 줄면 누구에게 얼마가 남을까?</p>
      </section>
      <section id="what-is-lost" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 생산자에게 넘어간 9와 사라진 잉여 4.5</h2>
        <SurplusAreaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">수요 p = 13 − q와 한계비용 7을 유지하고 가격 7에 수량 6을 거래할 때를 기준으로 삼는다. 소비자 잉여는 밑변 6, 높이 6인 삼각형의 넓이 18이다. 여기서는 고정비가 없고 가격과 비용이 같으므로 생산자 잉여는 0이다.</p>
          <p className="leading-7">
            가격 10에 수량 3을 팔면 소비자 잉여는 3 × 3 ÷ 2 = 4.5다. 생산자 잉여는 (10 − 7) × 3 = 9가 된다. 합계가 13.5로 기준인 18보다 4.5 작다. 생산비는 그대로인데 고객이 비용보다 더 지불할 뜻이 있는 거래 일부가 이뤄지지 않았기 때문이다.
          </p>
          <p className="leading-7">소비자 잉여는 18에서 4.5로 13.5 줄었다. 거래가 이뤄진 3개에서 가격 차이 3씩, 모두 9가 생산자에게 넘어갔다. 나머지 4.5는 어느 쪽에도 남지 않은 잉여다. 여기서 생산자 잉여와 이익이 같은 것은 고정비를 0으로 가정했기 때문이다.</p>
          <p className="leading-7">한 시점에 같은 비용과 정해 둔 수요를 유지해 잉여를 견준 계산이다. 외부 피해나 미래 투자, 품질, 소득 분배에 관한 가치 판단까지 담은 사회 전체의 평가는 아니다. 가격과 수량이 함께 달라졌으므로 높은 가격과 줄어든 거래의 관계를 따로 떼어 하나의 원인으로 단정하지 않는다.</p>
        </div>
        <SurplusTable />
        <p data-stage-bridge="what-is-lost" className="mt-5 text-sm leading-7 text-muted-foreground">지금까지 구한 이익의 내부 조건과 잉여 계산을 그대로 쓰기 어려운 경우도 있다.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 생산 한도와 진입 비용, 시장 제도가 바뀐다면</h2>
        <ProfitLimitsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">기본 수요에서 최대 2개만 만들 수 있으면 3개를 선택할 수 없다. 0부터 2까지 이익은 계속 늘어나므로 2개를 만들어 11을 받는다. 이때 한계수입은 9이고 한계비용은 7로 다르다. 생산 한도에서 이익이 가장 클 때도 MR = MC를 요구하면 답을 놓친다.</p>
          <p className="leading-7">영업을 시작할 때 고정비 10이 들고 생산하지 않으면 내지 않아도 된다고 하자. 영업에서 가장 많이 남길 9에서 10을 빼면 −1이다. 아무것도 하지 않으면 0이므로 그쪽이 낫다. 이미 10을 썼고 회수할 수 없다면 영업을 계속해서 추가로 얻을 9와 앞으로 달라지는 비용을 비교해야 한다.</p>
          <p className="leading-7">일반적으로 미분값이 0이라는 조건만으로 전체 최대를 증명할 수는 없다. 함수가 매끄럽지 않거나 최대 후보가 여러 곳이면 가능한 후보와 경계를 비교한다. 쿠르노(Cournot)도 앞 장 54~55쪽에서 정지 조건이 최댓값뿐 아니라 최솟값에서도 성립할 수 있다고 설명했다.</p>
          <p className="leading-7">기본 사례에서 잉여 손실이 4.5였다고 해서 기업을 쪼개면 언제나 낫다는 결론은 나오지 않는다. 실제로 나누면 생산비와 운송, 계약, 품질, 투자가 달라질 수 있다. 앞 글의 비용 동률 수량이 시장보다 크다는 이유만으로 한 기업이 더 싸다고 볼 수도 없다. 바뀐 조건에서 전체 비용과 거래를 다시 비교해야 한다.</p>
          <p className="leading-7">가격차별, 여러 상품을 함께 파는 전략, 경쟁자의 반응, 가격 규제와 장기 투자를 고려하면 한 상품을 같은 가격으로 파는 모형도 바뀐다. 가격이 비용보다 높다는 관찰만으로 원인과 정책을 모두 판단할 수는 없다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-muted-foreground">같은 숫자를 바꾸면 매출과 이익, 마크업이 어떻게 움직일지 예상해 보자.</p>
      </section>
      <section id="handoff" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">15. 가격과 판매량에서 남는 돈까지</h2>
        <ShortExplainer spec={SELLING_EXIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">10을 받고 3개를 팔면 이익은 9다. 9로 내려 네 개를 팔면 새 매출 9에서 앞의 세 개로 덜 받은 3을 빼고 비용 증가 7도 빼야 한다. 연속적인 수량으로 쓴 식은 같은 계산의 변화율을 보여 준다. 실제 최댓값을 찾으려면 선택 가능한 범위도 확인해야 한다.</p>
          <p className="leading-7">회사 안팎의 선택은 <Link to="/economics/firms/why-firms-exist">기업의 경계</Link>에서, 설비와 물량의 관계는 <Link to="/economics/firms/scale-and-cost-structure">규모와 비용 구조</Link>에서 살폈다. 다음 글인 <Link to="/economics/labor/wage-floor-natural-experiment">임금 하한과 노동시장</Link>에서는 물건을 파는 쪽에 이어 노동을 사는 쪽의 선택과 계약 조건을 본다.</p>
        </div>
        <ReviewPrompts questions={[
          "가격을 10에서 9로 내려 판매량이 3개에서 4개로 늘면 이익은 9에서 얼마로 바뀔까? (3절 참고)",
          "3개에서 4개로 늘릴 때의 매출 차이 6과 수량 3에서의 미분값 7은 같은 값일까? (8절 참고)",
          "같은 수요에서 한계비용이 7에서 9로 바뀌어도 최적점의 가격 기준 마크업은 그대로 30%일까? (12절 참고)",
        ]} />
        <ContentBoundary article="market-power-and-markup" />
        <p data-stage-bridge="handoff" className="mt-5 text-sm leading-7 text-muted-foreground">실제 주문이 최적 조건의 가정과 어떻게 다른지 짚고 다른 수요와 비용에서도 비교해 보자.</p>
      </section>
    </div>;
}
