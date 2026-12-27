import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ASSEMBLY, MATCH_COSTS, SIX_SUMS, COST_PARTS, FIRM_TERMS, FOURTH_MOVE, MARGINAL, FIRM_EXIT } from "./why-firms-exist/viz/sectionHeads.shorts";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import BoundaryViz from "./why-firms-exist/viz/BoundaryViz";
import ContractCountViz from "./why-firms-exist/viz/ContractCountViz";
import ContractWebViz from "./why-firms-exist/viz/ContractWebViz";
import MarginalStairViz from "./why-firms-exist/viz/MarginalStairViz";
import RenegotiationViz from "./why-firms-exist/viz/RenegotiationViz";
import SetupCurveViz from "./why-firms-exist/viz/SetupCurveViz";
import { choices } from "./why-firms-exist/model";

function CostTable({ scenarios }: { scenarios: { label: string; outside: number; setup?: number }[] }) {
  const data = scenarios.map(s => ({ ...s, ...choices(s.outside, s.setup ?? 0) }));
  return <div className="my-6 overflow-x-auto"><table className="w-full text-left text-sm">
    <caption className="mb-3 text-left text-sm leading-6">(가정) 같은 여섯 가지 일의 전체 조정 비용이다. 가장 낮은 값은 모두 표시했다.</caption>
    <thead><tr><th scope="col" className="p-2">안의 개수</th>{data.map(s => <th scope="col" key={s.label} className="p-2">{s.label}</th>)}</tr></thead>
    <tbody>{Array.from({ length: 7 }, (_, n) => <tr key={n} className="border-t border-border"><th scope="row" className="p-2">{n}개</th>{data.map(s => <td key={s.label} className="p-2">{s.totals[n]}{s.minimizers.includes(n) ? " (최저)" : ""}</td>)}</tr>)}</tbody>
  </table></div>;
}

/** Coase 1937 원문 390~397쪽과 Williamson 1979 원문 239~254쪽 일부를 확인했다. 수치는 본문에서 가정한 값이다. */
export default function WhyFirmsExistArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 부품을 검사할 때마다 새로 협상해야 할까?</h2>
        <ShortExplainer spec={ASSEMBLY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">작은 조립업체가 부품을 다듬고 검사하는 여섯 가지 일을 앞두고 있다. 밖에 맡기려면 거래 상대를 찾아 조건을 맞춰야 한다. 직접 하려면 담당자를 정하고 일이 잘되는지 확인해야 한다. 만드는 물건은 같아도 일을 조정하는 비용이 다르다.</p>
          <p className="leading-7">여섯 가지 일 중 어디까지 외부에 맡기고 어디까지 회사에서 직접 하는 편이 좋을까? 회사 안에도 임금과 예산이 있고 부서끼리 정산할 때 가격을 쓸 수 있다. 가격이 사라지는지보다 어떤 일은 매번 조건을 협상하고 어떤 일은 이미 정해 둔 권한으로 배정할 수 있는지가 중요하다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-muted-foreground">여섯 가지 일은 그대로 두고 맡기는 방식만 바꿔 보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 외부에 주문할 때와 직원에게 배정할 때</h2>
        <ShortExplainer spec={MATCH_COSTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            외부에 맡기려면 거래할 상대와 가격을 알아보고 규격과 납기, 대금 지급 조건을 정한다. 물건이 오면 약속대로 만들었는지 확인하고 어긋난 부분을 처리한다. 회사 안에서도 사람과 설비를 배정하고 작업 순서를 바꾸며 결과를 확인한다. 어느 쪽이든 정보를 모으고 판단할 사람이 필요하다.
          </p>
          <p className="leading-7">두 방식으로 같은 수량과 품질을 얻는다고 가정한다. 원재료와 직접 가공하는 데 드는 돈도 같아서 계산에서 뺀다. 외부 업체의 견적 총액과 회사 안의 관리비 일부만 견줘도 된다는 뜻은 아니다. 실제 선택에서는 이 가정부터 확인하고 서로 다른 비용을 빠짐없이 넣어야 한다.</p>
        </div>
        <FlowRail title="같은 물건을 만드는 두 방법" steps={[
          { actor: "같은 여섯 일", movement: "수량과 품질, 직접 생산비가 같다고 가정한다.", receives: "비교할 작업 목록" },
          { actor: "외부 주문과 내부 배정", movement: "밖에서는 상대를 찾아 협상하고 결과를 확인한다. 안에서는 일을 배정하고 감독한다.", receives: "방식별 조정 비용" },
          { actor: "일곱 가지 선택", movement: "같은 일을 모두 마치는 조합 중에서 비용이 가장 적은 쪽을 찾는다.", receives: "안에서 처리할 범위" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-muted-foreground">두 방식에서 일을 맞추는 데 드는 돈을 정하고 일곱 가지 조합을 비교해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 모두 맡기면 24, 모두 직접 하면 21</h2>
        <ShortExplainer spec={SIX_SUMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">여섯 가지 일에 순서대로 1번부터 6번까지 번호를 붙인다. 밖에 맡길 때 조정 비용은 한 건에 4다. 직접 할 일은 앞에서부터 고른다. 첫째 일에 1, 둘째에 2, 셋째에 3이 들고 뒤로 갈수록 4, 5, 6으로 늘어난다고 하자. 모든 숫자는 같은 화폐 단위로 적은 예다(가정). 설립비와 전환 비용은 일단 0으로 둔다. 실제 기업에서 측정한 값은 아니다.</p>
          <p className="leading-7">모두 맡기면 4 × 6 = 24가 든다. 전부 직접 하면 1 + 2 + 3 + 4 + 5 + 6 = 21이다. 둘 중에서는 직접 하는 쪽이 싸다. 하지만 일부만 직접 하면 더 싸지 않을까?</p>
          <p className="leading-7">처음 세 가지 일만 직접 하면 1 + 2 + 3 + 4 + 4 + 4 = 18이 든다. 네 가지를 직접 해도 1 + 2 + 3 + 4 + 4 + 4 = 18이다. 넷째 일에는 어느 쪽이든 4가 들기 때문이다. 세 개와 네 개가 나란히 최저다.</p>
          <p className="leading-7">뒤의 그림은 두 선택의 비용이 같으면 하나 더 직접 한다는 약속에 따라 네 개를 고른다. 네 개만 정답인 것은 아니다. 나중에는 두 비용이 정확히 같은 작업이 없어도 선택할 수 있는 이유를 살펴본다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-muted-foreground">완성품과 작업 수를 그대로 두고 한 가지씩 회사 안으로 옮겨 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 회사 안으로 한 가지씩 옮기면 얼마나 들까?</h2>
        <BoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">그림에서 한 칸은 작업 하나다. 직접 할지 밖에 맡길지 바꾸면 그 칸의 비용만 달라진다. 아래에는 직접 하는 일이 0개부터 6개일 때의 합계가 나온다. 색이나 선택 표시와 별개로 가장 작은 합계가 몇 번 나오는지 보자.</p>
          <p className="leading-7">처음 세 장면에서 외부 조정 비용은 건당 4다. 다음 장면에서 그 값만 5로 올리고 마지막에는 3.5로 낮춘다. 직접 하면 앞의 세 개에 각각 1, 2, 3이 들고 나머지에는 여전히 4, 5, 6이 든다. 회사에서 더 많은 일을 직접 맡았다고 해서 그 일을 더 잘하게 됐다고 단정하기 어려운 이유가 여기 있다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-muted-foreground">밖에 맡길 때 드는 4에는 무슨 비용이 들어 있을까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 가격을 묻고 약속을 확인하는 데 드는 돈</h2>
        <ShortExplainer spec={COST_PARTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">밖에서 드는 4를 거래 상대와 가격을 알아보는 데 1, 조건을 협상하는 데 1, 물건을 검사하고 약속을 지켰는지 확인하는 데 2로 나눠 보자. 이 구분도 예시다(가정). 부품 자체를 만드는 비용은 어느 쪽이든 같다고 봤으니 4에 다시 넣지 않는다.</p>
          <p className="leading-7">회사 안에서는 담당자를 배정하고 일정을 조정하고 결과를 검사하는 데 돈이 든다. 잘못된 판단을 바로잡아야 할 수도 있다. 관리자에게 맡겨도 이런 일은 남는다. 처음에는 1, 2, 3이던 추가 부담이 나중에는 4, 5, 6으로 더 커진다고 가정했다. 모든 회사에서 반드시 이렇게 오르지는 않는다.</p>
          <p className="leading-7">장기 계약을 맺으면 반복해서 협상하는 횟수를 줄일 수 있다. 반대로 회사 안에서도 지시와 확인에 시간이 많이 들 수 있다. 계약서나 직원 수만으로 어느 쪽이 더 싼지 알기 어렵다. 같은 일을 끝내려면 무슨 활동이 필요한지 적어 보고 그 비용을 하나씩 비교해야 한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-muted-foreground">상대를 찾는 비용과 담당자를 정하는 비용을 구분해 부르는 말이 있다.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 거래비용과 내부 조정 비용, 기업의 경계</h2>
        <ShortExplainer spec={FIRM_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">상대를 찾고 협상하고 계약을 지켰는지 확인하는 데 쓰는 돈을 거래비용이라고 한다. 예에서 외부 비용 4는 시장에서 드는 거래비용을 단순하게 나타낸 값이다. 물건값이나 원재료비 전체를 가리키지는 않는다.</p>
          <p className="leading-7">회사 안에서 누가 무엇을 할지 정하고 결과를 확인하는 부담을 내부 조정 비용이라고 하자. 직접 맡는 일이 늘면 건당 비용이 1, 2, 3에서 4, 5, 6으로 올라가는 예다. 이 추가 부담이 커질 수 있다는 얘기가 경영의 수확 체감과 이어진다.</p>
          <p className="leading-7">
            직접 할 일과 외부에 맡길 일을 가르는 선이 기업의 경계다. 한 가지를 더 직접 할 때 달라지는 비용을 견주는 일은 한계비용 비교다. 안팎의 비용이 정확히 같은 지점이 있을까? 작업을 얼마나 잘게 나눌 수 있는지, 비용이 어떻게 달라지는지에 따라 답이 달라진다.
          </p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-muted-foreground">여섯 가지 중 넷째 일로 돌아가 보자.</p>
      </section>
      <section id="cost-of-market" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 넷째 일을 어디에 맡겨도 합계가 18인 이유</h2>
        <ShortExplainer spec={FOURTH_MOVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">세 개를 직접 할 때는 안에서 1 + 2 + 3 = 6, 밖에서 4 × 3 = 12가 든다. 합계가 18인 상태에서 넷째 일을 안으로 옮기면 밖에서 쓰던 4가 빠지고 안에서 4가 더 든다. 전체 변화는 4 − 4 = 0이다.</p>
          <p className="leading-7">다섯째 일까지 직접 하면 밖에서 4를 아껴도 안에서 5를 더 쓴다. 합계는 1만큼 늘어 19가 된다. 이때 생산비를 아낀 것과 조정 비용을 아낀 것을 구분해야 한다. 생산비가 같다고 가정했으므로 지금 계산한 것은 조정 비용의 차이다.</p>
          <p className="leading-7">외주업체가 더 효율적인 설비를 갖췄다면 생산비도 달라진다. 이때는 외주 대금에 구매와 검사 비용을 더하고, 직접 생산하는 비용에도 관리비를 더해야 비교 범위가 맞는다. 다른 회사의 내부 관리비가 싸더라도 두 회사 사이에서 계약을 맺고 결과를 확인하는 비용은 남을 수 있다.</p>
        </div>

        <p data-stage-bridge="cost-of-market" className="mt-5 text-sm leading-7 text-muted-foreground">같은 일을 하더라도 계약 방식을 바꾸면 되풀이하는 협상을 줄일 수 있다.</p>
      </section>
      <section id="one-contract" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 어디까지 나중에 정할 수 있을까?</h2>
        <ContractWebViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 담당자에게 여섯 가지 일을 요청할 때마다 조건을 새로 협상한다고 해 보자. 보수와 업무 범위를 미리 정하고 그 안에서 세부 작업을 나중에 배정할 수 있다면 협상의 일부를 줄일 수 있다. 일을 여섯 번 지시하고 감독할 필요까지 사라지지는 않는다.</p>
          <p className="leading-7">
            고용 계약을 비워 두고 지시 권한을 무제한으로 준다는 뜻도 아니다. 나중에 정할 때에도 보수와 업무 범위, 기간 등 미리 한 약속과 법적 제한을 지켜야 한다. 어떤 지시가 허용되는지는 실제 계약 내용과 적용되는 법을 확인해야 알 수 있다.
          </p>
          <p className="leading-7">외부 공급자와도 장기 기본 계약을 맺고 건별로 주문할 수 있다. 계약서가 하나라고 해서 회사 안에서 하는 일이라고 볼 수는 없다. 누가 무엇을 결정할 수 있는지, 결과와 변경 비용은 누가 부담하는지도 살펴야 한다.</p>
        </div>
        <p data-stage-bridge="one-contract" className="mt-5 text-sm leading-7 text-muted-foreground">여섯 가지 일에 붙인 가정을 논문에 나온 계약 설명과 견줘 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 코스는 시장을 쓰는 데 드는 비용부터 묻는다</h2>
        <ContractCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">코스(Coase)는 1937년 논문 390쪽에서 시장가격을 알아보고 거래를 성사시키는 데도 돈이 든다는 점에서 출발한다. 이어지는 391~392쪽에서는 계약을 거듭 맺는 일을 일부 줄이고 일정 범위 안에서 세부 지시를 나중에 내리는 관계를 설명한다. 계약과 권한에는 여전히 한계가 있다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            논문은 장기 공급 계약에서도 앞으로 일어날 일을 전부 정해 놓기 어려운 문제를 다룬다. 여섯 사람이 서로 맺는 계약은 15개, 가운데 한 명을 더 두면 6개라는 그림만으로는 회사가 왜 존재하는지 증명할 수 없다. 이 계산에는 모든 사람이 서로 한 번씩 계약하고 관리자를 한 명 더 둔다는 가정이 들어 있다.
          </p>
        </div>
        <SourceApplication source="Coase (1937) · 인쇄 390쪽" excerpt="there is a cost of using the price mechanism" application="밖에서 드는 4는 가격을 알아보고 조건을 맞추고 계약을 지켰는지 확인하는 비용이다. 여섯 작업의 1·2·3·4·5·6과 4는 이 글의 가정이다. 논문에서 측정한 수치는 아니다." />
        <CitationBlock source="R. H. Coase · The Nature of the Firm (1937), pp.386–405" citeKey={1} href="https://msuweb.montclair.edu/~lebelp/coasenatfirmec1937.pdf">대학이 공개한 스캔 원문의 390~397쪽에서 시장 이용 비용과 계약의 한계, 기업이 커지는 조건과 기술 변화가 안팎에 미치는 상대적 효과를 읽었다. 인용한 문구는 해당 쪽의 이미지와 대조했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-muted-foreground">작업을 쪼갤 수 없을 때는 두 비용이 꼭 같아야 할까? 논문의 비교를 여섯 가지 일에 맞춰 식으로 써 보자.</p>
      </section>
      <section id="boundary" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 한 가지 더 직접 할 때 더하고 뺄 비용</h2>
        <ShortExplainer spec={MARGINAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">직접 하는 작업 수를 n이라고 쓰자. 다음 작업을 회사에서 직접 하면 aₙ₊₁, 밖에 맡기면 b가 든다. 앞에서부터 n개를 차례로 직접 처리하고 다른 작업의 비용은 바뀌지 않는다고 가정한다. 설립비와 전환 비용도 아직 0이다.</p>
          <p className="leading-7">
            안에서 처리하는 비용을 모두 더하고 남은 6 − n개에 바깥 비용 b를 곱해 더하면 전체 비용이 나온다. 이제 한 가지 더 직접 하면 b 하나가 빠지고 aₙ₊₁ 하나가 들어간다. 차이가 음수면 전체 비용이 줄고 양수면 늘어난다. 0이면 두 선택의 비용이 같다.
          </p>
        </div>
        <ExplainedFormula question="직접 맡는 일을 n개에서 n+1개로 늘리면 비용이 얼마나 바뀔까?"
          idea="다른 일에 든 비용은 차이를 구할 때 지워진다. 안에서 더 쓴 돈과 밖에서 아낀 돈만 남는다."
          formula={String.raw`C(n+1)-C(n)=a_{n+1}-b`}
          annotatedFormula={String.raw`\begin{gathered}
C(n)=\sum_{i=1}^{n}a_i+(6-n)b\\
C(n+1)-C(n)=a_{n+1}-b\\
b=4:\quad4-4=0\\
b=3.5:\quad4-3.5=0.5
\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}C(n)=\sum_{i=1}^{n}a_i\\{}+(6-n)b\\C(n+1)-C(n)\\=a_{n+1}-b\\b=4:\;4-4=0\\b=3.5:\;4-3.5=0.5\end{gathered}`}
          operations={[
            { expression: String.raw`C(n)=\sum_{i=1}^{n}a_i+(6-n)b`, annotation: "직접 하는 일의 비용에 밖에 남은 일의 비용을 더한다." },
            { expression: String.raw`C(4)-C(3)=4-4=0`, annotation: "밖에 맡기는 비용이 4면 세 개와 네 개에서 합계가 같다." },
            { expression: String.raw`C(4)-C(3)=4-3.5=0.5`, annotation: "밖에서 3.5가 들면 넷째 일을 옮길 때 비용이 0.5 늘어난다." },
          ]}
          terms={[
            { symbol: "n", name: "안의 작업 수", description: "0부터 6까지의 정수다. 앞에서부터 n개를 직접 한다." },
            { symbol: String.raw`C(n)`, name: "전체 조정 비용", description: "여섯 작업을 모두 처리하는 데 든 비용의 합이다." },
            { symbol: String.raw`a_i`, name: "안에 추가할 비용", description: "i번째 작업을 직접 맡을 때 더 드는 금액이다." },
            { symbol: "b", name: "밖의 작업당 비용", description: "밖에 맡기는 일은 건당 비용이 같다. 기본 사례에서는 4다." },
          ]}
          assumptions={["두 방식의 생산비와 품질, 수량이 같고 설립비와 전환 비용은 0이다.", "앞에서부터 하나씩 직접 맡는다. 추가 비용은 감소하지 않고 다른 작업에 영향도 주지 않는다."]}
          interpretation="추가 비용이 줄어들지 않으면 음수이던 차이가 0이나 양수로 바뀔 수 있다. 비용이 줄다가 같아지는 구간이 있으면 동률을 모두 포함해 최저를 찾는다. 작업을 정수 개만 고를 때는 두 비용이 정확히 같아지지 않아도 최저가 있을 수 있다." />
        <CostTable scenarios={[{ label: "밖 4", outside: 4 }, { label: "밖 3.5", outside: 3.5 }]} />
        <SourceApplication source="Coase (1937) · 인쇄 395쪽" excerpt="costs of organising an extra transaction within the firm" application="코스는 회사 안에서 거래를 하나 더 맡을 때 드는 비용을 같은 거래를 시장에서 하거나 다른 기업이 맡을 때의 비용과 견준다. aₙ₊₁−b는 그 생각에 조건을 붙여 작업 수를 정수로 세는 이산 모형으로 옮긴 식이다. 원문에 나온 식을 복사하지 않았다." />
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          <p className="leading-7">밖의 비용이 4이면 세 개와 네 개에서 모두 합계가 18로 가장 낮다. 3.5이면 세 개에서만 16.5로 가장 낮다. 안쪽 비용 가운데 3.5는 없다. 작업을 연속적으로 나눌 수 있을 때 내부 최적점에서 성립하는 등식을 정수 단위의 선택에도 그대로 적용하면 이 경우를 놓친다.</p>
        </div>
        <p data-stage-bridge="boundary" className="mt-5 text-sm leading-7 text-muted-foreground">이제 밖에 맡길 때 드는 비용만 바꿔서 직접 맡는 일의 수가 달라지는지 보자.</p>
      </section>
      <section id="what-moves" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 직접 하는 일이 늘면 회사가 더 잘하게 된 걸까?</h2>
        <MarginalStairViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            밖에 한 건을 맡기는 비용이 5면 네 개와 다섯 개에서 합계가 20으로 가장 낮다. 2면 한 개와 두 개에서 11로 가장 낮다. 표에서 직접 하는 일의 개수에 따라 합계가 어떻게 바뀌는지 비교해 보자. 동률이면 한 가지 더 직접 한다는 약속을 따르면 각각 다섯 개와 두 개를 고른다.
          </p>
          <p className="leading-7">회사 안에서 드는 비용은 전혀 바꾸지 않았다. 밖에서 상대를 찾고 약속을 지키는 일이 어려워지기만 해도 회사가 직접 맡는 일이 늘 수 있다. 그래서 규모가 커졌다는 사실만으로 생산성이 높아졌다고 말할 수 없다.</p>
          <p className="leading-7">코스는 397쪽에서 일하는 곳이 흩어진 정도, 일의 차이, 가격 변화가 조직을 운영하는 부담에 영향을 줄 수 있다고 봤다. 같은 쪽 각주 3에서는 발명이 안팎의 비용을 모두 바꿀 수 있어 어느 쪽이 상대적으로 더 달라졌는지 봐야 한다고 설명한다. 통신이 싸졌다고 회사가 반드시 커지거나 작아진다고 단정하기는 어렵다.</p>
        </div>
        <CostTable scenarios={[{ label: "밖 5", outside: 5 }, { label: "밖 2", outside: 2 }]} />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm"><thead><tr><th className="p-3">밖의 비용</th><th className="p-3">최저 합계</th><th className="p-3">최저인 안의 작업 수</th></tr></thead>
            <tbody>{[[4, 18, "3개·4개"], [5, 20, "4개·5개"], [2, 11, "1개·2개"], [3.5, 16.5, "3개"]].map(([b, total, n]) => <tr key={b} className="border-t border-border"><td className="p-3">{b}</td><td className="p-3">{total}</td><td className="p-3">{n}</td></tr>)}</tbody>
          </table>
        </div>
        <p data-stage-bridge="what-moves" className="mt-5 text-sm leading-7 text-muted-foreground">앞에서 세운 가정이 깨져 비용을 다시 계산해야 할 때는 언제일까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 처음 한 번 설립비를 내야 한다면</h2>
        <SetupCurveViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">밖의 비용을 다시 4로 두고 한 가지라도 직접 하려면 처음에 5를 더 내야 한다고 해 보자. 표에서 첫 작업만 옮기면 합계가 24에서 26으로 오른다. 하지만 세 개나 네 개를 함께 옮기면 23으로 내려간다. 첫 변화가 양수라고 전부 밖에 맡기면 가장 싼 조합을 놓친다.</p>
          <p className="leading-7">안에서 한 가지 더 맡을 때 항상 5가 들고 밖에서는 항상 4가 든다면 어떨까? 안의 비용이 오르지 않아도 전부 밖에 맡길 때 가장 싸다. 반대로 안에서 늘 3이 들면 여섯 가지를 모두 직접 한다. 비용이 늘지 않는다는 이유만으로 세상의 모든 거래를 한 기업이 맡는다고 결론 낼 수는 없다.</p>
          <p className="leading-7">실제로는 품질과 자금, 권한, 법적 책임, 작업 간의 연결과 변경 비용도 다르다. 전체 비용을 안다고 누가 권한을 갖고 이익을 가져가는지까지 정해지지는 않는다. 회사 안에서 거래할 때 이전가격이 왜 생기고 얼마가 되는지도 이 식 하나로 설명하기 어렵다.</p>
          <p className="leading-7">코스는 1991년 노벨 강연에서 실제 기업과 계약에 관한 자료가 더 필요하다고 강조했다. 여섯 가지 일의 계산은 어떤 항목을 비교할지 보여 주는 예다. 특정 기업은 어느 크기가 가장 좋은지, 모든 기업이 왜 존재하는지를 실증한 결과로 볼 수는 없다.</p>
          <p className="leading-7">같은 강연에서 코스는 올리버 윌리엄슨(Oliver Williamson) 등의 연구 덕분에 기업이 무엇을 어떻게 할지 결정하는 요인을 더 잘 이해하게 됐다고 말했다. 다음 절에서는 이 연구를 따라 밖의 비용 b가 왜 바뀌는지 살펴본다.</p>
        </div>
        <CostTable scenarios={[{ label: "밖 4·설립비 5", outside: 4, setup: 5 }]} />
        <CitationBlock source="R. H. Coase · The Institutional Structure of Production, Nobel lecture (1991)" citeKey={2} href="https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/">공식 강연 본문에서 계약 활동에 드는 비용과 실제 자료가 필요하다는 설명을 확인했다. 앞의 수치는 강연에서 측정한 결과가 아니다.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-muted-foreground">
          조건이 달라졌으니 같은 작업을 끝내는 데 필요한 비용을 다시 계산해 보자.
        </p>
      </section>
      <section id="specific-assets" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 전용 설비가 필요하면 외부 비용 b가 4에서 5로 오르는 이유</h2>
        <RenegotiationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">여섯 가지 일을 이 조립업체의 부품에만 맞는 설비로 처리해야 한다고 하자(가정). 공급자가 설비를 갖춰도 다른 고객에게는 쓸 일이 거의 없다. 조립업체가 이 설비가 없는 다른 공급자로 옮기려면 처음부터 다시 맞춰야 한다. 전용 설비 하나가 양쪽을 서로 묶는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">이때 주문 두 번에 한 번꼴로 규격이 바뀐다고 하자. 변경으로 늘어난 이득을 누가 얼마나 가져갈지 흥정하는 데 매번 2가 든다(가정). 작업 하나의 기대 재협상 비용은 2 × 1/2 = 1이다. 밖에서는 탐색 1, 협상 1, 확인 2에 재협상 1이 더해져 b = 5가 된다. 회사 안에서는 지시로 규격을 바꿀 수 있어 이 1이 들지 않는다고 본다(가정).</p>
          <p className="leading-7">b = 5를 넣고 11절처럼 합계를 다시 구해 보자. 직접 맡는 일의 비용을 앞에서부터 더한 뒤 남은 작업 수에 5를 곱해 더한다.</p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="mb-3 text-left text-sm leading-6">(가정) b = 5일 때 안에 들이는 작업 수별 합계</caption>
            <thead><tr><th scope="col" className="p-2">안의 작업 수</th><th scope="col" className="p-2">안쪽 비용</th><th scope="col" className="p-2">밖의 비용</th><th scope="col" className="p-2">합계</th></tr></thead>
            <tbody>{[["3개", "1 + 2 + 3 = 6", "5 × 3 = 15", "21"], ["4개", "6 + 4 = 10", "5 × 2 = 10", "20"], ["5개", "10 + 5 = 15", "5 × 1 = 5", "20"]].map(([n, inside, outside, total]) => <tr key={n} className="border-t border-border"><th scope="row" className="p-2 font-normal">{n}</th><td className="p-2">{inside}</td><td className="p-2">{outside}</td><td className="p-2">{total}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가장 싼 조합에서 회사가 직접 하는 일은 3개나 4개에서 4개나 5개로 바뀌었다. 안에서 한 건씩 맡을 때 드는 돈은 그대로였다. 회사가 더 많은 일을 맡는 까닭은 밖에서 다시 협상할 위험이 커졌기 때문이다.</p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="mb-3 text-left text-sm leading-6">(가정) 여섯 가지 일은 그대로 두고 밖의 비용 b에 포함한 항목만 바꿨다.</caption>
            <thead><tr><th scope="col" className="p-2">상황</th><th scope="col" className="p-2">b의 구성</th><th scope="col" className="p-2">최저 합계</th><th scope="col" className="p-2">최저인 안의 작업 수</th></tr></thead>
            <tbody>{[["범용 부품", "탐색 1 + 협상 1 + 확인 2 = 4", "18", "3개·4개"], ["전용 설비", "4 + 재협상 2 × 1/2 = 5", "20", "4개·5개"]].map(([label, parts, total, n]) => <tr key={label} className="border-t border-border"><th scope="row" className="p-2 font-normal">{label}</th><td className="p-2">{parts}</td><td className="p-2">{total}</td><td className="p-2">{n}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">윌리엄슨(Williamson)은 1979년 논문에서 특정 상대와 거래할 때만 제값을 하는 투자를 거래 특유 투자(transaction-specific investment)라고 불렀다. 흔히 자산 특수성이라고 부르는 성질이다. 240쪽에서는 전용 설비를 들인 공급자가 사실상 그 거래에 &ldquo;묶인다&rdquo;고 썼다. 다른 곳에서 같은 조건으로 살 수 없는 구매자도 마찬가지라고 덧붙였다.</p>
          <p className="leading-7">상대방이 이런 사정을 이용해 조건을 바꿀 때마다 더 큰 몫을 요구할 위험을 흔히 홀드업(hold-up)이라고 한다. 1979년 논문에 이 단어는 나오지 않는다. 242쪽은 쌍방 독점 상태에서 조정을 제안할 때마다 양쪽이 이득을 두고 흥정한다고 설명한다. 그러다 보면 효율적인 조정도 비싼 흥정으로 끝나거나 아예 제안조차 나오지 않는다. 예에서 재협상에 드는 1이 이 비용이다.</p>
          <p className="leading-7">윌리엄슨이 거래를 구별하는 중요한 기준으로 꼽은 것은 불확실성, 거래가 반복되는 빈도, 거래 특유 투자의 정도다(239쪽). 여기서 불확실성은 규격이 바뀔 확률 1/2로 나타냈다. 이 확률이 커지면 기대 재협상 비용과 b가 함께 커진다. 254쪽에서도 특유 투자가 있을 때 불확실성이 커지면 계약의 빈틈과 조정할 일이 늘어난다고 설명한다.</p>
          <p className="leading-7">거래 빈도는 12절의 설립비와 연결된다. 설립비 5처럼 한 번 내는 비용은 같은 거래를 거듭할수록 나눠 낼 기회가 늘어난다. 246쪽에서는 가끔 하는 거래보다 반복하는 거래에서 전용 관리 구조를 두는 편이 훨씬 정당화하기 쉽다고 설명한다.</p>
          <p className="leading-7">10절의 판단 규칙은 그대로다. 재협상 비용을 넣어 달라진 b와 다음 일을 직접 맡을 때 드는 비용을 비교한다.</p>
          <p className="leading-7">윌리엄슨이 직접 하는 방법만 대안으로 제시한 것은 아니다. 250쪽에서는 양쪽이 독립성을 유지하는 쌍방 구조와 거래를 회사 안의 권한 관계로 옮기는 통합 구조를 구분한다. 재협상 비용 1을 줄이는 장기 계약이 있다면 그 계약 비용도 여섯 가지 일의 합계에 넣어 비교한다. 안에서는 재협상 비용이 0이라는 가정도 확인해야 한다.</p>
        </div>
        <SourceApplication source="Williamson (1979) · 인쇄 240쪽" excerpt="the supplier is effectively “locked into” the transaction to a significant degree" application="부품 전용 설비를 갖춘 공급자와 다른 공급처가 없는 조립업체는 서로에게 묶인다. 규격을 바꿀 때마다 흥정에도 비용이 든다. 재협상 비용 2와 확률 1/2, 그 결과인 b = 5는 본문의 가정이다. 논문에서 측정한 값은 아니다." />
        <CitationBlock source="O. E. Williamson · Transaction-Cost Economics: The Governance of Contractual Relations (1979), pp.233–261" citeKey={3} href="https://doi.org/10.1086/466942">The Journal of Law and Economics 22권 2호의 공개 스캔 사본에서 239·240·242·246·250·254쪽을 이미지와 텍스트로 대조했다(2026-10-09). 숫자는 설명을 위해 가정한 예로, 원문에는 없다.</CitationBlock>
        <p data-stage-bridge="specific-assets" className="mt-5 text-sm leading-7 text-muted-foreground">밖의 비용 b가 바뀌는 이유를 찾았다. 이 차이로 무엇을 예측할 수 있을까?</p>
      </section>
      <section id="handoff" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 같은 일을 마칠 때까지 얼마가 드는지 비교한다</h2>
        <ShortExplainer spec={FIRM_EXIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            밖에서 다시 협상하는 비용을 아끼려다 안에서 일을 배정하고 감독하는 데 더 쓸 수 있다. 비교할 작업과 품질을 맞춘 뒤 각각 전체 비용을 구한다. 이어서 계약에 적힌 업무 범위와 나중에 지시할 수 있는 일을 확인한다.
          </p>
          <p className="leading-7">생산비가 달라지는 경우는 <Link to="/economics/firms/scale-and-cost-structure">규모와 비용 구조</Link>에서 살핀다. 시장가격이 정보를 전달하는 과정은 <Link to="/economics/prices/prices-as-information">가격과 정보</Link>에서, 교환 자체의 이득과 거래비용은 <Link to="/economics/scarcity/gains-from-trade">교환의 이득</Link>에서 함께 읽어 보자.</p>
        </div>
        <ReviewPrompts questions={[
          "밖에서 건당 4가 들 때 세 개를 직접 해도 네 개를 직접 해도 합계가 같은 이유는 무엇일까? 각각 얼마가 들까? (3절 참고)",
          "밖에서 건당 3.5가 든다면 안에서 같은 비용이 드는 작업이 없어도 몇 개를 직접 할지 고를 수 있을까? (10절 참고)",
          "한 가지라도 직접 하려면 설립비 5가 들 때 첫 작업만 보고 결정하면 어떤 선택을 놓칠까? (12절 참고)",
        ]} />
        <ContentBoundary article="why-firms-exist" />
        <p data-stage-bridge="handoff" className="mt-5 text-sm leading-7 text-muted-foreground">직접 할 일을 몇 개로 고른 이유를 계산과 계약 조건으로 설명해 보자.</p>
      </section>
    </div>
  );
}
