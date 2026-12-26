import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LATE_ORDER_ACTION_SHORT } from "./viz/action.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { CYPHER, OPS_PSEUDO, SPARQL, TURTLE } from "./code";
import { LO_NOTATIONS_HEAD, LO_CHANGE_HEAD } from "./viz/heads.shorts";

/** 본문 대응: actions(6절) → notations(7절) → change(8절). 실행 결과는 2026-12-25 rdflib 7.6.0·pyshacl 0.40.2·kuzu 0.11.3로 확인한 값. */
export default function Actions() {
  return (
    <>
      <section id="actions" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 행위 둘: 읽는 데서 쓰는 데로</h2>
        <ShortExplainer spec={LATE_ORDER_ACTION_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            Q1부터 Q4에 답해 화면에 목록을 띄우는 것만으로는 아침 40분이 끝나지 않는다. 담당자가 목록 옆 단추를 눌러 대체 발주를 지시해야 일이 끝나고, 그 지시가 구매 시스템에 닿아야 실제 발주가 나간다. 이 예제의 그런 쓰기는 둘이다.
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">대체 발주 지시 directAlternateSupply</h3>
        <div className={PROSE}>
          <p className="leading-7">
            입력은 늦는 발주, 고른 공급 조건, 수량, 사유다. 제출 기준은 다섯 가지다. 제출자가 구매 담당 그룹이고, 공급 조건이 승인됐고, 공급 조건의 부품이 발주의 부품과 같고, 수량이 발주 수량 이하이며, 발주 상태가 OPEN이어야 한다. 이미 대체된 발주는 상태가 달라 다시 대체할 수 없다.
          </p>
          <p className="leading-7">
            기준을 통과하면 구매 시스템의 구매 요청 API를 먼저 부르고, 성공했을 때만 온톨로지 쪽을 바꾼다. 새 발주를 REQUESTED로 만들어 입고 예정일을 오늘 + 리드타임으로 두고, 새 발주가 옛 발주를 대체한다는 링크를 걸고, 할당을 새 발주로 옮기고, 옛 발주를 SUPERSEDED로 바꾼다. 마지막으로 영업 담당자에게 알리고 누가·언제·그때 본 지연 일수와 조건을 로그에 남긴다.
          </p>
          <p className="leading-7">
            요청을 먼저 보내는 순서에는 대가가 있다. 구매 시스템에는 요청이 생겼는데 온톨로지 변경이 실패하면 두 곳이 어긋나므로, 둘을 맞춰 보는 대사 작업이 따로 필요하다. 순서가 반대였다면 화면에는 대체됐다고 뜨는데 실제 발주는 없는, 더 나쁜 어긋남이 생긴다.
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">약속 납기 변경 revisePromiseDate</h3>
        <div className={PROSE}>
          <p className="leading-7">
            대체가 안 될 때 영업 담당자가 쓰는 행위다. 입력은 주문 라인, 새 약속일, 사유이고, 영업 담당 그룹이 제출해야 하며 새 약속일이 오늘보다 뒤이고 사유가 비어 있지 않아야 통과한다. 실행하면 promiseDate를 고치고 이전 값은 로그에 남긴다.
          </p>
          <p className="leading-7">
            ERP에 쓰기 API가 없다고 가정하면 편집을 표로 내려 야간 배치로 반영해야 하니, 다음 날 아침까지 온톨로지의 약속일과 ERP의 약속일이 다르다. 이 시차를 숨기지 않고 화면에 반영 대기로 보여 주는 편이 현장의 분쟁을 줄인다.
          </p>
          <p className="leading-7">
            두 행위의 입력·권한·되쓰기 실패 처리는 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위와 되쓰기, 권한</Link>에서 자세히 다룬다.
          </p>
        </div>
      </section>

      <section id="notations" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 모델을 세 가지로 적으면: 돌려 본 결과</h2>
        <ShortExplainer spec={LO_NOTATIONS_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            같은 모델은 RDF(트리플), 속성 그래프, 운영 온톨로지식 정의로도 적을 수 있고, 계열마다 무엇이 쉽고 무엇이 비는지는 <Link to="/cs/ai/ontology-four-traditions">네 계열 비교</Link>가 다룬다. 여기서는 Q1부터 Q3을 두 엔진에 실제로 물어 같은 답이 나오는지만 확인한다.
          </p>
        </div>
        <h3 className="mb-3 mt-6 text-xl font-semibold">가. RDF·OWL·SHACL와 SPARQL</h3>
        <pre className={PRE}>{TURTLE}</pre>
        <pre className={PRE}>{SPARQL}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            rdflib 7.6.0에서 이 질의(ex:, xsd: 접두어 선언을 앞에 붙임)를 돌리면 SO-1042_2, PO-7731, 마루씰(S-311), 7일, 18,500원 한 건이 나온다. SO-1042/1은 입고 01-12에 2일을 더한 01-14가 약속 01-20보다 앞서 빠지고, 해오름부품은 승인된 조건만 남기는 필터에 걸려 나오지 않는다.
          </p>
          <p className="leading-7">
            pyshacl 0.40.2로 같은 파일을 검증하면 통과한다. 약속 납기가 없는 라인 SO-1099_1을 하나 더하면 Less than 1 values on ex:promiseDate 위반이 잡히는데, 같은 라인을 위 SPARQL에 넣으면 아무 오류 없이 결과에서 빠질 뿐이다. 검사를 따로 두지 않으면 값이 빠진 라인은 지연 목록에서 조용히 사라진다.
          </p>
          <p className="leading-7">
            rdfs:domain은 검사가 아니라 추론이다. 발주 PO-7731에 주문 라인용 속성 requestsPart를 잘못 달아도 SHACL은 통과했고, owlrl로 추론하자 PO-7731이 OrderLine 인스턴스로 바뀌었다. W3C의 RDF 스키마 규격도 domain을 그 속성의 주어가 해당 클래스의 인스턴스라는 선언으로 정의하며, 응용이 이를 어떻게 쓸지는 정하지 않는다고 적는다(2026-12-25 확인).
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">나. 속성 그래프와 Cypher</h3>
        <pre className={PRE}>{CYPHER}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            Neo4j가 아니라 임베디드 그래프 데이터베이스 Kùzu 0.11.3에서 돌렸고 같은 한 건(SO-1042/2, PO-7731, 마루씰, 7, 18500)이 나왔다. 수량 40을 관계 ALLOCATED_FROM의 속성으로 두어 할당 노드가 없는데, 할당 이력이나 할당 수정 행위가 필요해지면 노드로 올려야 한다.
          </p>
          <p className="leading-7">
            질의에서 날짜에 2일을 더하는 식은 Neo4j의 duration 방식이 아니라 Kùzu의 interval이라 Neo4j에서는 그대로 돌지 않는다.
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">다. 운영 온톨로지식 정의 (의사 표기)</h3>
        <pre className={PRE}>{OPS_PSEUDO}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이것은 특정 제품의 문법이 아니라 이 글이 정한 의사 표기이고, 돌릴 엔진이 없어 실행하지 않았다. 운영 온톨로지를 내세우는 제품들(한 제품의 구현으로 Palantir의 Foundry가 대표적이다)이 공통으로 갖는 객체 유형, 링크 유형, 제출 기준이 붙은 행위, 되쓰기 호출, 행위 로그를 한 화면에 모아 본 것이다.
          </p>
        </div>
        <DataTable
          caption="같은 질문에 엔진마다 다르게 나온 것 (2026-12-25 직접 실행)"
          head={["확인한 것", "rdflib (SPARQL)", "Kùzu (Cypher)", "SQLite"]}
          mono={false}
          min="44rem"
          rows={[
            ["Q1~Q3 결과", "SO-1042/2 한 건, 마루씰 7일 18,500원", "같음", "해당 없음"],
            ["날짜 + 2일", "'P2D'^^xsd:dayTimeDuration을 붙여야 함. 글자 'P2D'만 쓰면 오류 없이 0건", "interval('2 days')", "date('2027-01-28','+2 days')"],
            ["날짜 − 날짜", "기간 값(예: P13D)", "정수 일수(15)", "julianday 차이(15.0)"],
            ["빈 값 비교", "FILTER에서 오류가 되어 행이 빠짐", "null이라 행이 빠짐, NOT도 null", "NULL이라 참이 아님"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 차이는 규격에서 나온다. SPARQL 1.1의 연산자 대응표는 더하기와 빼기를 숫자에만 정의하고, FILTER는 오류를 낸 해를 없앤다(W3C SPARQL 1.1 17.2·17.3, 2026-12-25 확인). 날짜에 기간을 더하는 식은 엔진이 덧붙인 확장이라 저장소를 바꾸면 다시 확인해야 한다. Neo4j 설명서도 null과의 비교는 null이며 WHERE에서 참이 아닌 것은 거짓으로 본다고 적는다.
          </p>
        </div>
      </section>

      <section id="change" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 스키마를 한 번 바꾸면 무엇이 깨질까</h2>
        <ShortExplainer spec={LO_CHANGE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            분기마다 단가 계약이 바뀌고, 같은 기능의 다른 품번으로도 대체할 수 있어야 한다는 요구가 들어왔다고 하자. 공급 조건에 유효 기간(validFrom, validTo)을 더하고 부품끼리의 대체 가능(substitutableWith) 관계를 새로 만드는 변경이다. 쓰기는 대부분 안 깨지는데 읽기가 조용히 틀린다.
          </p>
        </div>
        <DataTable
          caption="유효 기간을 더했을 때"
          head={["", "깨지는가", "무슨 일이 생기나"]}
          mono={false}
          min="44rem"
          rows={[
            ["RDF·OWL", "저장과 기존 질의는 안 깨짐", "새 트리플은 그냥 더해진다. 그런데 기존 SPARQL은 만료된 조건도 후보로 계속 돌려준다. 실제로 청솔정밀 조건에 validTo 2026-12-31을 더해도 옛 질의는 두 조건을 모두 돌려줬다."],
            ["속성 그래프", "쓰기는 안 깨짐", "기존 조건 노드에는 validTo가 없다. validTo >= 오늘 조건을 넣으면 Kùzu에서 3건이 0건이 되고, IS NULL OR 조건을 넣어야 3건이 돌아온다. 백필이 먼저다."],
            ["운영 온톨로지", "속성·링크 추가는 비파괴", "행위의 제출 기준, 함수, 화면 필터, 에이전트 도구 설명을 같이 고치지 않으면 만료된 조건으로 대체 발주가 나간다."],
            ["공통", "—", "Q3과 Q4의 정답이 바뀐다. 회귀 시험의 기대 답을 먼저 고친 뒤 구현을 맞춘다. 유효 기간이 겹치는 조건 둘이 들어오면 어느 쪽을 쓸지 정하는 새 검사 규칙도 필요하다."],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            RDF 쪽 해법은 빈 값을 따로 다루는 것이다. OPTIONAL로 validTo를 읽고 FILTER(!BOUND(?v) || ?v &gt;= 오늘)로 쓰면 유효 기간이 없는 마루씰은 남고 만료된 청솔정밀은 빠졌다. 반대로 FILTER(?v &gt;= 오늘)만 쓰면 유효 기간이 없는 조건과 만료된 조건이 함께 사라져 빈 목록이 됐고, 같은 함정이 rdflib·Kùzu·SQLite 세 곳에 모두 있었다.
          </p>
          <p className="leading-7">
            값이 없으면 안 된다는 Neo4j의 존재 제약은 엔터프라이즈 판 기능이라고 공식 설명서가 적고(2026-12-25 확인), 백필하기 전에는 이미 있는 노드가 위반이라 걸기도 어렵다. 작은 변경이라도 데이터를 채우는 순서까지 설계에 들어가는 셈이다.
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-xl font-semibold">정말 깨지는 변경: 기본 키가 바뀔 때</h3>
        <div className={PROSE}>
          <p className="leading-7">
            진짜 위험한 것은 ERP를 바꾸면서 주문 번호 체계가 달라져 orderLineId가 새로 나오는 경우다. 기본 키가 바뀌면 사람이 고친 약속 납기, 할당 링크, 행위 로그가 한꺼번에 고아가 된다.
          </p>
          <p className="leading-7">
            그래서 옛 키와 새 키의 대응표를 파이프라인에 두고 정본 키는 그대로 유지하는 쪽을 택한다. 앞의 공급사 대응표와 같은 구조이며, 그 이유는 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link>에서 일반화한다.
          </p>
        </div>
      </section>
    </>
  );
}
