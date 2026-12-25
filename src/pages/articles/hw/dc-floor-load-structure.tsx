import Opening from "./dc-floor-load-structure/Opening";
import Mechanism from "./dc-floor-load-structure/Mechanism";
import Field from "./dc-floor-load-structure/Field";
import Limits from "./dc-floor-load-structure/Limits";

/**
 * 바닥은 몇 톤을 받나: 설계 활하중, 이중마루, 1.5톤 랙
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 4-C 2번·8번, 4-E 13(a). 계산식과 물성은 2026-12-25에 다시 계산해 확인했다.
 *       열어서 확인한 원문(2026-12-25): TIA-942 초판 해설 기사(Cabling Installation & Maintenance, 2004-08-01), TIA-942-C 해설 기사(2024-11-21),
 *       ASHRAE TC 9.9 액체 냉각 백서(2021), Supermicro GB200 NVL72 데이터시트, NVIDIA DGX GB200 사용자 가이드, NVIDIA OCP 기여 글, Microsoft Fairwater 소개.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - AI 랙 1,500kg(가정, 공급자 공개 문서에 무게 항목이 없음), 폭 0.6m × 깊이 1.2m = 발자국 0.72m², g = 9.80665m/s², 1kPa = 1kN/m².
 *   - 발자국 기준 1,500 ÷ 0.72 = 2,083kg/m² = 20.4kPa. 분담 면적(앞뒤 통로 각 1.2m를 마주 보는 열과 반씩, 가정) 0.6 × (1.2 + 0.6 + 0.6) = 1.44m² → 1,042kg/m² = 10.2kPa. 통로 3.0m면 1.8m² → 8.2kPa.
 *   - 점하중 1,500 ÷ 4 = 375kg = 3.68kN. 역산 면적 = 14.7kN ÷ 허용 kPa: 12 → 1.23m², 7.2 → 2.04m², 5 → 2.94m²(발자국의 4.1배).
 *   - 기준값(해설 기사 기준, 표준 원문 아님): TIA-942 초판 무렵 150·250lb/ft² = 7.2·12kPa, TIA-942-C 20m² 미만 실 최소 100lb/ft² = 5kPa. 한국 건축 구조 기준의 값은 쓰지 않았다.
 *   - 물 찬 배관: 안지름 50mm 관 100m = 196kg, 폭 3m 통로 100m(300m²) 위에 매달면 평균 0.65kg/m² = 0.0064kPa.
 */
export default function DcFloorLoadStructureArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
