import Opening from "./multi-cluster-gpu-queues/Opening";
import Dispatch from "./multi-cluster-gpu-queues/Dispatch";
import Limits from "./multi-cluster-gpu-queues/Limits";

/**
 * 여러 클러스터에 GPU 일을 나눠 보내기: 큐, 빌려 쓰기, 보내는 쪽과 받는 쪽 (hw-ai-cluster, Kubernetes와 Slurm 글 뒤)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./multi-cluster-gpu-queues/viz/dispatch.shorts.ts (spec id multikueue-dispatch, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-24에 직접 열어 확인, 요약 도구로 읽음): Kueue docs "MultiKueue", "Cluster Queue". 선행 개념은 /cs/ai/batch-inference-lane-and-shared-pool#shared-pool.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 작업 클러스터 A·B·C의 빈 GPU 16·28·8. Job은 8장짜리 Pod 3개 = 24장이 한꺼번에 있어야 시작(gang).
 *   - A는 8장이 더 비려면 3시간 뒤(가정). 사람이 가장 커 보이는 A를 고르면 3시간 기다리고, MultiKueue는 B에서 바로 시작.
 *   - Incremental 단계 지연 = (올림(순번 ÷ stepSize) − 1) × 5분. 순번 6, stepSize 3이면 5분, stepSize 1이면 25분.
 *   - 데이터 2 TB를 유효 10 Gbit/s로 옮기면 2 × 8 × 1,000 ÷ 10 = 1,600초 = 26.7분.
 */
export default function MultiClusterGpuQueuesArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Dispatch />
      <Limits />
    </div>
  );
}
