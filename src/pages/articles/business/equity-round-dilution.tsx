import Opening from "./equity-round-dilution/Opening";
import Mechanism from "./equity-round-dilution/Mechanism";
import Field from "./equity-round-dilution/Field";
import Limits from "./equity-round-dilution/Limits";

/**
 * 투자금 20억 원을 받으면 지분표가 어떻게 바뀔까?
 *
 * 근거: docs/company-operations-research-2026-12-12/01-capital-equity-funding.md 1절(투자 단계·프리/포스트머니·희석·옵션 풀),
 *       2절(보통주·RCPS·CB·BW·조건부지분인수계약·조건부지분전환계약·구주), 8.1절의 우선청산 계산, 노트 끝 "확인 결과" 절.
 * 공유 숫자(모두 가정): 창업자 2명 450,000주씩 + 엔젤 100,000주 = 1,000,000주. 프리머니 80억 원, 투자 20억 원
 *   → 주당 8,000원, 신주 250,000주, 포스트 1,250,000주·100억 원, 투자자 20%, 창업자 각 36%, 엔젤 8%.
 *   같은 20억 원으로 구주 250,000주를 사면 회사 현금 0원, 투자자 25%, 창업자 각 32.5%, 엔젤 10%.
 *   조건부지분인수계약 3억 원·상한 40억 원·할인 20% → 4,000원과 6,400원 중 4,000원, 75,000주.
 *   1배 비참가 우선청산 20억 원: 매각 60억 원이면 투자자 20억 원·보통주 주당 4,000원·창업자 각 18억 원,
 *   매각 150억 원이면 전환해 30억 원·창업자 각 54억 원, 갈림점 100억 원.
 *   옵션 풀 포스트 10%를 프리에 넣으면 풀 142,857주, 주당 7,000원, 신주 285,714주, 전체 1,428,571주,
 *   창업자 각 31.5%(합 63%), 엔젤 7%, 실질 프리머니 70억 원. 이후 B 20%·C 15% → 창업자 합 약 42.8%.
 */
export default function EquityRoundDilutionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
