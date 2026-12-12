import Opening from "./dc-power-usage-billing/Opening";
import Mechanism from "./dc-power-usage-billing/Mechanism";
import Field from "./dc-power-usage-billing/Field";
import Limits from "./dc-power-usage-billing/Limits";

/**
 * 데이터센터 전기요금: 어디서 재고 무엇에 돈을 내는가
 *
 * 근거: docs/datacenter-operations-research-2026-12-11/02-power-usage-billing.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [S..]과 "확인 결과" 절, 단가 기준일 2026-12-11)
 * 공유 숫자: H100 8장 서버 10대 방(가정), 서버 평균 8kW → IT 80kW, PUE 1.4 → 112kW, 월 730시간 81,760kWh.
 *           고압A 선택III 연평균 전력량요금 139.2원 + 기후환경 9원 + 연료비조정 5원 = 153.2원/kWh,
 *           기본요금 130kW × 9,810원, 부가세·기금 ×1.127 → 월 약 1,555만 원, 실효 약 190원/kWh.
 *           8월 평일 15시 번인 4시간(가정): 15분 최대 160kW(+30kW), 추가 전력량 약 2만 원 vs 래칫 12개월 약 398만 원,
 *           계약전력 150kW(가정) 초과 10kW(6.7%) → 150% 구간, 첫 달 예고.
 *           GPU 상한 700W→560W(가정): GPU-시간당 0.196kWh, 약 30원, 처리량 −5%면 손익분기 600원.
 */
export default function DcPowerUsageBillingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
