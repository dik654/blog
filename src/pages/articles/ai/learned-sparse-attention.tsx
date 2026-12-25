import Opening from "./learned-sparse-attention/Opening";
import Scoring from "./learned-sparse-attention/Scoring";
import Cost from "./learned-sparse-attention/Cost";
import Limits from "./learned-sparse-attention/Limits";

/**
 * 어디를 볼지 배우는 어텐션: 고르고, 고른 것만 읽는다 (1권 긴 문맥 장)
 *
 * 그림(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./learned-sparse-attention/viz/select.shorts.ts (learned-sparse-select), viz/score.shorts.ts (learned-sparse-score), viz/cost.shorts.ts (learned-sparse-cost). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인): DeepSeek-V3.2 기술 보고서 2.1·2.3절(arXiv 2512.02556v1), DeepSeek-V4 기술 보고서 CSA·HCA 설명과 4.2.1절 설정(arXiv 2606.19348v1, 앞 10만 자와 다음 10만 자),
 *   IndexCache(arXiv 2603.12201, 초록과 본문), DeepSeek-V3.2 config.json, GLM-5.1 config.json·README.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 과거 8칸에서 2칸 고르기: 인덱서 헤드 2개(가중치 1.0, 0.5), 내적과 점수는 Scoring.tsx 표. 고른 위치는 3번(1.15)과 6번(0.95).
 *   - 맥락 1,048,576칸, k = 2,048, 2,048 ÷ 1,048,576 = 0.195%. 본 어텐션 칸당 576바이트(잠재 512 + 위치 64, 8비트), 인덱서 키 칸당 128바이트.
 *   - 층 하나·토큰 하나가 읽는 양: 전부 576 MiB, 고르기 128 + 1.125 = 129.1 MiB(4.46배), 인덱서 공유 1/4 → 32 + 1.125 = 33.1 MiB(17.4배), 압축 4 → 후보 262,144 → 33.1 MiB.
 *   - 손익분기: 576 L = 128 L + 1,179,648 → L ≈ 2,633칸(바이트만 센 모델이라 실제 커널의 고정비는 빠져 있다).
 * 논문 값(저자 평가): 인덱서 헤드 64·차원 128·k 2,048(V3.2 config), V4 압축 4·128·k 512(Flash)·1,024(Pro)·창 128, IndexCache 인접 층 선택 70~100% 겹침·1.82배 prefill·1.48배 decode(200K, 30B).
 */
export default function LearnedSparseAttentionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Scoring />
      <Cost />
      <Limits />
    </div>
  );
}
