import Opening from "./iommu-acs-and-device-isolation/Opening";
import Modes from "./iommu-acs-and-device-isolation/Modes";
import Acs from "./iommu-acs-and-device-isolation/Acs";
import Closing from "./iommu-acs-and-device-isolation/Closing";

/**
 * 장치의 주소를 가로채는 문지기: IOMMU와 ACS, 그리고 P2P가 깨지는 까닭 (hw-device-io, 4번째 글)
 *
 * 쇼츠형 설명(ShortExplainer)으로 방향(요청·검사·꺾임)을 먼저 보이고, 문단은 이유와 깨지는 곳만 쓴다.
 * 장면 데이터: ./iommu-acs-and-device-isolation/viz/gate.shorts.ts, viz/groups.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 앞 글: /cs/gpu/device-addresses-and-pinning, /cs/gpu/pcie-packets-and-links, /cs/gpu/pcie-bar-mmio-dma. 다음 글: rdma-verbs-queues-and-doorbells.
 * 근거(모두 2026-12-25에 열어 확인): NVIDIA CUDA 가이드 3.4.2.5(2026-10-31 갱신)·GPUDirect RDMA v13.5·NCCL GPU 문제 해결,
 *   리눅스 VFIO·P2PDMA·dma-api-howto·sysfs-kernel-iommu_groups·pci_regs.h·drivers/iommu/intel.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 장치 주소 0xFFE01000, 요청자 3b:00.0 → 인덱스 1·511·3·0(마지막 단계부터), 오프셋 0x000, 읽기 (2+4)=6번 × 100ns = 600ns.
 *   - 링크 한 방향 50GB/s, ACS 꺼짐 100GB/s 합계, 켜짐 위쪽 링크 50을 둘이 나눠 각 25(합계 50).
 */
export default function IommuAcsAndDeviceIsolationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Modes />
      <Acs />
      <Closing />
    </div>
  );
}
