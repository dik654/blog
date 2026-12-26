// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const MM_REVIEW: ShortExplainerSpec = {
  id: "mm-review",
  tag: "15절",
  question: "답을 보기 전에 무엇을 예상할까?",
  scenes: [
    {
      label: "크기",
      title: "사진이 커지면",
      subtitle: "15절 · 크기",
      diagram: { nodes: [{ id: "n0", label: "새 크기", role: "2,048×2,048", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "placeholder", role: "몇 개", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "KV", role: "몇 MiB", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**KV** 을 먼저 예상한다",
      narration: "사진이 2,048×2,048이 되면 placeholder와 KV가 얼마가 되는지 예상해 본다.",
      mentions: ["KV"],
    },
    {
      label: "구분",
      title: "다른 사진의 KV",
      subtitle: "15절 · 구분",
      diagram: { nodes: [{ id: "n0", label: "사진 Q", role: "요청", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "사진 P", role: "남은 KV", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "첫 block", role: "공유 여부", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**첫 block** 을 먼저 예상한다",
      narration: "사진 Q 요청이 사진 P의 KV를 가져가지 않는 이유를 예상해 본다.",
      mentions: ["첫 block"],
    },
    {
      label: "예산",
      title: "hit이 끊긴 뒤",
      subtitle: "15절 · 예산",
      diagram: { nodes: [{ id: "n0", label: "prefix hit", role: "1,376", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "사진 저장분", role: "없음", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "이번 step", role: "진행 여부", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**이번 step** 을 먼저 예상한다",
      narration: "prefix hit이 1,376에서 끝났을 때 요청이 이번 step에 진행할 수 있는지 예상해 본다.",
      mentions: ["이번 step"],
    },
  ],
};
