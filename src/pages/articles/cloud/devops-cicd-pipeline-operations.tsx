import Opening from "./devops-cicd-pipeline-operations/Opening";
import Mechanism from "./devops-cicd-pipeline-operations/Mechanism";
import Field from "./devops-cicd-pipeline-operations/Field";
import Limits from "./devops-cicd-pipeline-operations/Limits";

/**
 * CI/CD 파이프라인 운영: 내가 바꾸지 않은 것이 어디서 내 결과를 바꾸는가
 *
 * 근거: docs/devops-operations-research-2026-12-11/01-cicd-pipeline-ops.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록과 "확인 결과" 절, 5차 보강 정정)
 * 공유 숫자: 테스트 1,000개 × 흔들림 0.1%(가정) → 빨간불 63.2%, 작업 전체 재시도 40.0%,
 *           실패한 것만 재시도 약 0.1%(20% 진짜 버그의 4%만 남음).
 *           테스트 파일 8·3·3·2·2·2분(가정), 샤드 두 개 → 개수 14분, 정렬 뒤 번갈아 13분, 긴 것부터 10분(하한 10분).
 *           Pinterest 가장 느린 샤드 863초 → 392초. 의존성 새로 받기 90초(가정), 캐시 복원 28초·253초(경험담),
 *           적중률 80%·저장 20초·10회(가정) → 기대 이득 47.6초, 파일 많은 캐시 −132.4초.
 */
export default function DevopsCicdPipelineOperationsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
