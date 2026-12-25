import Opening from "./late-order-ontology-walkthrough/Opening";
import Sources from "./late-order-ontology-walkthrough/Sources";
import Actions from "./late-order-ontology-walkthrough/Actions";
import Close from "./late-order-ontology-walkthrough/Close";

/**
 * 납기 지연 주문 하나로 따라가는 온톨로지: 결정에서 화면까지 (4권, 업무 데이터를 개체 모델로 올린다 · 예제 허브)
 *
 * 쇼츠형 설명: viz/today.shorts.ts(late-order-today), model.shorts.ts(late-order-model), keys.shorts.ts(late-order-keys), action.shorts.ts(late-order-action).
 * 예제 데이터의 정본은 ./late-order-ontology-walkthrough/data.ts 한 곳이다. 묶음의 다른 글은 이 값을 따른다.
 * 근거(2026-12-25 확인): W3C SPARQL 1.1·RDF Schema 1.1·SHACL, Neo4j Cypher 설명서(null·시간·제약).
 * 실행 확인(2026-12-25, /tmp/ont_venv): rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, kuzu 0.11.3, sqlite 3.45.1. Neo4j·Jena는 실행하지 않음.
 * 공유 숫자(모두 지어낸 가정): 오늘 2027-01-05, SO-1042/2 약속 2027-01-15·수량 40, PO-7731 입고 2027-01-28, 출하 2일 → 도착 01-30 → 지연 15일.
 *   대체 마루씰 7일·18,500원(현재 청솔정밀 15,000원) → 도착 01-14, 추가 비용 40 × 3,500 = 140,000원. 하루 40분, 주 2~3건 누락.
 */
export default function LateOrderOntologyWalkthroughArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Sources />
      <Actions />
      <Close />
    </div>
  );
}
