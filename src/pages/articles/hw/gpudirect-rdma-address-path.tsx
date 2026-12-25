import Opening from "./gpudirect-rdma-address-path/Opening";
import Paths from "./gpudirect-rdma-address-path/Paths";
import Edges from "./gpudirect-rdma-address-path/Edges";
import Closing from "./gpudirect-rdma-address-path/Closing";

/**
 * NIC가 GPU 메모리에 쓰기까지: 등록 한 번에 일어나는 일 (hw-device-io, rdma-verbs-queues-and-doorbells 다음 글)
 *
 * 앞 글: rdma-roce(등록·키), rdma-verbs-queues-and-doorbells(칸·초인종), pcie-bar-mmio-dma(BAR1 창), iommu-acs-and-device-isolation(IOMMU 규칙).
 * 장면 데이터: ./gpudirect-rdma-address-path/viz/{chain,dmabuf}.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 공유 숫자(모두 설명용 가정, 실측 아님): GPU 페이지 64KiB. 1GiB ÷ 64KiB = 16,384개(4KiB였다면 262,144개).
 *   시작 B+10KiB·길이 100KiB → 내림·올림 후 B ~ B+128KiB(두 페이지). BAR1 창 16GiB ÷ 1GiB = 16개. 고정 1회 최대 1ms × 1,000 = 최대 약 1초.
 * 근거는 2026-12-25에 열어 확인한 NVIDIA 문서·공개 소스·커널 문서이고, 출처 주소는 Closing.tsx와 등록 모듈 EVIDENCE에 둔다.
 * 소비자용 GPU에서 미지원 기능을 켜는 우회는 다루지 않는다(원리·공개 자료 요약도 이 글에는 싣지 않음).
 */
export default function GpudirectRdmaAddressPathArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Paths />
      <Edges />
      <Closing />
    </div>
  );
}
