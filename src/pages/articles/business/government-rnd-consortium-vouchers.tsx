import Opening from "./government-rnd-consortium-vouchers/Opening";
import Mechanism from "./government-rnd-consortium-vouchers/Mechanism";
import Field from "./government-rnd-consortium-vouchers/Field";
import Limits from "./government-rnd-consortium-vouchers/Limits";

/**
 * 국책과제 연구비는 언제 얼마나 돌려줄까?
 *
 * 근거: docs/company-operations-research-2026-12-12/02-revenue-contracts-public.md 5절(정부 R&D)·6절(바우처)과
 *       그 노트 끝의 "확인 결과" 절. 부담 비율 표(시행령 별표 1)는 2차 요약이라 본문에서 그렇게 밝힌다.
 * 공유 숫자(모두 가정): 한 연차 과제 총 6억 원.
 *   주관 A(중소기업) 4억 원 = 정부 3억 원 + 기관부담 1억 원(현금 1,000만 원 이상, 현물 9,000만 원), A 예산 안에서 위탁 C 3,000만 원.
 *   공동 B(중견기업) 2억 원 = 정부 1.4억 원 + 기관부담 6,000만 원(현금 780만 원 이상, 현물 5,220만 원). 정부 합계 4.4억 원.
 *   A 연차 끝: 직접비 잔액 1,200만 원 + 간접비 잔액 300만 원 + 증빙 부실 회의비 200만 원 → 회수 1,700만 원.
 *   A 성과 매출 20억 원·기술기여도 30% → 기술료 한 해 1,500만 원, 상한 3,000만 원(2년에 닿음).
 *   A가 공급기업인 클라우드 바우처 한 건 6,000만 원 → 정부 4,500만 원, 수요기업 1,200만 원, A 300만 원 → A 회수 5,700만 원.
 */
export default function GovernmentRndConsortiumVouchersArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
