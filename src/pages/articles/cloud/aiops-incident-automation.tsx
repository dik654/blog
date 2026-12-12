import Opening from "./aiops-incident-automation/Opening";
import Mechanism from "./aiops-incident-automation/Mechanism";
import Field from "./aiops-incident-automation/Field";
import Limits from "./aiops-incident-automation/Limits";

/**
 * AI가 장애 대응에 들어올 때: 어느 칸을 맡기고 어느 칸을 사람과 코드에 남기는가
 *
 * 근거: docs/devops-operations-research-2026-12-11/06-aiops-incident-automation.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [A..]·[B..]과 "확인 결과" 절, 발표 자막 타임스탬프)
 * 공유 숫자: 하루 에러 알림 20건(공개 평균), 모두 말하면 16건 적중·4건 틀림(80%, 가정),
 *           임계 뒤 12건 발언·11건 적중(약 92%, 가정)·사람 몫 8건,
 *           가설 3개(가정) × 조사자당 10회 + 채택 20회 = 최대 50회, 단일 에이전트 비교 6번 중 0번,
 *           결론까지 중앙값 4분 29초 vs 4분 15초, 평균 15분 27초 → 7분 29초, 최장 140분 → 11분.
 */
export default function AiopsIncidentAutomationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
