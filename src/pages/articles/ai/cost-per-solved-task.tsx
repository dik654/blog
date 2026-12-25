import Opening from "./cost-per-solved-task/Opening";
import Compare from "./cost-per-solved-task/Compare";
import Limits from "./cost-per-solved-task/Limits";

/**
 * 과제 하나의 값: 작은 모델로 길게 대 큰 모델로 짧게 (1권 효율 장, 앞 글: thinking-tokens-and-effort)
 *
 * 장면 데이터: ./cost-per-solved-task/viz/cost.shorts.ts (spec id cost-per-solved-task)
 * 근거(2026-12-25 확인): arXiv 2603.23971 초록(가격 역전), Epoch AI "The plunging price of thought"(2026-09-22, 본문),
 *   arXiv 2408.03314 초록(추론 시간 연산 배분). 공급자 과금 문장은 앞 글이 소유한다.
 * 공유 숫자(모두 설명용 가정): 입력 2,000·답 500, 큰 모델 입력 5달러·출력 25달러(100만 토큰당)·생각 1,000·60토큰/초·성공률 0.9,
 *   작은 모델 입력 0.5달러·출력 2달러·생각 12,000·100토큰/초·성공률 0.7.
 *   큰 모델 0.010 + 1,500 × 25 ÷ 1,000,000 = 0.0475. 작은 모델 0.001 + 12,500 × 2 ÷ 1,000,000 = 0.026. 30,000이면 0.062.
 *   손익분기 (0.0475 − 0.001) ÷ 0.000002 − 500 = 22,750. 성공당 0.0528 대 0.0371. 성공률 0.6이면 생각 약 14,800토큰에서 뒤집힘.
 *   다수결 5표: 개별 정답률 0.6 → 0.683, 0.4 → 0.317.
 * 3권 경계: 에이전트 사용 관점의 캐시와 추론 비용은 3권이 맡는다. 이 글은 한 과제의 비용 식과 비교 방법까지.
 */
export default function CostPerSolvedTaskArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Compare />
      <Limits />
    </div>
  );
}
