import Opening from "./block-scaled-fp4-formats/Opening";
import Blocks from "./block-scaled-fp4-formats/Blocks";
import Where from "./block-scaled-fp4-formats/Where";
import Limits from "./block-scaled-fp4-formats/Limits";

/**
 * 값 하나에 4비트: 배율을 나눠 쓰는 부동소수 형식 (4권 압축 장)
 *
 * 그림(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./block-scaled-fp4-formats/viz/scale.shorts.ts (fp4-scale-by-block), block.shorts.ts (fp4-neighbor-outlier), kv.shorts.ts (fp4-kv-byte-cut).
 *   감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인): OCP Microscaling Formats(MX) Specification v1.0(2023-09, PDF 본문 텍스트 추출. 표와 수식은 텍스트에 없어 5.1·5.4.1·6.3절 문장만 확인),
 *   Microscaling Data Formats for Deep Learning(arXiv 2310.10537), NVIDIA NVFP4 소개 글, NVIDIA NVFP4 KV 캐시 글, vLLM KV 캐시 양자화 문서,
 *   NVFP4 사전학습 논문(arXiv 2509.25149 초록), 추론 모델 양자화 연구(arXiv 2504.04823 초록), DeepSeek-V4 기술 보고서(arXiv 2606.19348v1, 앞 10만 자), DeepSeek-V3.2 config.json.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 블록 값 (0.02, 0.11, −0.30, 0.07). 부동소수 배율 0.30 ÷ 6 = 0.05 → 나눈 값 (0.4, 2.2, −6, 1.4) → 눈금 (0.5, 2, −6, 1.5) → 복원 (0.025, 0.10, −0.30, 0.075), 오차 (0.005, 0.01, 0, 0.005), 제곱합 1.5e-4.
 *   - 2의 거듭제곱 배율: 0.30 이하의 가장 큰 2의 거듭제곱 0.25 ÷ 4 = 0.0625 → (0.32, 1.76, −4.8, 1.12) → (0.5, 2, −4, 1) → 복원 (0.03125, 0.125, −0.25, 0.0625), 오차 (0.011, 0.015, 0.05, 0.0075), 제곱합 2.91e-3(약 19배).
 *   - 이웃에 이상치 3.0이 있는 한 블록: 배율 0.5 → (0.04, 0.22, −0.6, 0.14) → (0, 0, −0.5, 0) → 복원 (0, 0, −0.25, 0), 오차 (0.02, 0.11, 0.05, 0.07), 제곱합 1.99e-2(자기 블록의 약 133배).
 *   - 값당 비트: 4 + 8/32 = 4.25, 4 + 8/16 = 4.5. 27B 밀집 모델: 16비트 54.0GB, 8비트 27.0GB, 4.25비트 14.3GB, 4.5비트 15.2GB(1GB = 10^9바이트).
 *   - KV 한 칸: 잠재 512값 + 위치 64값. 8비트 576바이트, 잠재만 4.5비트 512 × 4.5 ÷ 8 = 288 + 64 = 352바이트(39% 감소). 61층 × 1,000,000토큰이면 35.1GB → 21.5GB.
 */
export default function BlockScaledFp4FormatsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Blocks />
      <Where />
      <Limits />
    </div>
  );
}
