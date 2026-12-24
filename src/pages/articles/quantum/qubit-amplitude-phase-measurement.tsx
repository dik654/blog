import Opening from "./qubit-amplitude-phase-measurement/Opening";
import Phase from "./qubit-amplitude-phase-measurement/Phase";
import Measure from "./qubit-amplitude-phase-measurement/Measure";
import Limits from "./qubit-amplitude-phase-measurement/Limits";

/**
 * 큐비트 하나: 진폭, 위상, 측정 (양자 원리 1편)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./qubit-amplitude-phase-measurement/viz/phase.shorts.ts (id qubit-phase-visibility), viz/bloch.shorts.ts (id bloch-sphere-tour).
 * 근거: 양자정보 입문의 표준 내용(상태 (α, β), H 게이트, 블로흐 구 식). 2026-12-24에 Wikipedia "Bloch sphere"만 열어 식을 대조했다. 1차 자료는 열지 못했다.
 * 선행: ai/math-complex-numbers-oscillations, ai/math-vectors-inner-products, crypto/quantum-computing-and-cryptographic-risk(진폭→확률).
 * 공유 숫자(모두 설명용 가정, 직접 검산):
 *   - 상태 A=(0.71, +0.71), B=(0.71, −0.71): 바로 재면 50:50, H 뒤에 A는 항상 0, B는 항상 1. H(α, β) = ((α+β)/√2, (α−β)/√2).
 *   - (0.6, 0.8): 36% : 64%. H 뒤 (0.990, −0.141) → 0.98 : 0.02. (0.6, −0.8)은 H 뒤 0.02 : 0.98.
 *   - 둘째 진폭 각도 φ: H 뒤 0의 확률 cos²(φ/2) = 100%, 75%, 50%, 25%, 0% (φ = 0, 60, 90, 120, 180도).
 *   - 블로흐 구 θ=60도: P(0) = cos²30도 = 0.75 = (1+cos60도)/2. N=100번 재면 흔들림 √(0.75·0.25/100) ≈ 0.043.
 *   - A를 H 앞에서 한 번 재면 항상 0이던 결과가 반반.
 */
export default function QubitAmplitudePhaseMeasurementArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Phase />
      <Measure />
      <Limits />
    </div>
  );
}
