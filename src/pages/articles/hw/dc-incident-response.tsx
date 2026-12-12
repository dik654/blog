import Opening from "./dc-incident-response/Opening";
import Mechanism from "./dc-incident-response/Mechanism";
import Field from "./dc-incident-response/Field";
import Limits from "./dc-incident-response/Limits";

/**
 * 데이터센터 장애 대응: 사람이 순서를 지키게 만드는 법
 *
 * 근거: docs/datacenter-operations-research-2026-12-11/03-incident-response-ops.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [1]~[80]과 "확인 결과" 절)
 * 공유 숫자: 2025년 국정자원 배터리 이설 작업. 랙 8개, 확인 칸 18개(시작 조건 1 + 끊기 9 + 절연 8, 칸 나누기는 해석),
 *           채워진 칸 2개, 살아 있던 랙 7개, 두 사람 서명 36개(해석), SOC 약 80%(지침 30% 이하), 5번 랙 발화.
 *           20:16 발화 → 23:13 첫 주수(2시간 57분), 영향 709개 · DR 갖춤 54개(7.6%) · DR로 복구 7개(약 1%),
 *           1등급 평균 10.8일 vs 목표 3시간, 전체 복구 95일. 판교 2022: 15:19 발화 → 15:33 첫 신고(14분).
 */
export default function DcIncidentResponseArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
