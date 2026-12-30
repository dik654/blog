import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/regularization-practice의 audit 절 머리 흐름 그림. 값은 본문의 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const RG_AUDIT: ShortExplainerSpec = {
  id: "rg-audit",
  tag: "3절 원인 감사",
  question: "무엇부터 지우나?",
  scenes: [
    {
      label: "누출",
      title: "같은 사람의 정보가 양쪽에 섞였나",
      subtitle: "split leakage",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 사용자", C[0], R[0], "accent"), N("tr", "train", "갱신에 씀", C[1], R[0], "base"), N("va", "validation", "같은 사용자", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "tr" }, { from: "tr", to: "va" }],
        pulses: [{ from: "tr", to: "va", kind: "request" }],
        highlight: ["req", "va"],
      },
      takeaway: "**train**과 **validation**이 겹치면 점수를 믿을 수 없다",
      narration: "자료 한 행과 같은 사용자의 연속 event가 train과 validation에 함께 들어가면 누출이다.",
      mentions: ["자료 한 행", "train", "validation"],
    },
    {
      label: "처리",
      title: "두 split이 같은 방식으로 처리됐나",
      subtitle: "transform·분모",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 사용자", C[0], R[0], "accent"), N("tr", "train", "갱신에 씀", C[1], R[0], "base"), N("va", "validation", "같은 사용자", C[1], R[1], "base"), N("pm", "처리 불일치", "변환·분모", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "tr" }, { from: "tr", to: "va" }, { from: "va", to: "pm" }],
        pulses: [{ from: "va", to: "pm", kind: "request" }],
        highlight: ["req", "pm"],
      },
      takeaway: "**처리 불일치**는 간격을 가짜로 만든다",
      narration: "validation만 다른 normalization 통계를 쓰거나 label mapping이 다르면 처리 불일치다.",
      mentions: ["처리 불일치"],
    },
    {
      label: "잡음",
      title: "정답과 population도 확인한다",
      subtitle: "label noise·shift",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 사용자", C[0], R[0], "accent"), N("tr", "train", "갱신에 씀", C[1], R[0], "base"), N("va", "validation", "같은 사용자", C[1], R[1], "base"), N("pm", "처리 불일치", "변환·분모", C[0], R[1], "base"), N("nz", "잡음·이동", "label·분포", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "tr" }, { from: "tr", to: "va" }, { from: "va", to: "pm" }, { from: "pm", to: "nz" }],
        pulses: [{ from: "pm", to: "nz", kind: "request" }],
        highlight: ["req", "nz"],
      },
      takeaway: "**잡음·이동**도 capacity 문제와 다르다",
      narration: "validation label 오류는 loss를 올리고, 지역이나 기간이 다른 population은 간격을 만든다.",
      mentions: ["잡음·이동"],
    },
    {
      label: "남은 것",
      title: "학습 오차가 낮은데도 간격이 계속 커진다",
      subtitle: "그때 regularizer",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 사용자", C[0], R[0], "accent"), N("tr", "train", "갱신에 씀", C[1], R[0], "base"), N("va", "validation", "같은 사용자", C[1], R[1], "base"), N("pm", "처리 불일치", "변환·분모", C[0], R[1], "base"), N("nz", "잡음·이동", "label·분포", C[0], R[2], "base"), N("of", "과적합", "자유도를 제한", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "tr" }, { from: "tr", to: "va" }, { from: "va", to: "pm" }, { from: "pm", to: "nz" }, { from: "nz", to: "of" }],
        pulses: [{ from: "nz", to: "of", kind: "request" }],
        highlight: ["req", "of"],
      },
      takeaway: "**과적합**으로 확인된 간격에만 regularizer를 쓴다",
      narration: "네 원인을 지우고도 training error는 낮은데 간격만 계속 커지면 과적합이다. regularizer는 이때 자유도를 제한한다.",
      mentions: ["과적합"],
    },
  ],
};
