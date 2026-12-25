import Opening from "./ontology-four-traditions/Opening";
import Graphs from "./ontology-four-traditions/Graphs";
import Business from "./ontology-four-traditions/Business";

/**
 * "온톨로지"라는 말이 가리키는 네 가지: 트리플, 속성 그래프, 업무 객체, 지표 정의 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/four.shorts.ts(spec id ontology-four-views, triple-merge-is-union). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25 확인, 대부분 요약 도구): W3C RDF 1.1 Concepts·OWL 2 Primer, Neo4j 제약·그래프 타입, Foundry 핵심 개념·편집 적용, Fabric 온톨로지 개요(갱신 2026-10-16), dbt MetricFlow, Dignan(2026-10-11)·Farmer(2024-09-24)의 글.
 * 실행 확인(/tmp/ont_venv): rdflib 7.6.0, pyshacl 0.40.2, kuzu 0.11.3, sqlite 3.45.1. 운영 온톨로지와 지표 정의 표기는 의사 표기라 실행하지 않음. Neo4j·dbt는 실행하지 않음.
 * 공유 숫자(예제 허브와 같음, 가정): SO-1042/2 수량 40·약속 01-15, PO-7731 입고 01-28, 출하 2일 → 15일 지연. 이 글이 더한 가정: 영업 엑셀의 01-30, 할당 20+20 쪼개짐, 대체 발주 PO-7790·7791.
 */
export default function OntologyFourTraditionsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Graphs />
      <Business />
    </div>
  );
}
