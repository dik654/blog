import Opening from "./on-device-llm-constraints/Opening";
import Accel from "./on-device-llm-constraints/Accel";
import Limits from "./on-device-llm-constraints/Limits";

/**
 * 주머니 속 모델: 메모리 대역폭, 발열, 그리고 NPU (2권 engines-and-models, 앞 글: llama-cpp-local-inference)
 *
 * 쇼츠형 설명(ShortExplainer) 두 벌: ./on-device-llm-constraints/viz/bandwidth.shorts.ts(spec id ondevice-bandwidth),
 * viz/accel.shorts.ts(spec id ondevice-accel). 감사: node scripts/audit-short-explainer.mjs. 계산은 CalculationWalkthrough 4개.
 * 근거(2026-12-25 확인): arXiv 2605.27435 HTML(SoC·엔진·모델·표 III·V·에너지), arXiv 2607.05475 HTML 앞 100,000자(기기·프레임워크·DDR 읽기 측정, 뒤 약 24,000자는 못 읽음),
 *   arXiv 2603.23640 초록, LiquidAI LFM2.5-1.2B 카드(속도 표), openbmb MiniCPM5-15B-A2.5B 카드·config.
 * 공유 숫자(측정값은 논문·카드의 값, (가정)은 설명용):
 *   - (가정) 1.5B 파라미터 × 4.5비트 ÷ 8 = 843,750,000바이트 ≈ 0.84GB. 대역폭 60GB/s는 2607.05475의 CPU·GPU DDR 읽기 57~60GB/s에서 가져온 가정.
 *     상한 60 ÷ 0.84 ≈ 71토큰/초, NPU 읽기 39.7GB/s면 ≈ 47, 8비트(1.59GB)면 ≈ 38. 같은 논문 Qwen2.5-1.5B NPU decode 23.0·22.8토큰/초 → 23 ÷ 47 ≈ 49%.
 *   - LFM2.5 카드 같은 기기(CPU, llama.cpp, Q4_0, 1K prefill + 100 decode): 1.2B 70토큰/초·719MB, Qwen3-1.7B 40토큰/초·1,306MB. 70 × 0.719 = 50.3, 40 × 1.306 = 52.2.
 *   - 2605.27435(Snapdragon 8 Gen 3, llama.cpp b7588, Q4_0): decode 연산 하나 1.67배인데 전체 1.14배(Llama-3.2-3B) → 연산 몫 p ≈ 0.31. 전부 NPU 위임 에너지 +22·32·51%(프롬프트 약 321·641·1,281토큰).
 *   - 2603.23640(Qwen2.5 1.5B 4비트, 258토큰, 20회): RTX 4050 131.7토큰/초·34.1W = 0.259J/토큰, Hailo-10H 6.9토큰/초·2W 미만 = 0.29J/토큰 미만.
 *   - MiniCPM5-15B-A2.5B(카드): 52토큰/초(메모리 제한 없음), 약 3GB에서 30토큰/초. (가정) 4.5비트면 15B는 8.4GB, 3GB는 36%.
 * 경계: prefill·decode 서버 쪽 식은 prefill-decode-phase-dynamics, 대형 MoE의 batch-1 roofline은 moe-decode-kernel-roofline,
 *   소형 모델 설계는 small-language-model-design, 총량 대 활성량은 total-vs-active-parameters가 소유한다.
 */
export default function OnDeviceLlmConstraintsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Accel />
      <Limits />
    </div>
  );
}
