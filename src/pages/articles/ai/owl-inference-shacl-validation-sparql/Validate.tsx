import { Link } from "react-router-dom";
import { DataTable, PRE, PROSE } from "./Tables";
import { QTY_ALLOC, QTY_REIFY, RUN_QTY, RUN_SHACL_MORE, SHACL_MORE, SHACL_REPORT, SPARQL_CONSTRUCT, SPARQL_LINT } from "./code";

/** 본문 대응: shacl(6절) → sparql(7절) → quantity(8절). 실행 결과는 2026-12-25 rdflib 7.6.0·pyshacl 0.40.2. */
export default function Validate() {
  return (
    <>
      <section id="shacl" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. SHACL 모양 하나는 한 종류의 개체를 훑는다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            SHACL(2017-07-20 W3C 권고)은 모양을 적은 그래프로 데이터 그래프를 검사하고 보고서를 돌려줍니다. 모양에는 어떤 개체를 볼지(대상)와 무엇을 요구할지(조건)가 들어 있습니다. 대상은 어떤 클래스의 인스턴스(targetClass)나 어떤 술어의 주어(targetSubjectsOf) 같은 식으로 고릅니다.
          </p>
          <p className="leading-7">
            1절의 위반 하나가 보고서에서는 이런 모양으로 나옵니다. 규격의 예시와 같은 구조이고, 칸마다 &quot;누가, 어디서, 어떤 조건을 어겼나&quot;에 답하기 때문에 위반을 사람이 고치는 일감으로 바로 넘길 수 있습니다.
          </p>
        </div>
        <pre className={PRE}>{SHACL_REPORT}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            조건은 개수(minCount, maxCount)에서 끝나지 않습니다. 값의 형식(datatype, class), 허용 값 목록(in), 정규식(pattern), 속성 둘의 비교(lessThan), 닫힌 모양(선언하지 않은 속성이 있으면 위반) 같은 것이 모두 같은 틀에 들어갑니다. 아래는 발주일이 입고 예정일보다 앞서야 한다는 규칙과 실행 결과입니다.
          </p>
        </div>
        <pre className={PRE}>{SHACL_MORE}</pre>
        <pre className={PRE}>{RUN_SHACL_MORE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            아래쪽 실행은 대상 지정의 성질 하나를 보여 줍니다. RushLine이 OrderLine의 하위 클래스라는 사실이 데이터에 적혀 있기만 하면, 추론기 없이도 targetClass OrderLine 모양이 RushLine 인스턴스를 함께 검사합니다. 규격이 SHACL 인스턴스를 &quot;그래프에 적힌 하위 클래스 관계까지 따라간 형식&quot;으로 정의하기 때문입니다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            위반이 모두 같은 무게는 아닙니다. 심각도는 Violation, Warning, Info 셋이고, 모양에 sh:severity를 적어 조절합니다. 새 규칙을 곧바로 위반으로 걸면 기존 데이터가 한꺼번에 막히니, 먼저 Warning으로 걸고 고친 뒤에 올리는 운영이 가능합니다. 이 순서는 <Link to="/cs/ai/ontology-schema-evolution-and-failures">스키마 변경과 실패</Link>에서 실제 숫자로 봅니다.
          </p>
        </div>
      </section>

      <section id="sparql" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. SPARQL은 읽고, 점검하고, 규칙도 적용한다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            SPARQL 1.1(2013-03-21 권고)은 질의 언어라서 &quot;읽는 도구&quot;로만 쓰기 쉽지만, 실무에서는 세 갈래 일을 합니다. 지연 라인과 대체 후보를 뽑는 읽기는 예제 허브 글에서 이미 했으니(<Link to="/cs/ai/late-order-ontology-walkthrough">허브 글</Link>의 Q1~Q3) 나머지 둘을 봅니다.
          </p>
          <p className="leading-7">
            첫째는 점검입니다. FILTER NOT EXISTS로 약속 납기가 없는 라인을 찾는 질의는 SHACL 없이도 빈 값을 목록으로 보여 줍니다. SHACL을 쓸 수 없는 저장소에서 규칙을 질의로 흉내 내거나, 위반 목록을 대시보드에 띄울 때 씁니다. SHACL에도 질의로 조건을 적는 확장(SHACL-SPARQL)이 있습니다.
          </p>
        </div>
        <pre className={PRE}>{SPARQL_LINT}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            둘째는 규칙 적용입니다. CONSTRUCT는 질의 결과를 새 트리플로 돌려주므로, 추론기 없이 &quot;지연 라인이라는 분류&quot;를 만드는 규칙 하나를 적을 수 있습니다. 규칙이 질의 한 덩어리로 보이기 때문에 어떤 조건에서 그 결론이 났는지 읽기 쉽고, 오늘 날짜처럼 바뀌는 값에 기대는 판정도 이쪽에 둡니다.
          </p>
        </div>
        <pre className={PRE}>{SPARQL_CONSTRUCT}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            세 도구는 &quot;없음&quot;을 서로 다르게 다룹니다. 이 차이를 알면 규칙을 어디에 적을지 거의 정해집니다.
          </p>
        </div>
        <DataTable
          caption="약속 납기가 없는 라인을 만났을 때 (같은 데이터에 직접 실행)"
          head={["도구", "읽는 방식", "SO-1099_1에서 나온 것", "그 뒤 사람이 할 일"]}
          mono={false}
          min="44rem"
          rows={[
            ["OWL 추론기(owlrl)", "안 적힌 것은 모름", "오류 없음, 결과 없음", "빈 값을 알아챌 방법이 없음"],
            ["SHACL(pyshacl)", "적힌 것만 세어 판정", "최소 개수 위반 한 건과 메시지", "보고서 한 줄을 고치면 됨"],
            ["SPARQL 지연 질의", "패턴이 맞는 행만 돌려줌", "결과에서 조용히 빠짐", "빠졌다는 사실조차 모름"],
            ["SPARQL NOT EXISTS 점검", "패턴이 없는 개체를 찾음", "SO-1099_1이 목록에 나옴", "목록을 정기 점검에 연결"],
          ]}
        />
      </section>

      <section id="quantity" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 관계에 수량을 붙이는 방법: 노드로 올리기와 재정의</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            주문 라인 SO-1042/2가 발주 PO-7731에서 40개를 받는다는 사실에서 40은 라인의 속성도 발주의 속성도 아니고 둘 사이 관계의 속성입니다. 그런데 RDF의 한 칸은 주어, 술어, 목적어뿐이라서 관계에 값을 달 자리가 없습니다. 방법은 크게 둘이고, 셋째는 아직 규격이 굳지 않았습니다.
          </p>
        </div>
        <pre className={PRE}>{QTY_ALLOC}</pre>
        <pre className={PRE}>{QTY_REIFY}</pre>
        <pre className={PRE}>{RUN_QTY}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            첫째는 할당을 노드로 올리는 것입니다. 트리플이 4개로 가볍고, 수량 합계나 할당 이력 같은 질문이 그냥 질의로 풀립니다(SO-1042_2에 할당이 둘이면 합이 50). 대가는 &quot;라인이 어느 발주를 쓴다&quot;를 한 줄로 묻던 질의가 노드를 한 번 건너는 모양으로 바뀐다는 것입니다.
          </p>
          <p className="leading-7">
            둘째는 RDF의 재정의(reification) 어휘로 &quot;이 문장에 대해 수량은 40&quot;이라 적는 것입니다. 트리플이 6개로 늘고, 재정의 문장만 있고 본 트리플이 없으면 사실 자체는 참이 아닙니다(위 실행에서 ASK가 False). 본 트리플을 같이 적어야 한다는 약속을 모든 적재 코드가 지켜야 합니다.
          </p>
          <p className="leading-7">
            셋째는 RDF 1.2의 triple term으로, 트리플 자체를 목적어 자리에 넣는 방식입니다. 이 환경의 rdflib 7.6.0 Turtle 파서가 &lt;&lt; &gt;&gt; 표기를 받지 않아 실행해 보지 못했습니다. RDF 1.2가 2026-11-16 시점에 Candidate Recommendation Draft라는 점은 <Link to="/cs/ai/knowledge-graph-construction#rdf-ontology">지식 그래프 구축</Link>이 확인한 상태를 따릅니다. 쓸 저장소가 이 표기를 지원하는지부터 확인해야 합니다.
          </p>
          <p className="leading-7">
            속성 그래프는 관계에 속성을 바로 달 수 있어 이 문제가 없는 대신, 할당 이력이나 할당 수정 행위가 필요해지면 결국 노드로 올리게 된다는 점을 허브 글이 정리했습니다. 이 글의 판단은 이렇습니다. 수량에 이력이나 행위가 따를 기미가 있으면 처음부터 노드로 올립니다.
          </p>
        </div>
      </section>
    </>
  );
}
