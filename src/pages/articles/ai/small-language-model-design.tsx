import Opening from "./small-language-model-design/Opening";
import Shape from "./small-language-model-design/Shape";
import Cache from "./small-language-model-design/Cache";
import Limits from "./small-language-model-design/Limits";

/**
 * 수억~수십억 파라미터 모델은 무엇을 다르게 하나 (1권 small-models 장)
 *
 * 쇼츠형 설명(ShortExplainer) 두 벌: ./small-language-model-design/viz/budget.shorts.ts(spec id small-model-budget),
 * viz/kv.shorts.ts(small-model-kv). 감사: node scripts/audit-short-explainer.mjs. 계산은 CalculationWalkthrough 4개.
 * 근거(모두 2026-12-25에 열어 확인): 공개 설정 파일과 카드(SmolLM2·3, Qwen3·3.5, Phi-4-mini, Aion 2.3B, MiniCPM5 2B, LFM2, OLMo 2 1B, Gemma 4 E2B),
 *   Gemma 3 보고서, MobileLLM, Phi-4-Mini 보고서, Qwen3 보고서(일부 절), SmolLM2 논문, Densing Law(초록·정의).
 * 공유 숫자(설정·카드의 값은 확인한 값, (가정)은 설명용):
 *   - Gemma 3 1B 임베딩 302M 대 비임베딩 698M(보고서 표), 27B는 1,416M 대 25,600M. Qwen3-1.7B: 층 50,331,648 × 28 = 1,409,286,144 + 단어표 311,164,928 = 1,720,451,072.
 *   - 단어표 비중: Qwen3 0.6B 26%, Qwen3 1.7B 18%, Qwen3.5 0.8B 약 32%, SmolLM2 6%, SmolLM3 9%, Phi-4-mini 16%, Aion 18%, LFM2 11%, MiniCPM5 2B 두 벌 534,773,760(약 21%).
 *   - (가정) 층당 12·d², 어휘 128,000: 2,048×16층 805.3M + 262.1M = 1,067.4M, 1,536×28층 792.7M + 196.6M = 989.3M(7.3% 차이).
 *   - MobileLLM(125M, 저자 측정): 30층 15.6ms, 60층 비공유 29.0ms(+86%), 블록 공유 16.0ms(+2.6%). 공유 표 1: 135M → 119M, 44.8 → 44.6, 깊이 +2층 125M 45.0.
 *   - Gemma 4 E2B: 262,144×35×256 = 2,348,810,240, 단어표 402,653,184, 인코더 150M+300M, 합 5.1B. 토큰당 층별 표 35×256×2 = 17,920바이트.
 *   - KV(bf16, 요청 하나): SmolLM3 73,728바이트/토큰 × 65,536 = 4.83GB(가중치 약 6GB), SmolLM2 196,608, Aion 32K 전부 전역 3.76GB 대 7+21창 1.12GB, Qwen3.5 0.8B 12,288 × 262,144 = 3.22GB.
 *   - 학습 토큰: SmolLM3 11.2T/3B ≈ 3,730, Gemma 3 1B 2T, 27B 14T(520). 6ND: 3B×11.2T = 2.0×10²³ → 파라미터당 20토큰이면 41B·0.82T, 서빙 41/3 ≈ 13.7배.
 * 앞서 있는 글과 겹치지 않게: 어텐션 변형은 sparse-windowed-attention-patterns, MoE는 mixture-of-experts, KV 식은 kv-cache-fundamentals,
 *   규모 법칙은 transformer-architecture#scaling-laws, 증류 절차는 knowledge-distillation이 소유한다. 여기서는 소형 모델의 선택과 예산 계산만 쓴다.
 */
export default function SmallLanguageModelDesignArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Shape />
      <Cache />
      <Limits />
    </div>
  );
}
