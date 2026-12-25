import Opening from "./dc-water-use-cooling/Opening";
import Mechanism from "./dc-water-use-cooling/Mechanism";
import Field from "./dc-water-use-cooling/Field";
import Limits from "./dc-water-use-cooling/Limits";

/**
 * 데이터센터는 물을 얼마나 쓰나: 증발, 농축 배수, 그리고 물을 안 쓰는 설계
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 4-C 3번·10번, 4-E 13(c), 4-B 3.4. 원문은 2026-12-25에 다시 열어 확인했다.
 *       열어서 확인한 것: NIST Chemistry WebBook 물 포화 물성표, 미국 에너지부 FEMP 냉각탑 관리 문서, 마이크로소프트 2024-12-09 발표,
 *       Meta 데이터센터 지속가능성 페이지, 기후에너지환경부 2026-11-10 보도자료.
 * 공유 숫자(가정은 모두 "설명용"):
 *   - 증발 잠열 30°C: 2,555.5 − 125.73 = 2,429.8kJ/kg, 밀도 995.61kg/m³(NIST). 열 1MW를 1시간(3,600,000kJ) 증발로 버리면 1,481.6kg = 약 1,488L.
 *   - 보충수 = 증발 × C ÷ (C − 1), 블로다운 = 증발 ÷ (C − 1). C 2→2,976L, 3→2,232L, 4→1,984L, 6→1,786L, 10→1,653L(열 1MW·1시간당).
 *   - 3 → 6: 보충수 20% 감소(FEMP 문서도 20%), 블로다운은 이 식으로 60%이고 FEMP 문장은 50%라 둘을 나란히 적는다.
 *   - 가정 홀: IT 10MW, 열 전부 증발 냉각탑, C = 4 → 증발 14,881L/시간, 보충수 19,842L/시간, 연중 풀부하 약 173,800m³, WUE 약 1.98L/kWh.
 *     더운 날 연 10%만 증발이면 약 17,400m³, WUE 약 0.2L/kWh.
 */
export default function DcWaterUseCoolingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
