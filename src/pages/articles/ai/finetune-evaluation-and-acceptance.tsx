import Opening from "./finetune-evaluation-and-acceptance/Opening";
import Compare from "./finetune-evaluation-and-acceptance/Compare";
import Checks from "./finetune-evaluation-and-acceptance/Checks";
import Closing from "./finetune-evaluation-and-acceptance/Closing";

/**
 * 맞춘 모델을 합격시키기: 기준선, 회귀, 망각 (ai, 공개 모델을 내 도메인에 맞추는 묶음)
 *
 * 쇼츠형 설명(ShortExplainer) 둘(viz/ladder.shorts.ts 합격 순서, viz/leak.shorts.ts 누출 막기)과 장면형 Viz 하나(viz/IntervalViz.tsx 비교 사다리와 오차 막대).
 * 감사: node scripts/audit-short-explainer.mjs. 근거(2026-12-25에 열어 확인): lm-evaluation-harness README. 나머지 숫자는 이 글에서 계산한 값이다.
 * 실행하지 않았다. 모든 점수와 문항 수는 설명용 가정이다.
 * 공유 숫자(가정): 평가셋 200문항(사람이 씀), 기준선 ① 0.52 ② 0.61 ③ 0.74, 맞춘 모델 ④ 0.78, 큰 모델 ⑤ 0.80.
 *   95% 반폭 1.96 × √(p(1−p)/n): p 0.8에서 n 100·200·400·1,000 → 7.8·5.5·3.9·2.5. 200문항 ①~⑤ 6.9·6.8·6.1·5.7·5.5, 1,000문항 3.1·3.0·2.7·2.6·2.5.
 *   ③ 67.9~80.1, ④ 72.3~83.7(겹침). 짝 비교(양측 이항): 18 대 8 → 0.0755, 19 대 7 → 0.029, 20 대 12 → 0.215, 24 대 8 → 0.007, 22 대 10 → 0.050, 14 대 6 → 0.115.
 *   회귀 40건 중 38건, 망각 100건, 심판-사람 일치 41/50 = 82% ± 10.6, 단어 겹침 4/6 = 0.67(평가 질문과 학습 질문, 기준 0.5).
 */
export default function FinetuneEvaluationAndAcceptanceArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Compare />
      <Checks />
      <Closing />
    </div>
  );
}
