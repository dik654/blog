import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRIPLE_MERGE_SHORT } from "./viz/four.shorts";
import { SHACL_SHAPE } from "./code";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 3(triples) → 4(property-graph). 실행 확인은 2026-12-25, rdflib 7.6.0·pyshacl 0.40.2·kuzu 0.11.3. */
export default function Graphs() {
  return (
    <>
      <section id="triples" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 트리플: 합치기는 쉽고 충돌은 조용하다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            W3C의 RDF 개념 문서는 그래프를 트리플의 집합이라고 정의하고, 집합이라서 여러 출처의 데이터를 쉽게 합칠 수 있다고 적습니다(2026-12-25 확인). 어디까지 쉬운지 같은 주문 라인에 세 출처를 차례로 얹어 세어 보았습니다.
          </p>
        </div>
        <ShortExplainer spec={TRIPLE_MERGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ERP 파일에서 나온 트리플이 4개, 구매 시스템에서 나온 것이 6개였고 합치니 8개였습니다. 부품과 수량 두 줄이 양쪽에 똑같이 있어서 하나로 줄어든 겁니다. 행 단위 조인이라면 어느 열을 기준으로 맞출지부터 정해야 했을 일이 그냥 끝났습니다.
          </p>
          <p className="leading-7">
            문제는 그다음입니다. 영업 엑셀에서 온 &quot;약속 납기 1월 30일&quot;을 얹었더니 같은 라인에 약속 납기가 2027-01-15와 2027-01-30 둘이 함께 남았고, 오류도 경고도 나오지 않았습니다. 합치는 연산이 합집합이라서 어느 쪽이 맞는지는 아무도 정하지 않은 채 둘 다 사실이 된 것입니다.
          </p>
          <p className="leading-7">
            이때 필요한 것이 닫힌 검사입니다. 아래 SHACL 모양은 주문 라인마다 약속 납기가 정확히 하나여야 한다고 적은 것으로, pyshacl 0.40.2로 두 그래프를 검사해 보니 ERP와 구매 시스템만 합친 쪽은 통과했습니다. 영업 엑셀까지 얹은 쪽에서는 &quot;More than 1 values on ex:SO-1042_2-&gt;ex:promiseDate&quot; 위반이 나왔습니다.
          </p>
        </div>
        <pre className={PRE}>{SHACL_SHAPE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            왜 검사가 따로 있을까요. W3C의 OWL 2 입문서는 OWL을 문법 준수를 강제하는 스키마 언어가 아니라고 못박고, 데이터베이스는 없는 사실을 거짓으로 치지만 OWL은 &quot;빠졌을 뿐 참일 수 있다&quot;고 본다고 설명합니다. 이름이 다르면 다른 개체라고 가정하지도 않습니다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            그러니 OWL에 &quot;주문 라인에는 약속 납기가 있다&quot;고 적어도 빠진 데이터는 잡히지 않고, 같은 모양의 검사는 SHACL이 맡습니다. 추론과 검사를 같은 규칙에 적어 보는 실험은 <Link to="/cs/ai/owl-inference-shacl-validation-sparql">OWL·SHACL·SPARQL 글</Link>에서 다루니, 여기서는 합치기는 공짜이고 충돌은 소리 없이 남으며 검사는 따로 한다는 것만 기억하면 됩니다.
          </p>
          <p className="leading-7">
            또 하나는 수량의 자리입니다. 트리플은 칸이 세 개뿐이라서 &quot;이 라인이 이 발주에서 40개를 받는다&quot;를 한 칸에 담지 못하고, 앞의 Turtle처럼 할당 노드를 세워 그 노드에 수량을 답니다. 라인 하나의 트리플도 영업 날짜까지 합치면 5개로 늘어납니다.
          </p>
        </div>
      </section>

      <section id="property-graph" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 속성 그래프: 선에 수량을 적고 선을 따라간다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            같은 데이터를 Kùzu에 올리면 수량 40은 라인에서 발주로 가는 선(ALLOCATED_FROM) 위에 바로 붙고, 질의로 읽으면 SO-1042/2, PO-7731, 40이 한 줄로 나옵니다. 할당 노드가 사라진 만큼 그림이 단순해졌습니다.
          </p>
          <p className="leading-7">
            이 방식이 빛나는 곳은 선을 여러 번 건너는 질문입니다. 대체 발주 PO-7790이 PO-7731을 대체하고, 다시 PO-7791이 PO-7790을 대체한다고 적어 두었을 때 PO-7791에서 1에서 3칸까지 따라가는 질의는 PO-7790(한 칸)과 PO-7731(두 칸)을 돌려주었습니다. 이 질의는 가변 길이 경로 한 줄이고, 표 조인으로 쓰면 칸 수만큼 조인이 늘어납니다.
          </p>
          <p className="leading-7">
            그런데 스키마는 제품마다 다릅니다. Kùzu는 노드와 관계 표를 먼저 선언해야 하고, 선언하지 않은 속성 note를 넣자 &quot;Cannot find property note&quot;로 거절했으며 선언하지 않은 표 Shipment도 &quot;does not exist&quot;였습니다. ALTER TABLE로 note를 더하자 기존 두 라인의 값은 모두 빈 값(null)이 되었습니다.
          </p>
          <p className="leading-7">
            Neo4j는 반대편에 가깝습니다. 설명서에 따르면 속성 유일성 제약만 일반 판이고 존재·타입·키 제약은 엔터프라이즈 판 기능입니다. 2026.06부터 정식인 그래프 타입도 &quot;선언한 것만 제약하는 열린 스키마&quot;인 데다 엔터프라이즈 판과 Cypher 25에서만 쓸 수 있습니다(2026-12-25 확인). 그러니 같은 속성 그래프라도 엔진에 따라 &quot;막는다&quot;와 &quot;받아 둔다&quot;가 갈립니다.
          </p>
          <p className="leading-7">
            빈 값도 주의입니다. Kùzu에서 약속 납기가 없는 라인 SO-1099/1을 그냥 넣을 수 있었고 IS NULL로 찾아야만 보였습니다. 트리플의 minCount 검사처럼 존재를 요구하는 제약을 따로 걸지 않으면 같은 일이 벌어지고, 이 빠짐이 질의 결과에서 조용히 사라지는 이야기는 허브의 <Link to="/cs/ai/late-order-ontology-walkthrough#notations">세 가지로 적은 결과</Link>에 이어집니다.
          </p>
          <p className="leading-7">
            속성 그래프에는 추론이 없습니다. 공급사의 공급사가 곧 공급사라는 식의 결론을 데이터베이스가 대신 내주지 않고, 필요하면 질의가 그 경로를 직접 걷습니다. 또 업무 행위라는 개념도 없어서 약속 납기를 고치는 일은 일반 쓰기 트랜잭션이고, 누가 어떤 조건에서 할 수 있는지는 응용이 따로 짭니다.
          </p>
        </div>
      </section>
    </>
  );
}
