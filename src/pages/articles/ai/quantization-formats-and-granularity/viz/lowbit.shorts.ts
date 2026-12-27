import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #extreme-low-bit. 2개·3개·16개는 본문 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const FG_LOWBIT_SHORT: ShortExplainerSpec = {
  id: "qfg-lowbit",
  tag: "극저 bit",
  question: "값을 몇 개까지 줄이나?",
  scenes: [
    {
      label: "binary",
      title: "값을 두 개만 남긴다",
      subtitle: "1bit weight",
      diagram: { nodes: [N("i", "INT4", "16개 값", 0, 0), N("b", "binary", "-1, +1", 0, 1, "accent")], edges: [{ from: "i", to: "b" }], pulses: [{ from: "i", to: "b", kind: "payload" }], highlight: ["b"] },
      takeaway: "**binary** weight는 값이 둘뿐이다",
      narration: "binary weight는 weight 하나를 1bit로 만들어 -1이나 +1만 갖게 한다.",
      mentions: ["binary"],
    },
    {
      label: "ternary",
      title: "0을 더하면 값이 셋이다",
      subtitle: "약 1.58bit",
      diagram: { nodes: [N("i", "INT4", "16개 값", 0, 0), N("b", "binary", "-1, +1", 0, 1), N("t", "ternary", "-1, 0, +1", 1, 1, "accent")], edges: [{ from: "i", to: "b" }, { from: "b", to: "t" }], pulses: [{ from: "b", to: "t", kind: "payload" }], highlight: ["t"] },
      takeaway: "**ternary** weight는 약 1.58bit를 쓴다",
      narration: "ternary weight는 -1, 0, +1 세 값만 쓰며 정보량은 약 1.58bit다.",
      mentions: ["ternary"],
    },
    {
      label: "학습",
      title: "처음부터 세 값으로 학습한다",
      subtitle: "BitNet b1.58",
      diagram: { nodes: [N("i", "INT4", "16개 값", 0, 0), N("b", "binary", "-1, +1", 0, 1), N("t", "ternary", "-1, 0, +1", 1, 1), N("n", "처음 학습", "BitNet", 1, 2, "accent")], edges: [{ from: "i", to: "b" }, { from: "b", to: "t" }, { from: "t", to: "n" }], pulses: [{ from: "t", to: "n", kind: "payload" }], highlight: ["n"] },
      takeaway: "**처음 학습**부터 세 값을 다룬다",
      narration: "BitNet b1.58은 학습이 끝난 뒤 바꾸지 않고, 처음 학습할 때부터 optimizer가 ternary weight를 다룬다.",
      mentions: ["BitNet"],
    },
  ],
};
