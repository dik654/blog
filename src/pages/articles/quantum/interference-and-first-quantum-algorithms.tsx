import Opening from "./interference-and-first-quantum-algorithms/Opening";
import Hidden from "./interference-and-first-quantum-algorithms/Hidden";
import Simon from "./interference-and-first-quantum-algorithms/Simon";
import Limits from "./interference-and-first-quantum-algorithms/Limits";

/**
 * 간섭으로 답 고르기: 첫 알고리즘들 (양자 원리 4편)
 *
 * 선행: Q3 quantum-gates-and-reversible-circuits(위상 되차기, H 줄). Q1·Q2는 Q3를 거쳐 간접 선행(개념 id 대기).
 * 장면 데이터: ./interference-and-first-quantum-algorithms/viz/paths.shorts.ts, hidden.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 공유 숫자(모두 설명용 가정, 손계산):
 *   - H H: 끝 1은 +0.5 + (−0.5) = 0, 끝 0은 0.5 + 0.5 = 1. 사이에 Z면 반대, 사이에 측정이면 0.5.
 *   - 상수·균형(1비트): f=0 (1,0), f=1 (−1,0), f=x (0,1), f=1−x (0,−1). 고전 결정적 2^(n−1)+1 대 1(n=10이면 513).
 *   - 숨은 비트열 s=101: 여덟 칸 0.35, 무늬 + − + − − + − +, 큐비트별 (마이너스, 플러스, 마이너스) → 101. 고전 3번 대 1번.
 *   - Simon s=11: y는 00 또는 11 각각 1/2. 고전 2^(n/2)(n=10 32, n=20 1,024, n=40 1,048,576) 대 양자 약 n.
 */
export default function InterferenceAndFirstQuantumAlgorithmsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Hidden />
      <Simon />
      <Limits />
    </div>
  );
}
