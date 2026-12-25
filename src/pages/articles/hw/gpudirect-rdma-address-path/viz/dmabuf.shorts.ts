import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: dmabuf-path(새 길: 파일 기술자로 넘기기).
 * 근거: CUDA Driver API cuMemGetHandleForAddressRange(CU_MEM_RANGE_HANDLE_TYPE_DMA_BUF_FD), rdma-core ibv_reg_dmabuf_mr 매뉴얼,
 * 리눅스 커널 dma-buf 문서(내보내는 쪽·들여오는 쪽, allow_peer2peer, 매핑 파기 통지)와 drivers/infiniband/core/umem_dmabuf.c, NVIDIA nv-dmabuf.c(2026-12-25 확인).
 * 커널 쪽 매핑을 "동적으로 붙이는지 고정하는지"는 NIC 드라이버마다 달라 그리지 않았다.
 */
const PROG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "prog", label: "프로그램", role, x: C[0], y: R[0], tone });
const IMP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "imp", label: "RDMA 코어", role, x: C[1], y: R[0], tone });
const EXP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "exp", label: "GPU 드라이버", role, x: C[0], y: R[2], tone });
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[1], y: R[2], tone });

export const GDR_DMABUF_PATH_SHORT: ShortExplainerSpec = {
  id: "gdr-dmabuf-path",
  tag: "DMA-BUF로 등록",
  question: "파일 기술자 하나로 GPU 메모리를 NIC에 어떻게 넘기나?",
  scenes: [
    {
      label: "fd 받기",
      title: "프로그램이 GPU 주소 범위로 파일 기술자를 받습니다",
      subtitle: "cuMemGetHandleForAddressRange",
      diagram: {
        nodes: [PROG("주소 V, 길이", "accent"), IMP("아직 모름", "muted"), EXP("파일 기술자", "accent"), NIC("아직 모름", "muted")],
        edges: [{ from: "prog", to: "exp", label: "fd 요청" }],
        pulses: [{ from: "exp", to: "prog", kind: "payload", label: "fd" }],
        highlight: ["exp"],
      },
      takeaway: "주소 범위가 **파일 기술자**로 바뀝니다",
      narration: "프로그램이 cuMemGetHandleForAddressRange에 주소 V와 길이, 핸들 종류 DMA_BUF_FD를 주면 GPU 드라이버가 그 범위를 가리키는 파일 기술자를 돌려줍니다. 주소와 길이는 호스트 페이지 크기에 맞아야 합니다.",
      mentions: ["파일 기술자", "GPU 드라이버"],
    },
    {
      label: "fd로 등록",
      title: "그 파일 기술자를 RDMA 등록 호출에 넘깁니다",
      subtitle: "ibv_reg_dmabuf_mr",
      diagram: {
        nodes: [PROG("fd를 넘김", "accent"), IMP("dmabuf 등록", "accent"), EXP("fd를 내보냄"), NIC("아직 모름", "muted")],
        edges: [{ from: "prog", to: "imp" }],
        pulses: [{ from: "prog", to: "imp", kind: "request" }],
        highlight: ["imp"],
      },
      takeaway: "RDMA 쪽은 주소가 아니라 **fd**를 받습니다",
      narration: "프로그램은 ibv_reg_dmabuf_mr에 오프셋, 길이, iova, fd, 접근 표시를 넘깁니다. RDMA 코어는 GPU 주소를 해석할 필요 없이 fd가 가리키는 버퍼 공유 객체를 다루면 됩니다.",
      mentions: ["RDMA 코어", "fd"],
    },
    {
      label: "붙이기",
      title: "들여오는 쪽이 내보내는 쪽에 붙습니다",
      subtitle: "피어 간 P2P를 다룰 수 있어야 합니다",
      diagram: {
        nodes: [PROG("기다림"), IMP("들여오는 쪽", "accent"), EXP("내보내는 쪽"), NIC("아직 모름", "muted")],
        edges: [{ from: "imp", to: "exp", dashed: true }],
        pulses: [{ from: "imp", to: "exp", kind: "request" }],
        highlight: ["exp"],
      },
      takeaway: "**들여오는 쪽**이 P2P 자원을 다룰 수 있어야 붙습니다",
      narration: "RDMA 코어가 들여오는 쪽으로, GPU 드라이버가 내보내는 쪽으로 만납니다. 리눅스 문서는 allow_peer2peer가 참이면 들여오는 쪽이 페이지 구조체 없는 피어 자원을 다룰 수 있어야 한다고 적고, NVIDIA 드라이버는 그렇지 못한 쪽의 붙이기를 거절합니다.",
      mentions: ["들여오는 쪽", "내보내는 쪽"],
    },
    {
      label: "주소표",
      title: "내보내는 쪽이 준 주소 목록이 NIC의 주소표로 갑니다",
      subtitle: "버스 주소가 든 분산 목록",
      diagram: {
        nodes: [PROG("기다림"), IMP("주소 목록 받음", "accent"), EXP("주소 목록 줌"), NIC("주소표에 넣음", "accent")],
        edges: [{ from: "exp", to: "imp" }, { from: "imp", to: "nic", label: "주소표" }],
        pulses: [{ from: "exp", to: "imp", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "끝에는 옛 길과 **같은 주소표**가 남습니다",
      narration: "GPU 드라이버가 매핑을 요청받으면 NIC가 쓸 버스 주소 목록을 돌려주고, RDMA 코어가 NIC 드라이버를 거쳐 그것을 주소표에 넣습니다. 여기부터는 옛 길과 다르지 않습니다.",
      mentions: ["주소 목록", "주소표", "NIC"],
    },
    {
      label: "바뀌면",
      title: "밑의 할당이 바뀌면 매핑을 버리고 새 핸들이 필요합니다",
      subtitle: "수명은 커널 공용 규약을 따릅니다",
      diagram: {
        nodes: [PROG("새 fd 필요", "warn"), IMP("매핑을 버림", "warn"), EXP("할당이 바뀜", "warn"), NIC("항목 무효", "warn")],
        edges: [{ from: "exp", to: "imp", label: "알림" }, { from: "imp", to: "nic" }],
        pulses: [{ from: "exp", to: "imp", kind: "request" }],
        highlight: ["exp", "imp"],
      },
      takeaway: "바뀌면 **알림**이 오고 핸들은 다시 받아야 합니다",
      narration: "커널 문서는 버퍼가 옮겨질 때 모든 붙은 쪽에 매핑을 부수고 다시 만들라는 알림을 보낸다고 하고, CUDA 문서는 밑의 물리 할당이 바뀌면 핸들을 새로 받으라고 적습니다. 그래서 NIC의 옛 항목은 쓸 수 없게 됩니다.",
      mentions: ["알림", "NIC"],
    },
  ],
};
