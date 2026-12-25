import Opening from "./embedding-finetuning-walkthrough/Opening";
import Data from "./embedding-finetuning-walkthrough/Data";
import Negatives from "./embedding-finetuning-walkthrough/Negatives";
import Run from "./embedding-finetuning-walkthrough/Run";
import Judge from "./embedding-finetuning-walkthrough/Judge";

/**
 * 검색 임베딩 맞추기: 합성 질의와 어려운 음성 예로 한 건 (공개 모델 적응 묶음, 끝에서 끝까지 예 C)
 *
 * 근거(2026-12-25 확인): sentence-transformers 학습 개요·mine_hard_negatives·InformationRetrievalEvaluator 소스, MIRACL 카드와 파일,
 *   multilingual-e5-base 카드·API, DPR·GPL 논문(arXiv HTML).
 * 공유 숫자:
 *   - MIRACL 한국어: 학습 868 질의(정답 1,973·음성 10,794), 개발 213 질의(정답 547·음성 2,510), 개발 판정 문단 2,835·문서 1,994편.
 *     학습·개발 겹침: 문서 776편, 정답 문단 107개, 개발 질의 56개. 개발 문서를 빼면 학습 정답 1,410쌍(질의 698).
 *     평가 말뭉치 2,835 + 30,000 = 32,835. 전체 말뭉치 1,486,752문단·437,373편.
 *   - 합성: 5만 문단 × 3 = 150,000, 60%(가정) 남아 90,000. 문단 평균 113.7토큰, 256 초과 6.6%(앞 5,000개, xlm-roberta 토크나이저).
 *     입력 50,000 × (114 + 250) = 18,200,000, 출력 50,000 × 75 = 3,750,000 토큰(가정).
 *   - 손 계산: 배율 20, 정답 0.80, 음성 (0.30, 0.10) → 확률 0.99995, 음성 0.75 → 0.731, 기울기 비 약 5,800배. 문턱 0.84 × 0.95 = 0.798.
 *   - 학습: ⌈90,000 ÷ 64⌉ = 1,407스텝, 스텝당 320문장, 0.9초(가정) → 약 21분. 고정 메모리 278,044,162 × 16 B ≈ 4.45GB.
 *   - 색인: 1,486,752 ÷ 500(가정) ≈ 2,974초, 벡터 1,486,752 × 768 × 4 B ≈ 4.57GB.
 * 코드는 공식 문서·소스를 바꾼 것이며 이 서버에서 실행하지 않았다.
 */
export default function EmbeddingFinetuningWalkthroughArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Data />
      <Negatives />
      <Run />
      <Judge />
    </div>
  );
}
