import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SE_CRITIQUE_SHORT, SE_PREDICT_SHORT, SE_SOURCES_SHORT, SE_TWELVE_SHORT } from "./viz/sections.shorts";
import { DataTable, PROSE } from "./Tables";

const SOURCES = [
  { label: "Palantir Foundry: Manage schema changes", href: "https://www.palantir.com/docs/foundry/object-edits/schema-migrations", note: "파괴적·비파괴 변경 목록, 이주 종류(편집 버리기·옮기기·형 변환·값 채우기·되돌리기), 기본 키 속성에는 이주 지침 미지원, 저장을 막고 이주를 정의하게 함(2026-12-25 문서를 내려받아 확인)" },
  { label: "Palantir Foundry: Ontology design anti-patterns", href: "https://www.palantir.com/docs/foundry/ontology/ontology-anti-patterns", note: "여덟 개 이름(System Silos, Kitchen Sink, Department Silos, God Object, Golden Hammer, Action Sprawl, Time Machine, Misnomer)과 징후·처방(2026-12-25 확인)" },
  { label: "Palantir Foundry: Ontology design best practices", href: "https://www.palantir.com/docs/foundry/ontology/ontology-best-practices", note: "확장에는 열고 수정에는 닫는다는 원칙과 장비 인증 예, 실용과 절충 절(2026-12-25 확인)" },
  { label: "Palantir Foundry: Metadata statuses", href: "https://www.palantir.com/docs/foundry/object-link-types/metadata-statuses/", note: "활성·실험·폐기·예시·승격 상태, 폐기 메타데이터, 활성 자원의 삭제·API 이름 변경 제한(2026-12-25 확인)" },
  { label: "dbt: Model contracts", href: "https://docs.getdbt.com/docs/mesh/govern/model-contracts", note: "열 이름·자료형 사전 검사, 이전 상태와 비교하는 파괴적 변경 목록, 계약과 데이터 테스트의 구분(2026-12-25 확인)" },
  { label: "dbt: Model versions", href: "https://docs.getdbt.com/docs/mesh/govern/model-versions", note: "버전과 deprecation_date로 폐기하는 흐름(1.6부터)(2026-12-25 확인)" },
  { label: "Donald Farmer, Interested in ontologies? Let me tell you what's what (2024-09-24)", href: "https://creativedifferences.substack.com/p/interested-in-ontologies-let-me-tell", note: "한 사람의 비판 글. 본문만 읽었고, 글쓴이의 두 회고 사례는 확인할 수 없음(2026-12-25)" },
];

/** 본문 대응: twelve(8절) → critique(9절) → sources-check(10절) → prediction-questions(11절). */
export default function Failures() {
  return (
    <>
      <section id="twelve" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 흔한 실패 열두 가지: 징후와 고치는 법</h2>
        <ShortExplainer spec={SE_TWELVE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            변경을 잘 다뤄도 설계부터 기운 모델이 있다. 아래 열둘 가운데 앞의 여덟은 한 제품의 설계 안티패턴 문서가 이름을 붙이고 징후와 처방을 적어 둔 것이다(그 회사의 설명, 2026-12-25 확인). 뒤의 넷은 이 묶음의 실행 결과와 저자의 판단으로 정리한 것이라 근거의 무게가 달라 표를 나눴다.
          </p>
        </div>
        <DataTable
          caption="가. 한 제품의 문서가 이름 붙인 여덟 개 (다온부품유통의 예는 지어낸 것)"
          head={["실패", "징후", "고치는 법", "다온부품유통이라면"]}
          mono={false}
          min="56rem"
          rows={[
            ["시스템별 객체 (System Silos)", "객체 타입 이름이 원천 시스템 이름이고, 같은 개체가 타입마다 따로 있음", "파이프라인에서 병합해 타입 하나로, 충돌 값은 우선순위 규칙으로", "ERP 공급사와 구매 시스템 공급사를 따로 두면 S-203이 둘로 보임"],
            ["원천 열 그대로 (Kitchen Sink)", "_extracted_at 같은 파이프라인 열이 속성에 올라와 있음", "속성마다 누가 보고 찾고 거를지 묻고, 기술 열은 뒷받침 표에만 둠", "ERP의 적재 시각 열이 주문 라인 속성에 노출"],
            ["부서별 객체 (Department Silos)", "영업 고객, 지원 고객, 청구 고객처럼 같은 개체가 부서별로 있음", "공유 타입 하나, 부서 속성은 속성과 링크로, 화면 차이는 뷰와 권한으로", "영업의 주문 라인과 구매의 주문 라인이 따로 있음"],
            ["한 객체에 여러 개체 (God Object)", "속성 대부분이 null이고 값의 뜻이 종류 열에 따라 바뀜", "개체마다 타입을 나누고 공통은 인터페이스로", "공급 조건 한 타입에 계약 단가, 견적, 샘플 요청이 섞임"],
            ["도구 하나로 다 (Golden Hammer)", "계산할 일을 사람이 누르는 행위로 만들어 둠", "사람의 결정은 행위, 계산은 파이프라인, 이벤트 반응은 자동화", "지연 일수를 담당자가 단추를 눌러야 계산"],
            ["행위 난립 (Action Sprawl)", "객체 타입 하나에 행위 10개 넘음, Set으로 시작하는 이름, 항상 이어서 실행", "업무 동작 단위로 묶고 선택 파라미터를 씀", "약속 납기, 사유, 알림이 세 행위 대신 revisePromiseDate 하나"],
            ["이력을 객체 복제 (Time Machine)", "v1, v2, isCurrent 속성이 있고 객체 수가 변경 수에 비례", "개체당 객체 하나와 연결된 이력 타입", "발주 1,000건이 변경 3회로 4,000개 객체"],
            ["모호한 이름 (Misnomer)", "value, type, status, date 같은 한 단어와 related to 같은 링크", "수식어를 붙이고 링크는 관계의 뜻으로", "lead 대신 leadTimeCalendarDays처럼 단위까지 이름에"],
          ]}
        />
        <DataTable
          caption="나. 이 묶음의 실행 결과와 저자의 판단으로 정리한 네 개"
          head={["실패", "징후", "고치는 법", "근거"]}
          mono={false}
          min="56rem"
          rows={[
            ["식별자 불안정", "재적재나 키 변경 뒤 사람이 고친 값이 사라지거나 고아가 됨(7절 실행), 같은 개체의 키가 둘", "결정적 키와 대응표, 키를 바꿔야 하면 새 타입으로 옮기는 프로젝트", "한 제품 문서가 기본 키에는 이주 지침이 없다고 적음, 7절 실행"],
            ["검사를 추론에 맡김", "OWL로 필수를 적었는데 빈 값이 통과, 예상 못 한 sameAs 결론", "검사는 SHACL로, 추론은 분류와 관계 유도에만", "OWL·SHACL 글의 실행 결과와 W3C 문서"],
            ["처음부터 전사 모델", "도식과 용어 논쟁은 쌓이는데 그 위에서 내려진 결정이 0건", "결정 하나에서 질문 다섯이 답될 때까지 타입을 더하지 않음", "한 제품 문서의 실용 절(쓰이는 불완전한 것이 설계 중인 완벽한 것보다 낫다)과 저자 판단"],
            ["쓰이지 않다가 낡는 모델", "조회가 0이고 현업은 여전히 엑셀, 우회 열이 생기고 정의가 업무와 어긋남", "변경 요청 경로를 가볍게 하고 확장으로 받고 분기마다 질문을 현업과 다시 확인", "한 사람의 비판 글(9절)과 저자 판단"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            징후는 눈대중 말고 질의로 잴 수 있는 것이 많다. 4절의 채움률 질의는 속성 대부분이 비어 있는 타입을 드러내고(네 번째 줄), 선언 안 된 속성을 찾는 질의는 모호하거나 틀린 이름이 저장되는 것을 드러낸다(여덟 번째).
          </p>
          <p className="leading-7">
            키 변경 뒤의 고아 편집 수는 둘째 표 첫 줄의 징후를 숫자로 보여 준다. 객체 수를 실제 개체 수로 나눠 보자. 4,000을 1,000으로 나눈 4가 나오면 이력을 객체로 복제하고 있다는 신호다.
          </p>
          <p className="leading-7">
            이 표의 징후는 한 제품 문서와 이 묶음의 실행에서 가져온 것이라 다른 저장소에서는 임계값이 달라질 수 있다. 행위가 10개를 넘으면 난립이라는 기준도 문서가 든 징후 중 하나일 뿐 규격은 아니다.
          </p>
        </div>
      </section>

      <section id="critique" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 온톨로지는 곧 낡는다는 비판에는 어떻게 답하나</h2>
        <ShortExplainer spec={SE_CRITIQUE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            업무가 바뀌면 온톨로지가 낡는다는 비판은 이 분야에서 가장 자주 나오는 이야기다. 2024-09-24에 한 분석가(Donald Farmer)가 개인 뉴스레터에 낸 글이 대표적인데, 온톨로지가 업무 변화를 따라가지 못하면 뒤처진 것이 아니라 틀린 것이 되니 유지에 드는 노력이 클 수밖에 없다고 주장한다.
          </p>
          <p className="leading-7">
            근거는 글쓴이가 직접 겪었다는 두 사례다. 1990년대 자동차 금융사에서 만든 메타데이터 저장소가 새 분석 도구가 들어오면서 몇 달 안에 쓰이지 않게 된 일, 그리고 한 보험사가 스키마 변경 전 사전 등록을 요구하다 온톨로지가 사업을 끌고 가게 된 일이다. 둘 다 글쓴이의 회고라 제3자가 확인할 수 없고, 여기서는 본문만 읽었다.
          </p>
          <p className="leading-7">
            반대편의 답은 한 제품의 설계 문서에 있다(그 회사의 주장이다). 원칙은 법이 아니라 지침이니 마감이 빠듯하면 쓸 만한 것을 지금 만들고 개선할 길을 열어 두며, 큰 개편보다 점진적 개선을 택하라고 한다.
          </p>
          <p className="leading-7">
            다만 이름의 품질과 의미의 명확성, 보안 설계는 나중에 고치기 어려우니 양보하지 말라고 덧붙인다. 쓰이는 불완전한 모델이 아직 설계 중인 완벽한 모델보다 낫다는 문장도 같은 절에 있다.
          </p>
          <p className="leading-7">
            어느 쪽이 옳은지 판정할 증거는 이 글에 없다. 둘 다 사례와 주장에 기대고 있고 두 방식을 비교한 측정도 찾지 못한 상태다. 그래도 낡음을 막을 수 없다면 변경 한 번의 비용을 낮추게 설계할 여지는 남는 셈이다. 변경을 세 종류로 가르고, 확장으로 받고, 기대 답을 먼저 고치는 시험과 폐기 표시를 두는 것이 모두 그런 방법이다.
          </p>
          <p className="leading-7">
            비판에서 가져올 것도 있다. 변경 요청이 오래 걸리면 현업은 엑셀과 우회 열로 돌아가고, 모델은 쓰이지 않다가 낡는다(열두 번째 실패). 그러니 변경 경로가 가벼운지는 분기마다 점검할 항목이며, 한 번 만든 질문 다섯을 현업과 다시 읽어 지금도 결정에 쓰이는지 확인하면 충분하다.
          </p>
          <p className="leading-7">
            이 모델을 에이전트가 도구로 쓸 때 생기는 문제는 <Link to="/cs/ai/ontology-as-agent-tools">에이전트의 도구로서의 온톨로지</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={SE_SOURCES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            다온부품유통과 공급사, 계약 내용, 수량 구간 단가, 대체 가능 부품 P-00418·P-00419, 영업일 정의는 설명하려고 지어낸 것이고 실존 회사와 무관하다. 웹 검색에서 같은 상호가 눈에 띄지 않는 이름을 골랐지만 없다는 것을 검색으로 증명할 수는 없다. 아래 문서는 2026-12-25에 내려받아 문장을 직접 찾아 확인했다.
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
            코드는 임시 가상환경에서 rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, kuzu 0.11.3, 파이썬 3.12의 sqlite3로 실행했고 위 결과는 그때 나온 출력이다. 제품 이야기는 한 제품의 문서에 근거한 것이며, 운영 온톨로지 제품이 실제로 어떻게 동작하는지는 확인하지 않았다.
          </p>
          <p className="leading-7">
            한 제품의 이주 지침은 문서만 읽었을 뿐 직접 써 보지 못했다. Neo4j나 다른 SPARQL 엔진에서 이름 바꾸기가 어떻게 실패하는지, dbt 계약이 실제 웨어하우스에서 어떤 모양으로 실패하는지, 비판 글의 두 사례가 사실인지도 확인하지 못했고, 열두 징후의 임계값이 될 공개 측정도 찾지 못했다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <ShortExplainer spec={SE_PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            마루씰의 7일이 영업일 기준으로 바뀌면 오늘(1월 5일 화요일) 대체 발주의 도착일과 판정은 어떻게 될까? (답: 1월 16일 도착이라 약속 1월 15일을 못 맞춘다, 1절과 5절)
          </p>
          <p className="leading-7">
            leadTimeDays를 leadTimeCalendarDays로 바꾼 뒤 옛 이름으로 묻는 SPARQL과 Cypher는 각각 어떻게 반응할까? (답: SPARQL은 오류 없이 빈 목록, Kùzu의 Cypher는 속성을 찾을 수 없다는 오류, 3절)
          </p>
          <p className="leading-7">
            같은 속성에 단가 17,500원을 하나 더 적으면 옛 질의의 결과는 어떻게 될까? (답: 한 조건이 두 행으로 나오고 추가 비용이 140,000원과 100,000원 둘이 된다, 3절)
          </p>
          <p className="leading-7">
            대체 가능 관계를 대칭과 추이로 선언하면 P-00417의 대체 후보는 무엇이 될까? (답: P-00417 자신과 P-00418, P-00419, 3절)
          </p>
          <p className="leading-7">
            validTo를 채우기 전에 필수로 걸면 위반은 몇 건이고, Warning으로 걸고 경고 허용을 켜면 어떻게 될까? (답: 3건, 그리고 통과, 6절)
          </p>
          <p className="leading-7">
            기대 답만 먼저 고치고 구현은 아직 안 고치면 회귀 시험은 어떻게 될까? (답: Q4만 실패한다, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
