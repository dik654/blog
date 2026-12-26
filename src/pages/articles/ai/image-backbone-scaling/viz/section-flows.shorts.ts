import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/image-backbone-scaling의 절 머리 흐름 그림. 기존 그림이 없는 resolution-cost 절에만 둔다. 숫자는 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 2절 resolution-cost */
export const IB_RESOLUTION: ShortExplainerSpec = {
  id: "ib-resolution",
  tag: "2절 해상도 비용",
  question: "한 변이 두 배면?",
  scenes: [
    {
      label: "자르기",
      title: "한 변을 patch 한 변으로 나눈다",
      subtitle: "224÷16=14칸",
      diagram: { nodes: [N("req", "요청 하나", "224px 사진", C[0], R[0], "accent"), N("side", "한 축 칸", "14칸", C[1], R[1])], edges: [{ from: "req", to: "side" }], pulses: [{ from: "req", to: "side", kind: "payload" }] },
      takeaway: "**요청 하나**는 **한 축 칸** 14개로 나뉜다",
      narration: "요청 하나는 224px 사진이다. patch 한 변이 16이면 한 축 칸은 14개다.",
      mentions: ["요청 하나", "한 축 칸"],
    },
    {
      label: "곱하기",
      title: "두 축을 곱하면 token 수다",
      subtitle: "14×14=196",
      diagram: { nodes: [N("req", "요청 하나", "224px 사진", C[0], R[0]), N("side", "한 축 칸", "14칸", C[1], R[1]), N("tok", "토큰", "196개", C[0], R[2], "accent")], edges: [{ from: "req", to: "side" }, { from: "side", to: "tok" }], pulses: [{ from: "side", to: "tok", kind: "payload" }], highlight: ["tok"] },
      takeaway: "**토큰**은 196개다",
      narration: "높이와 너비의 칸을 곱하면 토큰 196개가 된다. special token은 빼고 센다.",
      mentions: ["토큰"],
    },
    {
      label: "짝",
      title: "전역 attention은 모든 짝을 만든다",
      subtitle: "196²=38,416",
      diagram: { nodes: [N("req", "요청 하나", "224px 사진", C[0], R[0]), N("side", "한 축 칸", "14칸", C[1], R[1]), N("tok", "토큰", "196개", C[0], R[2]), N("pair", "점수 항목", "38,416개", C[1], R[2], "accent")], edges: [{ from: "side", to: "tok" }, { from: "tok", to: "pair" }], pulses: [{ from: "tok", to: "pair", kind: "payload" }], highlight: ["pair"] },
      takeaway: "**점수 항목**은 토큰 수의 제곱이다",
      narration: "한 head, 한 layer에서 점수 항목은 토큰 수를 제곱한 38,416개다.",
      mentions: ["점수 항목"],
    },
    {
      label: "두 배",
      title: "448px이면 토큰 4배, 점수 16배",
      subtitle: "784개, 614,656개",
      diagram: { nodes: [N("req", "요청 하나", "448px 사진", C[0], R[0]), N("side", "한 축 칸", "28칸", C[1], R[1]), N("tok", "토큰", "784개", C[0], R[2]), N("pair", "점수 항목", "614,656개", C[1], R[2], "accent")], edges: [{ from: "side", to: "tok" }, { from: "tok", to: "pair" }], pulses: [{ from: "tok", to: "pair", kind: "payload" }], highlight: ["pair"] },
      takeaway: "**토큰**은 4배, **점수 항목**은 16배가 된다",
      narration: "한 변이 448px가 되면 토큰은 784개로 4배, 점수 항목은 614,656개로 16배다. CNN의 공간 위치는 4배다. 구조식일 뿐 실제 지연은 장비에서 잰다.",
      mentions: ["토큰", "점수 항목"],
    },
  ],
};
