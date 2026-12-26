// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const SW_REVIEW: ShortExplainerSpec = {
  id: "sw-review",
  tag: "13절",
  question: "답을 보기 전에 무엇을 예상할까?",
  scenes: [
    {
      label: "창",
      title: "돌려주는 block",
      subtitle: "13절 · 창",
      diagram: { nodes: [{ id: "n0", label: "창", role: "W = 8", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "block", role: "4칸", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "계산한 token", role: "15개", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**계산한 token** 을 먼저 예상한다",
      narration: "창 8과 block 4에서 token 15개를 계산하면 몇 block을 돌려줄지 예상해 본다.",
      mentions: ["계산한 token"],
    },
    {
      label: "고리",
      title: "칸에 남는 token",
      subtitle: "13절 · 고리",
      diagram: { nodes: [{ id: "n0", label: "고리 칸", role: "8개", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "넣는 token", role: "0~11", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "앞 4칸", role: "고정하면", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**앞 4칸** 을 먼저 예상한다",
      narration: "칸 8개에 token 0~11을 넣으면 무엇이 남는지 예상해 본다.",
      mentions: ["앞 4칸"],
    },
    {
      label: "sink",
      title: "관리자만 고치면",
      subtitle: "13절 · sink",
      diagram: { nodes: [{ id: "n0", label: "sink 몇 block", role: "남김", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "vLLM 관리자", role: "수정", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "StreamingLLM", role: "같지 않음", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**StreamingLLM** 을 먼저 예상한다",
      narration: "sink block만 남기도록 관리자를 고쳐도 결과가 같지 않은 이유를 예상해 본다.",
      mentions: ["StreamingLLM"],
    },
  ],
};
