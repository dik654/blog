import Opening from "./gpu-fragmentation-bin-packing-and-scale-in/Opening";
import Packing from "./gpu-fragmentation-bin-packing-and-scale-in/Packing";
import ScaleIn from "./gpu-fragmentation-bin-packing-and-scale-in/ScaleIn";
import Limits from "./gpu-fragmentation-bin-packing-and-scale-in/Limits";

/**
 * GPU 조각남: 꽉 채워 배치하기와 줄일 때의 순서
 *
 * 쇼츠: ./gpu-fragmentation-bin-packing-and-scale-in/viz/{spread,scalein}.shorts.ts
 * 근거(2026-12-24에 직접 열어 확인): 쿠버네티스 Resource Bin Packing 문서, ReplicaSet 문서(축소 순서·pod-deletion-cost), 스케줄러 설정 문서(기본 LeastAllocated).
 * 소유 범위: 노드 단위 적합 vs 클러스터 합계, MostAllocated·RequestedToCapacityRatio와 가중치, 축소 순서 네 단계와 삭제 비용 주석.
 *   스케줄러 Filter→Score 흐름은 kubernetes-pod-to-node-scheduler-kubelet-notready, 함께 시작하는 작업은 kubernetes-vs-slurm-gpu-scheduling이 소유한다.
 * 숫자 규칙: 노드 4대·8장·2 GPU 파드 8개, 노드 3대·복제본 4/3/1, 두 노드의 사용량과 가중치는 모두 설명용 가정이고 손계산이다.
 */
export default function GpuFragmentationBinPackingAndScaleInArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Packing />
      <ScaleIn />
      <Limits />
    </div>
  );
}
