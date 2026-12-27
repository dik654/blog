import Opening from "./b2b-contract-to-cash/Opening";
import Mechanism from "./b2b-contract-to-cash/Mechanism";
import Field from "./b2b-contract-to-cash/Field";
import Limits from "./b2b-contract-to-cash/Limits";

/**
 * 검수가 보름 늦어지면 입금은 왜 한 달 밀릴까?
 *
 * 근거: docs/company-operations-research-2026-12-12/02-revenue-contracts-public.md 1절(B2B 파이프라인, 하도급법·전자어음·
 *       부가가치세법), 2절(MSA/SOW·SLA·하자보수·IP·손해배상 한도), 3절(SaaS 매출 인식·지표·채널), 7절(해외 매출)과
 *       노트 끝 "확인 결과" 절.
 * 공유 숫자(모두 가정): 직원 20명 소프트웨어 회사가 대기업에 1억 원(공급가액) 구축 용역을 판다. 고객 지급 규정은
 *           "검수 합격 → 다음 달 말 현금". 작업 완료(수령) 11월 10일, 검수 11월 20일 → 청구서 12월 10일까지 → 입금 12월 31일
 *           1억 1,000만 원. 검수가 12월 5일로 밀리면 입금 1월 31일. 하도급이면 지급기일 상한 1월 9일 → 22일 초과,
 *           지연이자 약 93만 원(연 15.5%). 지연발급 가산세 100만 원(1%).
 *           같은 고객 연 1,200만 원 구독 1월 1일 선청구 → 1월 매출 100만 원·선수금 1,100만 원, 4월 말 해지 시 800만 원 환불(가정 조항).
 *           회사 기초 MRR 5,000만 원·ARR 6억 원, 확장 400만·축소 100만·해지 200만 → NRR 102%.
 *           리셀러 할인 20% → 960만 원. 일본 고객 1,000만 엔, 원천징수 10%(2차), 100엔당 900원 → 9,000만 원 매출, 900만 원 공제 신청.
 */
export default function B2bContractToCashArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
