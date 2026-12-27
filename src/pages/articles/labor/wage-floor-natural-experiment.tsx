import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { WAGE_PLANS, SHOP_COST, CHOICE, WAGE_TERMS, TAKING, PRICE_DATA, SCOPE, WAGE_EXIT } from "./wage-floor-natural-experiment/viz/sectionHeads.shorts";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import TwoPredictionsViz from "./wage-floor-natural-experiment/viz/TwoPredictionsViz";
import WageStopViz from "./wage-floor-natural-experiment/viz/WageStopViz";
import MeasuredViz from "./wage-floor-natural-experiment/viz/MeasuredViz";
import WageGridViz from "./wage-floor-natural-experiment/viz/WageGridViz";
import RateIntervalViz from "./wage-floor-natural-experiment/viz/RateIntervalViz";
import MonopsonyLinesViz from "./wage-floor-natural-experiment/viz/MonopsonyLinesViz";
import FloorKinkViz from "./wage-floor-natural-experiment/viz/FloorKinkViz";
import HoursByFloorViz from "./wage-floor-natural-experiment/viz/HoursByFloorViz";
import IntegerTieViz from "./wage-floor-natural-experiment/viz/IntegerTieViz";
import ParallelTrendViz from "./wage-floor-natural-experiment/viz/ParallelTrendViz";
import ReanalysisMapViz from "./wage-floor-natural-experiment/viz/ReanalysisMapViz";
import { laborPlan, numberLabel as f } from "./wage-floor-natural-experiment/model";
function PlansTable({ hours, floor = 0 }: { hours: number[]; floor?: number }) {
  return <div className="my-6 overflow-x-auto"><table className="w-full text-left text-sm">
    <caption className="mb-3 text-left leading-6">(가정) 같은 하루의 대안 · {floor ? `최저시급 ${floor}` : "하한 없음"} · 금액은 달러</caption>
    <thead><tr>{["시간", "시급", "수입", "임금 합계", "이익"].map(t => <th scope="col" className="p-2" key={t}>{t}</th>)}</tr></thead>
    <tbody>{hours.map(n => { const p = laborPlan(n, floor); return <tr key={n} className="border-t border-border"><th scope="row" className="p-2">{n}</th>{[p.wage, p.revenue, p.cost, p.profit].map((v, i) => <td className="p-2" key={i}>{f(v)}</td>)}</tr>; })}</tbody>
  </table></div>;
}
/** 연속 노동시간 가정, 별도 정수 사례, 1992년 관측자료의 범위를 구분한다. */
export default function WageFloorNaturalExperimentArticle() {
  return <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 시급이 올라도 한 시간 더 일을 맡길까?</h2>
        <ShortExplainer spec={WAGE_PLANS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가게가 하루에 3시간 일을 맡길지 4시간 맡길지 고른다. 3시간 일할 사람을 구하려면 시급 6달러, 4시간을 구하려면 7달러를 줘야 한다고 하자. 4시간을 고르면 새 한 시간에 7달러를 주고 앞의 세 시간에도 1달러씩 더 준다. 임금 합계가 18에서 28로 늘어난다.</p>
          <p className="leading-7">
            법에서 최저시급을 9달러로 정하면 두 계획 모두 9달러씩 지급한다. 임금 합계는 각각 27과 36이다. 두 계획 모두 더 많이 지급하지만 3시간 대신 4시간을 고를 때 더 드는 돈은 10에서 9로 줄었다. 가게의 고용 결정을 이해하려면 임금 총액과 한 시간 더 맡길 때 드는 돈을 구별해야 한다.
          </p>
          <p className="leading-7">먼저 설명을 위해 만든 가게에서 하루 일을 얼마나 맡길지 계산해 보자. 그런 다음 실제로 법이 바뀐 지역과 비교 지역의 고용을 조사한 논문을 읽는다. 설명용 수입과 임금은 연구에서 관측한 수치와 구별한다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-muted-foreground">가게가 노동시간을 고르기 전에 어떤 값을 알아야 할까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 하루의 수입에서 임금 합계를 뺀다</h2>
        <ShortExplainer spec={SHOP_COST} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            일을 얼마만큼 맡기면 얼마를 벌고, 그 시간만큼 일할 사람을 구하려면 시급을 얼마로 정해야 할까? 가게는 계획마다 수입에서 임금 합계를 빼고 가장 많이 남는 쪽을 고른다. 아예 일을 맡기지 않는 0시간도 가능하다.
          </p>
          <p className="leading-7">여기서 3시간은 세 사람을 뜻하지 않는다. 하루에 쓴 같은 종류의 노동시간을 모두 더한 값이다. 3시간 20분처럼 더 잘게 나눌 수도 있다. 일하는 사람에 따른 생산성 차이와 근무표 제약은 뺐다. 뒤에서는 사람 수처럼 정수로만 고르는 별도 사례를 계산한다.</p>
          <p className="leading-7">
            모든 시간에 같은 시급을 주고 노동 외의 비용은 0으로 둔다. 상품의 판매가격과 생산 설비도 그대로다. 실제 가게에서는 임차료와 재료비, 사회보험, 교육, 초과근무와 퇴직 비용, 수요 변화도 따져야 한다. 이 가정으로 계산한 결과는 실제 매장의 손익표로 쓸 수 없다.
          </p>
        </div>
        <FlowRail title="하루 일을 맡길 시간을 고르는 순서" steps={[
          { actor: "노동시간", movement: "같은 하루에 몇 시간을 쓸지 정하고 그때의 수입을 확인한다.", receives: "계획별 수입" },
          { actor: "지급 조건", movement: "사람을 구하는 데 필요한 시급과 법정 최저시급 중 더 큰 값을 모든 시간에 적용한다.", receives: "시간 × 지급 시급" },
          { actor: "선택", movement: "수입에서 임금 합계를 뺀다. 다른 시간과 0시간의 결과도 견준다.", receives: "가정 안에서 가장 큰 이익" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-muted-foreground">3시간과 4시간의 수입을 넣어 남는 돈을 구해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 임금이 18에서 28로 늘 때 수입은 9.5 늘어난다</h2>
        <WageStopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">설명용 수입표에서 3시간이면 34.5달러, 4시간이면 44달러를 번다고 하자. 시급에 하한이 없다면 3시간은 3 × 6 = 18을 지급하고 16.5가 남는다. 4시간은 4 × 7 = 28을 지급하고 16이 남는다.</p>
          <p className="leading-7">한 시간 더 맡기면 수입은 9.5 늘지만 임금은 10 늘어서 이익은 0.5 줄어든다. 새 한 시간에 줄 7과 수입 증가 9.5만 비교하면 이익이 늘 것처럼 보인다. 이 계산에는 앞의 세 시간에 적용하는 시급도 달라진다는 가정이 빠져 있다.</p>
          <p className="leading-7">아직 실행하지 않은 같은 하루의 두 계획을 비교한 예다. 어제 지급한 급여를 다시 정산하는 일은 아니다. 처음부터 3시간에 시급 6을 고른 경우와 4시간에 시급 7을 고른 경우의 전체 비용을 나란히 놓는다.</p>
        </div>
        <PlansTable hours={[3, 4]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-muted-foreground">네 번째 시간에 지급할 돈과 앞의 세 시간에서 생긴 차이를 따로 세어 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 새 한 시간에 7, 앞의 세 시간에 3을 더 낸다</h2>
        <WageGridViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">시급 7로 정한 계획에서는 네 번째 시간에 7달러를 준다. 앞의 세 시간도 시급이 6에서 7로 바뀌어 모두 3달러 더 든다. 임금 합계의 차이는 7 + 3 = 10이다. 전체 비용을 먼저 적으면 어느 항목을 빠뜨렸는지 알 수 있다.</p>
          <p className="leading-7">그림의 마지막 단계에서 최저시급 9를 적용해 보자. 두 계획의 시급이 모두 9가 되면 앞의 세 시간에 지급할 돈도 같다. 새 한 시간에 9만 더 내면 된다. 시급이 올라도 추가 비용은 이처럼 줄어들 수 있다.</p>
          <p className="leading-7">인상 뒤 모든 계획에서 이익이 더 커졌다는 뜻은 아니다. 4시간을 쓸 때 남는 돈도 16에서 8로 줄었다. 다만 인상 뒤의 두 계획을 견주면 3시간의 7.5보다 4시간의 8이 크다. 인상 전후의 이익 수준과 같은 조건에서 내리는 선택은 구분해야 한다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-muted-foreground">세 시간과 네 시간만 견줘 본 결과가 다른 시간까지 넣어도 맞을까?</p>
      </section>
      <section id="why" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 시급만 보고 고용이 늘지 줄지 알 수 있을까?</h2>
        <ShortExplainer spec={CHOICE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">최저시급 9에 5시간을 맡기면 수입 52.5에서 임금 45를 빼고 7.5가 남는다. 3시간과 5시간 모두 4시간의 이익 8에 못 미친다. 하지만 이 세 계획을 견준 결과만으로 전체에서 가장 큰 값을 증명할 수는 없다. 뒤에서 중간 시간도 포함해 수입식 전체를 확인한다.</p>
          <p className="leading-7">시급 8에 언제나 필요한 시간을 구할 수 있다면 계산이 달라진다. 3시간 대신 4시간을 골라도 다른 시간의 시급이 그대로여서 임금 합계는 8만 늘어난다. 더 많은 시간을 구할 때 시급을 높여야 하는지가 중요한 이유다.</p>
          <p className="leading-7">
            주변에 가게가 많아도 시급 8에 필요한 만큼 일할 사람을 다 구할 수 있다고 단정할 수는 없다. 출퇴근 거리와 구직에 걸리는 시간, 근무 조건과 필요한 숙련이 다르면 일자리를 쉽게 옮기기 어렵다. 어느 조건이 실제 가게에 가까운지 판단하려면 관측 자료가 필요하다.
          </p>
          <p className="leading-7">같은 수입표를 써도 지급 조건이 다르면 3시간보다 4시간이 나은지 판단이 달라진다. 다음 절에서는 두 계산을 짧게 가리킬 말들을 살펴본다. 어느 쪽이 현실에 가까운지는 이름으로 정해지지 않는다.</p>
        </div>
        <PlansTable hours={[3, 4, 5]} floor={9} />
        <p data-stage-bridge="why" className="mt-5 text-sm leading-7 text-muted-foreground">한 시간 더 맡겨 벌어들일 돈과 고용주가 지급할 임금을 구별해 보자.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 한계수입생산과 임금 수용, 수요독점</h2>
        <ShortExplainer spec={WAGE_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">노동을 아주 조금 늘릴 때 수입이 늘어나는 비율을 한계수입생산이라고 한다. 상품가격이 일정하다는 이 예의 가정에서는 추가 생산량에 상품가격을 곱한 한계생산가치와 같다. 더 팔려고 상품가격도 낮춰야 할 때는 두 개념을 같은 값으로 둘 수 없다.</p>
          <p className="leading-7">모형에서 시급을 주어진 값으로 받아들이는 가게를 임금 수용자라고 한다. 반대로 일을 더 맡기려면 시급을 올려야 하는 고용주가 마주한 노동공급 관계도 있다. 노동을 사는 쪽의 힘을 다루는 수요독점 모형이 이를 설명한다. 고용주가 한 곳이면 가장 단순하지만 여러 곳이 있어도 구직 과정에 마찰이 있으면 이런 힘이 생길 수 있다.</p>
          <p className="leading-7">
            최저임금은 법에서 정한 임금의 하한이다. 실제로 지급하는 임금은 하한과 다를 수 있다. 뒤에 나오는 연구에서는 정책이 바뀐 지역과 비교 지역에서 각각 전후 변화를 구한 뒤 그 차이를 잰다. 이를 차이의 차이 방법이라고 한다. 결과를 정책의 인과효과로 해석하려면 가정이 더 필요하다.
          </p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-muted-foreground">먼저 수입 34.5와 44가 나온 표를 연속적인 노동시간의 식으로 써 보자.</p>
      </section>
      <section id="two-counts" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 한 시간의 차이와 한 점의 변화율</h2>
        <RateIntervalViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">노동시간을 n으로 쓰고 하루 수입을 B(n) = 13n − n²/2로 정한다. 노동을 아주 조금 늘릴 때의 변화율은 v(n) = B′(n) = 13 − n이다. 3시간에서 10, 4시간에서는 9가 나온다. 하지만 실제로 3시간에서 4시간으로 늘릴 때는 B(4) − B(3) = 9.5를 쓴다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">변화율이 10에서 9까지 직선으로 내려가므로 한 시간 동안 늘어난 수입은 평균 변화율 9.5에 구간 길이 1을 곱한 값이다. n번째 정수 단위의 수입 자체가 13 − n이라는 뜻은 아니다. 순간 변화율과 유한한 구간의 차이를 섞으면 뒤에서 찾을 최적점도 달라진다.</p>
          <p className="leading-7">노동을 더 쓸수록 변화율이 내려간다고 가정했다. 같은 크기의 조리대에서 서로 기다리는 모습을 떠올릴 수 있다. 모든 일이 이런 모양은 아니다. 변화율이 낮아지지 않아도 추가 수입이 비용보다 작거나 생산 한도가 있다면 고용을 유한한 범위에서 정할 수 있다.</p>
        </div>
        <ExplainedFormula question="v(3)=10인데 한 시간 동안 늘어난 수입은 왜 9.5일까?"
          idea="한 점의 변화율과 두 시점의 전체 수입 차이를 구분한다."
          formula={String.raw`B(n)=13n-\frac{n^2}{2}`}
          annotatedFormula={String.raw`\begin{gathered}B'(n)=v(n)=13-n\\B(3)=34.5,\ B(4)=44\\B(4)-B(3)=9.5\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}B'(n)=v(n)=13-n\\B(3)=34.5\\B(4)=44\\B(4)-B(3)=9.5\end{gathered}`}
          operations={[
            { expression: String.raw`v(3)=10,\quad v(4)=9`, annotation: "각 노동시간에서 읽은 순간 변화율이다." },
            { expression: String.raw`\int_3^4(13-n)\,dn=9.5`, annotation: "3시간에서 4시간까지 이어진 변화를 모두 합친 실제 수입 증가다." },
          ]}
          terms={[
            { symbol: "n", name: "하루의 노동시간", description: "같은 종류의 노동을 하루 0부터 13까지 연속적인 시간으로 고를 수 있다." },
            { symbol: "B", name: "하루 수입", description: "이 사례에서는 노동 외의 비용을 뺐다." },
            { symbol: "v", name: "노동시간에 대한 수입 변화율", description: "상품가격이 고정돼 있으면 한계생산가치와 같다." },
          ]}
          assumptions={["가격과 설비, 다른 비용을 고정한 설명용 함수다. 실제 관측 자료에서 추정한 식은 아니다.", "n번째 단위의 수입을 13−n으로 정하는 정수 사례는 뒤에서 따로 계산한다."]}
          interpretation="구간 전체를 견줄 때는 B의 차이를 쓴다. 연속적인 시간의 범위 안에서 후보를 찾을 때는 미분한다." />
        <p data-stage-bridge="two-counts" className="mt-5 text-sm leading-7 text-muted-foreground">같은 수입식에 시급이 8로 고정된 경우부터 넣어 보자.</p>
      </section>
      <section id="many-buyers" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 시급이 8로 정해져 있다면 왜 5시간일까?</h2>
        <ShortExplainer spec={TAKING} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">시급 8을 바꿀 수 없고 그 시급에 필요한 시간을 구할 수 있다면 가게의 이익은 B(n) − 8n = 5n − n²/2다. 12.5 − (n − 5)²/2로 바꿔 쓰면 5시간에서 이익이 가장 크다는 점이 보인다. 이때 수입의 변화율도 13 − 5 = 8이다.</p>
          <p className="leading-7">경쟁하는 노동시장을 비교 기준으로 삼을 때는 전체 노동수요의 역관계를 13 − n, 노동공급의 역관계를 n + 3으로 둔다. 둘이 같아지는 지점은 노동 5시간에 시급 8이다. 시장 전체의 임금이 정해지는 관계와 개별 가게가 그 시급을 주어진 값으로 받아들이는 조건은 구분한다.</p>
          <p className="leading-7">
            이 곡선에서 연속적인 시간으로 고르면 답이 하나다. 일반적으로는 내부의 미분값이 같다는 조건만으로 전체 최댓값을 확정할 수 없다. 인원을 정수로 세거나 생산 한도가 있거나 고용하지 않는 선택이 가능하다면 그 대안도 비교한다. 고용주가 많다고 무조건 임금 수용을 가정하지 않는다.
          </p>
        </div>

        <p data-stage-bridge="many-buyers" className="mt-5 text-sm leading-7 text-muted-foreground">시간이 더 필요하면 모든 시간의 시급을 올려야 하는 고용주라면 어떨까?</p>
      </section>
      <section id="one-buyer" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 시급보다 임금 총액의 변화율이 더 큰 이유</h2>
        <MonopsonyLinesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">필요한 시급이 w(n) = n + 3이면 임금 총액은 W(n) = n(n + 3)이다. 미분값 2n + 3은 시급 n + 3보다 n만큼 크다. 일을 조금 더 맡기면 앞의 시간에 지급할 돈도 함께 늘기 때문이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">이익 B − W = 10n − 3n²/2가 가장 큰 점은 n = 10/3, 즉 3시간 20분이다. 이때 시급은 19/3이고 수입과 임금 총액의 변화율은 모두 29/3이다. 고용주는 시급과 추가 수입이 같아질 때까지 일을 더 맡기지 않는다. 전체 임금이 얼마나 늘어나는지도 봐야 한다.</p>
          <p className="leading-7">
            이 이익식을 완전제곱으로 바꾸면 전체 최댓값까지 확인할 수 있다. 일반적으로 매끄러운 내부 해에서는 B′ = W′가 필요조건이다. 정수로 고를 때와 최저임금으로 꺾인 점, 생산 한도에서는 전체 값을 다시 비교해야 한다.
          </p>
        </div>
        <ExplainedFormula question="추가 수입 29/3이 시급 19/3보다 큰데 왜 멈출까?"
          idea="한 시간에 주는 돈과 모든 시간에 지급할 임금 총액의 미분값을 구별한다."
          formula={String.raw`W'(n)=w(n)+nw'(n)`}
          annotatedFormula={String.raw`\begin{gathered}W(n)=n(n+3)\\W'(n)=2n+3\\\pi(n)=10n-\frac32n^2\\=\frac{50}{3}-\frac32\left(n-\frac{10}{3}\right)^2\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}W(n)=n(n+3)\\W'(n)=2n+3\\\pi(n)=10n-\tfrac32n^2\\=\tfrac{50}{3}-\tfrac32(n-\tfrac{10}{3})^2\end{gathered}`}
          operations={[
            { expression: String.raw`13-n=2n+3`, annotation: "이 예의 내부 후보는 노동시간 10/3이다." },
            { expression: String.raw`w=\frac{19}{3},\quad v=W'=\frac{29}{3}`, annotation: "추가 수입은 시급보다 크지만 늘어나는 전체 임금과 같다." },
          ]}
          terms={[
            { symbol: "W", name: "임금 총액", description: "같은 하루의 모든 노동시간에 같은 시급을 준다." },
            { symbol: String.raw`nw'`, name: "다른 시간의 임금 증가", description: "시간을 더 구하려고 시급을 올릴 때 다른 시간에도 미치는 영향이다." },
            { symbol: String.raw`\pi`, name: "이익", description: "이 예에서는 노동으로 얻은 수입에서 임금 총액을 뺀 값이다." },
          ]}
          assumptions={["노동시간은 연속적이고 시급은 모두 같다. 공급 관계를 미분할 수 있고 범위 안쪽에서 선택한다.", "이익식이 아래로 굽어 있어 이 예의 전체 최대를 확인할 수 있다. 일반적으로 등식 하나로 최댓값을 확정하지 않는다."]}
          interpretation="노동시간 10/3과 시급 19/3은 가정한 생산 관계와 공급 관계가 함께 정한 값이다." />
        <ExplainedFormula question="시급과 추가 수입의 차이는 노동공급의 반응과 어떻게 이어질까?"
          idea="내부 조건을 시급으로 나눈 뒤 그 점의 노동공급 탄력성을 대입한다."
          formula={String.raw`\frac{v-w}{w}=\frac1{\varepsilon_s}`}
          annotatedFormula={String.raw`\begin{gathered}v=w+nw'\\\varepsilon_s=\frac{dn}{dw}\frac wn=\frac{w}{nw'}\\\frac{v-w}{w}=\frac{nw'}w=\frac1{\varepsilon_s}\\\varepsilon_s=\frac{19}{10},\quad\frac{v-w}{w}=\frac{10}{19}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}v=w+nw'\\\varepsilon_s=\frac{dn}{dw}\frac wn=\frac{w}{nw'}\\\frac{v-w}{w}=\frac{nw'}w=\frac1{\varepsilon_s}\\\varepsilon_s=\frac{19}{10}\\\frac{v-w}{w}=\frac{10}{19}\end{gathered}`}
          operations={[
            { expression: String.raw`v-w=nw'`, annotation: "같은 시급을 주는 내부 조건에서 다른 시간의 지급 증가분을 분리한다." },
            { expression: String.raw`\frac{10}{19}\approx52.63\%`, annotation: "두 값의 차이를 시급으로 나눴다. 추가 수입을 분모로 쓴 비율과는 다르다." },
          ]}
          terms={[
            { symbol: String.raw`\varepsilon_s`, name: "해당 점의 노동공급 탄력성", description: "시급이 조금 달라질 때 노동시간이 비율로 얼마나 반응하는지 나타낸다." },
            { symbol: String.raw`w'`, name: "시간에 따른 필요 시급의 변화율", description: "이 식을 유도할 때 기울기는 양수다. 공급 관계를 미분할 수 있고 역으로도 구할 수 있다." },
          ]}
          assumptions={["n과 w가 양수이고 매끄러운 내부 해가 있어야 한다. 공급 관계는 미분할 수 있고 기울기는 양수다. 모든 시간에 같은 임금을 준다.", "최저임금 때문에 꺾인 점이나 정수 인원에 이 등식을 그대로 대입하지 않는다."]}
          interpretation="생산성이나 공급 조건이 달라지면 최적점과 그 점에서 읽는 탄력성도 바뀐다." />
        <p data-stage-bridge="one-buyer" className="mt-5 text-sm leading-7 text-muted-foreground">최저임금이 생기면 먼저 임금 총액을 고쳐야 한다. 지금 구한 미분값에 곧바로 하한을 적용할 수는 없다.</p>
      </section>
      <section id="two-predictions" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 최저시급을 적용한 뒤 한 시간 더 맡기는 비용</h2>
        <FloorKinkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            최저시급을 F라고 하자. 실제로 주는 시급은 F와 n + 3 중 큰 값이다. 임금 총액은 W_F(n) = n × max(F, n + 3)이 된다. 원래 추가 비용 2n + 3과 F 중 큰 값을 고르면 틀린다. 최저임금은 지급 시급에 적용하고 추가 비용은 바꾼 총액에서 다시 구한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">F = 9라면 6시간까지 시급 9에 필요한 시간을 구할 수 있다고 가정한다. 이 구간의 임금 총액은 9n이고 추가 비용은 9다. 6시간을 넘기면 필요한 시급 n + 3이 9보다 높아져 총액이 다시 n(n + 3)이 된다. 두 식이 만나는 점에서는 좌우 기울기를 따로 본다.</p>
        </div>
        <HoursByFloorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            전체 이익을 견주면 최저시급이 19/3 이하일 때는 원래의 10/3시간을 유지한다. 그보다 높고 8 이하이면 F − 3시간을 고른다. 8부터 13까지는 13 − F시간으로 줄고 13 이상이면 0시간이다. 처음에는 구할 수 있는 시간이 늘지만 이후 시급이 더 높아지면 선택하는 시간도 준다.
          </p>
          <p className="leading-7">
            최저시급 9라면 4시간이다. 인상 전 경쟁 기준인 5시간보다 적지만 일을 더 맡기려면 시급도 올려야 했던 고용주의 선택인 10/3시간보다는 많다. 그러나 12까지 높이면 두 모형 모두 1시간으로 줄어든다. 최저임금으로 고용이 늘지 줄지 보려면 출발 조건과 인상 폭을 함께 살펴야 한다.
          </p>
        </div>
        <ExplainedFormula question="최저시급을 올려도 노동시간이 처음부터 계속 줄지 않는 이유는 뭘까?"
          idea="임금 총액의 두 구간과 꺾인 점을 비교해 전체 최댓값을 찾는다."
          formula={String.raw`W_F(n)=n\max(F,n+3)`}
          annotatedFormula={String.raw`\begin{gathered}W_F'(n)=F\quad(n<F-3)\\W_F'(n)=2n+3\quad(n>F-3)\\n^*(F)=\begin{cases}10/3&0\le F\le19/3\\F-3&19/3<F\le8\\13-F&8<F<13\\0&F\ge13\end{cases}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}W_F'(n)=F\\(n<F-3)\\W_F'(n)=2n+3\\(n>F-3)\\n^*(F)=\\\begin{cases}10/3&0\le F\le19/3\\F-3&19/3<F\le8\\13-F&8<F<13\\0&F\ge13\end{cases}\end{gathered}`}
          operations={[
            { expression: String.raw`13-n-F=0`, annotation: "시급 F에 필요한 시간을 구할 수 있는 구간의 내부 후보다. 실제로 이 구간 안에 드는지도 확인한다." },
            { expression: String.raw`n=F-3`, annotation: "19/3과 8 사이에서는 꺾인 점 왼쪽에서 이익이 늘다가 오른쪽에서 준다." },
            { expression: String.raw`F=9\Rightarrow n^*=4`, annotation: "이익이 가장 큰 4시간은 시급 9에 구할 수 있는 6시간보다 짧다." },
          ]}
          terms={[
            { symbol: "F", name: "최저시급", description: "0 이상이고 모든 시간에 적용한다." },
            { symbol: String.raw`W_F`, name: "하한 적용 후 임금 총액", description: "총액을 먼저 바꾼 뒤 그 차이나 미분값을 구한다." },
            { symbol: String.raw`n^*`, name: "가장 큰 이익의 노동시간", description: "정지점과 꺾인 점, 양쪽 경계인 0과 13을 함께 비교한 결과다." },
          ]}
          assumptions={["구간마다 이익이 아래로 굽는다. 꺾인 점과 허용 범위도 함께 비교한다.", "F−3이 음수라면 양의 노동시간에는 첫 구간이 없다. 이 식으로 실제 정책의 최적 수준을 추정하지 않았다."]}
          interpretation="이 모형에서 노동시간은 처음에 10/3을 유지하다가 5까지 늘고 다시 0까지 줄어든다." />
        <AlgorithmBlock title="최저시급을 적용하고 다시 고르는 순서"
          input={["수입 B(n)=13n−n²/2와 필요한 시급 n+3", "최저시급 F≥0, 선택 범위 0≤n≤13"]}
          steps={[
            { code: "W_F(n) = n × max(F, n+3)", note: "모든 시간에 실제로 지급할 시급을 곱한다." },
            { code: "각 구간의 내부 후보와 꺾인 점, 허용 범위의 끝을 모은다", note: "미분값이 0인 후보가 그 구간 안에 있는지 확인한다. 정수로만 고를 수 있다면 허용된 정수도 견준다." },
            { code: "B(n) − W_F(n)을 견준다", note: "0시간도 포함해 가장 큰 값을 고른다. 비긴 경우에는 모두 남겨 둔다." },
          ]}
          output="F=9이면 n=4, 수입 44−임금 36=이익 8" />
        <TwoPredictionsViz />
        <p data-stage-bridge="two-predictions" className="mt-5 text-sm leading-7 text-muted-foreground">
          인원을 정수로 고르는 경우에도 이 식을 그대로 쓸 수 있을까?
        </p>
      </section>
      <section id="finite-units" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 사람 수로 고를 때는 같은 이익을 내는 선택도 남긴다</h2>
        <IntegerTieViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">별도 사례에서 첫 단위는 수입 12, 둘째는 11, 셋째는 10을 더한다고 하자. n개 단위의 총수입은 12 + 11 + … + (13 − n), 즉 12.5n − n²/2다. 앞의 연속 함수 B(n) = 13n − n²/2와 다르다. 앞 함수에서는 n번째 한 시간에 13.5 − n을 번다.</p>
          <p className="leading-7">이 정수 사례에서 시급 8을 주어진 값으로 받아들이면 4단위와 5단위 모두 이익이 10이다. 필요한 시급 n + 3을 모두에게 지급하면 3단위의 이익 15가 가장 크다. 4단위에서는 14다. 정수 한 단위에서 더 번 9와 더 지급한 10을 견준 결과다.</p>
          <p className="leading-7">같은 정수 사례에 최저시급 9를 적용하면 3단위와 4단위 모두 6이 남는다. 최저시급 12에서는 0단위와 1단위의 이익이 0으로 같다. 각각 4명과 1명만 답이라고 정하면 동률을 놓친다. 시간을 연속적으로 고른 결과와 사람 수를 정수로 고른 결과를 구분하자.</p>
          <p className="leading-7">사람마다 다른 임금을 줄 수 있어도 모든 임금 차이가 사라지지는 않는다. 각 노동 단위를 정확히 그 사람이 받아들일 최소 금액에 구하고 다른 단위에 줄 돈을 그대로 유지할 수 있을 때는 추가 비용식이 달라진다. 일부 차등 임금이나 협상, 구직 마찰만으로 이 조건이 충족되지는 않는다.</p>
        </div>

        <p data-stage-bridge="finite-units" className="mt-5 text-sm leading-7 text-muted-foreground">여기까지는 설명을 위해 숫자를 정했다. 실제 논문에서는 무엇을 조사했을까?</p>
      </section>
      <section id="what-happened" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 뉴저지와 펜실베이니아의 고용은 어떻게 달라졌을까?</h2>
        <MeasuredViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">Card·Krueger(1994)는 1992년 4월 1일 뉴저지의 법정 최저시급이 4.25달러에서 5.05달러로 오른 일을 연구했다. 펜실베이니아의 하한은 4.25달러였다. 모든 근로자가 하한과 같은 시급을 받았다는 뜻은 아니다. 첫 조사는 2~3월, 후속 조사는 인상 뒤 7~8개월이 지난 11~12월에 이뤄졌다.</p>
          <p className="leading-7">
            처음 조사한 410곳과 각 표에 유효한 자료가 있는 표본을 구분하자. 표 3의 3행은 각 시점에 고용자료가 있는 가게들의 평균 변화다. 표시된 뉴저지 +0.59에서 펜실베이니아 −2.16을 빼면 2.75가 나온다. 원래 계산을 보고한 2.76과는 반올림 차이가 있다. 4행은 두 시점에 모두 고용자료가 있는 같은 가게의 변화를 보여 준다.
          </p>
          <p className="leading-7">
            정규직 환산 인원(FTE)은 관리자를 포함한 전일제 수에 시간제 수의 절반을 더한 값이다. 실제 사람 수나 정확한 노동시간 합계와는 다르다. 표 3은 영구 폐업 6곳을 0으로 두고 일시 휴업 4곳은 결측으로 처리했다. 5행에서만 일시 휴업도 0으로 바꿨다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto"><table className="w-full text-left text-sm">
          <caption className="mb-3 text-left leading-6">Card·Krueger(1994), 표 3 · 가게당 FTE 변화</caption>
          <thead><tr>{["표본", "NJ", "PA", "보고 차이"].map(t => <th scope="col" className="p-2" key={t}>{t}</th>)}</tr></thead>
          <tbody><tr className="border-t border-border"><th scope="row" className="p-2">3행 · 각 시점</th><td className="p-2">+0.59</td><td className="p-2">−2.16</td><td className="p-2">2.76</td></tr>
          <tr className="border-t border-border"><th scope="row" className="p-2">4행 · 같은 가게</th><td className="p-2">+0.47</td><td className="p-2">−2.28</td><td className="p-2">2.75</td></tr></tbody>
        </table><p className="mt-3 text-sm leading-7 text-muted-foreground">보고된 차이의 표준오차는 각각 1.36과 1.34다. 3행의 표시값으로 다시 구한 2.75와 논문에서 보고한 2.76을 구별한다.</p></div>
        <SourceApplication source="Card·Krueger(1994), 표 3의 4행" excerpt="balanced sample of stores" application="두 시점 모두에 고용자료가 있는 가게끼리 맞춘 행이다. +0.47에서 −2.28을 빼면 2.75다. 각 시점에 자료가 있는 표본을 쓴 3행과 섞지 않는다." />
        <CitationBlock source="Card·Krueger · Minimum Wages and Employment (1994)" citeKey={1} href="https://davidcard.berkeley.edu/papers/njmin-aer.pdf">관련 본문 772~780·787~792쪽을 읽고 인쇄 780쪽 표 3과 788쪽 표 7의 실제 이미지를 대조했다. 보고 수치와 표본, 주석을 확인했다. 전체 원자료로 회귀를 재현하지는 않았다.</CitationBlock>
        <p data-stage-bridge="what-happened" className="mt-5 text-sm leading-7 text-muted-foreground">두 지역의 변화 차이를 구하면 그 값이 곧바로 정책의 효과가 될까?</p>
      </section>
      <section id="comparison-conditions" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 인상하지 않았다면 어땠을지 비교 지역에서 짐작한다</h2>
        <ParallelTrendViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">방법을 살피기 위해 수치를 따로 가정해 보자. 인상 지역의 평균은 20에서 21로, 비교 지역의 평균은 25에서 23으로 바뀌었다. 변화의 차이는 (21 − 20) − (23 − 25) = 3이다. 처음 평균이 20과 25로 달라도 그 이유만으로 계산을 버릴 필요는 없다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            최저임금을 올리지 않았다면 인상 지역도 비교 지역처럼 2만큼 줄어 18이 됐을 거라고 가정하자. 관측한 21과의 차이 3을 정책효과로 읽을 수 있다. 정책이 없을 때 두 지역의 추세가 같으리라는 가정이 평행추세다. 인상 지역에만 별도로 수요가 늘었다면 3에 그 영향도 섞인다.
          </p>
          <p className="leading-7">두 지역이 가깝거나 시작 평균이 비슷하다고 평행추세가 보장되지는 않는다. 인상 전 여러 시점의 추세, 다른 정책과 경기 충격, 시행 전 고용 조정, 지역을 오간 근로자와 소비자의 영향을 점검해야 한다. 조사 방식과 표본 구성도 비교한다. 인상 전 차이가 작아도 이후 정책이 없었을 경로를 완전히 증명할 수는 없다.</p>
          <p className="leading-7">원 연구는 비교집단을 더 점검하려고 뉴저지 안에서도 처음 임금별로 비교했다. 당시 5달러 이상 집단이 전혀 영향받지 않았다고 보기는 어렵다. 5.00~5.04달러도 새 하한 5.05달러보다 낮다. 각 가게가 직접 받은 영향의 크기와 간접 영향을 함께 살펴야 한다.</p>
        </div>
        <ExplainedFormula question="어떤 가정이 있어야 두 지역의 변화 차이를 정책효과로 읽을 수 있을까?"
          idea="인상하지 않았을 때의 변화를 비교 지역의 변화로 대신할 수 있는지 본다."
          formula={String.raw`\widehat\tau=\Delta Y_T-\Delta Y_C`}
          annotatedFormula={String.raw`\begin{gathered}\widehat\tau=(21-20)-(23-25)=3\\Y_{T,\mathrm{no\ change}}=20-2=18\\21-18=3\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\widehat\tau=(21-20)\\{}-(23-25)=3\\Y_{T,\mathrm{no\ change}}\\=20-2=18\\21-18=3\end{gathered}`}
          operations={[
            { expression: String.raw`\Delta Y_C=-2`, annotation: "설명을 위해 가정한 예에서 비교 지역이 달라진 정도다." },
            { expression: String.raw`Y_{T,\mathrm{no\ change}}=18`, annotation: "인상하지 않았다면 인상 지역도 2만큼 줄었을 거라고 가정해 구했다." },
          ]}
          terms={[
            { symbol: "T", name: "정책이 바뀐 지역", description: "실제 관측값과 정책이 없었더라면 나왔을 값은 동시에 볼 수 없다." },
            { symbol: "C", name: "비교 지역", description: "정책이 없을 때의 변화를 대신 보려고 고른 지역이다." },
            { symbol: String.raw`\widehat\tau`, name: "변화 차이 추정치", description: "표본 오차와 인과효과를 가려내는 가정의 불확실성을 함께 살핀다." },
          ]}
          assumptions={["정책이 없었다면 두 지역의 평균 변화가 같아야 한다.", "시행 전 반응과 비교 지역에 미친 영향, 측정과 표본 변화, 같은 때 생긴 다른 충격도 확인한다. 숫자 20·21·25·23은 계산 방법을 설명하려고 따로 가정했다."]}
          interpretation="차이의 차이는 단순한 전후 비교를 개선한다. 그래도 계산 형식만으로 인과관계까지 보장하지는 않는다." />
        <p data-stage-bridge="comparison-conditions" className="mt-5 text-sm leading-7 text-muted-foreground">고용 변화만 보고 모형을 정하지 않으려면 어떤 자료를 더 봐야 할까?</p>
      </section>
      <section id="prices-and-models" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 고용이 늘었다고 수요독점이 입증될까?</h2>
        <ShortExplainer spec={PRICE_DATA} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">표 7은 가격을 비교해 고용 표와 표본도 단위도 다르다. 유효 자료가 있는 315곳에서 식사 가격의 로그 변화에 관한 뉴저지 계수는 (i)열 0.033이고 표준오차는 0.014다. 이 표시값을 지수로 환산하면 exp(0.033) − 1 ≈ 3.36%다. 원문 787쪽에 쓴 3.2%를 이 계수의 정확한 환산값으로 볼 수는 없다.</p>
          <p className="leading-7">저자들은 자신들이 검토한 단순 경쟁 모형과 수요독점 모형, 탐색 모형으로 고용과 가격의 결과를 함께 설명하기 어렵다고 봤다. 가능한 모든 모형을 배제했다는 뜻은 아니다. 서비스 품질과 상품 구성, 가격 결정과 수요 반응 같은 조건이 바뀌면 예측도 달라질 수 있다.</p>
          <p className="leading-7">앞의 설명용 가게는 상품가격을 고정했으니 이 모형 자체에서 가격 하락을 예측하지 않았다. 고용이 늘어 생산량이 많아지고 시장가격까지 내린다고 말하려면 생산과 상품수요, 시장 전체의 가격 결정 조건도 연결해야 한다. 예측 하나가 관측과 맞아도 그 모형만 옳다고 할 수는 없다.</p>
        </div>
        <SourceApplication source="Card·Krueger(1994), 표 7" excerpt="change in the log price" application="0.033은 로그 가격 변화의 지역 간 차이를 나타내는 계수다. 달러 변화도, 정확히 3.2%를 뜻하는 값도 아니다. 고용 표의 FTE 차이와 표본과 단위가 다르므로 같은 종류의 결과처럼 합치지 않는다." />
        <p data-stage-bridge="prices-and-models" className="mt-5 text-sm leading-7 text-muted-foreground">
          전화 응답 대신 다른 자료를 쓴 후속 연구에서도 결과가 같았을까?
        </p>
      </section>
      <section id="measurement-and-reanalysis" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">15. 전화 응답과 급여 기록에서 결과가 갈린 이유</h2>
        <ReanalysisMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            Neumark·Wascher는 1995년 NBER 작업논문에서 230곳의 급여 기록으로 전화 조사 자료를 다시 살폈다. 저자들은 전화 조사에서 고용 변화의 변동이 더 컸고 자신들의 급여 자료에서는 뉴저지의 상대 고용이 줄었다고 보고했다.
          </p>
          <p className="leading-7">Card·Krueger는 1998년 NBER 작업논문에서 BLS의 ES-202 행정자료로 보면 뉴저지의 고용 증가 속도가 비슷하거나 조금 더 빨랐다고 보고했다. Neumark·Wascher의 급여 표본이 BLS 자료나 자신들의 앞선 표본과 다르게 나온 이유도 짚었다. 1995년 EPI 연구에 펜실베이니아 자료를 처음 제공한 한 가맹점주가 소유한 소수 매장이 차이를 만들었다고 봤다.</p>
          <p className="leading-7">그 표본에서 고용 추세가 주별, 격주, 월별로 보고한 매장끼리 크게 달랐다는 지적도 나왔다. 두 연구가 어떤 기간과 자료를 비교했는지도 논쟁의 한 부분이었다.</p>
          <p className="leading-7">여기서는 두 작업논문의 초록에 보고된 쟁점을 확인했다. 2000년 출판본 전체나 이후 모든 연구를 검증한 결론으로 볼 수는 없다. “급여 자료이므로 무조건 정답”이나 “전화 조사 결과이므로 무조건 무효”라고 고르기 전에 자료의 오류와 대표성, 조사 기간과 추정 대상을 함께 살펴야 한다.</p>
        </div>
        <CitationBlock source="Neumark·Wascher · NBER Working Paper 5224 (1995)" citeKey={2} href="https://www.nber.org/system/files/working_papers/w5224/w5224.pdf">공개 작업논문 초록의 실제 페이지를 읽었다. 자료와 보고된 결론의 차이만 소개한다. 전체 추정표를 재현한 것은 아니다.</CitationBlock>
        <CitationBlock source="Card·Krueger · NBER Working Paper 6386 (1998)" citeKey={3} href="https://www.nber.org/system/files/working_papers/w6386/w6386.pdf">공개 작업논문의 표지와 초록을 실제 페이지에서 읽었다. ES-202 자료와 급여 표본, 보고 간격에 관해 저자들이 밝힌 범위까지만 다룬다.</CitationBlock>
        <p data-stage-bridge="measurement-and-reanalysis" className="mt-5 text-sm leading-7 text-muted-foreground">가정한 수치로 계산한 값과 조사로 추정한 값에서 각각 무엇을 알 수 있을까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">16. 모형으로 이해할 수 있는 일과 정책 판단에 필요한 자료</h2>
        <ShortExplainer spec={SCOPE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            같은 시급으로 더 많은 시간을 구할 수 있는지, 모든 시간의 시급이 함께 바뀌는지에 따라 추가 비용이 달라진다. 최저임금 때문에 꺾인 점에는 미분 등식을 그대로 쓸 수 없다. 정수 인원에서는 여러 선택이 비길 수도 있다. 설명용 계산에서 확인한 것은 이런 차이다.
          </p>
          <p className="leading-7">실제 최저임금의 결과에는 노동시간과 인원, 근로자 구성, 생산성, 가격과 품질, 이윤도 영향을 준다. 가게의 진입과 폐업, 장기 투자가 달라질 수도 있다. 기존 가게의 단기 고용만으로 모든 효과를 합산할 수는 없다. 고용 수준이 같아도 누가 채용되고 누가 일자리를 잃었는지에 따라 분배 결과가 달라질 수 있다.</p>
          <p className="leading-7">1992년 두 지역의 해당 업종에서 나온 추정치를 다른 나라나 산업, 시점과 인상 폭에 그대로 적용하지 않는다. 지금의 법정 금액을 안내하는 글도 아니다. 다른 사례를 다루려면 노동공급과 상품수요, 시행 조건을 살피고 자료끼리 견줄 수 있는지 다시 조사해야 한다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-muted-foreground">계산 결과를 예상하고 실제 조사에서 어떤 해석이 가능한지 생각해 보자.</p>
      </section>
      <section id="handoff" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">17. 임금 차이가 생긴 까닭과 자료에서 잰 것</h2>
        <ShortExplainer spec={WAGE_EXIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 한 시간의 시급을 봐도 추가로 생산해 벌어들인 돈과 그 시간을 구하는 데 든 전체 비용은 다를 수 있다. 임금 차이를 볼 때도 생산에서 생긴 차이와 구직, 교섭, 이동 조건에서 생긴 차이를 함께 물어야 한다.</p>
          <p className="leading-7">앞 글에서는 한 개 더 팔 때 다른 물건의 수입도 달라졌다. 이번에는 한 시간 더 일을 맡길 때 다른 시간의 지출까지 셌다. 다만 실제 시장에서 어느 쪽에 얼마나 힘이 있는지, 정책으로 무엇이 달라지는지는 모형의 식만으로 정할 수 없다.</p>
        </div>
        <p className="mt-5 text-sm leading-7"><Link className="underline" to="/economics/firms/market-power-and-markup#marginal-revenue">같은 기간에 판매 계획을 바꾸면 다른 수량의 수입도 왜 달라질까?</Link></p>
        <ReviewPrompts questions={[
          "최저시급이 없을 때 3시간에서 4시간으로 늘리면 시급 7만 더 들까? (3절 참고)",
          "최저시급을 7에서 8로 올리면 모든 시간에 같은 시급을 주는 이 고용주는 노동시간을 줄일까? (10절 참고)",
          "지역이 가깝고 인상 전 평균이 비슷하면 변화 차이를 곧바로 인과효과로 볼 수 있을까? (13절 참고)",
        ]} />
        <ContentBoundary article="wage-floor-natural-experiment" />
      </section>
  </div>;
}
