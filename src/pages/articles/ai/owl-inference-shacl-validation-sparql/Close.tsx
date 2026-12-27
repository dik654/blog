import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OW_ORDER_SHORT, OW_PREDICT_SHORT, OW_SOURCES_SHORT, OW_VOCAB_SHORT } from "./viz/sections.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { PIPE } from "./code";

const SOURCES = [
  { label: "W3C OWL 2 Web Ontology Language Primer (Second Edition)", href: "https://www.w3.org/TR/owl2-primer/", note: "권고 2012-12-11. 데이터베이스는 없는 사실을 거짓으로 치고 OWL은 아직 안 적힌 것으로 둔다, 필수 정보를 강제할 방법이 없다, 이름이 다르면 다른 개체라고 가정하지 않는다, 함수형 속성에 값 둘이면 같은 개체(2026-12-25 문서를 내려받아 문장 확인)" },
  { label: "W3C OWL 2 Profiles (Second Edition)", href: "https://www.w3.org/TR/owl2-profiles/", note: "권고 2012-12-11. EL·QL·RL의 목적, EL·QL의 개수 제한 미지원, RL 문법에 최소 개수 제한이 없음(2026-12-25 확인)" },
  { label: "W3C RDF Schema 1.1", href: "https://www.w3.org/TR/rdf-schema/", note: "권고 2014-02-25. domain은 주어가 그 클래스의 인스턴스라는 선언, domain이 여럿이면 모두의 인스턴스(2026-12-25 확인)" },
  { label: "W3C Shapes Constraint Language (SHACL)", href: "https://www.w3.org/TR/shacl/", note: "권고 2017-07-20. 보고서 구조, 심각도 Info·Warning·Violation, 추론 체제 지원은 선택(sh:entailment), 하위 클래스 관계를 따라가는 SHACL 인스턴스(2026-12-25 확인)" },
  { label: "W3C SHACL 1.2 Core", href: "https://www.w3.org/TR/shacl12-core/", note: "Working Draft 2026-12-17, 초안이라 바뀔 수 있음(2026-12-25 확인)" },
  { label: "W3C SPARQL 1.1 Query Language", href: "https://www.w3.org/TR/sparql11-query/", note: "권고 2013-03-21. FILTER NOT EXISTS와 CONSTRUCT의 정의(2026-12-25 확인)" },
  { label: "W3C SKOS Simple Knowledge Organization System Reference", href: "https://www.w3.org/TR/skos-reference/", note: "권고 2009-08-18. 용어집·분류 체계를 웹에서 공유하는 데이터 모델(2026-12-25 확인)" },
  { label: "schema.org 데이터 모델", href: "https://schema.org/docs/datamodel.html", note: "domainIncludes·rangeIncludes, 전 세계 온톨로지를 뜻하지 않는다는 문장, 규격을 못 지킨 마크업도 받아 준다는 설명(2026-12-25 확인)" },
  { label: "BFO 사이트", href: "https://basic-formal-ontology.org/", note: "작은 상위 온톨로지이고 개별 분야의 용어는 넣지 않는다, 550개 넘는 사업이 쓴다는 것은 사이트의 주장(2026-12-25 확인)" },
  { label: "FIBO 사이트", href: "https://spec.edmcouncil.org/fibo/", note: "EDM Council가 주관하고 OMG가 표준으로 삼았다고 사이트가 밝힘, OWL로 개발, 2020-01부터 공개 절차(2026-12-25 확인)" },
  { label: "W3C PROV-O", href: "https://www.w3.org/TR/prov-o/", note: "권고 2013-04-30. 출처 정보를 표현하고 교환하기 위한 OWL 2 어휘(2026-12-25 확인)" },
];

/** 본문 대응: order(9절) → vocab(10절) → sources-check(11절) → prediction-questions(12절). */
export default function Close() {
  return (
    <>
      <section id="order" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 추론하고 검증하는 순서, 그리고 규칙을 둘 곳 판정 표</h2>
        <ShortExplainer spec={OW_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            3절에서 봤듯이 같은 데이터도 어느 지점에서 검사받느냐에 따라 판정이 달라진다. 아래 세 줄로 모으면 원본은 통과하는데 추론이 만든 결론에는 위반이 나오고, 필수를 OWL에만 적었다면 어느 지점에서도 걸리지 않는다.
          </p>
        </div>
        <pre className={PRE}>{PIPE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 추론을 쓰는 파이프라인은 검사를 앞뒤로 둔다. 앞의 검사는 원천에서 온 값이 모양을 지키는지(빈 값, 값 둘, 형식) 보고, 뒤의 검사는 추론이 새로 만든 결론이 모양을 깨는지 본다. 앞에서는 안 보이던 위반이 뒤에서 나왔다면 원인은 대개 domain이나 sameAs를 만드는 선언에 있으니, 고칠 것은 위반 대상이 아니라 선언이다.
          </p>
          <p className="leading-7">
            추론 결과를 그대로 저장하면 문제까지 함께 저장되니, 원본과 따로 두고 언제든 다시 만들 수 있게 하는 편이 안전하다. 규격이 정한 것은 아니고 이 글의 운영 판단이다. 지금까지 실행해 본 것을 업무 규칙 단위로 모으면 아래 표가 된다.
          </p>
        </div>
        <DataTable
          caption="업무 규칙을 어디에 적을까 (실행한 결과와 규격에서 정리한 이 글의 판정)"
          head={["규칙", "적을 곳", "이유"]}
          mono={false}
          min="46rem"
          rows={[
            ["약속 납기는 하나 있다(개수)", "SHACL minCount, maxCount", "OWL은 빈 값을 모름으로 읽어 통과시킴(1절). 값 둘도 합집합에서는 오류가 아님(2절)"],
            ["날짜 형식, 승인 상태가 허용 값", "SHACL datatype, in", "형식 위반은 원본에서 바로 잡힘"],
            ["발주일은 입고 예정일보다 앞", "SHACL lessThan", "SHACL이 직접 지원하는 조건이고 원본에서 바로 잡힘(6절)"],
            ["requestsPart의 주어는 주문 라인", "추론용 domain과 점검용 sh:class를 따로", "domain은 결론을 만들 뿐 틀린 입력을 막지 않음(3절)"],
            ["씰은 부품의 한 종류, 대체 사슬", "SPARQL 속성 경로, 공유가 필요하면 OWL RL", "경로로도 같은 답이 나옴(5절)"],
            ["승인된 조건만 후보, 오늘 기준으로 지연", "SPARQL 질의나 함수", "날짜에 기대는 판정은 질의 시점에 계산(7절)"],
            ["두 이름이 같은 회사인가", "개체 해소와 대응표", "함수형 속성이나 sameAs 추론에 맡기면 조건이 서로 섞임(4절)"],
            ["라인과 발주 사이의 수량", "할당 노드", "트리플 4개로 합계와 이력까지 질의가 풀림(8절)"],
          ]}
        />
      </section>

      <section id="vocab" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 남이 만든 어휘를 가져올 때, 그리고 표준 문서의 상태</h2>
        <ShortExplainer spec={OW_VOCAB_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            온톨로지를 처음부터 만들지 않고 공개된 어휘를 가져다 쓰는 길도 있다. 다만 가져오기 전에 그 어휘가 추론용으로 설계됐는지, 이름을 공유하자는 약속인지부터 확인해야 한다. 아래는 사이트와 규격에서 직접 확인한 성격이다.
          </p>
        </div>
        <DataTable
          caption="가져올 수 있는 공개 어휘 (2026-12-25 확인)"
          head={["어휘", "확인한 성격", "가져올 때 주의"]}
          mono={false}
          min="44rem"
          rows={[
            ["SKOS", "용어집, 분류 체계, 주제어 목록을 웹에서 공유하는 데이터 모델(W3C 권고 2009-08-18)", "분류만 필요하면 OWL 공리 없이 쓸 수 있음"],
            ["schema.org", "domainIncludes와 rangeIncludes를 쓰고, 타입 위치에 글자가 와도 받아 준다고 밝힘", "엄격한 검사 규칙이 아니므로 이름만 참고"],
            ["BFO", "물리·화학·생물 같은 개별 분야의 용어는 일부러 넣지 않은 작은 상위 온톨로지(사이트 주장: 550개 넘는 사업이 사용)", "사내 업무 모델에는 층이 너무 높아 구분 몇 개만 차용"],
            ["FIBO", "금융 업무 개념을 OWL로 적은 온톨로지(EDM Council 주관, 사이트는 OMG 표준이기도 하다고 밝힘, 2020-01부터 공개 절차)", "금융 도메인 전용. 다른 도메인에는 구조만 참고"],
            ["PROV-O", "출처 기록 어휘(W3C 권고 2013-04-30)", "행위 로그의 필드 이름을 정할 때 참고"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            가져올 때 이 글이 권하는 방식은 용어 이름과 정의는 받아 오되 domain, range, 하위 클래스 사슬 같은 공리는 그대로 켜지 않고 하나씩 검토하는 것이다. 3절에서 본 대로 공리 하나가 내 데이터의 틀린 값을 새 결론으로 바꿔 놓을 수 있어서다.
          </p>
        </div>
        <DataTable
          caption="이 글에서 쓴 표준 문서의 상태 (각 문서 머리 표기, 2026-12-25 확인)"
          head={["문서", "상태와 날짜"]}
          mono={false}
          min="34rem"
          rows={[
            ["RDF Schema 1.1", "W3C Recommendation, 2014-02-25"],
            ["OWL 2 Primer, OWL 2 Profiles (2판)", "W3C Recommendation, 2012-12-11"],
            ["SPARQL 1.1 Query Language", "W3C Recommendation, 2013-03-21"],
            ["SHACL", "W3C Recommendation, 2017-07-20"],
            ["SHACL 1.2 Core", "W3C Working Draft, 2026-12-17 (권고 아님, 바뀔 수 있음)"],
            ["RDF 1.2 Concepts", "Candidate Recommendation Draft, 2026-11-16 (기존 글이 확인한 상태)"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 SHACL 1.2의 새 기능(노드 식 등)은 빼고 2017년 권고에 있는 기능만 썼다. 저장소를 고를 때도 어느 판을 지원하는지부터 확인하자. 스키마가 바뀔 때 무엇이 깨지는지는 <Link to="/cs/ai/ontology-schema-evolution-and-failures">다음 글</Link>이 이어받는다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={OW_SOURCES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            다온부품유통과 거래 공급사, 라인과 발주의 값은 설명하려고 지어낸 것이고 실존 회사와 무관하다. 웹 검색에서 같은 상호가 눈에 띄지 않는 이름을 골랐지만, 없다는 것을 검색으로 증명할 수는 없다. 아래 규격과 사이트는 2026-12-25에 문서를 내려받아 문장을 직접 찾아 확인했다.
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
            코드는 임시 가상환경에서 rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, 파이썬 3.12로 실행했고, 위 결과는 그때 나온 출력이다. 운영 온톨로지 제품의 동작에 대해서는 아무것도 주장하지 않는다.
          </p>
          <p className="leading-7">
            실행하지 못한 것도 있다. owlrl 말고 OWL DL 추론기가 같은 입력에서 모순을 어떻게 알리는지, rdflib 말고 다른 SPARQL 엔진의 날짜 연산, RDF 1.2의 triple term 표기가 그렇다. owlrl과 pyshacl 패키지의 설명 문서는 열지 않았고, SHACL 규격이 닫힌 세계라는 말을 쓰는지도 확인하지 않아 그 표현은 쓰지 않았다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <ShortExplainer spec={OW_PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            약속 납기가 없는 라인에 OWL로 최소 개수 1을 적고 추론기를 돌리면 어떻게 끝날까? (답: 오류 없이 끝나고 빈 값은 그대로 남는다, 1절)
          </p>
          <p className="leading-7">
            발주 PO-7731에 주문 라인용 속성을 잘못 달았다면, 추론 없이 돌린 SHACL과 RDFS 추론 뒤에 돌린 SHACL은 각각 어떻게 판정할까? (답: 앞은 통과, 뒤는 약속 납기가 없다는 위반, 3절)
          </p>
          <p className="leading-7">
            함수형으로 선언한 fromSupplier에 S-203과 S-311을 함께 적으면 추론기는 무슨 결론을 낼까? (답: 두 공급사가 같다고 결론 내고 조건이 서로 섞인다, 4절)
          </p>
          <p className="leading-7">
            PO-7850이 7802를 대체하고 7802가 7731을 대체한다. 추론 없이 supersedes+ 경로로 물으면 PO-7850이 대체한 발주는 몇 개일까? (답: 7802와 7731의 두 개, 5절)
          </p>
          <p className="leading-7">
            발주일 2027-02-03, 입고 예정일 2027-01-28인 발주에 lessThan 조건을 걸면 결과는? (답: 위반, 6절)
          </p>
          <p className="leading-7">
            SO-1042_2에 할당 노드가 둘(수량 40과 10)이면 수량 합은 얼마일까? (답: 50, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
