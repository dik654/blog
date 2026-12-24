import Opening from "./batch-inference-lane-and-shared-pool/Opening";
import Lane from "./batch-inference-lane-and-shared-pool/Lane";
import Pool from "./batch-inference-lane-and-shared-pool/Pool";
import Limits from "./batch-inference-lane-and-shared-pool/Limits";

/**
 * 급하지 않은 추론을 따로 받는 차선: 배치 추론과 한 풀 나눠 쓰기 (운영 장, 비용·용량 글 뒤)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./batch-inference-lane-and-shared-pool/viz/lane.shorts.ts (spec id batch-inference-lane, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-24에 직접 열어 확인): Claude Platform Docs "Batch processing", OpenAI API docs "Batch",
 *   Kueue docs "Cluster Queue"·"Preemption". 풀 공유 개념의 일반 설명은 /cs/ai/onprem-k8s-inference-platform#fixed-pool.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 풀 16 GPU. 대화형 수요는 낮 10시간 12장, 나머지 14시간 4장. 대화형 사용 12×10 + 4×14 = 176 GPU-시간, 풀 16×24 = 384, 사용률 176÷384 = 45.8%, 빈 208 GPU-시간.
 *   - 하루 배치 일감 2억 token, GPU 한 장이 1,000 token/s = 3,600,000 token/GPU-시간 → 200,000,000 ÷ 3,600,000 = 55.6 GPU-시간.
 *   - 밤에 빈 12장이면 55.6 ÷ 12 = 4.6시간, 낮에 빈 4장이면 55.6 ÷ 4 = 13.9시간(낮 10시간 안에 못 끝남, 4×10 = 40 처리).
 *   - 배치 전용 GPU를 사면 55.6 ÷ 24 = 2.3 → 3장(72 GPU-시간 확보, 일감 55.6). 단가 가정 2달러/백만 token: 2억 token = 400달러, 반값 200달러.
 *   - 할당량: 대화형 12 + 배치 4 = 16. 배치는 대화형이 안 쓰는 몫을 최대 8까지 빌려 12장까지 쓴다.
 *   - 선점 비용: 배치 8장 회수, 작업 조각 10분이면 평균 5분 손실 × 8 = 40 GPU-분(0.67 GPU-시간), 가중치 적재 4분 × 8 = 32 GPU-분(0.53). 합 1.2 GPU-시간 ÷ 55.6 = 2.2%.
 *     조각이 6시간이면 평균 3시간 × 8 = 24 + 0.53 = 24.5 GPU-시간 ÷ 55.6 = 44%.
 * 확인한 값(2026-12-24): 두 공급자 모두 배치는 표준 가격의 50%(Anthropic "50 percent", OpenAI "50% less"), 완료 창 24시간,
 *   Anthropic 한 묶음 100,000건 또는 256MB·결과 29일 보관, OpenAI 한 묶음 50,000건·입력 파일 200MB·표준 한도와 별도 풀.
 */
export default function BatchInferenceLaneArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Lane />
      <Pool />
      <Limits />
    </div>
  );
}
