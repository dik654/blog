import Opening from "./dc-liquid-cooling-building-retrofit/Opening";
import Mechanism from "./dc-liquid-cooling-building-retrofit/Mechanism";
import Field from "./dc-liquid-cooling-building-retrofit/Field";
import Limits from "./dc-liquid-cooling-building-retrofit/Limits";

/**
 * 수냉은 건물에 무엇을 요구하나: 배관, 층고, 그리고 개조가 어려운 이유
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 4-C 7번, 4-E 13(b). 식과 물성은 2026-12-25에 다시 계산해 확인했다.
 *       열어서 확인한 원문(2026-12-25): ASHRAE TC 9.9 액체 냉각 백서(2021, PDF 본문 직접 추출), NIST Chemistry WebBook 물 포화 물성표,
 *       NVIDIA Vera Rubin NVL72 참조 설계(데이터센터 설계), QCT QoolRack 자료, Supermicro GB200 NVL72 데이터시트, NVIDIA DGX GB200 사용자 가이드, TIA-942 초판 해설 기사.
 * 공유 숫자(식 V = Q ÷ (ρ × cp × ΔT)):
 *   - 열 100kW, 온도차 10K(가정). 물은 30°C 포화액 밀도 995.61kg/m³·비열 4.1801kJ/kg·K(NIST), 공기는 20°C·101.325kPa 건조 밀도 1.204kg/m³(이상기체식, ρ = P ÷ RT)·비열 1.006kJ/kg·K.
 *   - 공기 8.26m³/s = 29,700m³/h ≈ 17,500cfm(ΔT 15K이면 19,800m³/h, 20K이면 14,900m³/h). 물 2.40L/s = 144L/분(ΔT 5K이면 288, 15K이면 96, 20K이면 72).
 *   - 부피당 열용량 비 (995.61 × 4.1801) ÷ (1.204 × 1.006) ≈ 3,436배(약 3,400배). 144L/분을 유속 2m/s로 흘리면 안지름 약 39mm. 공기 8.26m³/s를 랙 앞면 1.2m²로 넣으면 면풍속 약 6.9m/s.
 *   - ASHRAE 백서(2021): 최상급 타일 1,900cfm, 100cfm/U 서버면 타일 하나에 19U, 40~50kW 랙은 최대 5,000cfm. 100kW 공기 17,500cfm ÷ 1,900 = 약 9.2장분.
 *   - 수랭 랙의 공기 몫: QCT 사양(공급자) 액체 115kW·공기 17kW·최대 130L/분 → 17 ÷ 132 = 약 13%. 물만으로 115kW를 130L/분에 실으면 ΔT 약 12.8K(물 물성 근사).
 */
export default function DcLiquidCoolingBuildingRetrofitArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
