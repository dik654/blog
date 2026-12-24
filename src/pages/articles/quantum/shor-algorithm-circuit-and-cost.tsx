import Opening from "./shor-algorithm-circuit-and-cost/Opening";
import Recovery from "./shor-algorithm-circuit-and-cost/Recovery";
import Cost from "./shor-algorithm-circuit-and-cost/Cost";
import Limits from "./shor-algorithm-circuit-and-cost/Limits";

/**
 * Shor 알고리즘의 회로와 비용 (quantum 카테고리 Q7)
 *
 * 쇼츠형 설명(ShortExplainer) 둘: viz/continued-fraction.shorts.ts(spec id continued-fraction-period), viz/cost-zoom.shorts.ts(spec id shor-cost-zoom).
 * 감사: node scripts/audit-short-explainer.mjs. 계산은 CalculationWalkthrough와 표로 푼다.
 * 선행: Q6 quantum-fourier-transform-and-phase-estimation(병합 전이면 '대기'), Q4 interference-and-first-quantum-algorithms(대기).
 * 기존 글 crypto/quantum-computing-and-cryptographic-risk의 7·8절(N=15 밑 2 주기 4, 256칸, 64/256과 128/256, 9절의 두 추정)은 다시 풀지 않고 링크한다.
 * 이 글이 맡는 것: 그 글이 생략한 일반 측정값에서의 연분수 복원, 실패와 재시도, 거듭제곱 회로의 비용 구조, 이산로그판의 관계식, 기록 읽는 법.
 * 공유 숫자(손으로 검산하고 스크립트로도 확인):
 *   - N=21, 밑 2: 2의 거듭제곱 mod 21 = 1, 2, 4, 8, 16, 11, 1 → 주기 6. 레지스터 512 = 2⁹ ≥ 21² = 441. 오차 1/1024 < 1/(2·441) = 1/882.
 *   - 봉우리 512/6 = 85.33의 배수 근처: 0, 85, 171, 256, 341, 427 → 1/6의 s배. 85/512 = [0; 6, 42, 2], 근사 1/6, 42/253, 85/512. 2⁶ = 64 = 3×21+1. 2³ = 8, gcd(7,21) = 7, gcd(9,21) = 3.
 *   - 측정 85일 확률 0.114(이상적 회로 계산), 6개 봉우리 각각 합쳐 약 1/6.
 *   - 밑 4: 주기 3(홀수) 실패. 밑 5: 주기 6이지만 5³ = 125 = 20 = −1 mod 21 실패. 서로소 밑 11개(2~20) 중 6개 성공.
 *   - 비용(교재식): 2n × n × n = 2n³, n=2,048이면 17,179,869,184 ≈ 1.7×10¹⁰. 덧셈 하나 Toffoli n−1개(2025년 추정서 3.1절).
 *   - 추정서(초록·본문 직접 확인, 2026-12-24): 2019 논리 3n+0.002n·lg n, Toffoli 0.3n³+0.0005n³·lg n → n=2,048이면 6,189개·약 2.6×10⁹. 2025-05 논리 1,399·Toffoli 6.5×10⁹·물리 100만 미만·1주 미만. 2026-11 논리 1,450에 2.99×10⁹, 2,050에 1.35×10⁹(초록만).
 *   - 이산로그 예: mod 7, g=3(위수 6), h=6, x=3. (c,d)가 c·x+d ≡ 0 (mod 6)을 만족.
 */
export default function ShorAlgorithmCircuitAndCostArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Recovery />
      <Cost />
      <Limits />
    </div>
  );
}
