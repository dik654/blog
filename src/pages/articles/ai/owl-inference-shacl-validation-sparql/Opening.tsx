import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OWL_SHACL_SAME_RULE_SHORT } from "./viz/rule.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { BAD_DOMAIN, DATA_1099, DOMAIN_SHAPE, OWL_MIN, RUN_DOMAIN, RUN_DOMAIN_SHAPE, RUN_MIN, RUN_UNION, SHACL_MIN, TURTLE_SLASH } from "./code";

/** 본문 대응: overview(1절) → triples(2절) → domain(3절). 숫자와 이름은 ../owl-inference-shacl-validation-sparql.tsx 머리 주석의 공유 값. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. &quot;약속 납기는 꼭 있어야 한다&quot;고 적었는데 빈 값이 통과했다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            데이터팀이 주문 라인 규칙을 한 문장으로 정리했다고 합시다. &quot;주문 라인에는 약속 납기가 하나 있다.&quot; 온톨로지라고 하니 OWL로 적었고 추론기를 돌렸더니 오류 없이 끝났는데, 약속 납기가 없는 라인 SO-1099_1은 데이터에 그대로 들어 있었습니다(다온부품유통은 설명하려고 지어낸 유통사입니다).
          </p>
          <p className="leading-7">
            같은 문장을 SHACL로 적어 같은 데이터에 돌리면 SO-1099_1이 위반으로 나옵니다. 말은 같은데 답이 다른 까닭은 두 표준이 빈 칸을 읽는 방식이 정반대라서입니다. OWL은 안 적힌 것을 모르는 것으로 두고, SHACL은 적힌 것만 세어서 판정합니다.
          </p>
          <p className="leading-7">
            예제 허브 글에서는 이 차이의 한 증상, 곧 약속 납기가 빠진 라인이 SPARQL 결과에서 조용히 사라지고 SHACL만 잡는 장면을 이미 봤습니다(<Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 하나로 따라가는 온톨로지</Link>). 여기서는 그 증상이 어디서 오는지, 같은 규칙을 어느 표준에 적어야 하는지를 일반 규칙으로 정리합니다.
          </p>
        </div>
        <pre className={PRE}>{OWL_MIN}</pre>
        <pre className={PRE}>{SHACL_MIN}</pre>
        <pre className={PRE}>{DATA_1099}</pre>
        <pre className={PRE}>{RUN_MIN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            위 조각은 rdflib 7.6.0, owlrl 7.6.2, pyshacl 0.40.2로 실제로 돌려 얻은 결과입니다(접두어 선언은 줄였습니다). owlrl은 OWL 2 RL이라는 규칙 기반 부분 집합을 구현한 도구라서 모든 OWL 추론기의 동작을 대표하지는 않습니다. 다만 W3C 입문서가 OWL에는 어떤 정보가 꼭 적혀 있도록 강제할 방법이 없다고 직접 쓰고 있어(2026-12-25 확인) 결과가 이상한 것은 아닙니다.
          </p>
        </div>
        <ShortExplainer spec={OWL_SHACL_SAME_RULE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 앞 세 장면이 위 실행 결과이고 뒤 세 장면은 3절과 9절의 결과입니다. 여기서 결국 정하려는 것은 업무 규칙 하나하나를 OWL, SHACL, SPARQL, 파이프라인 가운데 어디에 적을지 가르는 판정 표(9절)입니다.
          </p>
        </div>
        <ContentBoundary article="owl-inference-shacl-validation-sparql" />
      </section>

      <section id="triples" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 트리플의 단위는 표의 행이 아니라 칸 하나다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            RDF는 사실 하나를 주어, 술어, 목적어 세 칸으로 적습니다. 주어와 술어는 IRI라는 전역 식별자이고 목적어는 IRI나 값입니다. ERP의 so_line 한 행(주문 SO-1042의 2번 라인, 수량 40, 약속 01-15)은 트리플 세 개로 풀립니다. 형식 선언 하나(주문 라인이다), 수량 하나, 약속 납기 하나입니다.
          </p>
          <p className="leading-7">
            행이 아니라 칸이 단위라서 얻는 것은 합치기가 합집합이라는 점입니다. 영업이 약속 납기를 01-22로 고친 기록을 다른 파일로 만들어 ERP 쪽 파일과 합치면 트리플이 3개와 2개로 합쳐 5개가 되고, SO-1042_2의 promiseDate가 두 값을 갖습니다.
          </p>
        </div>
        <pre className={PRE}>{RUN_UNION}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            충돌이 오류가 아니라 값 둘로 나타난다는 점이 중요합니다. 저장소는 어느 쪽이 맞는지 모르므로 둘 다 갖고, 그래서 &quot;하나만 있어야 한다&quot;는 말은 따로 검사해야 합니다. 앞 절의 SHACL 조각에 maxCount 1이 함께 들어 있는 이유입니다.
          </p>
          <p className="leading-7">
            이름 짓기에도 걸리는 데가 하나 있습니다. 주문 라인 SO-1042/2의 슬래시는 Turtle의 접두어 이름 안에 그대로 쓸 수 없어서, 밑줄로 바꾸거나 이스케이프하거나 전체 IRI로 적어야 합니다(rdflib 7.6.0에서 실행해 세 방식을 모두 확인했습니다).
          </p>
        </div>
        <pre className={PRE}>{TURTLE_SLASH}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            예에서는 SO-1042_2처럼 밑줄로 바꾼 이름을 씁니다. 다만 원천의 키(SO-1042/2)와 IRI 이름이 서로 다른 글자라는 점은 대응표에 남겨 두어야 합니다. 트리플 표기, RDF 1.2의 변화, 속성 그래프와의 차이는 <Link to="/cs/ai/knowledge-graph-construction#rdf-ontology">지식 그래프 구축</Link>이 먼저 다룬 내용이라 여기서는 되풀이하지 않습니다.
          </p>
        </div>
      </section>

      <section id="domain" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. domain과 range는 제약이 아니라 결론을 만든다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            속성 requestsPart에 &quot;주어는 주문 라인이다&quot;라고 domain을 선언하면 틀린 데이터를 막아 줄 것 같습니다. RDF 스키마 규격의 정의는 다릅니다. P rdfs:domain C는 술어가 P인 트리플의 주어가 모두 C의 인스턴스라는 뜻이고, domain이 둘이면 둘 다의 인스턴스입니다(W3C RDF Schema 1.1, 2026-12-25 확인). 검사가 아니라 결론을 내는 선언입니다.
          </p>
        </div>
        <pre className={PRE}>{BAD_DOMAIN}</pre>
        <pre className={PRE}>{RUN_DOMAIN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            순서대로 읽으면 원본에는 SHACL이 통과했고, RDFS 추론을 한 번 거치자 발주 PO-7731이 OrderLine이기도 하다는 결론이 생겼으며, 그 결론에 SHACL을 돌리니 이 &quot;라인&quot;에 약속 납기가 없다는 위반이 나왔습니다. 잡히긴 했어도 원인인 잘못 단 속성이 아니라 증상(납기 없음)으로 잡힌 것입니다.
          </p>
          <p className="leading-7">
            domain을 정말 제약으로 쓰고 싶다면 같은 말을 SHACL로 한 번 더 적습니다. requestsPart를 쓴 모든 주어가 주문 라인이어야 한다는 모양입니다.
          </p>
        </div>
        <pre className={PRE}>{DOMAIN_SHAPE}</pre>
        <pre className={PRE}>{RUN_DOMAIN_SHAPE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이번에는 추론 없이도 원인이 잡히고 메시지도 &quot;값이 OrderLine 클래스가 아니다&quot;로 정확합니다. 그래서 선언은 두 군데에 둡니다. 추론이 필요한 앞단(분류, 빠진 형식 채우기)에는 domain과 range를, 입력 점검에는 SHACL의 sh:class를 씁니다. 두 선언이 어긋나면 그 자체가 모델이 틀렸다는 신호입니다.
          </p>
        </div>
        <DataTable
          caption="같은 선언이 어디서 무엇을 하나 (실행한 도구 기준)"
          head={["선언", "추론기가 하는 일", "SHACL이 하는 일", "틀린 데이터가 들어오면"]}
          mono={false}
          min="44rem"
          rows={[
            ["rdfs:domain OrderLine", "주어를 OrderLine으로 분류", "읽지 않음(추론을 켜면 결과에 영향)", "추론기는 새 분류를 만들고, 오류 없이 지나감"],
            ["sh:class OrderLine (대상: 술어의 주어)", "읽지 않음", "주어가 OrderLine이 아니면 위반", "원본에서 바로 위반"],
            ["owl:minCardinality 1", "읽어도 빈 값에서 결론이 없음", "읽지 않음", "빈 값이 통과"],
            ["sh:minCount 1", "읽지 않음", "값이 0개면 위반", "원본에서 바로 위반"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            SHACL 규격도 추론을 필수로 요구하지 않습니다. 처리기는 추론 체제(entailment regime)를 지원할 수 있지만 지원해야 하는 것은 아니고, 모양 그래프에 sh:entailment가 적혀 있는데 처리기가 지원하지 않으면 실패를 알려야 합니다(W3C SHACL, 2026-12-25 확인). 앞의 실행에서 pyshacl에 추론 옵션을 따로 줬을 때만 결과가 달라진 것도 이 때문입니다.
          </p>
        </div>
      </section>
    </>
  );
}
