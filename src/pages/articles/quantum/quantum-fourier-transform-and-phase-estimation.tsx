import Opening from "./quantum-fourier-transform-and-phase-estimation/Opening";
import Circuit from "./quantum-fourier-transform-and-phase-estimation/Circuit";
import Limits from "./quantum-fourier-transform-and-phase-estimation/Limits";

/**
 * 양자 푸리에 변환과 위상 추정 (quantum 카테고리 Q6)
 *
 * 쇼츠형 설명(ShortExplainer) 둘을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough와 표로 푼다.
 * 장면 데이터: ./quantum-fourier-transform-and-phase-estimation/viz/period-peaks.shorts.ts(spec id qft-period-peaks),
 *   viz/phase-readout.shorts.ts(spec id phase-estimation-readout). 감사: node scripts/audit-short-explainer.mjs
 * 선행(대기): Q4 interference-and-first-quantum-algorithms(간섭). 아직 병합 전이라 본문 링크만 두고 assumedKnowledge는 기존 개념 id만 쓴다.
 * 기존 글 crypto/quantum-computing-and-cryptographic-risk의 8절(15의 주기 4, 256칸, 64/256)은 다시 풀지 않고 링크한다. 이 글은 그 글이 생략한 QFT의 동작·회로·위상 추정을 맡는다.
 * 공유 숫자(손으로 검산함, 계산 스크립트로도 확인):
 *   - 8칸 입력 0·2·4·6번 진폭 1/2(주기 2). 출력 y=0·4는 1/√2(확률 1/2), 나머지는 0. 입력을 1·3·5·7번으로 밀면 y=4 진폭만 −1/√2.
 *   - 회로: n큐비트에 H n개 + 제어 회전 n(n−1)/2개(+ 순서 뒤집기 SWAP). n=3이면 H 3 + 회전 3. n=2,048이면 회전 2,096,128개, n=4,096이면 8,386,560개.
 *   - 고전 FFT는 길이 2ⁿ 배열에 n·2ⁿ 연산: n=30이면 30 × 2³⁰ ≈ 3.2×10¹⁰ 대 QFT 회전 435개(읽어낼 수 없다는 조건이 붙음).
 *   - 위상 추정: U=T(1에 1/8바퀴), 세는 큐비트 3개 → 001. φ=1/16·3비트이면 000과 001이 각 0.411, 합 0.82.
 */
export default function QuantumFourierTransformAndPhaseEstimationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Circuit />
      <Limits />
    </div>
  );
}
