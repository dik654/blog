import Opening from "./dc-ai-build-korea-map/Opening";
import Field from "./dc-ai-build-korea-map/Field";
import Limits from "./dc-ai-build-korea-map/Limits";

/**
 * 한국에서 AI 데이터센터 짓기: 무엇이 건물 밖에서 정해지나 (큰 그림, 기준일 2026-12-25)
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 1절·4-A·4-B·6절·7절 (출처 주소는 등록 모듈 EVIDENCE)
 * 공유 숫자: 평촌 수전 90MW·계약 45MW(50%), 1.5t 랙(가정) ÷ 0.72m² = 20.4kPa, ÷ 1.44m² = 10.2kPa,
 *           랙 120~135kW(공급자 공개), 100kW·ΔT 10K → 물 약 144L/분(공기 약 3만 m³/h는 ③ 글이 계산),
 *           평가 대상 10MW 이상, 수도권 신청 522건 중 최종 통과 10건(1.9%, 시장 보고서), 특별법 공포 2026-06-09·시행 2027-03-10.
 * 쇼츠: dc-build-gates (7장면, viz/gates.shorts.ts)
 */
export default function DcAiBuildKoreaMapArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Field />
      <Limits />
    </div>
  );
}
