import Opening from "./dc-site-tier-telecom-entry/Opening";
import Mechanism from "./dc-site-tier-telecom-entry/Mechanism";
import Field from "./dc-site-tier-telecom-entry/Field";
import Limits from "./dc-site-tier-telecom-entry/Limits";

/**
 * 터를 고르고 등급을 정한다: 입지, Tier, 통신 인입
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 4-C 1번·4번, 4-B 3.6. 원문은 2026-12-25에 다시 열어 확인했다.
 *       열어서 확인한 것: Uptime Institute Tier 설명 페이지, TIA-942-C 개정 해설(Cabling Installation & Maintenance, 2024-05 발행 언급),
 *       TIA-942 초판 해설 기사(2004), 새만금개발청 해저광케이블 육양국 투자협약 보도자료(2026-07-08), 한 전문가 칼럼(2026-11-05, 지디넷코리아).
 * 공유 숫자(가정은 모두 "설명용"):
 *   - 전기 일정(dc-grid-impact-assessment-korea 3절 달력): 100MW 센터는 공급 요청이 사용 예정일 T의 36개월 전, 착공이 T − 27개월(인허가 3개월·공사 24개월·시운전 3개월은 가정). 요청이 착공보다 9개월 앞선다.
 *   - IT 부하 1,000kW, UPS 모듈 250kW(가정): N = 4대(1,000kW), N+1 = 5대(설치 1,250kW, 125%), 2N = 8대(2,000kW, 200%), 2(N+1) = 10대(2,500kW, 250%).
 *     2N은 평소 한쪽이 500kW(50%)를 지고, 한쪽을 정비하는 동안 남은 쪽은 100%에 닿는다.
 *   - 모듈 하나의 가용도 99%(가정, 서로 독립, 모듈만 센다): N 0.9606, N+1 0.99902, 2N 0.99845.
 *   - 통신 경로 하나의 가용도 99.9%(가정): 연 525.6분 중단. 독립 두 경로면 동시 중단 확률 10⁻⁶ = 연 약 0.53분, 같은 관로면 525.6분 그대로.
 *   - 육양국: 부산 6·거제 1·태안 1(한 칼럼 기준, 2026-11-05). 새만금 AUG East 육양국은 2026-07-08 투자협약, 착공 2027-01 예정, 개통 목표 2029년 하반기(계획).
 */
export default function DcSiteTierTelecomEntryArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
