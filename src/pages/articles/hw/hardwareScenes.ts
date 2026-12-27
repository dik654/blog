import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [0, 3]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

type Step = readonly [label: string, value: string, takeaway: string, narration: string];

/** 첫 항목에서 지금 보고 있는 단계까지의 경로를 장면마다 하나씩 늘린다. */
export function hardwareScenes(first: Cell, steps: Step[]): ShortExplainerSpec["scenes"] {
  const cells: Cell[] = [first];
  return steps.map(([label, value, takeaway, narration]) => {
    cells.push([label, value]);
    const mentions = [label, value].filter((term) => (takeaway + narration).includes(term));
    return {
      label, title: label + " · " + value, subtitle: first[0] + " · " + first[1],
      diagram: draw(cells), takeaway, narration, mentions,
    };
  });
}
