import Opening from "./entanglement-no-cloning-teleportation/Opening";
import Table from "./entanglement-no-cloning-teleportation/Table";
import Measure from "./entanglement-no-cloning-teleportation/Measure";
import Clone from "./entanglement-no-cloning-teleportation/Clone";
import Teleport from "./entanglement-no-cloning-teleportation/Teleport";
import Limits from "./entanglement-no-cloning-teleportation/Limits";

/**
 * 큐비트 여러 개: 얽힘, 복제 불가, 텔레포테이션 (양자 원리 2편)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./entanglement-no-cloning-teleportation/viz/{table,clone,teleport}.shorts.ts
 *   (id entanglement-table-test, no-cloning-linearity, teleportation-flow).
 * 근거: 양자정보 입문의 표준 내용. 2026-12-24에 IBM Quantum Learning의 텔레포테이션 절차(보정 규칙, 확률 1/4)와
 *   Wikipedia의 복제 불가 증명(내적 보존)을 열어 대조했다. 1차 논문은 열지 못했다.
 * 선행: Q1 qubit-amplitude-phase-measurement(진폭·위상·측정). 다음 글(게이트, 오류 정정)은 대기.
 * 공유 숫자(모두 설명용 가정, 직접 검산):
 *   - 진폭 표: 2ⁿ칸(3개 8, 10개 1,024, 50개 약 1.1×10¹⁵). (0.71,0.71)⊗(1,0) = (0.71,0,0.71,0).
 *   - 판별 ad − bc: (½,½,½,½)=0 쪼개짐, (0.71,0,0,0.71)=½ 얽힘, (½,½,½,−½)=−½ 얽힘. 벨 상태 넷은 ½, −½, −½, ½.
 *   - 벨 상태에서 H⊗H 뒤에도 (00+11)/√2. 같을 확률 100%, 봉투 모형 50%.
 *   - 앨리스가 무엇을 해도 밥의 0 비율 ½. 1,000번이면 500±16(√(1000·¼) ≈ 15.8).
 *   - 복사기 출력 (00+11)/√2와 원하던 네 칸 ½의 겹침 0.71, 일치 확률 0.5.
 *   - 텔레포테이션 (0.6, 0.8), 결과 11 → (−0.8, 0.6) → X → (0.6, −0.8) → Z → (0.6, 0.8). 네 결과 각 ¼, 보정 전 평균 P(0) = 0.5.
 */
export default function EntanglementNoCloningTeleportationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Table />
      <Measure />
      <Clone />
      <Teleport />
      <Limits />
    </div>
  );
}
