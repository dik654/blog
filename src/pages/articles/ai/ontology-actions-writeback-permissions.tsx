import Opening from "./ontology-actions-writeback-permissions/Opening";
import Routes from "./ontology-actions-writeback-permissions/Routes";
import Permissions from "./ontology-actions-writeback-permissions/Permissions";

/**
 * 읽기만 하는 모델은 결정을 바꾸지 못한다: 행위, 원 시스템 되쓰기, 권한 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/writeback.shorts.ts(spec id ontology-writeback-order). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25 확인, 요약 도구): Palantir Foundry 행위 개요·웹훅·권한·행위 로그, 편집이 적용되는 방식, 객체 보안 관리, 설계 안티패턴.
 *   멱등 키는 Stripe API 문서. 제품 이름은 본문에서 "한 제품"으로만 부른다. 행위 되돌리기 문서는 열지 못했다.
 * 공유 숫자(모두 설명용 가정, 예제 회사 다온부품유통, .ops-logs/l_example_names.md): SO-1042/2 15일 지연, 마루씰 7일 18,500원(현재 청솔정밀 15,000원),
 *   수량 40 → 추가 비용 140,000원, 구매 요청 REQ-0001, 멱등 키 SO-1042/2|PO-7731|S-311, 약속 납기 01-15 → 편집 01-22, 승인 한도 100,000원(설명용 규칙).
 * 실행 확인: 가짜 구매 시스템·온톨로지 파이썬 시뮬레이션(실패 순서 3가지)과 SQLite 대사 질의. 행위 의사 표기는 실행하지 않음.
 */
export default function OntologyActionsWritebackPermissionsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Routes />
      <Permissions />
    </div>
  );
}
