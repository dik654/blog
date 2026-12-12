import Opening from "./investment-terms-stock-options/Opening";
import Mechanism from "./investment-terms-stock-options/Mechanism";
import Field from "./investment-terms-stock-options/Field";
import Limits from "./investment-terms-stock-options/Limits";

/**
 * 투자계약서의 무서운 조항들과 스톡옵션 한 장의 일생
 *
 * 근거: docs/company-operations-research-2026-12-12/01-capital-equity-funding.md 3절(투자계약·주주간계약 조항,
 *       법으로 막힌 것)과 4절(스톡옵션·창업자 베스팅·캡테이블), 노트 끝 "확인 결과" 절.
 * 공유 숫자(모두 가정): 창업자 A·B 각 400,000주, 벤처투자조합 200,000주(20억 원, 주당 10,000원) → 전체 1,000,000주,
 *           창업팀 80%·투자자 20%.
 *           동의 없는 옵션 부여 → 풋옵션 연 15% 복리 2년 26.45억 원(이자 6.45억 원) + 위약벌 10% 2억 원 = 28.45억 원 청구.
 *           다운라운드 8억 원·주당 8,000원·100,000주 → 풀 래칫 250,000주(창업팀 69.6%),
 *           가중평균 전환가 약 9,818원·약 203,704주(창업팀 72.5%), 조정 없음 72.7%.
 *           직원 C 옵션 20,000주·행사가 10,000원 → 2년 뒤 시가 30,000원에 행사, 납입 2억 원, 행사이익 4억 원,
 *           비과세 2억 원·과세 2억 원, 행사 뒤 1,020,000주·직원 C 약 1.96%. 할인 한도 예: 8,000원 할인이면 1인 250,000주.
 *           창업자 B 4년·1년 클리프 베스팅, 18개월에 퇴사 → 150,000주 남김, 250,000주를 액면 100원에 2,500만 원.
 */
export default function InvestmentTermsStockOptionsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
