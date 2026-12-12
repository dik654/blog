import Opening from "./public-procurement-flow/Opening";
import Mechanism from "./public-procurement-flow/Mechanism";
import Field from "./public-procurement-flow/Field";
import Limits from "./public-procurement-flow/Limits";

/**
 * 공공에 경쟁 없이 파는 길과 법이 정해 둔 규칙
 *
 * 근거: docs/company-operations-research-2026-12-12/02-revenue-contracts-public.md 4절(공공조달)과
 *       2절 2-3(공공계약 지체상금), 노트 끝 "확인 결과" 절. 협상계약 별표 배점과 혁신제품 고시 세부는 [2차]·미대조.
 * 공유 숫자(모두 가정): 직원 25명 소기업 SW 회사의 세 사업
 *   A 추정가격 1,800만 원 → 2,000만 원 이하라 경쟁 없이 계약 가능
 *   B 추정가격 8,000만 원 → 2,000만 원 초과 1억 원 이하, 소기업이라 경쟁 없이 계약 가능
 *   C 예산 5.5억 원 SW 구축 사업, 협상에 의한 계약, 투찰·계약금액 5억 원
 *     기술 배점 90점(가정, 별표 미대조) → 협상적격 하한 76.5점
 *     입찰보증금 5% → 2,500만 원, 계약보증금 10% → 5,000만 원, 하자보수보증금 3%(2~10% 중 가정) → 1,500만 원
 *     용역 지체상금 일 1.25/1,000 → 하루 62.5만 원, 회사 탓 20일 → 1,250만 원,
 *     기록 없는 고객 탓 10일까지 합친 30일 → 1,875만 원, 80일 → 5,000만 원(계약보증금 상당), 240일 → 상한 1.5억 원(30%)
 *     서버 구매 5,000만 원 → 하도급 상한 (5억 − 0.5억) × 50% = 2.25억 원
 *     완료 통지 → 검사 14일 → 청구 → 5일(토·공휴일 제외) 지급
 */
export default function PublicProcurementFlowArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
