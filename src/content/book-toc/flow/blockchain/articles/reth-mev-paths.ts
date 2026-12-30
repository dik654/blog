import type { ShortDiagram, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 두 조립 작업은 병렬이다. 서명 전과 뒤의 실패 역시 한 번의 실행에서 차례로 일어나는 사건이 아니다.
const layouts = {
  parallel: { cells: [[0, 0], [0, 1], [1, 0], [1, 1]], links: [[0, 1], [0, 2], [1, 3], [2, 3]] },
  external: { cells: [[0, 0], [0, 1], [1, 0], [1, 1]], links: [[0, 1], [0, 2], [2, 3]] },
  failure: { cells: [[0, 0], [0, 1], [1, 1], [0, 2]], links: [[0, 1], [1, 2], [1, 3]] },
} as const;

export function withPaths(diagram: ShortDiagram, name: keyof typeof layouts): ShortDiagram {
  const { cells, links } = layouts[name];
  const nodes = diagram.nodes.map((node, i) => {
    const [col, row] = cells[i];
    return { ...node, x: C[col], y: R[row] };
  });
  const edges = links.filter(([, to]) => to < nodes.length)
    .map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
  const pulses = edges.filter(({ to }) => diagram.highlight?.includes(to))
    .map(edge => ({ ...edge, kind: "request" as const }));
  return { ...diagram, nodes, edges, pulses };
}

export function pathsFor(name: keyof typeof layouts) {
  return (scene: ShortScene): ShortScene => ({ ...scene, diagram: withPaths(scene.diagram, name) });
}
