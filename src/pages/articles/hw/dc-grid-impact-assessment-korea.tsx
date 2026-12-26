import Opening from "./dc-grid-impact-assessment-korea/Opening";
import Mechanism from "./dc-grid-impact-assessment-korea/Mechanism";
import Field from "./dc-grid-impact-assessment-korea/Field";
import Limits from "./dc-grid-impact-assessment-korea/Limits";

/**
 * 10MW 이상이면 받는 심사: 전력계통영향평가와 전기를 받는 일정 (hw-dc-build)
 *
 * 기준일 2026-12-25. 조문은 모두 국가법령정보센터 원문을 열어 확인했다(법 제23~30조, 시행령 제24~30조, 고시 제2026-284호, 전기사업법 제14조,
 * 시행령 제5조의5, 인공지능 데이터센터 특별법 제18·19조, 전력망 특별법 제2·3조). 고시 제정일은 서지(11.15)와 고시문(11.16)이 달라 "2026년 11월"로만 쓴다.
 * 전기사업법 열람본은 2027-03-16 시행 예정본이라 "제14조"까지만 쓴다.
 * 쇼츠: ./dc-grid-impact-assessment-korea/viz/grid.shorts.ts (dc-grid-assessment 7장면, dc-grid-load-rate 5장면), viz/sections.shorts.ts (절 머리 그림 7개). 감사: node scripts/audit-short-explainer.mjs
 * 공유 숫자: 100MW=100,000kW → 사용 3년 전 요청(시행령 제5조의5 제5호 다목). 한전 기술검토 90일, 평가서 제출은 인허가 신청 3개월 전, 통보는 접수 뒤 3개월,
 *   통보서 1년·양도 금지. (가정) 인허가 처리 3개월 + 공사 24개월 + 시운전 3개월 → T−36에 요청이면 여유 0.
 *   (가정) 변압기 2대 × 100MW 환산, 기존 70MW, 신청 40MW → 고장 때 110/100 = 110%, 20MW면 90%, 상한 30MW 미만.
 *   (가정) 신청 수도권 100·비수도권 100, 통과 3·6 → 통과 구성비 33%, 신청 대비 3%·6%.
 *   보도 기준 값: 평촌 90MW 중 45MW, 374건 중 20건(5.3%)·수도권 4건(1.7%), 한전 감사 678/1,001(67.7%), 345kV 이상 평균 10년·지연 283건.
 *   원문 확인 값: 산업부 2023-03 문서 40/601(6.7%)·64/131(48.9%), 산업부 설명자료 2025-08-14 33%(DC 42%), 북당진-신탕정 21년.
 */
export default function DcGridImpactAssessmentKoreaArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
