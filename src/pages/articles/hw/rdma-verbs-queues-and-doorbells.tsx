import Opening from "./rdma-verbs-queues-and-doorbells/Opening";
import Walk from "./rdma-verbs-queues-and-doorbells/Walk";
import Family from "./rdma-verbs-queues-and-doorbells/Family";
import Closing from "./rdma-verbs-queues-and-doorbells/Closing";

/**
 * 큐에 적고 초인종을 누른다: RDMA 쓰기 한 번과 커널 우회의 공통 모양 (hw-device-io, 6 gpudirect-rdma-address-path 앞 글)
 *
 * 앞 글: pcie-bar-mmio-dma(MMIO·DMA 일곱 걸음), rdma-roce(등록·키·큐 쌍·GID). 개념 id는 앞 글들이 아직 등록되지 않아 링크만 쓴다.
 * 장면 데이터: ./rdma-verbs-queues-and-doorbells/viz/{write,layout,doorbell,count,silent,kernel,register,family,polling,breaks}.shorts.ts (본문 절 열 개의 절 머리 그림) (감사: node scripts/audit-short-explainer.mjs)
 * 공유 숫자(모두 설명용 가정, 실측 아님): 4KiB 쓰기, 링크 100Gb/s = 12.5KB/µs → 4,096 ÷ 12,500 ≈ 0.33µs, 경로 MTU 1KiB → 패킷 4개.
 *   요청 1,000건: 하나씩 1,000번, 64건 묶음 ⌈1,000 ÷ 64⌉ = 16번, 32건 묶음 32번. 등록 200µs: (200 + 0.33) ÷ 0.33 ≈ 610배, 100만 건에 나누면 0.0002µs.
 * 열어서 확인한 근거: libibverbs 매뉴얼 3개, 커널 문서 user_verbs, mlx5 mlx5_post_send_db, nvme/host/pci.c nvme_write_sq_db, ib_verbs.h ROCE_V2_UDP_DPORT 4791, io_uring_setup(2).
 */
export default function RdmaVerbsQueuesAndDoorbellsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Walk />
      <Family />
      <Closing />
    </div>
  );
}
