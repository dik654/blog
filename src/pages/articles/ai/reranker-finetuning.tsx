import Opening from "./reranker-finetuning/Opening";
import Data from "./reranker-finetuning/Data";
import Train from "./reranker-finetuning/Train";
import Judge from "./reranker-finetuning/Judge";

/**
 * 리랭커 맞추기: 후보에서 캔 음성 예와 재정렬 평가 (공개 모델 적응 묶음, 적응 방법)
 *
 * 근거(2026-12-25 확인): sentence-transformers 교차 인코더 학습 개요·손실 개요·mine_hard_negatives·CrossEncoder 소스,
 *   BERT 문단 재정렬 논문(arXiv HTML), 허깅페이스 모델 정보(라이선스 꼬리표).
 * 공유 숫자(앞 글 embedding-finetuning-walkthrough와 같은 과제):
 *   - MIRACL 한국어 개발 213 질의, 평가 말뭉치 32,835문단, 개발 판정 문서를 뺀 학습 정답 1,410쌍, 합성 쌍 90,000, 문단 평균 113.7토큰(114로 씀).
 *   - 자료 줄 수: 1,410 × 6 = 8,460, ⌈8,460 ÷ 64⌉ = 133스텝(2에폭 266). 합성 90,000 × 6 = 540,000, 8,438스텝, 0.4초(가정) → 약 56분. 음성 4개면 7,050줄·111스텝.
 *   - 상한: 후보 재현율 0.90(가정) → 213 × 0.9 ≈ 192, 약 21개는 후보 밖.
 *   - 가중 BCE: 로짓 정답 1.0, 음성 −2, −1, 0.5, 0, −3 → 정답 5 × 0.31326… ≈ 1.566, 음성 합 2.156, 전체 3.722, 어려운 음성 26%, 기울기 비 0.622 ÷ 0.047 ≈ 13배.
 *   - 지연: 쌍 137토큰(20 + 114 + 3), 후보 20·50·100 → 2,740·6,850·13,700토큰, 인코더 8,600만, 초당 20조(가정) → 24·59·118ms.
 * 코드는 공식 문서·소스를 바꾼 것이며 이 서버에서 실행하지 않았다.
 */
export default function RerankerFinetuningArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Data />
      <Train />
      <Judge />
    </div>
  );
}
