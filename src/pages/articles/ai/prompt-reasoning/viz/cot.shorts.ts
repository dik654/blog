/** 본문 대응: #chain-of-thought — 풀이 경로·답·검증기 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  q: { id: "q", label: "문제", role: "조건이 여럿", x: C[0], y: R[0] },
  s: { id: "s", label: "중간 풀이", role: "식과 상태", x: C[1], y: R[0] },
  ans: { id: "ans", label: "최종 답", role: "숫자 하나", x: C[1], y: R[1] },
  w: { id: "w", label: "그럴듯함", role: "증명은 아님", x: C[0], y: R[1] },
  v: { id: "v", label: "외부 검증", role: "모델 밖 판정", x: C[0], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "q", to: "s" },
  { from: "s", to: "ans" },
  { from: "ans", to: "w" },
  { from: "w", to: "v" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const PR_COT_SHORT: ShortExplainerSpec = {
  id: "pr-cot",
  tag: "풀이 경로",
  question: "풀이는 증명서인가?",
  scenes: [
    {
      label: "풀이",
      title: "답을 내기 전에 중간 식을 만든다",
      subtitle: "CoT가 끌어내는 것",
      diagram: draw(["q", "s", "ans"], ["q", "s", "ans"]),
      takeaway: "**중간 풀이**를 만들면 더 잘 풀리기도 한다",
      narration: "조건이 여럿인 문제는 중간 풀이를 순서대로 만든 뒤 최종 답을 낼 때 더 잘 풀리는 경우가 있다.",
      mentions: ["중간 풀이", "문제", "최종 답"],
    },
    {
      label: "한계",
      title: "읽기 좋은 풀이가 맞는 풀이는 아니다",
      subtitle: "실제 내부 과정도 아닐 수 있다",
      diagram: draw(["q", "s", "ans", "w"], ["w"]),
      takeaway: "**그럴듯함**은 정답의 증거가 아니다",
      narration: "풀이 문장은 답과 함께 생성된 글이라서 그럴듯함만으로는 증명이 되지 않는다.",
      mentions: ["그럴듯함"],
    },
    {
      label: "검증",
      title: "판정은 모델 밖에서 한다",
      subtitle: "계산·source·환경으로 확인",
      diagram: draw(["q", "s", "ans", "w", "v"], ["v"]),
      takeaway: "**외부 검증**이 최종 답을 다시 확인한다",
      narration: "외부 검증은 계산이면 test로, 검색이면 source span으로 최종 답을 판정한다.",
      mentions: ["외부 검증", "최종 답"],
    },
  ],
};
