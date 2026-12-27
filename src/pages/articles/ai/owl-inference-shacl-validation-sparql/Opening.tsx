import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OWL_SHACL_SAME_RULE_SHORT } from "./viz/rule.shorts";
import { OW_DOMAIN_SHORT, OW_TRIPLES_SHORT } from "./viz/sections.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { BAD_DOMAIN, DATA_1099, DOMAIN_SHAPE, OWL_MIN, RUN_DOMAIN, RUN_DOMAIN_SHAPE, RUN_MIN, RUN_UNION, SHACL_MIN, TURTLE_SLASH } from "./code";

/** 본문 대응: overview(1절) → triples(2절) → domain(3절). 숫자와 이름은 ../owl-inference-shacl-validation-sparql.tsx 머리 주석의 공유 값. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. &quot;약속 납기는 꼭 있어야 한다&quot;고 적었는데 빈 값이 통과했다</h2>
        <ShortExplainer spec={OWL_SHACL_SAME_RULE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            데이터팀이 주문 라인 규칙을 &quot;주문 라인에는 약속 납기가 하나 있다&quot;라는 한 문장으로 정리했다고 해 보자. 온톨로지라기에 OWL로 적고 추론기를 돌렸더니 오류 없이 끝났는데, 약속 납기가 없는 라인 SO-1099_1은 데이터에 그대로 남아 있었다(다온부품유통은 설명하려고 지어낸 유통사다).
          </p>
          <p className="leading-7">
            같은 문장을 SHACL로 적어 같은 데이터에 돌리면 SO-1099_1이 위반으로 나온다. 말은 같은데 답이 갈리는 까닭은 두 표준이 빈 칸을 정반대로 읽기 때문이다. OWL은 안 적힌 것을 모르는 것으로 두고, SHACL은 적힌 것만 세어서 판정한다.
          </p>
          <p className="leading-7">
            예제 허브 글은 이 차이가 낳는 증상 하나를 이미 보여 줬다. 약속 납기가 빠진 라인이 SPARQL 결과에서 조용히 사라지고 SHACL만 잡아내는 장면이다(<Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 하나로 따라가는 온톨로지</Link>). 그렇다면 그 증상은 어디서 올까, 같은 규칙은 어느 표준에 적어야 할까? 여기서 일반 규칙으로 정리한다.
          </p>
        </div>
        <pre className={PRE}>{OWL_MIN}</pre>
        <pre className={PRE}>{SHACL_MIN}</pre>
        <pre className={PRE}>{DATA_1099}</pre>
        <pre className={PRE}>{RUN_MIN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            위 조각은 rdflib 7.6.0, owlrl 7.6.2, pyshacl 0.40.2로 실제로 돌려 얻은 결과다(접두어 선언은 줄였다). owlrl은 OWL 2 RL이라는 규칙 기반 부분 집합을 구현한 도구라서 모든 OWL 추론기의 동작을 대표하지는 않는다. 다만 W3C 입문서가 OWL에는 어떤 정보가 꼭 적혀 있도록 강제할 방법이 없다고 직접 쓰고 있으니(2026-12-25 확인) 이상한 결과는 아니다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            절 첫머리 그림의 앞 세 장면이 이 실행 결과이고, 뒤 세 장면은 3절과 9절에서 나온다. 결국 정하려는 것은 업무 규칙 하나하나를 OWL, SHACL, SPARQL, 파이프라인 가운데 어디에 적을지 가르는 판정 표(9절)다.
          </p>
        </div>
        <ContentBoundary article="owl-inference-shacl-validation-sparql" />
      </section>

      <section id="triples" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 트리플의 단위는 표의 행이 아니라 칸 하나다</h2>
        <ShortExplainer spec={OW_TRIPLES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            RDF는 사실 하나를 주어, 술어, 목적어 세 칸으로 적는데, 주어와 술어는 IRI라는 전역 식별자이고 목적어는 IRI나 값이다. 그래서 ERP의 so_line 한 행(주문 SO-1042의 2번 라인, 수량 40, 약속 01-15)은 트리플 세 개로 풀린다. 주문 라인이라는 형식 선언 하나, 수량 하나, 약속 납기 하나다.
          </p>
          <p className="leading-7">
            행이 아니라 칸이 단위라서 합치기가 곧 합집합이 된다. 영업이 약속 납기를 01-22로 고친 기록을 다른 파일로 만들어 ERP 쪽 파일과 합치면 트리플은 3개와 2개를 더해 5개가 되고, SO-1042_2의 promiseDate는 두 값을 갖는다.
          </p>
        </div>
        <pre className={PRE}>{RUN_UNION}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            눈여겨볼 것은 충돌이 오류가 아니라 값 둘로 나타난다는 점이다. 저장소는 어느 쪽이 맞는지 몰라서 둘 다 갖고 있으니, &quot;하나만 있어야 한다&quot;는 말은 따로 검사해야 한다. 앞 절의 SHACL 조각에 maxCount 1이 함께 들어 있던 까닭이다.
          </p>
          <p className="leading-7">
            이름 짓기에도 걸리는 데가 하나 있다. 주문 라인 SO-1042/2의 슬래시는 Turtle의 접두어 이름 안에 그대로 쓸 수 없어서, 밑줄로 바꾸거나 이스케이프하거나 전체 IRI로 적어야 한다(rdflib 7.6.0에서 실행해 세 방식을 모두 확인했다).
          </p>
        </div>
        <pre className={PRE}>{TURTLE_SLASH}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 예에서는 SO-1042_2처럼 밑줄로 바꾼 이름을 쓰되, 원천의 키(SO-1042/2)와 IRI 이름이 서로 다른 글자라는 사실은 대응표에 남겨 두어야 한다. 트리플 표기, RDF 1.2의 변화, 속성 그래프와의 차이는 <Link to="/cs/ai/knowledge-graph-construction#rdf-ontology">지식 그래프 구축</Link>이 먼저 다뤘으니 되풀이하지 않는다.
          </p>
        </div>
      </section>

      <section id="domain" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. domain과 range는 제약이 아니라 결론을 만든다</h2>
        <ShortExplainer spec={OW_DOMAIN_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            속성 requestsPart에 &quot;주어는 주문 라인이다&quot;라고 domain을 선언해 두면 틀린 데이터를 막아 줄 것처럼 보인다. 그러나 RDF 스키마 규격이 말하는 P rdfs:domain C는 술어가 P인 트리플의 주어가 모두 C의 인스턴스라는 뜻이고, domain이 둘이면 둘 다의 인스턴스다(W3C RDF Schema 1.1, 2026-12-25 확인). 검사가 아니라 결론을 내는 선언인 셈이다.
          </p>
        </div>
        <pre className={PRE}>{BAD_DOMAIN}</pre>
        <pre className={PRE}>{RUN_DOMAIN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            결과를 순서대로 읽어 보자. 원본은 SHACL을 통과했는데 RDFS 추론을 한 번 거치자 발주 PO-7731이 OrderLine이기도 하다는 결론이 생겼고, 거기에 SHACL을 돌리니 이 &quot;라인&quot;에 약속 납기가 없다는 위반이 나왔다. 잡히기는 했지만 원인인 잘못 단 속성이 아니라 납기 없음이라는 증상으로 잡힌 것이다.
          </p>
          <p className="leading-7">
            domain을 정말 제약으로 쓰고 싶다면 requestsPart를 쓴 모든 주어가 주문 라인이어야 한다는 모양을 SHACL로 한 번 더 적어야 한다.
          </p>
        </div>
        <pre className={PRE}>{DOMAIN_SHAPE}</pre>
        <pre className={PRE}>{RUN_DOMAIN_SHAPE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이번에는 추론 없이도 원인이 잡히고, 메시지도 &quot;값이 OrderLine 클래스가 아니다&quot;라고 정확하다. 그러니 선언은 두 군데에 둔다. 분류나 빠진 형식 채우기처럼 추론이 필요한 앞단에는 domain과 range를, 입력 점검에는 SHACL의 sh:class를 쓰면 된다. 두 선언이 어긋나면 그것부터가 모델이 틀렸다는 신호다.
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
            SHACL 규격도 추론을 필수로 요구하지 않는다. 처리기는 추론 체제(entailment regime)를 지원할 수 있을 뿐 지원해야 하는 것은 아니고, 모양 그래프에 sh:entailment가 적혀 있는데 처리기가 지원하지 않으면 실패를 알려야 한다(W3C SHACL, 2026-12-25 확인). 앞의 실행에서 pyshacl에 추론 옵션을 따로 줬을 때만 결과가 달라진 것도 그래서다.
          </p>
        </div>
      </section>
    </>
  );
}
