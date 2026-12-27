import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PART_ORDER, UNIT_TOTAL, THREE_METHODS, FIXED_TERMS, TIE_POINT, DEMAND, SPLIT, COMPARE_OUT } from "./scale-and-cost-structure/viz/sectionHeads.shorts";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import DetourViz from "./scale-and-cost-structure/viz/DetourViz";
import DifferentiationViz from "./scale-and-cost-structure/viz/DifferentiationViz";
import AverageSplitViz from "./scale-and-cost-structure/viz/AverageSplitViz";
import SunkCostViz from "./scale-and-cost-structure/viz/SunkCostViz";
import CostLinesViz from "./scale-and-cost-structure/viz/CostLinesViz";
import { methodCosts } from "./scale-and-cost-structure/model";

function MethodTable({ quantities }: { quantities: number[] }) {
  return <div className="my-6 overflow-x-auto"><table className="w-full text-left text-sm">
    <caption className="mb-3 text-left leading-6">(가정) 같은 부품의 전체 비용이다. 가장 작은 값은 모두 표시했다.</caption>
    <thead><tr><th scope="col" className="p-2">주문</th>{["A", "B", "C"].map(x => <th scope="col" className="p-2" key={x}>{x}</th>)}</tr></thead>
    <tbody>{quantities.map(n => { const c = methodCosts(n); return <tr key={n} className="border-t border-border"><th scope="row" className="p-2">{n}개</th>{c.rows.map(m => <td className="p-2" key={m.id}>{m.total}{m.total === c.minimum ? " (최저)" : ""}</td>)}</tr>; })}</tbody>
  </table></div>;
}

/** 같은 규격·기간·생산 여력의 가정 모형이며 실제 기업의 가격표는 아니다. */
export default function ScaleAndCostStructureArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 부품 20개와 100개에 같은 설비를 고를까?</h2>
        <ShortExplainer spec={PART_ORDER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 규격의 부품을 만드는 업체에 주문이 들어왔다. 간단한 도구로 바로 만들까, 설비를 먼저 갖춰서 나중에 할 일을 줄일까? 부품 하나를 빨리 만드는 장비라도 어떤 주문에서나 가장 싸지는 않다.</p>
          <p className="leading-7">부품 20개와 100개를 세 가지 방법으로 만들 때 각각 얼마가 드는지 계산해 보자. 같은 설비로 더 많이 만들 때와 설비 자체를 바꿀 때를 구분한다. 여러 업체의 주문을 모을 때도 같은 숫자로 무엇을 아끼고 무엇을 더 내는지 살핀다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-muted-foreground">주문량을 알면 각 방법에 드는 비용을 어떻게 비교할까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 기간에 같은 부품을 만들 때 드는 돈</h2>
        <ShortExplainer spec={UNIT_TOTAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            같은 기간에 같은 품질의 부품을 주문받은 수량만큼 만든다고 하자. 각 방법에 처음 얼마가 들고 부품을 하나 더 만들 때마다 얼마가 들까? 하나에 더 드는 돈을 개수만큼 곱한 뒤 준비 비용을 더하면 전체 비용이다.
          </p>
          <p className="leading-7">
            숫자는 모두 설명을 위해 정했다(가정). 세 방법 모두 제때 납품할 여력이 있고 주문량을 미리 안다고 본다. 계산에서 뺀 재료비 등은 어느 방법이나 같다. 주문량을 채우지 못하는 설비나 불량률이 다른 공정은 이 표로만 비교하기 어렵다.
          </p>
        </div>
        <FlowRail title="주문 수량에서 전체 비용까지" steps={[
          { actor: "같은 규격의 주문", movement: "수량과 품질, 납기와 생산 여력을 맞춘다.", receives: "비교 가능한 작업" },
          { actor: "세 방법의 비용", movement: "하나 더 만들 때 드는 돈에 수량을 곱하고 처음 비용을 더한다.", receives: "방법별 전체 비용" },
          { actor: "가장 싼 방법", movement: "같은 값이면 둘 다 남긴다. 예상 수량이 달라지면 다시 계산한다.", receives: "조건에 맞는 생산 방법" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-muted-foreground">같은 부품을 세 가지 방법으로 만든다고 해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 20개에 200, 140, 320이 드는 세 가지 방법</h2>
        <ShortExplainer spec={THREE_METHODS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">A는 준비 비용이 없고 부품 하나마다 10이 든다. B는 먼저 60을 쓰고 하나마다 4를 쓴다. C는 처음에 300, 하나마다 1이 필요하다. 같은 화폐 단위로 비교한 예다(가정). B와 C의 준비 비용은 각 방법에 필요한 전액이다. C를 고른다고 60과 300을 둘 다 내지는 않는다.</p>
          <p className="leading-7">20개를 만들 때 A는 10 × 20 = 200이다. B는 60 + 4 × 20 = 140, C는 300 + 1 × 20 = 320이 든다. 이 주문에는 B가 가장 싸다. 한 개당 평균은 140 ÷ 20 = 7이다. 한 개를 더 만들 때 드는 4와 전체 비용을 나눈 7을 구분하자.</p>
          <p className="leading-7">100개를 만들면 A는 1,000, B는 460, C는 400이다. 이번에는 C가 가장 싸다. 두 주문 모두 부품을 하나 더 만들 때 C가 1로 가장 적게 든다는 점은 같다. 처음에 쓴 300을 몇 개로 나누는지가 다르다. 장비 이름만 보고 고를 수 없는 이유다.</p>
        </div>
        <MethodTable quantities={[20, 100]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-muted-foreground">부품과 비용표는 그대로 두고 주문량만 바꾼다. 두 방법에 드는 돈이 같은 경우도 있을까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 5개와 10개, 20개와 80개, 100개를 한 표에서 본다</h2>
        <DetourViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">그림은 세 방법에 처음 드는 비용과 부품을 하나 더 만들 때 드는 비용을 보여 준다. 수량을 고르면 각 방법의 전체 비용을 구해 가장 싼 방법을 모두 표시한다. 20개에서 출발해 더 작거나 더 큰 주문과 비교해 보자.</p>
          <p className="leading-7">10개에서는 A와 B가 모두 100이고 80개에서는 B와 C가 모두 380이다. 비용만 따지면 같은 값인 두 방법 모두 고를 수 있다. 한쪽이 더 싸다고 할 때 두 값이 같은 경우도 포함하는지 구별할 필요가 있다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-muted-foreground">이번에는 B를 그대로 쓰면서 주문량만 늘려 보자.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. B를 계속 써도 평균은 내려간다</h2>
        <AverageSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">B로 20개를 만들면 전체 비용이 140이고 평균은 7이다. 100개를 만들면 전체 비용은 460, 평균은 4.6이다. 설비는 그대로고 부품마다 드는 돈도 4로 같다. 처음 쓴 60을 더 많은 부품에 나눠서 평균이 낮아졌다.</p>
          <p className="leading-7">평균비용이 내려갔다고 해서 꼭 생산 방법을 바꾼 것은 아니다. 같은 B에 든 준비 비용을 더 많은 물량에 나눌 수도 있고 100개를 만들 때 B로 460을 쓰는 대신 C로 400을 쓸 수도 있다. 두 변화가 함께 일어나기도 한다.</p>
          <p className="leading-7">실제로 물량을 늘리면 같은 비용으로 계속 만들기 어려울 수 있다. 설비 한도를 넘으면 새 장비를 사거나 교대 인력을 더 써야 할 수도 있다. 불량과 대기, 재고가 늘기도 한다. 여기서는 정한 범위 안에 생산 여력이 충분하다고 가정해 두 효과를 구분했다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-muted-foreground">준비할 때 쓰는 돈과 부품마다 더 쓰는 돈은 어떻게 구별해 부를까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 고정비와 변동비, 평균비용은 어떻게 다를까?</h2>
        <ShortExplainer spec={FIXED_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            정해 둔 기간과 생산 범위 안에서 수량이 바뀌어도 같은 비용을 고정비라고 한다. B에서 처음 쓰는 60이 고정비다. 수량에 따라 더해지는 변동비는 여기서 4 × 수량이다. 전체 비용을 수량으로 나누면 평균비용이 나온다. 생산량이 0일 때는 이 나눗셈을 정의할 수 없다.
          </p>
          <p className="leading-7">설비를 먼저 만들어 이후에 직접 할 작업을 줄이는 방식을 우회 생산이라고 한다. 영(Young)의 논문은 우회 생산과 산업 사이의 분업을 설명한다. 여기서 가정한 준비 비용과 부품 하나당 비용은 그 생각을 계산으로 살펴보기 위한 모형이다.</p>
          <p className="leading-7">두 방법의 전체 비용이 같아지는 수량을 여기서는 비용 동률 수량이라고 하자. A와 B는 10개에서 비용이 같다. 10개를 넘어야 B가 더 싸다. 정수로만 주문할 수 있다면 11개가 처음이다. 두 비용이 같은 수량과 한쪽이 확실히 더 싸지는 첫 수량은 다르다.</p>
          <p className="leading-7">한 기업이 생산량을 늘리거나 방법을 바꿔 비용을 아끼면 내부 경제의 예다. 산업의 전문화처럼 기업 밖의 변화 덕분에 그 기업의 비용 조건이 나아지면 외부 경제로 볼 수 있다. 어느 기업의 비용을 보는지부터 정해야 한다. 고정비를 나누는 예 하나로 모든 투입을 늘렸을 때의 생산 법칙까지 증명할 수는 없다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-muted-foreground">같은 20개 주문이라도 준비 비용을 내기 전과 낸 뒤의 선택은 어떻게 다를까?</p>
      </section>
      <section id="roundabout" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 60을 낼지 고를 때와 이미 냈을 때</h2>
        <SunkCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">아직 설비가 없을 때 20개 주문에 B를 고르면 먼저 60을 쓰고 가공에 80을 더 쓴다. 합계 140을 회수할 수 있을까? 판매가격과 대금을 받을 날짜를 따로 알아야 한다. 가장 싸게 만든다고 주문 자체에서 이익이 보장되지는 않는다.</p>
          <p className="leading-7">이번에는 B에 이미 60을 썼고 그 돈을 돌려받을 수 없다고 하자. 새 주문 5개를 처리할 여력도 있다. 앞으로 더 드는 돈은 4 × 5 = 20이다. 새로 A를 선택해 50을 쓰는 것보다 싸다. 이미 지출한 60을 다시 더해 80과 50을 비교하면 앞으로의 선택이 달라진다.</p>
          <p className="leading-7">그렇다고 과거의 투자가 성공했다는 뜻은 아니다. 설비를 되팔 수 있다면 그 가치도 보고 다른 주문에 쓸 기회, 정비나 가동 재개처럼 앞으로 선택에 따라 달라지는 비용도 넣어야 한다. 같은 60이 투자 전후의 비교에서 다르게 쓰이는 이유다.</p>
        </div>

        <p data-stage-bridge="roundabout" className="mt-5 text-sm leading-7 text-muted-foreground">비교할 시점을 정했으니 이제 두 방법에 같은 비용이 드는 수량을 구해 보자.</p>
      </section>
      <section id="minimum-market" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 처음에 더 쓴 돈을 한 개당 절약액으로 나눈다</h2>
        <ShortExplainer spec={TIE_POINT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            설비를 새로 고를 때 A의 비용은 10N, B의 비용은 60 + 4N이다. B에서 A를 빼면 60 − 6N이 남는다. 부품 하나마다 여섯 단위씩 아끼니 60을 만회하는 수량은 10개다. 10개에서 두 비용이 같고 그보다 많이 만들어야 B가 더 싸다.
          </p>
          <p className="leading-7">B와 C를 견주면 C에 처음 드는 돈이 300 − 60 = 240만큼 크고 한 개당 비용은 4 − 1 = 3만큼 작다. 두 비용이 같아지는 수량은 240 ÷ 3 = 80이다. 양의 정수로 주문하면 81개부터 C가 B보다 싸다. 여기에 C의 준비 비용 300만 넣으면 비교 상대가 달라진다.</p>
        </div>
        <ExplainedFormula question="두 방법의 전체 비용이 같은 수량은 어떻게 구할까?"
          idea="새 방법에 처음 더 쓰는 돈을 한 개당 아끼는 돈으로 나눈다. 두 값 모두 비교하는 두 방법의 차이다."
          formula={String.raw`N^*=\frac{F_2-F_1}{c_1-c_2}`}
          annotatedFormula={String.raw`\begin{gathered}N^*=\frac{F_2-F_1}{c_1-c_2}\\A,B:\quad60/6=10\\B,C:\quad240/3=80\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}N^*=\frac{F_2-F_1}{c_1-c_2}\\A,B:\;60/6=10\\B,C:\;240/3=80\end{gathered}`}
          operations={[
            { expression: String.raw`\Delta F=F_2-F_1`, annotation: "준비할 때 더 쓰는 돈이다. B에서 C로 바꾸면 240이다." },
            { expression: String.raw`\Delta c=c_1-c_2`, annotation: "한 개마다 아낄 금액이다. B에서 C로 바꾸면 3이다." },
            { expression: String.raw`\Delta F-\Delta cN`, annotation: "새 방법의 전체 비용에서 기존 방법의 전체 비용을 뺀 값이다." },
            { expression: String.raw`N> N^*`, annotation: "차이가 음수면 새 방법이 더 싸다. 두 값이 같으면 동률이다." },
          ]}
          terms={[
            { symbol: "N", name: "같은 주문의 수량", description: "같은 기간과 품질 조건에서 양의 수량끼리 비교한다." },
            { symbol: String.raw`F_1,F_2`, name: "각 대안의 준비 비용", description: "정해 둔 생산 범위 안에서는 수량이 바뀌어도 같다. 두 방법을 차례로 거쳐 비용을 더하는 구조는 아니다." },
            { symbol: String.raw`c_1,c_2`, name: "각 대안의 하나당 추가 비용", description: "이 모형에서는 물량에 관계없이 일정하다." },
            { symbol: String.raw`N^*`, name: "비용 동률 수량", description: "정수로 주문할 때는 이 값을 내림한 뒤 1을 더해야 새 방법이 처음으로 더 싸진다." },
          ]}
          assumptions={["새 방법은 준비 비용이 더 크고 한 개당 비용은 더 낮으므로 위의 두 차이가 양수다.", "수량과 품질, 납기, 생산 여력은 같고 아직 준비 비용은 내지 않았다."]}
          interpretation="준비 비용 차이가 같아도 한 개당 아끼는 돈이 커지면 동률 수량은 작아진다. 준비 비용만으로는 어느 방법이 더 적은 주문부터 유리할지 알 수 없다." />
        <SourceApplication source="Young (1928) · 인쇄 530쪽" excerpt="It would be wasteful to make a hammer to drive a single nail" application="원문에 나오는 못 하나와 망치의 예는 준비하는 수고를 몇 개에 나눌 수 있는지가 중요하다는 점을 보여 준다. 같은 관계를 부품과 A·B·C의 가정 비용으로 바꿔 계산했다. 60·300과 위 식은 논문에 실리지 않았다." />
        <CitationBlock source="Allyn A. Young · Increasing Returns and Economic Progress (1928), Economic Journal 38(152), pp.527–542" citeKey={1} href="https://gwern.net/doc/economics/automation/1928-young.pdf">공개 원문 스캔의 527~534쪽과 536~539쪽을 읽고 530·539쪽은 이미지로 대조했다. 논문은 우회 생산과 산업 사이의 분업을 다룬다. 서지 정보는 출판사 목록의 DOI 10.2307/2224097과 대조했다.</CitationBlock>
        <p data-stage-bridge="minimum-market" className="mt-5 text-sm leading-7 text-muted-foreground">두 방법씩 겨뤄 봤다면 이제 모든 후보 중에서 가장 싼 방법을 찾아야 한다.</p>
      </section>
      <section id="all-methods" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 준비 비용이 큰 순서대로 설비를 바꿀까?</h2>
        <CostLinesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            처음 비용표에서 가장 싼 방법은 10개 미만이면 A, 10개 초과 80개 미만이면 B, 80개 초과면 C다. 10개와 80개에서는 각각 두 방법이 동률이다. 세 방법의 비용을 모두 견준 결과다. 한 가지 비용만 달라져도 선택하는 순서는 바뀔 수 있다.
          </p>
          <p className="leading-7">C의 준비 비용만 75로 낮춘 별도 대안 C′를 보자. 하나를 더 만들 때 드는 돈은 여전히 1이다. 준비 비용 75는 B의 60보다 크지만 A와 비용이 같아지는 수량은 75 ÷ 9 = 약 8.33개다. 9개를 만들면 A는 90, B는 96, C′는 84이므로 C′를 고른다.</p>
          <p className="leading-7">
            B가 A보다 비싸지 않으려면 수량이 10개 이상이어야 한다. C′보다 비싸지 않으려면 5개 이하여야 한다. 두 조건을 모두 만족하는 수량이 없으니 B가 가장 싸질 수 없다. A에서 B로 바꾸기에는 아직 10개가 안 된다고 멈추면 9개에서 더 싼 C′를 놓친다.
          </p>
        </div>

        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          <p className="leading-7">새 방법의 준비 비용이 더 큰데 한 개당 절약액이 0이거나 음수라면 아무리 많이 만들어도 처음 차이를 메우지 못한다. 반대로 준비 비용이 같고 한 개당 비용만 낮다면 양의 수량에서는 언제나 새 방법이 더 싸다. 식의 분자와 분모를 살피고 7절처럼 이미 쓴 돈도 구분해야 한다.</p>
        </div>
        <p data-stage-bridge="all-methods" className="mt-5 text-sm leading-7 text-muted-foreground">모든 방법을 비교하는 원칙은 그대로 두고 세 고객의 주문을 모아 보자.</p>
      </section>
      <section id="differentiation" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 세 곳의 주문 30개씩을 모아 90개를 만든다</h2>
        <DifferentiationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">세 업체가 같은 부품을 30개씩 만든다고 하자. 각자 B를 고르면 한 곳에 60 + 4 × 30 = 180이 들어 세 곳 합계는 540이다. 전문 업체 한 곳이 90개를 모아 만들면 C로 300 + 90 = 390에 만들 수 있다. 양쪽 모두 90개를 만들지만 생산비는 150만큼 차이가 난다.</p>
          <p className="leading-7">함께 만들 때 운송과 검사, 계약에 60이 더 들면 전체 비용은 450이고 절약액은 90이다. 180이 더 들면 전체가 570으로 각자 만들 때보다 30 더 비싸다. 애초에 같은 규격과 일정으로 주문을 모을 수 있고 제때 공급할 수 있어야 이 계산이 성립한다.</p>
          <p className="leading-7">완제품 업체 세 곳은 그대로 두고 중간 부품만 전문 업체에 맡길 수도 있다. 아낀 생산비가 공급자 이익과 고객이 낼 가격, 임금 등에 어떻게 나뉘는지는 별도 문제다. 150을 아꼈다고 해서 고객 세 곳이 모두 그만큼 할인받지는 않는다.</p>
          <p className="leading-7">전문 생산자가 공장에 들어온 주문을 모아 설비를 바꾸고 돈을 아꼈다면 그 기업의 내부 경제로 볼 수 있다. 그 전문화 덕분에 고객 기업도 부품을 더 싸게 구할 수 있다면 고객 쪽에서는 외부 경제다. 생산비 계산만으로 고객이 실제로 얼마에 사는지는 알 수 없다.</p>
        </div>
        <SourceApplication source="Young (1928) · 인쇄 539쪽" excerpt="specialised undertakings" application="전문 업체가 여러 고객의 주문을 모으면 한 고객의 수요만으로는 비쌌던 방법을 쓸 수 있다. 세 고객의 30개와 생산비 540→390은 이 생각을 설명하려고 가정한 값이다. 기업을 분리하면 언제나 이익이라는 법칙은 아니다." />
        <p data-stage-bridge="differentiation" className="mt-5 text-sm leading-7 text-muted-foreground">그런데 같은 부품을 살 주문 90개는 어디서 생겨날까?</p>
      </section>
      <section id="market-is-produced" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 만들 수 있는 양과 살 수 있는 양은 서로 영향을 준다</h2>
        <ShortExplainer spec={DEMAND} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            영(Young)은 533쪽에서 시장의 크기를 인구와 면적뿐 아니라 생산물을 살 구매력과 연결한다. 한 산업의 생산성이 바뀌어 다른 산업의 가격과 소득, 주문에 영향을 주면 새로운 전문화가 가능해질 수 있다. 인구가 그대로여도 산업 사이의 관계는 바뀔 수 있다.
          </p>
          <p className="leading-7">90개를 만들 계획도 세 고객이 실제로 주문하고 돈을 낼 수 있어야 성립한다. 만들었다고 저절로 팔리지는 않는다. 논문 533~534쪽에서는 생산 활동 사이의 비례와 수요·공급의 반응을 조건으로 다룬다. 자본을 모으고 기술을 배우고 이동하고 조정하는 데 시간도 든다고 설명한다.</p>
          <p className="leading-7">537~539쪽의 인쇄업 사례는 인쇄소와 함께 종이, 잉크, 활자, 관련 기계 산업의 전문화를 보게 한다. 옛 인쇄소가 모든 투입물을 반드시 혼자 만들었다는 역사적 사실로 읽을 수는 없다. 539쪽에서 개별 기업의 규모에 한계가 있다고 둔 것도 논의를 위한 가정이다. 모든 기업의 규모를 측정한 결과는 아니다.</p>
        </div>

        <p data-stage-bridge="market-is-produced" className="mt-5 text-sm leading-7 text-muted-foreground">많이 만들어 비용이 내려간다면 판매자도 한 곳만 남을까?</p>
      </section>
      <section id="not-monopoly" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 생산비 계산으로 판매자가 몇 곳 남을지 알 수 있을까?</h2>
        <ShortExplainer spec={SPLIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">처음 비용표에서 시장 전체의 주문이 8개라면 A로 모두 만들 때 80이 든다. 두 업체가 4개씩 A로 만들어도 40 + 40 = 80이다. B와 비용이 같아지는 수량 10개가 시장보다 크다는 이유로 한 업체에서 만드는 편이 더 싸다고 할 수 없다.</p>
          <p className="leading-7">100개에서는 한 곳이 C로 만들면 400이 든다. 두 곳이 50개씩 B로 만들면 260 + 260 = 520이다. 여기서 한 곳의 생산비가 더 적다는 결론은 이렇게 나눈 경우와 비교한 결과다. 가능한 모든 분할이나 여러 품목의 조건까지 검사하지 않았다. 실제 시장에서 한 업체만 살아남는다고 증명한 것도 아니다.</p>
          <p className="leading-7">자연독점의 비용 조건을 보려면 해당 수요량을 한 업체가 생산할 때와 여러 업체가 나눠 생산할 때의 비용을 견줘야 한다. 실제 기업 수와 가격에는 진입, 서비스 차이, 운송, 계약, 규제와 경쟁 행동도 영향을 준다. 영(Young)도 527쪽에서 수확 체증을 근거로 독점 경향을 무조건 끌어내는 추론을 경계했다.</p>
          <p className="leading-7">큰 기업이 더 싸게 팔더라도 이유는 여럿일 수 있다. 같은 설비의 비용을 나눴는지, 다른 설비를 골랐는지, 전문 공급자가 비용을 아꼈는지부터 살핀다. 구매 협상과 이윤 정책도 영향을 줄 수 있다. 생산비와 판매가격을 구분하고 실제 물량과 설비, 거래 조건을 확인해야 이유를 가릴 수 있다.</p>
        </div>

        <p data-stage-bridge="not-monopoly" className="mt-5 text-sm leading-7 text-muted-foreground">이제 어떤 수량에서 두 방법의 비용이 같은지, 주문을 모으는 조건에 따라 결과가 어떻게 달라질지 짚어 보자.</p>
      </section>
      <section id="handoff" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 같은 설비로 아낀 돈과 설비를 바꿔 아낀 돈</h2>
        <ShortExplainer spec={COMPARE_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">주문량을 정하면 세 방법에 드는 돈을 모두 견준다. B를 그대로 쓸 때는 평균비용이 7에서 4.6으로 내려갔다. B에서 C로 바꿀 때는 460 대신 400을 썼다. 세 고객의 주문을 모을 때에는 생산비에 따로 들어간 거래비용까지 더해야 한다.</p>
          <p className="leading-7">직접 만들지 밖에 맡길지 정하는 계약과 조정 비용은 <Link to="/economics/firms/why-firms-exist">기업의 경계</Link>에서 살폈다. 생산비가 같아도 판매가격을 정할 힘이 다르면 결과가 바뀐다. 다음 글은 <Link to="/economics/firms/market-power-and-markup">시장 지배력과 가격</Link>을 다룬다.</p>
        </div>
        <ReviewPrompts questions={[
          "B를 쓰고 한 개당 추가 비용은 4로 같은데 주문량이 20개에서 100개로 늘면 평균은 어떻게 바뀔까? (5절 참고)",
          "A와 B의 비용이 10개에서 같다면 B가 처음으로 더 싸지는 정수 주문량은 몇 개일까? (8절 참고)",
          "세 고객의 주문 30개씩을 모아 생산비를 540에서 390으로 줄여도 운송과 계약에 180이 추가로 들면 전체 비용은 얼마일까? (10절 참고)",
        ]} />
        <ContentBoundary article="scale-and-cost-structure" />
        <p data-stage-bridge="handoff" className="mt-5 text-sm leading-7 text-muted-foreground">같은 설비의 평균비용, 다른 방법을 고를 때의 비교, 실제로 팔기 위한 조건을 나눠 설명해 보자.</p>
      </section>
    </div>
  );
}
