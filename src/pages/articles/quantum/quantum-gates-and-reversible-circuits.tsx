import Opening from "./quantum-gates-and-reversible-circuits/Opening";
import Reversible from "./quantum-gates-and-reversible-circuits/Reversible";
import Kickback from "./quantum-gates-and-reversible-circuits/Kickback";
import Limits from "./quantum-gates-and-reversible-circuits/Limits";

/**
 * 게이트와 회로: 되돌릴 수 있는 계산 (양자 원리 3편)
 *
 * 선행(대기): Q1 qubit-amplitude-phase-measurement, Q2 entanglement-no-cloning-teleportation (링크만, 개념 id는 병합 뒤 연결).
 * 장면 데이터: ./quantum-gates-and-reversible-circuits/viz/uncompute.shorts.ts, kickback.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 공유 숫자(모두 설명용 가정, 손계산):
 *   - H(0.6, 0.8) = (0.99, −0.14), 길이 0.98 + 0.02 = 1. 한 칸을 지우는 행렬은 길이 0.36.
 *   - 벨 상태: (1,0,0,0) → H → (0.71,0,0.71,0) → CNOT → (0.71,0,0,0.71).
 *   - 연결성: 한 줄 배치에서 거리 4이면 SWAP 3번 × CNOT 3개 + 목적 1개 = 10개.
 *   - a·b·c 가역 회로: Toffoli 3개(계산·사용·역계산), 보조 1개. n입력은 2(n−2)+1, n=8이면 13.
 *   - 쓰레기를 남기면 H 두 번 뒤 첫 큐비트가 0일 확률 0.5(칸 0.5, 0.5, 0.5, −0.5).
 *   - 위상 되차기: 입력 (0.71,0.71)·보조 (0.71,−0.71)에 CNOT → 입력 (0.71,−0.71).
 *   - T 각도 45도(Z 180, S 90). Toffoli = T 7개(교과서, 원문 미확인) → n=8 AND는 13 × 7 = 91.
 * 확인한 값(2026-12-24): Clifford+T의 z회전 근사 T 수 ≈ 3·log₂(1/ε) (arXiv 1403.2975 초록).
 */
export default function QuantumGatesAndReversibleCircuitsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Reversible />
      <Kickback />
      <Limits />
    </div>
  );
}
