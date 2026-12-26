import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/image-training-stages의 절 머리 흐름 그림. 기존 그림이 없는 pseudo-label 절에만 둔다. 숫자는 글의 예(가정)다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 3절 pseudo-label */
export const IT_PSEUDO: ShortExplainerSpec = {
  id: "it-pseudo",
  tag: "3절 임시 label",
  question: "언제 loss에 넣나?",
  scenes: [
    {
      label: "약하게",
      title: "약하게 바꾼 화면에서 답을 읽는다",
      subtitle: "label 없는 u-042",
      diagram: { nodes: [N("req", "요청 하나", "u-042", C[0], R[0], "accent"), N("weak", "약한 변형", "신발 .96", C[1], R[1])], edges: [{ from: "req", to: "weak" }], pulses: [{ from: "req", to: "weak", kind: "payload" }] },
      takeaway: "**요청 하나**는 **약한 변형**에서 먼저 읽힌다",
      narration: "요청 하나는 label이 없는 이미지 u-042다. 약한 변형에서 현재 모델이 신발에 .96을 준다.",
      mentions: ["요청 하나", "약한 변형"],
    },
    {
      label: "기준",
      title: "확신이 기준을 넘을 때만 임시 답이 된다",
      subtitle: ".96≥.95",
      diagram: { nodes: [N("req", "요청 하나", "u-042", C[0], R[0]), N("weak", "약한 변형", "신발 .96", C[1], R[1]), N("gate", "통과 기준", ".95 이상", C[0], R[2], "accent")], edges: [{ from: "req", to: "weak" }, { from: "weak", to: "gate" }], pulses: [{ from: "weak", to: "gate", kind: "payload" }], highlight: ["gate"] },
      takeaway: "**통과 기준**은 정답 보장이 아니다",
      narration: "통과 기준 .95를 넘었으니 신발이 임시 label이 된다. 이 값은 loss에 넣을지 정할 뿐 정답을 보장하지 않는다.",
      mentions: ["통과 기준"],
    },
    {
      label: "강하게",
      title: "같은 이미지를 강하게 바꿔 따라가게 한다",
      subtitle: "loss .3285",
      diagram: { nodes: [N("req", "요청 하나", "u-042", C[0], R[0]), N("weak", "약한 변형", "신발 .96", C[1], R[1], "muted"), N("gate", "통과 기준", ".95 이상", C[0], R[2]), N("strong", "강한 변형", "신발 .72", C[1], R[2], "accent")], edges: [{ from: "gate", to: "strong" }], pulses: [{ from: "gate", to: "strong", kind: "request" }], highlight: ["strong"] },
      takeaway: "**강한 변형**의 확률로 loss를 만든다",
      narration: "강한 변형에서 신발 확률이 .72라면 loss는 −ln(.72)=.3285다. 기준을 못 넘긴 이미지는 loss에 들어가지 않는다.",
      mentions: ["강한 변형"],
    },
  ],
};
