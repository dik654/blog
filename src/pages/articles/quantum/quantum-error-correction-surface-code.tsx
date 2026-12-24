import Opening from "./quantum-error-correction-surface-code/Opening";
import SurfaceCode from "./quantum-error-correction-surface-code/SurfaceCode";
import Limits from "./quantum-error-correction-surface-code/Limits";

/**
 * 양자 오류 정정: 반복 부호에서 표면 부호까지 (quantum-fault-tolerance)
 *
 * 쇼츠: ./quantum-error-correction-surface-code/viz/syndrome.shorts.ts (spec id qec-syndrome-repetition), distance.shorts.ts (qec-surface-distance)
 * 근거(2026-12-24에 열어 확인): 표면 부호 문턱 아래 실험 2408.13687(초록: Λ=2.14, 거리 7에서 주기당 0.143%, 101큐비트, 2.4배, 주기 1.1 µs, 디코더 63 µs),
 *   RSA-2048 추정서 2505.15917(HTML 본문: 거리 25, 2·(25+1)²=1,352, 10⁻¹⁵, 논리 1,537개, 물리 897,864개, 보관 430개), qLDPC 2308.07915(초록),
 *   이온 색 부호 2610.24077(초록).
 * 공유 숫자: 3큐비트 반복 부호의 틀릴 확률 3p²(p=1% → 0.03%, p=0.1% → 0.0003%). 표면 부호 2d²−1 = 17·49·97.
 *   0.143% ÷ 2.14^k = 10⁻¹² → k≈28 → d=63 → 2·63²−1 = 7,937. 1,352 대 7,937 ≈ 5.9배.
 * 선행(병합 전이라 링크만): Q2 entanglement-no-cloning-teleportation, Q3 quantum-gates-and-reversible-circuits. assumedKnowledge는 기존 개념 id만(대기).
 * 다음 글(Q16 fault-tolerant-gates-magic-states-decoders, Q18 reading-quantum-resource-estimates)은 이름만 쓰고 링크하지 않는다.
 */
export default function QuantumErrorCorrectionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <SurfaceCode />
      <Limits />
    </div>
  );
}
