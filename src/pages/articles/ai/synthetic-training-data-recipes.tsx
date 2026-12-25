import Opening from "./synthetic-training-data-recipes/Opening";
import Filtering from "./synthetic-training-data-recipes/Filtering";
import Terms from "./synthetic-training-data-recipes/Terms";

/**
 * 학습 자료 모으기 ②: 큰 모델로 만들고 거르기 (4권, 공개 모델을 내 도메인에 맞춘다)
 *
 * 쇼츠형 설명: viz/docqa.shorts.ts(spec id synthetic-doc-to-qa), viz/stack.shorts.ts(spec id synthetic-stack-vs-replace). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인, 요약 도구 경유): Self-Instruct·Promptagator·모델 붕괴 논문(ar5iv), OpenAI·Anthropic·Gemini API 약관, Gemma 4 모델 카드, Unsloth 데이터셋 안내서.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 후보 질문 5,000개 중 앞 두 낱말 묶음 412가지·상위 10묶음 3,100개(62%).
 *   다양성 축 12 × 4 × 3 = 144조합. 학습용 조각 1,800개(평가용 200개는 문서 단위로 먼저 떼어 둠) × 3 = 5,400 → 형식·길이 90% 4,860 →
 *   겹침 제거(÷1.2) 4,050 → 왕복 70% 2,835 → 답·인용 80% 2,268(42.0%). 표본 150건 중 첫 라운드 129(86%, ±5.6%p), 둘째 라운드 138(92%, ±4.3%p),
 *   쓸 수 있는 어림 2,268 × 0.92 ≈ 2,087(1,989~2,184). ±2.5%p에 필요한 표본 약 452건. 실제 2,260(앞 글 2,200 + 시드 60) + 합성 2,087 = 4,347, 합성 비율 48.0%.
 *   시드 예시 3건을 고르는 조합: 유형당 5건이면 10가지, 10건이면 120가지. ROUGE-L 손계산 5/6 → F 0.833.
 * 법령 원문은 열지 못해 개인정보·저작권 기준을 쓰지 않았다. 약관 문장은 요약 도구를 거쳐 옮겼다(글자 단위 대조 못 함).
 */
export default function SyntheticTrainingDataRecipesArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Filtering />
      <Terms />
    </div>
  );
}
