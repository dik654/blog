import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/* #review-questions */
export const MEM_REVIEW_SHORT: ShortExplainerSpec = {
  id: "mem-review",
  tag: "13절 점검",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "공유",
      title: "cache 일부가 공유 메모리였다면",
      subtitle: "문제 1",
      diagram: { nodes: [{ id: "a", label: "/dev/shm", role: "4,096 MiB", x: C[0], y: R[0], tone: "accent" }, { id: "k", label: "available", role: "어떻게 될까", x: C[1], y: R[0], tone: "base" }, { id: "i", label: "buff/cache", role: "9,216 MiB", x: C[0], y: R[1], tone: "muted" }], edges: [{ from: "a", to: "k" }], highlight: ["a"] },
      takeaway: "**/dev/shm**이 섞이면 **available**을 다시 예상한다",
      narration: "page cache 9,216 MiB 가운데 4,096 MiB가 /dev/shm의 공유 메모리였다면 buff/cache와 available은 어떻게 바뀔까?",
      mentions: ["/dev/shm", "buff/cache", "available"],
    },
    {
      label: "한도",
      title: "memory.max를 4 GiB로 올리면",
      subtitle: "문제 2",
      diagram: { nodes: [{ id: "a", label: "memory.max", role: "4 GiB", x: C[0], y: R[0], tone: "accent" }, { id: "k", label: "adj 경계", role: "어떻게 될까", x: C[1], y: R[0], tone: "base" }, { id: "i", label: "A와 B", role: "RSS 그대로", x: C[0], y: R[1], tone: "muted" }], edges: [{ from: "a", to: "k" }], highlight: ["a"] },
      takeaway: "**memory.max**를 올리면 **adj 경계**가 움직이는지 따진다",
      narration: "memory.max를 4 GiB로 올리면 A를 지키는 데 필요한 adj 경계는 어떻게 바뀔까? A와 B의 RSS는 그대로다.",
      mentions: ["memory.max", "adj 경계", "A와 B"],
    },
    {
      label: "요청",
      title: "memory request를 3 GiB로 올리면",
      subtitle: "문제 3",
      diagram: { nodes: [{ id: "a", label: "request", role: "3 GiB", x: C[0], y: R[0], tone: "accent" }, { id: "k", label: "먼저 죽는 쪽", role: "X와 Z 중", x: C[1], y: R[0], tone: "base" }, { id: "i", label: "QoS", role: "Burstable", x: C[0], y: R[1], tone: "muted" }], edges: [{ from: "a", to: "k" }], highlight: ["a"] },
      takeaway: "**request**를 올린 뒤 **먼저 죽는 쪽**을 예상한다",
      narration: "같은 Burstable 컨테이너의 request를 3 GiB로 올리면 전역 OOM에서 X와 Z 중 누가 먼저 죽을까?",
      mentions: ["request", "Burstable"],
    },
  ],
};
