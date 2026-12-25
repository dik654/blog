import Opening from "./encoder-classifier-finetuning/Opening";
import Setup from "./encoder-classifier-finetuning/Setup";
import Curve from "./encoder-classifier-finetuning/Curve";
import Judge from "./encoder-classifier-finetuning/Judge";

/**
 * 분류는 작은 인코더로: 건수 곡선까지 한 건 (공개 모델 적응 묶음, 끝에서 끝까지 예 B)
 *
 * 근거(2026-12-25 확인): KLUE 자료 카드·논문(YNAT), transformers 문장 분류 문서, SetFit README·논문, 분류 비교 연구(arXiv HTML), 모델 정보 API.
 * 공유 숫자:
 *   - 하루 2만 건, 지시문 600 토큰(가정) → 12,000,000. 제목 평균 13.4 토큰(klue/bert-base 어휘, 학습 앞 2만 건) → 268,000, 약 45분의 1.
 *   - 학습 45,678 / 검증 9,107. 사회 비율 학습 11.2% 대 검증 40.6%. 항상 사회: 정확도 0.406, 매크로 F1 0.083.
 *   - 건수 56 / 448 / 3,500 / 45,678, 실효 배치 16, 스텝 200 / 224 / 657, 에폭 50 / 8 / 3. 실험 횟수 2 × 4 × 3 = 24.
 *   - 메모리 16B/매개변수: 111,243,522 → 1.78GB, 278,885,778 → 4.46GB. 시간 하한 6·8,500만·2,740,680토큰 ≈ 1.4e15 FLOP ÷ 20 TFLOP/s ≈ 70초(가정).
 *   - 범주당 8건: 같은 범주 짝 196, 전체 1,540, 다른 범주 짝 1,344.
 * 학습·SetFit 코드는 공식 문서 예를 바꾼 것이며 이 서버에서 실행하지 않았다.
 */
export default function EncoderClassifierFinetuningArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Setup />
      <Curve />
      <Judge />
    </div>
  );
}
