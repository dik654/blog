// 장면 1 overview, 2 information-boundary, 3 guardrails, 4 receipt
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/metric-selection-protocol. 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "평가 지표", "출시 선택"], origin: { x: 222, y: 25 } } as const;

type Scene = readonly [label: string, title: string, subtitle: string, objectRole: string, box: string, role: string, takeaway: string, narration: string];

const SLOTS = [[C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]]] as const;

/** 한 묶음 안에서는 상자가 하나씩 늘고, 새 묶음은 앞 묶음의 마지막 상자를 이어받아 다시 시작한다. */
function phase(list: readonly Scene[], carry: readonly [string, string] | null) {
  return list.map(([label, title, subtitle, objectRole, box, , takeaway, narration], index) => {
    const boxes: (readonly [string, string, string])[] = list.slice(0, index + 1).map((s, i) => [`${s[4]}-${i}`, s[4], s[5]]);
    if (carry) boxes.unshift(["carry", carry[0], carry[1]]);
    const nodes: ShortNode[] = [
      { id: "obj", label: "release-27", role: objectRole, x: C[0], y: R[0], tone: "store" },
      ...boxes.map(([id, l, r], i): ShortNode => ({ id, label: l, role: r, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === boxes.length - 1 ? "accent" : "base" })),
    ];
    const ids = nodes.map((n) => n.id);
    const edges = ids.slice(1).map((to, i) => ({ from: ids[i], to }));
    const last = edges[edges.length - 1];
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
      takeaway,
      narration,
      mentions: [box],
    };
  });
}

const PHASE_1: readonly Scene[] = [
  ["출시 질문", "손실이 낮다고 출시 후보는 아니다", "1절 · 문제", "학습 산출물 셋", "출시 질문", "손실만 아님", "**출시 질문**은 안전과 지연을 함께 묻는다", "release-27의 출시 질문은 학습 손실만으로 답할 수 없다."],
  ["자료 권한", "자료마다 바꿀 수 있는 값이 다르다", "2절 · 경계", "정책 P17 등 넷", "자료 권한", "셋으로 나눔", "**자료 권한**을 셋으로 나눈다", "release-27은 train, validation, outer의 자료 권한을 나눠 만든다."],
  ["필수 기준", "통과한 정책끼리만 비용을 본다", "3절 · 선택", "P17 선택", "필수 기준", ".80·100ms", "**필수 기준**을 넘은 뒤 비용을 비교한다", "release-27의 후보는 필수 기준을 통과한 P17·P24-L 가운데 고른다."],
  ["승인", "절차를 고정하고 한 번 판정한다", "4절 · 승인", "P17로 고정", "최종 승인", "outer-v3", "**최종 승인**은 불리한 경계로 한다", "release-27은 outer-v3에서 최종 승인을 한 번 받는다."],
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-msp-art",
  tag: "4장 더 읽기",
  question: "어떤 후보를 출시할까?",
  scenes: [...phase(PHASE_1, null)],
};
