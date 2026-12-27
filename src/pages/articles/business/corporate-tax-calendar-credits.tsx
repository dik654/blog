import Opening from "./corporate-tax-calendar-credits/Opening";
import Mechanism from "./corporate-tax-calendar-credits/Mechanism";
import Field from "./corporate-tax-calendar-credits/Field";
import Limits from "./corporate-tax-calendar-credits/Limits";

/**
 * 법인의 1년 세금 달력과 연구소 인정에 따른 공제·감면
 *
 * 근거: docs/company-operations-research-2026-12-12/03-corporate-tax-people.md 3절(세금 달력)·4절(세액공제·감면)·
 *       5절(인사·노무)·6절(인증)·7절(비용 통제)과 노트 끝 "확인 결과" 절. 2026년 법인세율은 같은 노트 2-3의 국세청 안내.
 * 공유 숫자(모두 가정): 2026년 이후 경기도 수도권 비과밀·비인구감소 지역에서 34세 대표가 세운 소프트웨어 법인, 12월 결산,
 *           직원 10명(연구전담요원 3명), 3년 차 매출 40억 원.
 *           월 원천세 400만 원 + 지방소득세 40만 원 = 440만 원, 반기납부면 7월 10일에 2,640만 원.
 *           3년 차 과세표준 5억 원 → 산출세액 8,000만 원(2억×10% + 3억×20%), 법인지방소득세 약 800만 원(4월 30일),
 *           다음 해 8월 중간예납 약 4,000만 원(공제·감면 차감 전 단순화).
 *           연구전담요원 인건비 3억 원 × 25% = 연구·인력개발비 세액공제 7,500만 원. 창업감면 75% = 6,000만 원.
 *           같은 회사가 서울 과밀억제권역·40세 대표였다면 제6조① 0%, 창업 3년 안 벤처 확인이면 50% = 4,000만 원.
 *           벤처 연구개발 유형: 연구개발비 3억 원 ÷ 매출 40억 원 = 7.5%(기준 5천만 원·5%).
 *           운영 절: 기업업무추진비 한도 3,600만 원 + 40억 원의 0.3% 1,200만 원 = 4,800만 원[2차], 증빙 없는 2,000만 원 → 가산세 40만 원.
 */
export default function CorporateTaxCalendarCreditsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
