import Opening from "./policy-finance-runway/Opening";
import Mechanism from "./policy-finance-runway/Mechanism";
import Field from "./policy-finance-runway/Field";
import Limits from "./policy-finance-runway/Limits";

/**
 * 투자사 펀드와 정책자금이 회사의 런웨이를 바꾸는 방식
 *
 * 근거: docs/company-operations-research-2026-12-12/01-capital-equity-funding.md 6절(모태펀드 GP/LP, 관리보수·성과보수,
 *       창업기획자), 7절(보증·중진공 정책자금 2026 변경공고·벤처기업 확인), 8절(엑시트), 9절(런웨이·다운라운드)과
 *       노트 끝의 "확인 결과" 절.
 * 공유 숫자(모두 가정): 현금 30억 원, 월 지출 2.5억 원, 월 회수 0.5억 원 → 순유출 2억 원, 런웨이 15개월
 *           (채용 0.2억 원 → 약 13.6개월), 12개월 경험칙 → 3개월 뒤 다음 투자 시작.
 *           시리즈 A 20억 원을 낸 결성 500억 원 창업초기 펀드: 모태 300억 원(60%), GP 5억 원(1%), 관리보수 2.3% → 연 11.5억 원,
 *           3년 34.5억 원, 4년째 9억 원, 회수 900억 원·단순 기준선 750억 원 → 성과보수 30억 원, 존속 8년 중 3년째 투자 → 5년 남음.
 *           9개월 뒤 현금 12억 원·6개월 → 보증 대출 10억 원(4.5%+1%) 약 10.8개월 / 비용 절감 8개월 /
 *           다운라운드 15억 원·5,000원 → 300,000주, 시리즈 A 250,000주 → 400,000주, 창업팀 85.7% → 73.2% → 약 68.2%, 13.5개월.
 *           언아웃 매각가 200억 원 중 160억 원 선지급, 40억 원 실적 연동.
 */
export default function PolicyFinanceRunwayArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
