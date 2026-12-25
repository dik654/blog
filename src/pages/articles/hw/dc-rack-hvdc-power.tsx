import Opening from "./dc-rack-hvdc-power/Opening";
import Mechanism from "./dc-rack-hvdc-power/Mechanism";
import Field from "./dc-rack-hvdc-power/Field";
import Limits from "./dc-rack-hvdc-power/Limits";

/**
 * 랙 전력이 1MW로 갈 때: 50V 버스바의 한계와 ±400V·800V 직류
 *
 * 근거: .ops-logs/korea-ai-datacenter-build-research.md 4-C 6번·9번. 열어서 확인한 원문(2026-12-26): NVIDIA 800V 직류 글(2025-05-20), Google ±400V 글(2025 OCP EMEA),
 *       Microsoft Mt Diablo 글(2024-10-15), NVIDIA GB300 전력 평활 글(2025-07-28), NVIDIA DGX GB200 사용자 가이드(하드웨어), OCP Open Rack 사양 목록(제목만), Uptime 2026 설문(앞선 조사에서 PDF 본문을 직접 읽음).
 * 공유 숫자(설명용 가정과 계산):
 *   - 1MW = 1,000,000W. 전류 = 전력 ÷ 전압: 50V 20,000A, 400V 2,500A, 800V 1,250A. 전압 16배 → 전류 16분의 1.
 *   - 모선 저항 0.1mΩ(가정): 발열 = 전류² × 저항. 50V 20,000² × 0.0001 = 40,000W(4%), 800V 1,250² × 0.0001 = 156W(약 0.16kW). 비 256분의 1.
 *   - NVL72 약 120kW(NVIDIA 가이드) ÷ 50V = 2,400A. 전력 선반 8개, 개당 입력 33kW, 출력 50~51V 직류.
 *   - 교류 3상 415V의 선전류(역률 1): 1,000,000 ÷ (1.732 × 415) = 1,391A, 도체 3개 → 4,173A·도체. 800V 직류 1,250A, 도체 2개 → 2,500A·도체. 1 − 2,500 ÷ 4,173 = 40%(역률 0.95면 43%).
 *   - 커패시터 GPU당 65J, NVL72 72개 GPU → 4,680J. 1Hz 전력 출렁임 ±10kW(가정)의 반주기 0.5초 동안 10kW를 메우려면 5,000J.
 */
export default function DcRackHvdcPowerArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
