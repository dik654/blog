import Opening from "./dc-construction-commissioning/Opening";
import Mechanism from "./dc-construction-commissioning/Mechanism";
import Field from "./dc-construction-commissioning/Field";
import Limits from "./dc-construction-commissioning/Limits";

/**
 * 설계에서 가동까지: 공사 순서, 시운전 다섯 단계, 오래 걸리는 부품
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 4-C 5번·11번. 열어서 확인한 원문(2026-12-26): Turner & Townsend 2025-26 지수 보도자료(2025-11-05),
 *       JLL 2026 세계 전망(2026-01-05), Wood Mackenzie 변압기 보도자료(2025-08-14), CBRE 북미 H1 2025 보고서, 시운전 서비스 업체의 다섯 단계 설명(공급자 글), NVIDIA 보도자료(xAI, 앞선 조사).
 * 공유 숫자(모두 설명용 가정, 달력 단위 개월):
 *   - 인허가 0~6, 설계 3~9, 변압기 발주 4개월째·납기 24개월 → 도착 28. 골조 6~16, 설비 설치 12~20. 결선 2 + 시운전 4.
 *   - 기준 일정(변압기 제때): 20 + 4 = 24개월. 납기 지연: 28 + 2 + 4 = 34개월(10개월 늦음). 0개월 발주: 24 + 2 + 4 = 30개월(4개월 단축).
 *   - 건설비 단위: 1달러/W = 100만 달러/MW. 싱가포르 14.5달러/W = 1,450만 달러/MW, 20MW(가정) = 2억 9,000만 달러.
 *   - 미국 AI 프리미엄 7~10%: 12.9 × 1.07 = 13.80, 12.9 × 1.10 = 14.19달러/W(뉴저지를 밑값으로 쓴 설명용 계산).
 *   - JLL shell & core 2026 전망 11.3백만 달러/MW, 임차인 설비 최대 25백만 달러/MW(범위가 다른 두 값, 합 36.3은 산술일 뿐 한 건물의 값이 아님).
 */
export default function DcConstructionCommissioningArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
