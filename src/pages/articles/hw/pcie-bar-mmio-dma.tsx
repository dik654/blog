import Opening from "./pcie-bar-mmio-dma/Opening";
import Window from "./pcie-bar-mmio-dma/Window";
import Dma from "./pcie-bar-mmio-dma/Dma";
import Closing from "./pcie-bar-mmio-dma/Closing";

/**
 * 주소 창과 직접 쓰기: BAR, MMIO, DMA, 인터럽트 (hw-device-io, 3번째 글)
 *
 * 쇼츠형 설명(ShortExplainer)으로 방향(요청·신호·데이터)을 먼저 보이고, 문단은 이유와 깨지는 곳만 쓴다.
 * 장면 데이터: ./pcie-bar-mmio-dma/viz/dma.shorts.ts, viz/bar.shorts.ts, viz/window.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 앞 글: /cs/gpu/device-addresses-and-pinning(주소 세 종류), /cs/gpu/pcie-packets-and-links(메모리 읽기·쓰기 패킷). 다음 글: iommu-acs-and-device-isolation.
 * 근거(모두 2026-12-25에 열어 확인): 리눅스 pci_regs.h·probe.c·device-io·dma-api-howto·msi-howto·sysfs-bus-pci, NVIDIA GPUDirect RDMA 문서 v13.5.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 되읽은 값 위 칸 0xFFFFFFFC·아래 칸 0x0000000C → 가장 낮은 켜진 비트 32+2=34 → 2^34 B = 16GiB.
 *   - resource1_resize 0x1c0 → 비트 6·7·8 → 64·128·256MB(sysfs ABI 문서의 예와 일치).
 *   - BAR1 창 256MiB − 예약 32MiB = 224MiB, 1GiB 버퍼 1,024 ÷ 224 ≈ 4.6 → 5조각.
 *   - 완료 100만 건/초 × 인터럽트 2µs = 2.0초/초(코어 2개), 폴링 코어 1개, 1,000건/초면 0.2%.
 *   - 64코어 코어별 큐 64개 > MSI 최대 32개, MSI-X 2048개 이내.
 */
export default function PcieBarMmioDmaArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Window />
      <Dma />
      <Closing />
    </div>
  );
}
