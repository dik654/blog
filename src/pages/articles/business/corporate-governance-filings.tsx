import Opening from "./corporate-governance-filings/Opening";
import Mechanism from "./corporate-governance-filings/Mechanism";
import Field from "./corporate-governance-filings/Field";
import Limits from "./corporate-governance-filings/Limits";

/**
 * 투자 한 번에 움직이는 서류 사슬: 정관에서 등기까지
 *
 * 근거: docs/company-operations-research-2026-12-12/03-corporate-tax-people.md 1절(거버넌스)과 2절(회계 연간 흐름),
 *       노트 끝 "확인 결과" 절. 상법·외부감사법 시행령·법인세법 문구는 .ops-logs/aside/pages/corp_*.txt 저장본에서 확인.
 * 공유 숫자(모두 가정): 액면 500원, 창업자 A·B 100,000주씩 200,000주 → 자본금 1억 원, 이사는 대표이사 A 1명.
 *           시리즈 A 20억 원으로 신주 100,000주 → 전체 300,000주, 자본금 1.5억 원(나머지 19.5억 원은 주식발행초과금).
 *           10억 원 선까지는 2,000,000주. 보통결의 총수 1/4 = 75,000주, 특별결의 총수 1/3 = 100,000주,
 *           전원 출석 특별결의 2/3 = 200,000주(창업자 합계와 같음). A와 투자자만 출석해 A만 찬성 → 100,000/200,000 = 50%, 부결.
 *           첫 해 결산: GPU 서버 1억 원 5년 정액 → 연 2,000만 원, 개발 인건비 6억 원 중 4억 원 자산화 여부 → 손실 8.2억 원 대 4.2억 원.
 *           다음 해 말: 자산 135억 원, 부채 20억 원, 매출 30억 원, 직원 105명 → 4개 중 2개 → 그다음 해 외부감사 대상.
 *           중임 등기 누락: 3월 28일 결의, 4월 11일 기한, 41일 경과.
 */
export default function CorporateGovernanceFilingsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
