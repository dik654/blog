import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 전기요금 글 why-two 절 머리 흐름 그림. 값은 본문의 값이다. */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const POS = [[0, 0], [1, 1], [1, 2], [0, 2], [0, 3], [1, 3]] as const;

/** 앞 count개 상자를 대각선으로 내려가 꺾이는 길에 놓는다. 마지막 두 칸 사이의 점이 이번 장면의 이동이다. */
function chain(boxes: readonly Box[], count: number): ShortDiagram {
  const nodes: ShortNode[] = boxes.slice(0, count).map(([label, role, tone], i) => ({ id: `p${i}`, label, role, tone: tone ?? "base", x: C[POS[i][0]], y: R[POS[i][1]] }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return { nodes, edges, highlight: [nodes[nodes.length - 1].id], pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })) };
}

const WHY_TWO_BOXES: readonly Box[] = [
  ["전력회사", "두 가지를 판다", "accent"],
  ["연료값", "쓴 양에 비례"],
  ["설비값", "최대에 맞춤", "accent"],
  ["여름·겨울", "꼭대기를 봄"],
  ["재는 자리", "PUE 분모"],
];
export const WHY_TWO: ShortExplainerSpec = {
  id: "bill-why", tag: "전기 요금", question: "왜 두 갈래로 받을까?",
  scenes: [
    {
      label: "두 가지", title: "파는 것은 전기와 설비 두 가지다", subtitle: "연료와 설비",
      diagram: chain(WHY_TWO_BOXES, 2),
      takeaway: "**전력회사**는 먼저 **연료값**을 받는다",
      narration: "전력회사는 발전소가 태운 연료만큼의 전기를 판다. 그 연료값은 쓴 양에 비례한다.",
      mentions: ["전력회사", "연료값"],
    },
    {
      label: "설비값", title: "설비는 가장 많이 쓰는 때에 맞춘다", subtitle: "변압기·선로·발전",
      diagram: chain(WHY_TWO_BOXES, 3),
      takeaway: "**설비값**은 최대치 요금으로 거둔다",
      narration: "변압기와 선로, 발전 설비는 고객이 가장 많이 쓰는 순간에 맞춰 깔아야 해서 설비값이 따로 있다.",
      mentions: ["설비값"],
    },
    {
      label: "계절", title: "여름과 겨울의 꼭대기가 1년을 정한다", subtitle: "래칫 대상 달",
      diagram: chain(WHY_TWO_BOXES, 4),
      takeaway: "**여름·겨울** 달의 최대가 열두 달 남는다",
      narration: "최대치 요금은 아무 달이 아니라 전국 수요가 치솟는 여름·겨울 달의 최대를 본다.",
      mentions: ["여름·겨울"],
    },
    {
      label: "효율", title: "두 번째 질문은 어디서 재느냐다", subtitle: "서버 전력의 위치",
      diagram: chain(WHY_TWO_BOXES, 5),
      takeaway: "**재는 자리**가 위일수록 효율이 좋아 보인다",
      narration: "서버 전력을 위쪽에서 잴수록 아래의 손실이 서버 몫이 되어 분모가 커진다. 그래서 재는 자리를 함께 적는다.",
      mentions: ["재는 자리"],
    },
  ],
};
