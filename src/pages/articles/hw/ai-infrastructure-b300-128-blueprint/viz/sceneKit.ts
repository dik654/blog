import type { ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 이 글의 절 머리 흐름 그림이 함께 쓰는 두 칸 × 네 줄 격자 도우미. 칸(col)은 0·1, 줄(row)은 0~3이다. */
export type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

/**
 * 장면 하나를 만든다. cells는 앞 장면까지의 상자에 이번 장면의 새 상자(최대 2개)를 더한 것이고,
 * flows는 "from>to" 꼴의 화살표 목록이다. 마지막 화살표에 요청 점이 움직인다.
 * note는 상자가 두 개뿐인 첫 장면에서 무대 아래쪽에 적는 한 줄이다.
 */
export function flowScene(
  text: Pick<ShortScene, "label" | "title" | "subtitle" | "takeaway" | "narration" | "mentions">,
  cells: readonly Cell[],
  flows: readonly string[],
  highlight: readonly string[],
  note?: string,
): ShortScene {
  const edges = flows.map((flow) => {
    const [from, to] = flow.split(">");
    return { from, to };
  });
  const last = edges[edges.length - 1];
  return {
    ...text,
    diagram: {
      nodes: cells.map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" })),
      edges,
      pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [],
      marks: note ? [{ x: 144, y: 108, text: note, tone: "muted" as const, anchor: "middle" as const }] : [],
      highlight,
    },
  };
}
