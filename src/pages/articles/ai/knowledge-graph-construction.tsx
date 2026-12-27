import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXTRACT_SPEC, SCHEMA_SPEC, EDGE_SPEC, STATES_SPEC, REVIEW_SPEC, KGSRC_SPEC } from "./knowledge-graph-construction/viz/sections.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import {
  KnowledgeGraphConstructionLocator,
  KnowledgeGraphConstructionReturn,
} from "./knowledge-graph-construction/KnowledgeGraphConstructionLocator";
import EntityResolutionFunnelViz from "./knowledge-graph-construction/viz/EntityResolutionFunnelViz";
import KnowledgeGraphConstructionViz from "./knowledge-graph-construction/viz/KnowledgeGraphConstructionViz";
import MultiHopPathViz from "./knowledge-graph-construction/viz/MultiHopPathViz";
import VersionSwitchViz from "./knowledge-graph-construction/viz/VersionSwitchViz";

/**
 * Knowledge Graph 구축
 *
 * d-17·d-22·d-31 세 문서가 kg-v43 한 버전으로 바뀌는 과정을 끝까지 추적합니다.
 */
export default function KnowledgeGraphConstructionArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="problem" className="scroll-mt-20">
        <KnowledgeGraphConstructionLocator />
        <h2 className="mb-6 text-2xl font-bold">
          같은 대상은 하나로 묶되 원문은 잃지 않기
        </h2>
        <KnowledgeGraphConstructionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            d-17의 “민준 김”, d-22의 “M. Kim”, d-31의 “그 사용자”가 같은 사람이라면 세 문서의 사실은 한곳에서 이어져야 한다. 이름이 비슷하다는 이유만으로 먼저 합치거나 관계만 저장하고 원문을 버리면, 잘못된 연결을 나중에 검사할 길이 없다.
          </p>
          <p>
            그래서 붙잡을 질문은 하나다. <strong>문서에 흩어진 표현을 어떻게 검증 가능한 node와 edge로 바꾸는가?</strong> 세 문서에서 추출하고, 관계 이름을 맞추고, 같은 대상을 식별한 뒤, 검증을 통과한 결과만 새 그래프 버전에 기록하는 한 경로를 따라간다.
          </p>
          <p>
            미리 말하면 Knowledge Graph 구축은 “LLM에게 triple을 뽑아 달라”는 한 번의 호출로 끝나지 않는다. <strong>추출 → 정규화 → 식별 → 검증 → 근거가 남는 기록</strong>을 갈라 두어야 어디서 잘못됐는지 되짚을 수 있다. 그림의 ID와 버전은 설명용 가정이며 특정 제품의 측정값이 아니다.
          </p>
        </div>
        <ContentBoundary article="knowledge-graph-construction" />
      </section>

      <section id="extraction" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표현과 관계 후보를 원문 위치에 묶기
        </h2>
        <ShortExplainer spec={EXTRACT_SPEC} />
        <div className="overflow-x-auto border-y border-border">
          <table className="w-full min-w-[42rem] text-left text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-3">원문</th>
                <th className="px-3 py-3">mention</th>
                <th className="px-3 py-3">raw relation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-3 py-3 font-mono text-xs">d-17</td>
                <td className="px-3 py-3">m-01 민준 김 · m-02 A-17</td>
                <td className="px-3 py-3 font-mono text-xs">m-01 ─사용한다→ m-02</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-mono text-xs">d-22</td>
                <td className="px-3 py-3">m-03 M. Kim · m-04 모바일 앱 · m-05 E401</td>
                <td className="px-3 py-3 font-mono text-xs">m-03 ─보고했다→ m-05 · m-05 ─발생 위치→ m-04</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-mono text-xs">d-31</td>
                <td className="px-3 py-3">m-06 그 사용자 · m-07 tenant-a</td>
                <td className="px-3 py-3 font-mono text-xs">m-06 ─속한다→ m-07</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Entity extraction</strong>은 문장에서 대상을 가리키는 범위를 찾아 mention ID를 붙인다. m-01과 m-03이 같은 사람인지는 아직 판단하지 않는다. 표면형, 유형, source_id와 원문 범위를 함께 남겨야 뒤의 식별 판정을 다시 검사할 수 있다.
          </p>
        </div>

        <div id="relation-extraction-task" className="scroll-mt-24">
          <TermBreakdown
            title="따로 푸는 두 과제: mention 추출과 relation 추출"
            description="무엇이 등장했는지 먼저 찾고, 어떤 관계인지는 따로 판정한다."
            items={[
              {
                term: "Mention",
                description: "원문에서 대상을 가리키는 글자 범위, 곧 발생 한 건.",
                example: "d-22의 ‘M. Kim’은 m-03이라는 mention 하나다.",
                boundary: "같은 대상을 가리키는 다른 표기와는 아직 합치지 않는다.",
              },
              {
                term: "Entity",
                description: "여러 mention이 가리킬 수 있는 정규화된 실제 대상.",
                example: "m-01·m-03·m-06을 합친 U-42다.",
                boundary: "식별 근거가 모자라면 mention을 별도 후보로 남긴다.",
              },
              {
                term: "Relation",
                description: "문장이 두 대상 사이에 주장하는 방향 있는 연결.",
                example: "U-42 ─reported→ E401이다.",
                boundary: "source_id가 없으면 어느 문장의 주장인지 검증하기 어렵다.",
              },
            ]}
          />
        </div>
      </section>

      <section id="schema-guided-extraction" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          자유로운 표현을 검색할 수 있는 관계 이름으로
        </h2>
        <ShortExplainer spec={SCHEMA_SPEC} />
        <div className="grid gap-px bg-border p-px md:grid-cols-3">
          {[
            ["원문 표현", "사용한다 · 보고했다 · 발생 위치 · 속한다"],
            ["관계 이름", "usesAccount · reported · occursIn · memberOf"],
            ["보존할 근거", "source_id · 원문 범위 · extractor version"],
          ].map(([label, value]) => (
            <div key={label} className="bg-background p-4">
              <p className="text-[11px] font-bold text-primary">{label}</p>
              <p className="mt-2 break-keep text-sm font-bold leading-6">{value}</p>
            </div>
          ))}
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            relation type을 미리 정해 출력하게 하면 애플리케이션이 예측 가능한 이름으로 질의할 수 있지만, 목록에 없는 관계를 놓치거나 비슷한 이름에 억지로 맞출 수 있다. Open Information Extraction은 목록 없이 문장 표현을 넓게 뽑는 대신 같은 뜻이 여러 이름으로 갈라질 수 있다.
          </p>
          <p>
            EDC는 이 두 경계를 <strong>Extract → Define → Canonicalize</strong>로 나눠 다룬다. target schema가 있으면 그 이름에 맞추고, 없으면 추출한 relation의 정의를 써서 가까운 표현끼리 묶는다. EMNLP 2024 논문의 제안일 뿐, 모든 언어와 도메인에서 저절로 정확해진다는 뜻은 아니다.
          </p>
        </div>
        <ProgressiveDetail
          title="Open IE와 EDC가 실제로 확인한 범위"
          preview="TextRunner와 EDC는 시점과 조건이 다른 연구다. 보고된 수치를 지금 시스템의 성능으로 옮겨 쓰지 않는다."
        >
          <p>
            Banko 등의 TextRunner는 2007년 영어 웹 문서에서 목록 없는 이항 관계를 한 번의 순회로 뽑고 웹의 반복으로 신뢰도를 평가했다. 논문의 9백만 문서와 표본 정밀도는 저자 실험에 귀속된다.
          </p>
          <p>
            EDC는 LLM으로 relation 설명을 만든 뒤 schema element retriever로 후보를 줄이고, 다시 LLM으로 canonicalization을 확인한다. target alignment와 self-canonicalization을 모두 다루지만, 모델·프롬프트·schema 크기에 따른 비용과 오류는 대상 데이터에서 다시 재야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="dedup" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          후보 줄이기와 같은 대상 판정은 별개
        </h2>
        <EntityResolutionFunnelViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            mention 7개를 모두 둘씩 비교하면 21쌍이다. 유형이 Person인 m-01, m-03, m-06만 같은 block에 넣으면 비교 대상은 3쌍으로 준다. 여기서 85.7%는 <strong>비교량 감소율</strong>이지 식별 정확도가 아니다.
          </p>
          <p>
            다음 matching 단계에서는 안정 ID, 별칭 사전, 문서의 coreference, 문자열 규칙, 임베딩, 학습된 분류기, 사람 검토를 조합할 수 있다. 이 사례는 stable_key와 coreference가 있다고 가정한다. cosine threshold 하나를 Entity Resolution의 보편 절차로 쓰지는 않는다.
          </p>
          <p>
            판정한 쌍을 이어 cluster를 만들고 cluster마다 U-42 같은 canonical entity로 바꾸는 단계가 clustering과 fusion이다. alias와 출처를 남겨 두어야 잘못 합친 node를 찾아 다시 나눌 수 있다.
          </p>
        </div>
      </section>

      <section id="property-graph" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          대상과 관계와 근거가 함께 남는 최종 그래프
        </h2>
        <ShortExplainer spec={EDGE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Property graph는 entity를 node로, 방향과 유형이 있는 연결을 relationship로 표현한다. Neo4j 공식 개념 문서처럼 둘 다 property를 가질 수 있다. 아래 코드는 사례의 네 edge 중 reported 하나를 멱등하게 기록하는 설명용 의사 코드다.
          </p>
        </div>
        <pre className="overflow-x-auto border-y border-border bg-muted/20 p-4 text-xs leading-6"><code>{`// 같은 canonical ID면 기존 Person node를 재사용한다.
MERGE (u:Person {entity_id: "U-42"})

// 오류 node도 안정 ID를 기준으로 한 번만 만든다.
MERGE (e:Error {code: "E401"})

// source_id를 포함한 edge_key로 재시도 중복을 막는다.
MERGE (u)-[r:REPORTED {edge_key: "d-22:m-03:reported:m-05"}]->(e)

// 어느 원문과 추출기에서 나온 판정인지 보존한다.
SET r.source_id = "d-22",
    r.extractor_version = "extractor-v7"`}</code></pre>

        <div id="rdf-ontology" className="scroll-mt-24">
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>RDF가 같은 사실을 적는 방법: triple의 집합</h3>
            <p>
              RDF의 기본 문장은 subject, predicate, object로 된 triple이다. 관계에 원문과 시점을 붙이려면 그 주장 자체를 가리킬 대상이 필요하다. RDF 1.2 초안은 다른 triple의 object 자리에 triple term을 넣고 reifier로 그 주장을 가리킨다. 저장소를 고를 때는 RDF 버전과 이 표현의 지원 여부를 함께 확인한다.
            </p>
            <p>
              어느 표현 모델이든 같은 대상인지 판정하고 관계의 출처를 남겨야 한다. 뒤의 검증 단계는 저장 형식과 함께 애플리케이션의 규칙도 검사한다. RDF 1.2의 근거는 2026년 11월 16일 Candidate Recommendation Draft이며, 여기서 설명하는 것은 그 초안의 표현 범위다.
            </p>
            <p>
              같은 예에서 reported 관계의 출발점은 Person, 도착점은 Error라고 선언할 수 있다. RDFS·OWL의 domain과 range 선언을 적용하면 유형이 빠진 U-42와 E401의 유형이 추론된다. 온톨로지는 이렇게 클래스와 관계의 의미, 추론 조건을 담는다. 다른 공리와 충돌하면 논리적 불일치가 생길 수도 있다.
            </p>
            <p>
              원문 ID가 빈 기록을 반려하려면 입력 데이터의 필수값 규칙이 필요하다. RDF 그래프에서는 SHACL의 minCount 같은 조건으로 검사해, reported 주장의 source_id가 0개면 최소 1개를 요구하는 검사에서 실패한다. 사실을 더 추론하는 일과 누락을 찾는 일은 판정 기준이 각각 다르다.
            </p>
          </div>
        </div>
      </section>

      <section id="validation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          검증을 통과하기 전에는 공개 그래프를 그대로 두기
        </h2>
        <VersionSwitchViz />
        <div className="grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["유형", "Person ─reported→ Error인가"],
            ["근거", "모든 edge에 source_id가 있는가"],
            ["중복", "edge_key가 실행마다 같은가"],
            ["격리", "실패 항목이 공개 버전에 섞이지 않는가"],
          ].map(([label, question]) => (
            <div key={label} className="bg-background p-4">
              <p className="text-xs font-bold text-primary">{label}</p>
              <p className="mt-2 break-keep text-sm leading-6 text-muted-foreground">{question}</p>
            </div>
          ))}
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            추출 결과는 staging에 쓰고 schema 제약, 필수 provenance, 중복 키를 검사한다. 같은 입력을 다시 처리해도 node와 edge 수가 늘지 않는지 확인한다. 검증이 끝난 버전만 조회 경로가 보게 바꾸면 실패한 배치가 서비스 그래프에 섞이는 범위가 줄어든다.
          </p>
          <p>
            kg-v42를 두었다가 kg-v43으로 넘기는 방식은 이해를 돕는 안전한 패턴일 뿐, 모든 graph DB가 알아서 해 주는 기능은 아니다. 실제로는 transaction, 별도 database, snapshot, alias, 애플리케이션의 version pointer 가운데 무엇이 원자적 전환을 보장하는지 확인해야 한다.
          </p>
        </div>
      </section>

      <section id="pipeline" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          검사할 수 있는 상태 여섯 개로 이어지는 전체 과정
        </h2>
        <ShortExplainer spec={STATES_SPEC} />
        <AlgorithmBlock
          title="d-17·d-22·d-31을 kg-v43으로 반영하는 절차"
          input={[
            "source_id를 가진 원문 3건",
            "relation type과 유형 제약",
            "현재 공개 버전 kg-v42",
          ]}
          steps={[
            {
              code: "documents = read_sources([d17, d22, d31])",
              note: "원문과 source_id를 먼저 읽고, 공개 그래프에는 아직 쓰지 않는다.",
            },
            {
              code: "mentions, raw_edges = extract(documents)",
              note: "mention 7개와 raw relation 4개를 원문 범위와 함께 뽑는다.",
            },
            {
              code: "typed_edges = canonicalize(raw_edges, relation_schema)",
              note: "자유로운 관계 표현을 네 relation type으로 맞추되 원문 표현은 남긴다.",
            },
            {
              code: "entities = resolve(mentions, blocking, evidence)",
              note: "같은 유형의 후보만 비교해, 판정 근거가 이어진 세 Person mention을 U-42로 묶는다.",
            },
            {
              code: "validated = validate(entities, typed_edges, provenance)",
              note: "유형, source_id, 멱등 edge_key를 검사하고 실패 항목은 staging에 남긴다.",
            },
            {
              code: "publish(version=kg_v43, items=validated)",
              note: "검증된 node 5개와 edge 4개만 새 버전에 기록하고 조회 포인터를 옮긴다.",
            },
          ]}
          output="kg-v43 · node 5개 · edge 4개 · source 3건 (설명용 가정)"
        />
      </section>

      <section id="graph-traversal" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          여기서 만든 그래프가 다음 검색의 입력
        </h2>
        <MultiHopPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            이제 “tenant-a 사용자가 모바일 앱에서 보고한 오류”처럼 문서 하나에 그대로 적히지 않은 답을 U-42 → tenant-a와 U-42 → E401 → 모바일 앱의 연결로 찾을 수 있다. 어떤 경로를 먼저 탐색하고 여러 hop의 근거를 어떻게 답변 문맥으로 바꾸며 community summary를 언제 쓰는지는 구축이 아니라 retrieval의 몫이다.
          </p>
          <p>
            그 이야기는 <Link to="/cs/ai/graphrag-community-and-multihop-search"> GraphRAG와 multi-hop 검색 </Link>에서 이어진다. 구축 오류와 검색 전략을 섞지 않아야 edge가 잘못됐는지 traversal이 잘못됐는지 구분할 수 있다.
          </p>
        </div>
      </section>

      <section id="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">세 질문으로 흐름 되짚기</h2>
        <ShortExplainer spec={REVIEW_SPEC} />
        <ol className="space-y-4">
          {[
            ["왜 m-01·m-03·m-06을 추출 직후에 바로 합치면 안 될까?", "식별 근거를 검사하고 잘못된 병합을 되돌릴 provenance가 필요하기 때문이다. (답: 식별 절)"],
            ["21쌍을 3쌍으로 줄인 85.7%는 무엇의 수치일까?", "Entity Resolution의 정확도가 아니라, 이 사례에서 blocking으로 줄인 비교량이다. (답: 식별 절)"],
            ["kg-v43을 만들었다면 multi-hop 답변까지 완성된 것일까?", "아니다. 여기까지는 검증된 graph를 만드는 일이고, 탐색·순위·문맥화는 다음 retrieval 글에서 다룬다. (답: 반환 절)"],
          ].map(([question, answer], index) => (
            <li key={question} className="border-l-2 border-primary/50 pl-4">
              <p className="text-xs font-bold text-primary">질문 {index + 1}</p>
              <p className="mt-1 font-bold leading-7">{question}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{answer}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">정의와 방법마다 다른 근거 범위</h2>
        <ShortExplainer spec={KGSRC_SPEC} />
        <div id="source-neo4j-property-graph" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Neo4j · Graph Database Concepts"
            citeKey={1}
            href="https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/"
          >
            Property graph의 node, 방향과 유형을 가진 relationship, 양쪽의 property 정의를 확인한다. Neo4j 공식 제품 문서의 개념 정의일 뿐, 모든 구현의 저장 방식이나 성능이 같다는 근거는 아니다.
          </CitationBlock>
        </div>
        <div id="source-kg-construction-survey" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Information 2024 · A Survey on Knowledge Graph Construction"
            citeKey={2}
            href="https://www.mdpi.com/2078-2489/15/8/509"
          >
            Entity Resolution을 blocking, matching/linking, clustering, 이후의 fusion으로 나누고 metadata와 provenance의 필요성을 정리한 조사 논문이다. 개별 matcher가 우리 데이터에서 낼 정확도는 보장하지 않는다.
          </CitationBlock>
        </div>
        <div id="paper-openie-banko2007" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Banko et al. · Open Information Extraction from the Web (IJCAI 2007)"
            citeKey={3}
            href="https://www.ijcai.org/Proceedings/07/Papers/429.pdf"
          >
            미리 정한 relation 목록 없이 영어 웹 문서에서 이항 관계를 뽑는 TextRunner를 제안한다. 문서 수와 정밀도는 당시 저자 실험 범위다.
          </CitationBlock>
        </div>
        <div id="paper-edc-schema-canonicalization" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Zhang et al. · Extract, Define, Canonicalize (EMNLP 2024)"
            citeKey={4}
            href="https://aclanthology.org/2024.emnlp-main.548/"
          >
            Open IE 결과에 자연어 정의를 붙이고 target schema나 스스로 만든 canonical schema에 맞추는 EDC 절차를 제안한다. 벤치마크 결과를 다른 도메인의 실제 정확도로 옮겨 쓰지 않는다.
          </CitationBlock>
        </div>
        <div id="source-rdf-12" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="W3C · RDF 1.2 Concepts and Abstract Data Model (Candidate Recommendation Draft, 2026-11-16)"
            citeKey={5}
            href="https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261116/"
          >
            RDF triple과 RDF 1.2의 triple term·reifier 개념을 확인한다. Candidate Recommendation 단계이므로 실제 저장소의 지원 여부와 문법은 따로 검증해야 한다.
          </CitationBlock>
        </div>
        <div id="source-ontology-validation" className="not-prose my-8 scroll-mt-24">
          <CitationBlock source="W3C · OWL 2 Primer와 SHACL" citeKey={6} href="https://www.w3.org/TR/owl2-primer/#Domain_and_Range_Restrictions">
            OWL Primer의 domain·range 예제는 관계에서 유형을 추론하는 의미를 설명한다. 필수값 누락 검사는 <a href="https://www.w3.org/TR/shacl/#MinCountConstraintComponent">SHACL의 최소 개수 조건</a>에서 볼 수 있다. 검증 결과와 논리적 추론 결과를 따로 보관해야 입력 오류를 되짚기 쉽다.
          </CitationBlock>
        </div>
      </section>

      <KnowledgeGraphConstructionReturn />
    </div>
  );
}
