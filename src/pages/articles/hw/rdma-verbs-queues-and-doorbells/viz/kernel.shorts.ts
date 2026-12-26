import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: kernel-boundary. 리눅스 커널 문서 user_verbs(2026-12-25 확인): 느린 길은 장치 파일 write, 빠른 길은 매핑된 레지스터.
 */
export const RDMA_KERNEL_SPLIT_SHORT: ShortExplainerSpec = {
  id: "rdma-kernel-split",
  tag: "커널의 자리",
  question: "커널은 어디에 남을까?",
  scenes: [
    {
      label: "준비",
      title: "자원을 만들 때는 커널을 거친다",
      subtitle: "장치 파일 write",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "write 호출", x: C[0], y: R[0], tone: "accent" },
          { id: "kern", label: "커널", role: "큐를 만듦", x: C[1], y: R[0] },
          { id: "nic", label: "내 NIC", role: "대기", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "proc", to: "kern" }],
        pulses: [{ from: "proc", to: "kern", kind: "request" }],
        highlight: ["kern"],
      },
      takeaway: "장치 열기와 **큐 만들기**는 느린 길이다",
      narration: "내 프로세스가 /dev/infiniband/uverbsN에 write를 부르면 커널이 장치를 열고 보호 영역과 큐를 만들고 연결을 설정한다.",
      mentions: ["내 프로세스", "커널", "큐"],
    },
    {
      label: "등록",
      title: "등록은 커널이 페이지를 고정한다",
      subtitle: "RLIMIT_MEMLOCK에 대어 본다",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "등록 요청", x: C[0], y: R[0] },
          { id: "kern", label: "커널", role: "ib_uverbs", x: C[1], y: R[0], tone: "accent" },
          { id: "mem", label: "메모리", role: "페이지 고정", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "proc", to: "kern" }, { from: "kern", to: "mem" }],
        pulses: [{ from: "kern", to: "mem", kind: "request" }],
        highlight: ["mem"],
      },
      takeaway: "**페이지 고정**은 사용자 코드에 맡길 수 없다",
      narration: "커널의 ib_uverbs가 get_user_pages로 메모리의 페이지를 고정하고 그 양을 RLIMIT_MEMLOCK에 대어 본다.",
      mentions: ["커널", "ib_uverbs", "메모리", "페이지 고정"],
    },
    {
      label: "빠른 길",
      title: "적고 누르고 읽을 때는 커널이 빠진다",
      subtitle: "시스템 콜 0번",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "적기·읽기", x: C[0], y: R[0], tone: "accent" },
          { id: "kern", label: "커널", role: "빠짐", x: C[1], y: R[0], tone: "muted" },
          { id: "nic", label: "내 NIC", role: "초인종 받음", x: C[0], y: R[1] },
        ],
        edges: [{ from: "proc", to: "nic" }],
        pulses: [{ from: "proc", to: "nic", kind: "request" }],
        highlight: ["nic"],
      },
      takeaway: "데이터 길에는 **시스템 콜이 없다**",
      narration: "내 프로세스는 ibv_post_send로 적고 초인종을 누르고 ibv_poll_cq로 읽는다. 내 NIC와는 매핑된 레지스터와 공유 영역으로 만나며 커널은 끼지 않는다.",
      mentions: ["내 프로세스", "내 NIC", "커널"],
    },
    {
      label: "안 보임",
      title: "대신 커널의 도구는 이 길을 못 본다",
      subtitle: "카운터를 따로 본다",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "데이터 길", x: C[0], y: R[0] },
          { id: "nic", label: "내 NIC", role: "트래픽", x: C[0], y: R[1] },
          { id: "tool", label: "방화벽·캡처", role: "RDMA 안 잡힘", x: C[1], y: R[2], tone: "warn" },
          { id: "cnt", label: "NIC 카운터", role: "여기서 확인", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "nic", to: "cnt" }],
        highlight: ["tool",  "cnt"],
      },
      takeaway: "**NIC 카운터**와 전용 도구로 봐야 한다",
      narration: "방화벽 규칙과 일반 패킷 캡처에는 내 NIC의 RDMA 트래픽이 잡히지 않는다. NIC 카운터와 RDMA 전용 도구로 따로 본다.",
      mentions: ["방화벽", "캡처", "내 NIC", "NIC 카운터"],
    },
  ],
};
