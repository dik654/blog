import Gates from "./fault-tolerant-gates-magic-states-decoders/Gates";
import Magic from "./fault-tolerant-gates-magic-states-decoders/Magic";
import Decoder from "./fault-tolerant-gates-magic-states-decoders/Decoder";

/**
 * 부호 위에서 계산하기: 격자 수술, 매직 상태, 디코더 (quantum-fault-tolerance, Q16)
 *
 * 쇼츠: ./fault-tolerant-gates-magic-states-decoders/viz/factory.shorts.ts (spec ftqc-magic-factory), decoder.shorts.ts (ftqc-decoder-backlog)
 * 근거(2026-12-24에 열어 확인): 격자 수술 초록 1111.4022, 매직 상태 재배 초록 2409.17595(10⁻³에서 2×10⁻⁹, 5×10⁻⁴에서 4×10⁻¹¹, 패치 하나, 격자 수술 CNOT과 비슷한 게이트 수),
 *   RSA-2048 추정서 2505.15917(6.5×10⁹ Toffoli, 주기 1 µs, 반응 10 µs, 한 번 약 12.07시간, 반응 한계 아닌 방식), 표면 부호 실험 2408.13687(거리 5 디코더 평균 63 µs, 주기 1.1 µs, 100만 주기).
 * 공유 숫자: 43,452초 ÷ 6.5×10⁹ ≈ 6.7 µs, 6.5×10⁹ × 10 µs = 65,000초 ≈ 18.1시간, 초당 약 1.5×10⁵개, 공장 25 µs 가정 시 4개,
 *   5×10⁻⁴ 대 10⁻³에서 50배 → 지수 약 5.6, 15→1 증류 35p³: 3.5×10⁻⁸, 1.5×10⁻²¹, 입력 225개, 1.1^100 ≈ 13,780, 백로그 90,909주기.
 * 선행: Q15 quantum-error-correction-surface-code, Q3 quantum-gates-and-reversible-circuits(Clifford·T), Q11 qubit-hardware-metrics-and-platforms(느린 시계).
 * 다음 글: Q18 reading-quantum-resource-estimates.
 */
export default function FaultTolerantGatesArticle() {
  return (
    <div className="space-y-16">
      <Gates />
      <Magic />
      <Decoder />
    </div>
  );
}
