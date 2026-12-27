import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #boundary. 앞 판례를 새 사건에 쓸 때 차례로 묻는 네 질문이다. 구급차 사건은 가정 사례다.
const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string): ShortNode => ({
  id, x: C[col], y: R[row], label, role,
});

const ALL: readonly ShortNode[] = [
  node("case", 0, 0, "사건 한 건", "구급차 사건"),
  node("q1", 1, 0, "앞선 이유", "질문과 이유"),
  node("q2", 1, 1, "사실 비교", "같은가?"),
  node("answer", 0, 1, "두 갈래", "따르기·구별"),
  node("q3", 1, 2, "이유 버리기", "누가·어떻게"),
  node("cost", 0, 2, "비용 비교", "유지·변경"),
  node("q4", 1, 3, "닿는 범위", "어느 사건까지"),
  node("three", 0, 3, "세 사건", "현재·진행·확정"),
];

const LINKS: readonly (readonly [string, string])[] = [
  ["case", "q1"], ["q1", "q2"], ["q2", "answer"], ["q2", "q3"], ["q3", "cost"], ["q3", "q4"], ["q4", "three"],
];

function diagram(count: number, highlight: readonly string[]): ShortScene["diagram"] {
  const nodes = ALL.slice(0, count);
  const ids = new Set(nodes.map((item) => item.id));
  const edges = LINKS.filter(([a, b]) => ids.has(a) && ids.has(b)).map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    nodes: nodes.map((item) => ({ ...item, tone: highlight.includes(item.id) ? "accent" : "base" })),
    edges,
    pulses: [{ ...last, kind: "request" }],
    highlight,
  };
}

export const FOUR_QUESTIONS_SHORT: ShortExplainerSpec = {
  id: "pl-law-prec-ask",
  tag: "네 질문",
  question: "새 사건에서 무엇부터 볼까?",
  scenes: [
    {
      label: "이유 찾기",
      title: "첫째, 앞 판결의 질문과 이유",
      subtitle: "(가정) 새로 온 구급차 사건",
      diagram: diagram(3, ["q1"]),
      takeaway: "**앞선 이유**부터 찾는다",
      narration: "새로 온 구급차 사건을 풀려면 앞 판결이 답한 법적 질문과 결론에 필요했던 앞선 이유부터 찾는다.",
      mentions: ["구급차", "앞선 이유"],
    },
    {
      label: "사실 비교",
      title: "둘째, 중요한 사실이 같은가",
      subtitle: "같으면 따르고 다르면 구별",
      diagram: diagram(4, ["q2", "answer"]),
      takeaway: "**사실 비교**에서 따르기와 구별이 갈린다",
      narration: "사실 비교 결과가 같으면 해당 법체계와 법원 위계가 요구하는 힘에 맞춰 따른다. 다르면 그 차이가 이유와 어떻게 연결되는지를 설명해 구별한다.",
      mentions: ["사실 비교"],
    },
    {
      label: "변경",
      title: "셋째, 이유를 버리려 한다면",
      subtitle: "권한과 절차, 두 비용",
      diagram: diagram(6, ["q3", "cost"]),
      takeaway: "**이유 버리기**에는 권한과 절차 확인이 따른다",
      narration: "이유 버리기를 하려면 누가 어떤 절차로 바꿀 수 있는지를 보고, 유지하는 비용과 바꾸는 비용의 비교도 한다.",
      mentions: ["이유 버리기", "누가"],
    },
    {
      label: "범위",
      title: "넷째, 새 판단은 어디까지 닿나",
      subtitle: "시간에 따른 세 사건",
      diagram: diagram(8, ["q4", "three"]),
      takeaway: "**세 사건**은 따로 본다",
      narration: "현재 사건, 진행 중인 사건, 확정된 사건의 세 사건 가운데 어디까지 닿는 범위인지를 따로 확인한다. 소급효와 재심 규칙은 나라와 법 분야마다 다르다.",
      mentions: ["세 사건", "닿는 범위"],
    },
  ],
};
