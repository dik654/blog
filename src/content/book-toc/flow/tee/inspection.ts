import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortNode,
  type ShortZoom,
} from "../../../../components/viz/short-explainer-types.ts";

type Check = readonly [label: string, role: string];
const slots = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

// 급여 요청 한 건의 확인 순서를 두 칸씩 내려가며 읽는다.
export function inspection(steps: readonly Check[], zoom?: ShortZoom): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[slots[i][0]], y: R[slots[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom, nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}
