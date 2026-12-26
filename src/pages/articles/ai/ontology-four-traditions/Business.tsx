import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FANOUT_SHORT } from "./viz/fanout.shorts";
import { FANOUT_SQL, FIX_TRIPLE, FIX_GRAPH } from "./code";
import { FT_WRITE_HEAD } from "./viz/heads.shorts";
import { FT_COMPARE_HEAD } from "./viz/heads.shorts";
import { FT_LOCKIN_HEAD } from "./viz/heads.shorts";
import { FT_CHECK_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES = [
  { label: "W3C RDF 1.1 Concepts", href: "https://www.w3.org/TR/rdf11-concepts/", note: "2026-12-25 확인(요약 도구). 그래프는 트리플의 집합, 출처가 다른 그래프는 쉽게 합쳐진다는 1.6절" },
  { label: "W3C OWL 2 Primer", href: "https://www.w3.org/TR/owl2-primer/", note: "2026-12-25 확인(앞 10만 자만 읽음). 열린 세계, 이름이 달라도 다른 개체로 가정하지 않음, 스키마 언어가 아님" },
  { label: "Neo4j Cypher Manual: Constraints", href: "https://neo4j.com/docs/cypher-manual/current/schema/constraints/", note: "2026-12-25 확인(요약 도구). 유일성 외 제약은 엔터프라이즈 판" },
  { label: "Neo4j Cypher Manual: Graph types", href: "https://neo4j.com/docs/cypher-manual/current/schema/graph-types/", note: "2026-12-25 확인(요약 도구). 열린 그래프 타입, 2026.06 정식, 엔터프라이즈 판, Cypher 25" },
  { label: "Palantir Foundry: Core concepts", href: "https://www.palantir.com/docs/foundry/ontology/core-concepts", note: "2026-12-25 확인(요약 도구). 행위 타입은 객체·속성값·링크 변경 묶음의 스키마이고 부작용을 포함" },
  { label: "Palantir Foundry: How edits are applied", href: "https://www.palantir.com/docs/foundry/object-edits/how-edits-applied", note: "2026-12-25 확인(요약 도구). 사용자 편집 우선이 기본, 대안은 최근 값 우선(본문은 이 사실만 짚음)" },
  { label: "Microsoft Fabric: What is ontology (preview)", href: "https://learn.microsoft.com/en-us/fabric/iq/ontology/overview", note: "2026-12-25 확인(전문, 문서 갱신 2026-10-16). 가상 의미 계층, 바인딩, 규칙은 자연어, 지표는 의미 모델에서 가져옴, RDF·Turtle 가져오기·내보내기, 그래프는 선택" },
  { label: "dbt Docs: About MetricFlow", href: "https://docs.getdbt.com/docs/build/about-metricflow", note: "2026-12-25 확인(요약 도구). 엔티티는 조인 키, 지표 다섯 유형, 키 유형으로 조인을 골라 fan-out을 피함" },
  { label: "Constellation Research, Larry Dignan (2026-10-11)", href: "https://www.constellationr.com/insights/news/data-ontology-kinder-gentler-form-lock", note: "2026-12-25 확인(요약 도구). 분석가의 의견: 온톨로지는 부드러운 종속, 정의와 식별자를 회사가 소유하라" },
  { label: "Donald Farmer, Creative Differences (2024-09-24)", href: "https://creativedifferences.substack.com/p/interested-in-ontologies-let-me-tell", note: "2026-12-25 확인(요약 도구). 한 사람의 경험: 1990년대 온톨로지가 업무 변화를 못 따라 버려짐" },
];

/** 본문 대응: 5(ops-object) → 6(metric-layer) → 7(compare) → 8(lock-in) → 9(sources-check) → review. */
export default function Business() {
  return (
    <>
      <section id="ops-object" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 같은 수정 한 번을 네 방식으로: 약속 납기를 1월 30일로</h2>
        <ShortExplainer spec={FT_WRITE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            영업 담당이 SO-1042/2의 약속 납기를 1월 15일에서 1월 30일로 고쳐야 한다고 하자. 이 수정 한 번이 네 방식에서 얼마나 다른 일이 되는지 보면 &quot;쓰기가 정의에 들어 있다&quot;는 말의 뜻이 드러난다.
          </p>
          <p className="leading-7">
            트리플에서는 응용이 옛 트리플을 지우고 새 트리플을 넣는 갱신 질의를 보낸다. rdflib에서 돌려 보니 약속 납기 트리플은 여전히 하나였고 값만 1월 30일이 됐다.
          </p>
        </div>
        <pre className={PRE}>{FIX_TRIPLE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            속성 그래프도 비슷해서 Kùzu에서는 SET 한 줄로 속성이 바뀐다. 두 방식 모두 누가 언제 왜 고쳤는지는 어디에도 남지 않는다. 남기려면 응용이 이력 노드나 로그 표를 따로 설계해야 하고, 누구에게 허용할지도 응용이나 엔진 권한에서 따로 정한다.
          </p>
        </div>
        <pre className={PRE}>{FIX_GRAPH}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            업무 객체에서는 revisePromiseDate 행위를 제출한다. 앞의 의사 표기처럼 제출 기준(영업 담당 그룹, 오늘 이후 날짜)이 통과해야 하고, 실행하면 행위 로그가 남는다. Foundry 문서는 행위 타입을 객체·속성값·링크 변경 묶음의 스키마 정의라 부르며 제출 때의 부작용도 포함한다고 적는다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            지표 정의에서는 고칠 수 없다. 원천이 바뀌면 다음 갱신 때 지연 수량 숫자가 달라질 뿐이다. &quot;고친 사람과 이유가 모델에 남는다&quot;가 기본으로 들어 있는 것은 네 방식 가운데 하나뿐이고, 나머지는 필요하면 응용이 만들어야 한다.
          </p>
          <p className="leading-7">
            고친 값과 원천 값이 부딪히는 문제, 곧 ERP가 다음 날 날짜를 다시 덮어쓰면 누가 이기는지는 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위·되쓰기·권한</Link>이 시각표로 따라간다. Foundry는 사용자 편집 우선이 기본이고 대안이 최근 값 우선이라는 점만 짚어 둔다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            같은 이름을 쓰는 제품이라도 이 층의 구성은 다르다. Microsoft Fabric의 온톨로지는 미리 보기(preview) 상태이고(문서 갱신 2026-10-16), 정의와 데이터 바인딩만 갖는 가상 계층이라 원천 데이터를 복사해 담지 않으며 규칙은 자연어로 적는다. 개요 문서에서 행위 타입에 해당하는 쓰기 모델은 찾지 못했는데, 개요 범위의 판단일 뿐이고 다른 문서에 있는지는 확인하지 않았다.
          </p>
        </div>
      </section>

      <section id="metric-layer" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 지표 정의: 숫자 하나의 뜻을 한 곳에 둔다</h2>
        <ShortExplainer spec={FANOUT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            dbt의 MetricFlow 문서에서 엔티티는 업무 개체가 아니라 의미 모델의 조인 키다. 지표는 단순·비율·누적·파생·전환 다섯 유형이며, 엔진이 키의 유형을 보고 조인을 골라 행이 불어나는 fan-out 조인을 피한다고 적혀 있다(2026-12-25 확인). 이 말이 무슨 뜻인지 숫자로 보자.
          </p>
          <p className="leading-7">
            허브 예제에서는 라인마다 할당이 하나였지만, 여기서는 SO-1042/2의 40개를 발주 7731에 20개, 발주 7732에 20개로 쪼갰다고 가정한다. 지연 수량을 구하려고 라인과 할당과 발주를 그냥 조인해 더하면 라인이 할당 줄 수만큼 불어난다.
          </p>
        </div>
        <pre className={PRE}>{FANOUT_SQL}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            SQLite에서 돌리니 앞의 식은 (80, 2)가, 라인을 먼저 가려낸 뒤 더한 식은 (40, 1)이 나왔다. 지연 라인은 하나이고 수량은 40이니 뒤쪽이 맞다. 대시보드 두 곳이 서로 다른 식을 쓰면 같은 &quot;지연 수량&quot;이 80과 40으로 갈리는데, 지표 정의는 이 식을 한 곳에 못박아 두는 장치다.
          </p>
          <p className="leading-7">
            그래서 이 방식은 개체를 다루지 않는다. SO-1042/2를 열어 보거나 약속 납기를 고치는 일은 할 수 없고, 읽기 전용 숫자만 일관되게 만든다. 의사 표기의 한 줄이 실제 엔진에서 위의 올바른 SQL을 만들어 내는지는 dbt를 돌려 보지 않아 확인하지 않았다. SQLite 식은 정의가 막아야 할 함정을 보여 줄 뿐이다.
          </p>
          <p className="leading-7">
            Fabric 문서에는 두 층이 만나는 모습이 나온다. 온톨로지의 지표는 기존 Power BI 의미 모델의 계산식을 가져온 것이고 식의 주인은 계속 원래 의미 모델이다. 데이터 카탈로그는 이 둘과 또 다르다. 표와 열의 목록, 소유자, 계보를 담을 뿐 주문 라인 한 줄 같은 개체는 담지 않는다.
          </p>
        </div>
      </section>

      <section id="compare" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 네 가지를 나란히 놓으면, 그리고 한 회사에서 함께 쓰는 모습</h2>
        <ShortExplainer spec={FT_COMPARE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞의 실행 결과를 한 장으로 모으면 아래와 같다. 읽은 내용을 다시 찾아볼 때 쓰는 참조용 표이고, 칸 안의 판단은 앞 절에서 확인한 것과 문서에서 가져온 것이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3"></th>
                <th className="py-2 pr-3">트리플</th>
                <th className="py-2 pr-3">속성 그래프</th>
                <th className="py-2 pr-3">업무 객체</th>
                <th className="py-2">지표 정의</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">적는 단위</td><td className="py-2 pr-3">사실 한 칸</td><td className="py-2 pr-3">노드와 선, 둘 다 속성</td><td className="py-2 pr-3">객체·링크·행위</td><td className="py-2">조인 키·차원·지표</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">없는 값</td><td className="py-2 pr-3">모름(열린 세계)</td><td className="py-2 pr-3">null이나 없음</td><td className="py-2 pr-3">제품과 설정마다</td><td className="py-2">해당 없음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">합치기</td><td className="py-2 pr-3">합집합, 충돌은 남음</td><td className="py-2 pr-3">키 중복은 거절(Kùzu)</td><td className="py-2 pr-3">편집과 원천 병합 전략</td><td className="py-2">조인 경로를 엔진이 고름</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">검사</td><td className="py-2 pr-3">SHACL을 따로</td><td className="py-2 pr-3">제약, 엔진마다 다름</td><td className="py-2 pr-3">타입 정의와 제출 기준</td><td className="py-2">정의 검사</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">쓰기</td><td className="py-2 pr-3">표준에 행위 없음</td><td className="py-2 pr-3">일반 트랜잭션</td><td className="py-2 pr-3">행위가 정의됨</td><td className="py-2">읽기 전용</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">잘 맞는 일</td><td className="py-2 pr-3">조직 밖과 용어 교환</td><td className="py-2 pr-3">경로를 따라가는 질문</td><td className="py-2 pr-3">업무 응용과 에이전트</td><td className="py-2">숫자의 일관성</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            한 회사에서 하나만 고르는 일은 드물다. 일반 실무의 그림은 정제된 표 위에 지표 정의를 얹고 그 위나 옆에 업무 객체를 둔 다음, 협력사와 용어를 맞출 일이 있으면 트리플 파일로 내보내고 경로 질문이 쌓이면 일부만 그래프에 올리는 순서다. 이 순서는 문서에서 확인한 것이 아니라 이 글의 정리다.
          </p>
          <p className="leading-7">
            다만 근거가 두 가지 있다. Fabric 온톨로지는 RDF·Turtle·OWL 정의를 가져오고 RDF나 Turtle로 내보낼 수 있으며, 그래프는 관계 경로 자체가 중요할 때 켜는 선택적 실행 계층이라고 적는다. 네 방식이 서로를 대체하지 않고 층을 나눠 맡는다는 뜻으로 읽힌다.
          </p>
        </div>
      </section>

      <section id="lock-in" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 종속과 낡음: 쓰는 쪽에서 나온 경고</h2>
        <ShortExplainer spec={FT_LOCKIN_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            온톨로지를 내세우는 제품이 늘면서 반대 목소리도 함께 나온다. Constellation Research의 Larry Dignan은 2026년 10월 11일 글에서 이를 &quot;부드러운 종속&quot;이라 부르며, 업무 정의·식별자·관계·정책을 회사가 직접 소유하고 업체의 구현과 떼어 두라고 권한다. 분석가의 의견이고 측정된 사실은 아니다.
          </p>
          <p className="leading-7">
            Donald Farmer는 2024년 9월 24일 글에서 1990년대에 메타데이터 저장소와 온톨로지를 만들었다가, 새 분석 도구가 업무를 바꾸는 속도를 못 따라 몇 달 만에 버려진 경험을 들려준다. 덜 채워진 온톨로지는 늦은 것이 아니라 틀린 것이라는 그의 말은 한 사람의 경험이며, 모든 변경을 사전에 등록하게 한 회사에서는 온톨로지가 업무를 지배했다는 말도 같은 글에 있다.
          </p>
          <p className="leading-7">
            두 경고는 앞의 네 갈래에 닿는 자리가 서로 다르다. 식별자와 정의를 회사가 갖는다는 권고는 앞의 네 조각이 모두 같은 키를 쓰게 만드는 일이다. 낡음에 대한 경고는 변경을 쉽게 만드는 쪽의 선택, 곧 스키마 변경이 무엇을 깨는지 먼저 알아 두라는 이야기로 이어진다. 둘은 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력 글</Link>과 스키마 변경 글의 주제다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={FT_CHECK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열어 읽었고, 대부분 요약 도구를 거쳤으므로 문장을 글자 단위로 대조하지는 못했다. 다온부품유통, 쪼갠 할당 20과 20, 영업이 1월 30일로 고치는 일은 설명하려고 지어낸 가정이다. 숫자 8, 5, 80, 40과 갱신 질의 두 개는 rdflib 7.6.0, pyshacl 0.40.2, Kùzu 0.11.3, SQLite 3.45.1로 직접 돌려 얻었다.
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
            OWL 추론기는 돌려 보지 않은 채다. 열린 세계에 관한 문장은 입문서의 서술에서 가져왔고, 입문서의 뒤쪽 절반과 SHACL 규격 본문은 이번에 열지 않았다. 운영 온톨로지와 지표 정의 표기는 특정 제품 문법이 아닌 의사 표기라 실행하지 않았으며, Neo4j는 설명서만 읽고 Kùzu로 대신 돌렸다.
          </p>
          <p className="leading-7">
            GQL 국제 표준의 번호와 Snowflake·SAP 같은 다른 업체의 온톨로지 기능은 다루지 않았다. Fabric도 문서 개요 한 편만 읽고 한 판단이다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            ERP 파일 4개와 구매 시스템 6개 트리플을 합쳤는데 부품과 수량이 양쪽에 같다면 합친 그래프에는 몇 개가 남을까? (답: 8개, 3절)
          </p>
          <p className="leading-7">
            영업 엑셀의 1월 30일을 더한 뒤 주문 라인마다 약속 납기가 하나여야 한다는 SHACL 검사는 어떻게 될까? (답: 값이 둘이라 위반으로 잡힌다, 3절)
          </p>
          <p className="leading-7">
            트리플과 속성 그래프에서 약속 납기를 고친 뒤 &quot;누가 언제 고쳤나&quot;는 어디서 읽을까? (답: 기본으로는 어디에도 없어 응용이 로그를 따로 만들어야 한다, 5절)
          </p>
          <p className="leading-7">
            할당을 20과 20으로 쪼갰을 때 라인과 할당을 그냥 조인해 더한 지연 수량은 얼마이고 맞는 값은 무엇일까? (답: 80과 40, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
