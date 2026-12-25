import Opening from "./sub-4bit-quantization/Opening";
import Training from "./sub-4bit-quantization/Training";
import Limits from "./sub-4bit-quantization/Limits";

/**
 * 4비트 아래: 2비트·삼진 가중치와 품질 절벽 (4권 압축 장, 앞 글: block-scaled-fp4-formats, quantization-aware-training)
 *
 * 장면 데이터: ./sub-4bit-quantization/viz/grid.shorts.ts (sub4-grid-error), cliff.shorts.ts (sub4-compensation-reconstruction), ternary.shorts.ts (ternary-dot-product)
 * 근거(2026-12-25 확인): ParetoQ 논문(arXiv 2502.02631 HTML, 표 2~5와 4.1·4.3절, 부록 A.4), 한 대기업 연구팀의 삼진 학습 모델 카드(microsoft/bitnet-b1.58-2B-4T),
 *   한 소프트웨어 공급자의 NVFP4 회복률 글(2026-02-04), 추론 모델 양자화 연구(arXiv 2504.04823 초록), 한 기기 제조사의 2025년 기술 보고서 초록(arXiv 2507.13575).
 * 공유 숫자:
 *   - 27B 밀집 모델(앞 글과 같음), 1GB = 10^9바이트: 16비트 54.0, 8비트 27.0, 4.5비트 15.2, 3비트 10.1, 2비트 6.75, 2비트+블록 128마다 16비트 배율(2.125비트) 7.17,
 *     삼진 log2 3 = 1.585비트 5.35, 5개를 한 바이트에 담으면 1.6비트 5.40.
 *   - 같은 행 (0.02, 0.11, −0.30, 0.07): 4비트 블록 오차 제곱합 1.5e-4, 2비트 균등 격자 7.4e-3(약 49배), 삼진(평균 절댓값 0.125) 3.43e-2(약 228배).
 *   - 삼진 내적: 가중치 (0, 1, −1, 1)·입력 (3, 5, 2, 4) = 7, 배율 0.125를 곱해 0.875.
 *   - 저자 보고(ParetoQ, 8개 과제 평균): LLaMA 3B 16비트 65.2, 4비트 65.4, 3비트 64.5, 2비트 63.2, 삼진 61.9. MobileLLM 1B 2비트 61.0 대 600M 4비트 59.2.
 *   - 모델 카드: 비임베딩 메모리 0.4GB, CPU 디코딩 29ms, 추정 에너지 0.028J, 평균 54.19(비교 모델 중 Qwen2.5 1.5B 55.23, 2.6GB, 65ms, 0.347J).
 *   - (가정) 대역폭 200GB/s에서 디코딩 시간 하한 = 바이트 ÷ 대역폭: 7.17GB → 35.9ms, 15.2GB → 76ms.
 * 경계: 4비트 부동소수 형식과 KV는 block-scaled-fp4-formats, 가짜 양자화·STE의 학습 절차는 quantization-aware-training, 변환·적재 명령은 모델 변환 글이 소유한다.
 */
export default function Sub4bitQuantizationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Training />
      <Limits />
    </div>
  );
}
