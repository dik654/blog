import Opening from "./tips-program-flow/Opening";
import Mechanism from "./tips-program-flow/Mechanism";
import Field from "./tips-program-flow/Field";
import Limits from "./tips-program-flow/Limits";

/**
 * TIPS 투자금 2억 원과 연구비 8억 원은 어떻게 다를까?
 *
 * 근거: docs/company-operations-research-2026-12-12/01-capital-equity-funding.md 5절(TIPS 2026 공고)과
 *       02-revenue-contracts-public.md 5절(국가연구개발혁신법 정산·회수·기술료), 각 노트 끝의 "확인 결과" 절.
 * 공유 숫자: 창업자 2명 450,000주씩 900,000주(가정), 프리머니 18억 원·투자 2억 원 → 주당 2,000원, 신주 100,000주,
 *           운영사 10%·창업팀 90%. 정부 8억 원(지분 0%) → 총액 약 10.67억 원, 회사 몫 약 2.67억 원(현금 약 0.27억 원).
 *           같은 8억 원을 프리 20억 원 투자로 받으면 28.6%·창업팀 64.3%. 협약 전 운영사 추가 6억 원 → 30.8% 위반.
 *           정산 잔액 2,000만 원 + 기준 밖 300만 원(가정). 매출 20억 원·기여도 30%(가정) → 기술료 1,500만 원, 상한 8,000만 원.
 */
export default function TipsProgramFlowArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
