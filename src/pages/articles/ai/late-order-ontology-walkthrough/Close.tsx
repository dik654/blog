import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import { PROSE } from "./Tables";
import { LO_LEFTOUT_HEAD, LO_CHECK_HEAD } from "./viz/heads.shorts";

const SOURCES = [
  { label: "W3C SPARQL 1.1 Query Language", href: "https://www.w3.org/TR/sparql11-query/", note: "17.2 FILTER는 오류가 난 해를 없앰, 17.3 더하기·빼기 연산자는 숫자 피연산자만 정의(2026-12-25 확인)" },
  { label: "W3C RDF Schema 1.1", href: "https://www.w3.org/TR/rdf-schema/", note: "rdfs:domain·range는 인스턴스라는 추론의 선언이며 응용의 쓰임은 정하지 않음(2026-12-25 확인, 요약 도구)" },
  { label: "W3C SHACL", href: "https://www.w3.org/TR/shacl/", note: "sh:minCount·maxCount·class 정의, RDFS 추론이 필수가 아님(2026-12-25 확인, 앞 10만 자만 읽음)" },
  { label: "Neo4j Cypher Manual: Working with null", href: "https://neo4j.com/docs/cypher-manual/current/values-and-types/working-with-null/", note: "null 비교는 null, WHERE에서 참이 아니면 거짓(2026-12-25 확인)" },
  { label: "Neo4j Cypher Manual: Temporal values", href: "https://neo4j.com/docs/cypher-manual/current/values-and-types/temporal/", note: "date + duration({days: 2}) 형식(2026-12-25 확인)" },
  { label: "Neo4j Cypher Manual: Constraints", href: "https://neo4j.com/docs/cypher-manual/current/schema/constraints/", note: "속성 존재·유형·키 제약이 엔터프라이즈 판 표시(2026-12-25 확인)" },
];

/** 본문 대응: left-out(9절) → sources-check(10절) → prediction-questions(11절). */
export default function Close() {
  return (
    <>
      <section id="left-out" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이 예제가 일부러 뺀 것, 그리고 다음에 읽을 글</h2>
        <ShortExplainer spec={LO_LEFTOUT_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            예제를 손으로 따라갈 수 있게 현실의 복잡함을 여럿 덜어 냈다. 덜어 낸 것이 어디서 모델을 더 어렵게 만드는지도 적어 둔다.
          </p>
          <ul>
            <li>부품이 다른 부품으로 이뤄지는 구성(BOM): 부품 하나의 지연이 상위 제품 라인으로 번지므로 라인과 부품 사이가 재귀가 된다.</li>
            <li>부분 납품: 발주 하나가 두 번에 나눠 들어오면 입고 예정일이 하나가 아니고, 할당 수량도 시간에 따라 달라진다.</li>
            <li>다중 창고: 재고와 입고 예정을 창고별로 따져야 하고, 라인과 발주 사이의 할당이 창고 단위로 쪼개진다.</li>
            <li>환율·통화·세금: 단가 비교는 같은 통화일 때만 성립한다.</li>
            <li>취소·반품: 상태 전이와 이력이 훨씬 늘어난다.</li>
          </ul>
          <p className="leading-7">
            이 가정들을 하나씩 풀면 키와 관계가 바뀌며, 그 과정은 이 묶음의 뒤쪽 글에서 같은 예제로 이어진다. 어떤 결정에서 거꾸로 개체를 뽑는지는 <Link to="/cs/ai/ontology-design-from-decisions">결정에서 거꾸로 설계하기</Link>에서, 행위·되쓰기·권한은 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위와 되쓰기, 권한</Link>에서, 공급사 이름을 맞추는 일은 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">원천 표에서 객체로</Link>에서 확대한다.
          </p>
          <p className="leading-7">
            식별자와 시간 문제는 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link>이, 이 모델을 에이전트가 도구로 쓰게 하는 방법은 <Link to="/cs/ai/ontology-as-agent-tools">에이전트의 도구로서의 온톨로지</Link>가 다룬다. 문서에서 그래프를 만드는 쪽은 <Link to="/cs/ai/knowledge-graph-construction">지식 그래프 구축</Link>과 <Link to="/cs/ai/graphrag-community-and-multihop-search">GraphRAG</Link>를 보면 된다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={LO_CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            다온부품유통과 거래 공급사, 사람, 표의 값, 40분, 주 2~3건은 전부 지어낸 것이고 실존 회사와 무관하다. 이름은 웹 검색에서 같은 상호가 눈에 띄지 않는 것을 골랐지만, 검색으로 없다는 것을 증명할 수는 없다. 아래 규격과 설명서는 2026-12-25에 직접 열어 확인했다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            코드는 임시 가상환경에서 rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, kuzu 0.11.3, 파이썬 3.12의 sqlite 3.45.1로 실행했다.
          </p>
          <p className="leading-7">
            확인하지 못한 것은 Neo4j에서의 Cypher 실행, Apache Jena 같은 다른 SPARQL 엔진의 날짜 연산, 의사 표기 정의의 실행이다. 운영 온톨로지 제품의 구체적인 동작은 이 글이 주장하지 않는다. SPARQL 1.1과 SHACL 규격의 해당 문장은 웹 읽기 도구가 돌려준 일부 구간(규격 전체가 아님)에서 확인했다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            출하 기간이 2일이 아니라 0일이면 SO-1042/2의 지연은 며칠일까? (답: 2027-01-28 − 2027-01-15 = 13일, 5절)
          </p>
          <p className="leading-7">
            대체 수량이 40이 아니라 25라면 추가 비용은 얼마일까? (답: 25 × (18,500 − 15,000) = 87,500원, 5절)
          </p>
          <p className="leading-7">
            해오름부품의 심사가 오늘 끝나 승인됐다면 Q3의 답은 어떻게 바뀔까? (답: 5일에 출하 2일을 더해 2027-01-12에 도착하니 마루씰의 01-14보다 이르지만, 단가가 21,000원이라 추가 비용은 40 × 6,000 = 240,000원이다, 5절)
          </p>
          <p className="leading-7">
            약속 납기가 빠진 주문 라인이 들어오면 SPARQL 질의와 SHACL 검증은 각각 어떻게 반응할까? (답: 질의는 오류 없이 결과에서 빼고, 검증은 최소 개수 위반으로 잡는다, 7절)
          </p>
          <p className="leading-7">
            공급 조건에 validTo를 더한 뒤 validTo &gt;= 오늘만 쓰면 기존 조건은 어떻게 될까? (답: 값이 없어 비교가 참이 되지 않으므로 전부 빠진다, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
