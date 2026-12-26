import type { ShortDiagram, ShortNode, ShortPulseKind, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
type Row = 0 | 1 | 2 | 3;
function cell(id: string, [label, role]: Cell, col: 0 | 1, row: Row, tone: ShortNode["tone"]): ShortNode {
  return { id, label, role, x: C[col], y: R[row], tone };
}

// 순서가 있는 계산은 한 줄로 잇고, 서로 다른 입력의 결과를 비교할 때는 행을 분리한다.
export function learningDiagrams(zoom: ShortZoom) {
  function trace(first: Cell, next: Cell, result: Cell, last?: Cell): ShortDiagram {
    const nodes = [
      cell("a", first, 0, 0, "accent"), cell("b", next, 1, 0, "base"), cell("c", result, 1, 1, "store"),
    ];
    const edges = [{ from: "a", to: "b" }, { from: "b", to: "c" }];
    if (last) {
      nodes.push(cell("d", last, 0, 1, "store"));
      edges.push({ from: "c", to: "d" });
    }
    return {
      nodes, edges, zoom,
      pulses: [{ from: "a", to: "b", kind: "request" }, { ...edges[edges.length - 1], kind: "payload" }],
      highlight: [last ? "d" : "c"],
    };
  }
  function compare(...rows: readonly (readonly [Cell, Cell])[]): ShortDiagram {
    const edges = rows.map((_, i) => ({ from: "x" + i, to: "y" + i }));
    return {
      nodes: rows.flatMap(([input, outcome], i) => [
        cell("x" + i, input, 0, i as Row, "base"),
        cell("y" + i, outcome, 1, i as Row, "store"),
      ]),
      edges, zoom,
      pulses: edges.map((edge) => ({ ...edge, kind: "payload" as ShortPulseKind })),
      highlight: edges.map((e) => e.to),
    };
  }
  function combine(a: Cell, b: Cell, op: Cell, result: Cell): ShortDiagram {
    return {
      nodes: [cell("a", a, 0, 0, "base"), cell("b", b, 0, 1, "base"), cell("op", op, 1, 0, "accent"), cell("out", result, 1, 1, "store")],
      edges: [{ from: "a", to: "op" }, { from: "b", to: "op" }, { from: "op", to: "out" }],
      pulses: [{ from: "op", to: "out", kind: "payload" }],
      highlight: ["op", "out"], zoom,
    };
  }
  return { trace, compare, combine };
}
