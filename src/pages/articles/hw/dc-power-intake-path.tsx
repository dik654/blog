import Opening from "./dc-power-intake-path/Opening";
import Mechanism from "./dc-power-intake-path/Mechanism";
import Field from "./dc-power-intake-path/Field";
import Limits from "./dc-power-intake-path/Limits";

/**
 * 데이터센터에 전기가 들어오는 경로: 이 장비 하나가 죽으면 무엇까지 같이 죽는가
 *
 * 근거: docs/datacenter-operations-research-2026-12-11/01-power-intake.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [S..]과 "확인 결과" 절)
 * 공유 숫자: 정격 30A 랙 PDU 두 개(가정), 평소 18A+18A(60%) → 한쪽 상실 시 36A(120%) 차단,
 *           40% 한도 12A+12A → 한쪽 상실 시 24A(80%). 2회선 자동 전환 0.167초 vs 서버 0.004~0.0167초.
 *           정전 3초 판정·8초 전환(운영자 경험담), 배터리 5분=300초·15분=900초(가정), 기동 문제 수리 10~15분.
 */
export default function DcPowerIntakePathArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
