import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FOUR_SHORT } from "./viz/four.shorts";
import { TURTLE_LINE, CYPHER_LINE, OPS_LINE, METRIC_PSEUDO } from "./code";
import { FT_OVERVIEW_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(overview) → 2(four-writings). 숫자는 ../ontology-four-traditions.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 회의에서 네 사람이 온톨로지라고 했는데 서로 다른 물건이었다</h2>
        <ShortExplainer spec={FT_OVERVIEW_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다온부품유통(설명하려고 지어낸 회사다)의 월요일 회의에서 &quot;납기 지연 건은 온톨로지로 풀자&quot;는 말이 나왔다고 하자. 구매 담당자는 지연된 주문 라인에서 바로 대체 발주를 내는 화면을 떠올렸고, 데이터팀은 대시보드의 &quot;지연 수량&quot; 숫자를 한 곳에서 정의하는 일을 떠올렸다.
          </p>
          <p className="leading-7">
            그래프 데이터베이스를 쓰는 개발자는 공급사가 다른 공급사를 대체하는 사슬을 따라가는 질의를, 협력사와 용어를 맞추던 담당자는 W3C 표준으로 주고받는 용어 파일을 생각했다. 네 사람 모두 틀리지 않았지만 같은 것을 가리키지도 않았으니, 그대로 도구를 고르면 한 사람의 기대만 채워진다.
          </p>
          <p className="leading-7">
            그래서 <Link to="/cs/ai/late-order-ontology-walkthrough">예제 허브</Link>의 주문 라인 하나를 네 가지 방식으로 적어 놓고, 방식마다 무엇이 쉽고 무엇이 비는지를 직접 돌려 본 결과로 가려 본다. 허브는 같은 모델을 세 표기로 요약해 질의 결과를 맞춰 보는 데서 멈췄는데, 여기서는 그 한 줄이 계열마다 어떻게 달라지는지를 파고든다.
          </p>
          <p className="leading-7">
            문서에서 개체와 관계를 뽑아 그래프를 만드는 일은 <Link to="/cs/ai/knowledge-graph-construction">지식 그래프 구축</Link>에, 그래프로 검색하는 일은 <Link to="/cs/ai/graphrag-community-and-multihop-search">GraphRAG와 멀티홉 검색</Link>에 있으므로 여기서는 건드리지 않는다.
          </p>
        </div>
        <ContentBoundary article="ontology-four-traditions" />
      </section>

      <section id="four-writings" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 주문 라인 SO-1042/2를 네 가지로 적으면</h2>
        <ShortExplainer spec={FOUR_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            대상은 ERP의 주문 라인 SO-1042/2다. 부품 P-00417을 40개 주문했고 약속 납기는 2027년 1월 15일인데, 구매 시스템의 발주 PO-7731에서 40개를 할당받아 입고 예정이 1월 28일이므로 출하 2일을 더하면 15일 늦는다. 네 갈래가 어디서 갈리는지는 위 그림에서 먼저 볼 수 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            첫째는 트리플이다. 사실 하나를 주어·술어·목적어 세 칸으로 적는데, 수량 40처럼 두 개체의 관계에 값이 붙는 순간 할당이라는 중간 노드가 하나 더 필요하다.
          </p>
        </div>
        <pre className={PRE}>{TURTLE_LINE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            둘째인 속성 그래프에서는 같은 라인이 노드 하나가 되고 수량 40은 라인에서 발주로 가는 선 위에 바로 얹힌다. 아래는 임베디드 그래프 데이터베이스 Kùzu 0.11.3에서 돌린 형태다.
          </p>
        </div>
        <pre className={PRE}>{CYPHER_LINE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            셋째는 운영 온톨로지다. 라인은 객체가 되고 약속 납기를 고치는 행위가 같은 정의 안에 붙는다. 특정 제품의 문법이 아니라 설명하려고 정한 의사 표기라서 돌릴 엔진이 없고 실행도 하지 않았다.
          </p>
        </div>
        <pre className={PRE}>{OPS_LINE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            넷째는 지표 정의다. 여기에는 SO-1042/2라는 개체가 없고, 주문 라인 전체에서 &quot;지연된 것의 수량 합&quot;이 무슨 뜻인지만 정의한다. 이것도 dbt MetricFlow의 모양을 빌린 의사 표기라 실행하지 않았다.
          </p>
        </div>
        <pre className={PRE}>{METRIC_PSEUDO}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            네 조각을 나란히 놓으면 셋째만 &quot;고친다&quot;가 정의에 들어 있고, 넷째만 개체가 아니라 합계를 정의한다는 점이 눈에 띈다. 아래 표는 이 한 줄에 대해 방식마다 무엇을 적는지 정리한 것이니, 본문을 읽은 뒤 참조용으로 쓰면 된다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">이 라인의 40은</th>
                <th className="py-2 pr-3">이 라인의 식별자는</th>
                <th className="py-2">고치려면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">트리플</td><td className="py-2 pr-3">할당 노드의 값</td><td className="py-2 pr-3">IRI ex:SO-1042_2</td><td className="py-2">트리플 삭제와 추가를 응용이 짬</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">속성 그래프</td><td className="py-2 pr-3">선의 속성</td><td className="py-2 pr-3">키 열 id</td><td className="py-2">일반 쓰기 트랜잭션</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">업무 객체</td><td className="py-2 pr-3">가운데 객체의 속성</td><td className="py-2 pr-3">기본 키 orderLineId</td><td className="py-2">행위를 제출</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">지표 정의</td><td className="py-2 pr-3">합산되는 열 qty</td><td className="py-2 pr-3">조인 키 열</td><td className="py-2">고치지 않음(읽기)</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
