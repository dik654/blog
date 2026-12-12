import Opening from "./deploy-change-management/Opening";
import Mechanism from "./deploy-change-management/Mechanism";
import Field from "./deploy-change-management/Field";
import Limits from "./deploy-change-management/Limits";

/**
 * 배포와 변경 관리: 장애를 부르는 빠른 길과 되돌리기
 *
 * 근거: docs/devops-operations-research-2026-12-11/02-deploy-change-management.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [n]과 "확인 결과" 절, 00-index.md 4절의 정정 표)
 * 공유 숫자: 분당 요청 10,000건(가정), 평소 오류 0(가정), 전체 오류율 경보선 3%(가정).
 *           5% 카나리 500건 중 20% 실패 100건 → 전체 1%, 카나리만 떼면 20%.
 *           새벽 분당 200건(가정), 1% 단계 분당 2건 → 최소 100건까지 50분.
 *           trace: 1%→10%→50%→100%, 사용자 해시 mod 100. 10% 단계 1,000건 중 200건 실패 → 전체 2%(경보선 아래),
 *           확인 주기 1분(가정) → 되돌리기 전 실패 약 200건. 표 확장 때 40초 집계 조회(가정) → 약 6,667건 정체,
 *           lock_timeout 2초(가정) → 약 333건이 2초 늦고 변경은 포기 후 재시도.
 */
export default function DeployChangeManagementArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
