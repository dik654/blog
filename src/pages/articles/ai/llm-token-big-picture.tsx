import Opening from "./llm-token-big-picture/Opening";
import Mechanism from "./llm-token-big-picture/Mechanism";
import Cache from "./llm-token-big-picture/Cache";
import Experts from "./llm-token-big-picture/Experts";
import Limits from "./llm-token-big-picture/Limits";

/**
 * 토큰 하나가 나오기까지: LLM 추론 큰 그림
 *
 * 쇼츠형 설명(ShortExplainer) 시범 글. 절마다 짧은 장면 묶음 하나를 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./llm-token-big-picture/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: Llama 3.1 8B config.json(공개 사본), Qwen3-32B·Qwen3-30B-A3B 공식 config.json·모델 카드.
 * 공유 숫자: 정수 ID [42, 17](가정) → 2행 × 4열(설명용) / 실제 128,256 × 4,096,
 *           Q=[1,0], K_A=[2,0], K_B=[0,2] → 2, 0 → 1.41, 0 → 4.11, 1 → 0.80, 0.20(가정),
 *           32층 × KV 헤드 8 × 2 × 128 × 2바이트 = 토큰당 128 KiB → 8,192토큰 1 GiB, 131,072토큰 16 GiB,
 *           8,192 ×4 요청 = 32,768 ×1 요청 = 4 GiB, 20ms 스텝(가정) → 200 대 50 토큰/s,
 *           FFN 4→8→4 = 64번 곱셈, Qwen3-32B 32.8B(약 66GB) 대 Qwen3-30B-A3B 30.5B·활성 3.3B(약 61GB).
 */
export default function LlmTokenBigPictureArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Cache />
      <Experts />
      <Limits />
    </div>
  );
}
