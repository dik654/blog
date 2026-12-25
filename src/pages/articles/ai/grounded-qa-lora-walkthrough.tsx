import Opening from "./grounded-qa-lora-walkthrough/Opening";
import Data from "./grounded-qa-lora-walkthrough/Data";
import Train from "./grounded-qa-lora-walkthrough/Train";
import Review from "./grounded-qa-lora-walkthrough/Review";

/**
 * 근거를 인용해 답하는 모델을 LoRA로: 자료 1,300건에서 합격까지 한 건 (공개 모델 적응 묶음, 끝에서 끝까지 예 A)
 *
 * 앞 글(자료 ①~④, 학습 실행, 합격 판정)의 절차를 한 과제에 이어 붙이고, 이 과제의 구체 값만 보인다.
 * 쇼츠 장면: ./grounded-qa-lora-walkthrough/viz/{funnel,oneline,slices}.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거(2026-12-25에 열어 확인): TRL 문서 v1.20.0 SFT Trainer, PEFT 문서 v0.22.0 LoRA, Transformers 문서 Bitsandbytes.
 * 법 A~D와 조문은 모두 가상. 실행한 것은 없고 학습 시간·메모리는 식과 견적이다.
 * 공유 숫자(모두 설명용 가정):
 *   - 조문 800조 = 학습 법률 셋 600 + 시험 법률 하나 200. 질문 600 × 3 = 1,800 → 왕복 거르기 1,350 → 답 불가 +250 = 1,600
 *     → 기계 검사 1,480 → 중복 1,430 → 검수 규칙 1,400 → 학습 1,300(답 불가 약 200) + 검증 100(조 단위).
 *   - 시험 200 = 답 가능 168(법 D 100 + 학습한 법 68) + 답 불가 32(16%). 사람이 쓴 질문.
 *   - 기준: ⓐ 인용 일치 ≥ 90%(152/168), ⓑ 없다고 답함 ≥ 85%(28/32), ⓒ 잘못된 거절 ≤ 5%(8/168), ⓓ 지어낸 답 ≤ 5/50,
 *     ⓔ 일반 100건 하락 ≤ 3, ⓕ 법률별 격차 ≤ 5점. 신뢰구간 반폭: 168건 90% ±4.5, 32건 85% ±12.4.
 *   - 길이: 평균 650, 95% 분위수 1,100, 최대 1,350, max_length 1,400. 실효 배치 16 → 82스텝 × 3 = 246.
 *   - LoRA r=16(가정한 구조) 33,030,144개, 메모리 약 5.3GB(로짓 32비트면 8.7GB), 시간 34~100분 견적.
 *   - 판정 연습(가상 결과): LoRA 154/168, 29/32, 6/168, 3/50, 일반 71→69, 법 D 87/100 대 학습한 법 67/68, 격차 11.5점 → 불합격.
 */
export default function GroundedQaLoraWalkthroughArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Data />
      <Train />
      <Review />
    </div>
  );
}
