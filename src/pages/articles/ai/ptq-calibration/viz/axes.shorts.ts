import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #quantization-axes — 언제 바꾸나(PTQ·QAT)와 무엇을 바꾸나(weight·activation). */
const PTQ: ShortNode = { id: "ptq", label: "PTQ", role: "학습 뒤 보정", x: C[0], y: R[0], tone: "accent" };
const QAT: ShortNode = { id: "qat", label: "QAT", role: "학습 중 적응", x: C[1], y: R[0], tone: "base" };
const WT: ShortNode = { id: "wt", label: "weight", role: "값이 고정", x: C[0], y: R[1], tone: "store" };
const ACT: ShortNode = { id: "act", label: "activation", role: "매번 새 값", x: C[1], y: R[1], tone: "warn" };

export const PTQ_AXES_SHORT: ShortExplainerSpec = {
  id: "ptq-two-axes",
  tag: "PTQ · 두 축",
  question: "언제, 무엇을 낮추나?",
  scenes: [
    {
      label: "언제",
      title: "오차를 언제 다루느냐로 갈린다",
      subtitle: "학습 뒤와 학습 중",
      diagram: {
        nodes: [PTQ, QAT],
        edges: [{ from: "ptq", to: "qat", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "PTQ는 checkpoint를 그대로", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "QAT는 weight를 다시 학습", tone: "muted", anchor: "middle" }],
        highlight: ["ptq", "qat"],
      },
      takeaway: "**PTQ**는 학습 없이, **QAT**는 학습하며 오차를 다룬다",
      narration: "PTQ는 학습이 끝난 checkpoint를 두고 calibration만으로 scale을 정한다. QAT는 forward에 fake quantization을 넣어 optimizer가 오차를 보며 다시 학습한다.",
      mentions: ["PTQ", "QAT"],
    },
    {
      label: "weight",
      title: "값이 고정된 weight를 낮춘다",
      subtitle: "무엇을 바꾸나",
      diagram: {
        nodes: [PTQ, QAT, WT],
        edges: [{ from: "ptq", to: "wt" }],
        marks: [{ x: 144, y: R[2] + 24, text: "weight만 4-bit면 weight-only", tone: "muted", anchor: "middle" }],
        highlight: ["wt"],
      },
      takeaway: "**weight**는 학습이 끝나면 값이 변하지 않는다",
      narration: "weight만 낮은 정밀도로 저장하는 길이 weight quantization이다. 값이 고정되어 있어 range를 한 번 정하면 된다.",
      mentions: ["weight"],
    },
    {
      label: "activation",
      title: "activation은 입력마다 range가 흔들린다",
      subtitle: "둘 다 낮추면 W8A8",
      diagram: {
        nodes: [PTQ, QAT, WT, ACT],
        edges: [{ from: "ptq", to: "wt" }, { from: "ptq", to: "act" }],
        marks: [{ x: 144, y: R[2] + 24, text: "둘 다 8-bit면 W8A8", tone: "accent", anchor: "middle" }],
        highlight: ["act"],
      },
      takeaway: "**activation**은 weight보다 다루기 어렵다",
      narration: "activation은 forward마다 새로 계산되어 range가 입력에 따라 흔들린다. weight와 activation을 둘 다 8-bit로 낮추면 W8A8이라 적는다.",
      mentions: ["activation", "weight", "W8A8"],
    },
  ],
};
