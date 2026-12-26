import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const BTH_HEAD: ShortExplainerSpec = {
  id: "bth-head",
  tag: "태스크 헤드 · 문장",
  question: "문장 분류는 무엇을 읽나?",
  scenes: [
    {
      label: "출력",
      title: "인코더 출력은 세 축이다",
      subtitle: "2절 · [B,L,H]",
      diagram: {
        nodes: [
          { id: "n0", label: "인코더 출력", role: "[B,L,H]", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**인코더 출력**은 길이 축이 남아 있다",
      narration: "인코더 출력은 [B,L,H]다.",
      mentions: ["인코더 출력"],
    },
    {
      label: "첫 줄",
      title: "문장마다 CLS 줄만 꺼낸다",
      subtitle: "2절 · CLS 모으기",
      diagram: {
        nodes: [
          { id: "n0", label: "인코더 출력", role: "[B,L,H]", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "CLS 줄", role: "[B,H]", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**CLS 줄**을 모으면 길이 축이 사라진다",
      narration: "CLS 줄만 모으면 [B,H]다.",
      mentions: ["CLS 줄"],
    },
    {
      label: "투영",
      title: "선형 층이 class 수로 바꾼다",
      subtitle: "2절 · 3-class",
      diagram: {
        nodes: [
          { id: "n0", label: "인코더 출력", role: "[B,L,H]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "CLS 줄", role: "[B,H]", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "선형 투영", role: "H → C", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "logits", role: "[B,3]", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**선형 투영**이 3-class logits를 만든다",
      narration: "선형 투영으로 logits [B,3]을 만든다.",
      mentions: ["선형 투영", "logits"],
    },
    {
      label: "확률",
      title: "softmax로 확률을 얻는다",
      subtitle: "2절 · 마지막",
      diagram: {
        nodes: [
          { id: "n0", label: "인코더 출력", role: "[B,L,H]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "CLS 줄", role: "[B,H]", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "선형 투영", role: "H → C", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "logits", role: "[B,3]", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "확률", role: "[B,C]", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**확률**이 답의 모양이다",
      narration: "softmax를 지나면 확률 [B,C]가 된다.",
      mentions: ["확률"],
    },
  ],
};
