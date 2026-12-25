import type { ShortDiagram, ShortEdge, ShortNode } from "@/components/viz/short-explainer-types";

/**
 * 장면마다 앞 그림에 상자를 하나씩 더하는 묶음을 짧게 쓰기 위한 도우미입니다.
 * nodes의 앞 count개만 보이고, 선은 양 끝 상자가 모두 보일 때만 그립니다. 강조는 기본이 마지막 상자입니다.
 * swap은 그 장면에서만 상자의 역할·색을 바꿀 때 씁니다. React를 쓰지 않는 순수 함수라 node 감사도 그대로 읽습니다.
 */
type Extra = Omit<ShortDiagram, "nodes" | "edges"> & {
  swap?: Record<string, Partial<ShortNode>>;
  edges?: readonly ShortEdge[];
};

export function grow(
  nodes: readonly ShortNode[],
  edges: readonly ShortEdge[],
  count: number,
  extra: Extra = {},
): ShortDiagram {
  const { swap, edges: custom, ...rest } = extra;
  const shown = nodes.slice(0, count).map((node) => (swap?.[node.id] ? { ...node, ...swap[node.id] } : node));
  const ids = new Set(shown.map((node) => node.id));
  return {
    nodes: shown,
    edges: custom ?? edges.filter((edge) => ids.has(edge.from) && ids.has(edge.to)),
    highlight: [shown[shown.length - 1].id],
    ...rest,
  };
}
