import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/vision-transformer의 절 머리 흐름 그림. 절 전체를 보이는 그림이 없는 patch-embedding·boundary 절에만 둔다. 숫자는 글의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* patch-embedding */
export const VT_PATCH: ShortExplainerSpec = {
  id: "vt-patch",
  tag: "2절 patch 순서열",
  question: "그림이 순서열이 되려면?",
  scenes: [
    {
      label: "나누기",
      title: "겹치지 않는 조각 196개로 나눈다",
      subtitle: "P=16",
      diagram: { nodes: [N("req", "요청 하나", "224×224×3", C[0], R[0], "accent"), N("patch", "조각", "196개", C[1], R[1])], edges: [{ from: "req", to: "patch" }], pulses: [{ from: "req", to: "patch", kind: "payload" }] },
      takeaway: "**요청 하나**가 **조각** 196개가 된다",
      narration: "요청 하나는 224×224×3 이미지다. 16×16 조각으로 겹치지 않게 나누면 조각은 196개다.",
      mentions: ["요청 하나", "조각"],
    },
    {
      label: "투영",
      title: "같은 행렬이 조각마다 D차원을 만든다",
      subtitle: "768개 값→D",
      diagram: { nodes: [N("req", "요청 하나", "224×224×3", C[0], R[0]), N("patch", "조각", "196개", C[1], R[1]), N("proj", "공유 투영", "768→D", C[0], R[2], "accent")], edges: [{ from: "req", to: "patch" }, { from: "patch", to: "proj" }], pulses: [{ from: "patch", to: "proj", kind: "payload" }], highlight: ["proj"] },
      takeaway: "**공유 투영**은 stride P convolution과 같다",
      narration: "조각마다 값 768개가 있고 공유 투영이 길이 D 벡터로 바꾼다. 펼치는 순서가 같으면 stride 16 convolution과 같은 계산이다.",
      mentions: ["공유 투영", "조각"],
    },
    {
      label: "순서열",
      title: "[CLS]와 위치를 더해 197개로 만든다",
      subtitle: "196+1",
      diagram: { nodes: [N("req", "요청 하나", "224×224×3", C[0], R[0], "muted"), N("patch", "조각", "196개", C[1], R[1], "muted"), N("proj", "공유 투영", "768→D", C[0], R[2]), N("seq", "순서열", "197개", C[1], R[2], "accent")], edges: [{ from: "proj", to: "seq" }], pulses: [{ from: "proj", to: "seq", kind: "request" }], highlight: ["seq"] },
      takeaway: "**순서열**은 [CLS]까지 197이다",
      narration: "맨 앞에 [CLS]를 붙이고 위치 벡터를 더하면 순서열 길이는 197이다. P를 바꾸면 투영 모양과 위치 격자가 함께 달라진다.",
      mentions: ["순서열"],
    },
  ],
};

/* boundary */
export const VT_BOUND: ShortExplainerSpec = {
  id: "vt-bound",
  tag: "4절 확정한 것",
  question: "어디까지 말했나?",
  scenes: [
    {
      label: "계약",
      title: "조각 크기·투영·위치가 입력을 정한다",
      subtitle: "바뀌면 함께 바뀐다",
      diagram: { nodes: [N("req", "요청 하나", "이미지 한 장", C[0], R[0], "accent"), N("in", "입력 계약", "P·D·위치", C[1], R[1])], edges: [{ from: "req", to: "in" }], pulses: [{ from: "req", to: "in", kind: "payload" }] },
      takeaway: "**입력 계약**이 모양과 비용을 정한다",
      narration: "요청 하나가 어떤 순서열이 되는지는 입력 계약, 곧 조각 크기와 투영, 위치와 특수 token이 정한다.",
      mentions: ["요청 하나", "입력 계약"],
    },
    {
      label: "비용",
      title: "이 계약이 attention 비용과 호환성을 바꾼다",
      subtitle: "shape와 checkpoint",
      diagram: { nodes: [N("req", "요청 하나", "이미지 한 장", C[0], R[0]), N("in", "입력 계약", "P·D·위치", C[1], R[1]), N("eff", "함께 변함", "비용·호환", C[0], R[2], "accent")], edges: [{ from: "in", to: "eff" }], pulses: [{ from: "in", to: "eff", kind: "request" }], highlight: ["eff"] },
      takeaway: "**함께 변함**: 입력 shape와 attention 비용",
      narration: "함께 변함은 입력 shape, attention 비용, checkpoint 호환성 셋을 가리킨다. 계약이 달라지면 셋이 같이 바뀐다.",
      mentions: ["함께 변함"],
      textOnly: ["입력 계약"],
    },
    {
      label: "남김",
      title: "backbone 선택과 배포는 다른 글에서 정한다",
      subtitle: "측정이 따로 필요",
      diagram: { nodes: [N("req", "요청 하나", "이미지 한 장", C[0], R[0], "muted"), N("in", "입력 계약", "P·D·위치", C[1], R[1]), N("eff", "함께 변함", "비용·호환", C[0], R[2], "muted"), N("next", "실측과 인계", "다음 글", C[1], R[2], "accent")], edges: [{ from: "eff", to: "next" }], pulses: [{ from: "eff", to: "next", kind: "request" }], highlight: ["next"] },
      takeaway: "선택은 **실측과 인계**의 몫이다",
      narration: "품질·지연·메모리를 재는 일과 checkpoint를 넘겨받는 검증은 실측과 인계 글에서 다룬다.",
      mentions: ["실측과 인계"],
    },
  ],
};
