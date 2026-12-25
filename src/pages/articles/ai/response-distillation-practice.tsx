import Opening from "./response-distillation-practice/Opening";
import Quality from "./response-distillation-practice/Quality";
import Decision from "./response-distillation-practice/Decision";

/**
 * 큰 모델의 답으로 작은 모델 가르치기 (4권, 공개 모델을 내 도메인에 맞춘다)
 *
 * 쇼츠형 설명: viz/distill.shorts.ts(spec id distill). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25에 열어 확인): TRL SFT·GKD·Distillation Trainer 문서(원본 md), TRL PyPI 1.20.0, Distilling Step-by-Step(초록)·미세조정한 작은 모델 대 제로샷 큰 모델(초록),
 *   SDXL LICENSE(CreativeML Open RAIL++-M, Derivatives 정의). 서비스 약관 문장은 앞선 두 글(synthetic-training-data-recipes, model-and-data-licensing)의 대조를 가리킨다.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 실제 입력 6,000 → 평가 300 먼저 떼어 학습 입력 5,700. 교사 두 번 11,400호출, 입력 920토큰·출력 90토큰,
 *   단가 $2·$8/백만 → $20.98 + $8.21 ≈ $29.2. 일치 85% 4,845, 갈림 855, 형식 98% 4,748, 사람 정답 400 → 학습 5,148.
 *   일치분 표본 150건 중 135건(90.0%, ±4.8%p). 사람 정답 300건: 작은 모델 그대로 61%(±5.5), 교사 88%(±3.7), 학생 84%(±4.1).
 *   교사 오답 36건 중 학생이 30건 따라 틀림·3건 맞힘·3건 다르게 틀림 → 교사 답 기준 279/300(93%), 사람 정답 기준 252/300(84%), 차이 9%p.
 *   교사 한 건 $0.00256, 서버 월 $300 → 손익분기 약 117,188건, 400,000건이면 $1,024 대 $300, 20,000건이면 $51.2.
 */
export default function ResponseDistillationPracticeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Quality />
      <Decision />
    </div>
  );
}
