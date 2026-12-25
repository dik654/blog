import Opening from "./ontology-design-from-decisions/Opening";
import Entities from "./ontology-design-from-decisions/Entities";
import Naming from "./ontology-design-from-decisions/Naming";

/**
 * 온톨로지는 개체가 아니라 결정에서 시작한다: 역량 질문에서 개체·관계까지 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/decision.shorts.ts(spec id ontology-decision-first). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25 확인, 요약 도구): Palantir Foundry 설계 모범 사례·안티패턴·설계 검증 문서.
 *   1995 TOVE 역량 질문 논문과 2001 Ontology Development 101은 조사 노트(.ops-logs/ontology-fde-practice-research.md 2.2절)의 확인에 기댐.
 * 공유 숫자(모두 설명용 가정, 예제 회사 다온부품유통, .ops-logs/l_example_names.md): 오늘 2027-01-05, SO-1042/2(약속 01-15, 수량 40), 발주 PO-7731
 *   (청솔정밀, 입고 예정 01-28), 출하까지 2일 → 도착 01-30 → 15일 지연. 마루씰 7일 18,500원 → 01-14 도착, 40 × (18,500 − 15,000) = 140,000원.
 *   명사 14개 중 질문 다섯의 답에 나오는 말 7개(주문 라인·발주·부품·공급사·공급 조건·할당·대체 지시).
 * 실행 확인: SQLite로 표 몇 줄을 올려 Q1~Q4가 위 숫자를 내는 것 확인. RDF·그래프 엔진은 실행하지 않음.
 */
export default function OntologyDesignFromDecisionsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Entities />
      <Naming />
    </div>
  );
}
