import Opening from "./total-vs-active-parameters/Opening";
import Pool from "./total-vs-active-parameters/Pool";
import Limits from "./total-vs-active-parameters/Limits";

/**
 * 총량은 키우고 활성량은 묶는다: 전문가 풀, 가속기 밖 표, 입력·출력 비대칭 (1권 효율 장 더 읽기, 앞 글: mixture-of-experts)
 *
 * 쇼츠형 설명(ShortExplainer) 두 벌: ./total-vs-active-parameters/viz/pool.shorts.ts(spec id total-active-pool),
 * viz/split.shorts.ts(spec id total-active-split). 감사: node scripts/audit-short-explainer.mjs. 계산은 CalculationWalkthrough 3개.
 * 근거(모두 2026-12-25에 카드·config를 내려받아 확인): DeepSeek-V3·V4-Pro·V4.1-Flash, Qwen3-235B-A22B·Qwen3.8-Flash-Next, Kimi K2, Gemma 4 26B A4B, MiniCPM5-15B-A2.5B,
 *   arXiv 2611.37738(초록). V4.1-Flash 기술 보고서 PDF는 내려받았으나 본문을 읽지 못함(본문 "확인하지 못한 것").
 * 공유 숫자:
 *   - (가정) 은닉 2,048·전문가 중간 1,024·64개 중 8개: 3 × 2,048 × 1,024 = 6,291,456, × 64 = 402,653,184, × 8 = 50,331,648(12.5%).
 *   - DeepSeek-V3(config): 전문가 44,040,192, 층당 257개 × 58층 = 656,463,101,952. 어텐션 187,105,280 × 61층 = 11,413,422,080, 밀집 3층 1,189,085,184, 입력·출력 표 1,853,358,080
 *     → 합 670,918,967,296 ≈ 670.9B(카드 671B, MTP 모듈 14B 별도). 활성: 전문가 9개 × 44,040,192 × 58 = 22,988,980,224 + 어텐션 11.41B + 밀집 1.19B + 출력 표 0.93B = 36.52B(카드 37B), 전문가 외 약 13.5B(37%).
 *   - 가속기 밖 표: Qwen3.8-Flash-Next 20,000,000 × 2,560 = 51.2B(카드 51B). DeepSeek-V4.1-Flash (384,006,168 + 384,016,682) × 256 = 196,613,849,600(카드 196B).
 *   - (가정) 조회 하나 = 헤드 8 × 256차원 × bf16 2바이트 = 4,096바이트. 전문가 하나 = 3 × 5,120 × 2,304 = 35,389,440개 × 0.5바이트(fp4) = 17,694,720바이트, 비 4,320.
 *   - (가정) 입력 100,000·출력 1,000토큰: 8B × 100,000 + 16B × 1,000 = 8.16×10¹⁴, 전부 16B면 1.616×10¹⁵, 비 50.5%.
 * 경계: MoE 라우팅·부하 균형은 mixture-of-experts·moe-routing-and-load-balancing, 전문가 병렬 통신은 expert-parallelism-moe-systems, VRAM 산식은 model-vram-budgeting,
 *   소형 모델의 유효 대 저장 파라미터는 small-language-model-design, 폰의 읽기 상한은 on-device-llm-constraints가 소유한다.
 */
export default function TotalVsActiveParametersArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Pool />
      <Limits />
    </div>
  );
}
