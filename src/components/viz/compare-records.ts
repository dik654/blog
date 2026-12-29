import { SHORT_COL, SHORT_ROW, type ShortNode, type ShortExplainerSpec } from "./short-explainer-types.ts";

type Entry = [name: string, value: string];
type Row = {
  label: string;
  left: Entry;
  right: Entry;
  title: string;
  takeaway: string;
  narration: string;
  mentions: string[];
};

// 두 사례는 각각 위에서 아래로 읽는다. 한 장면에서 같은 높이의 기록끼리 비교한다.
export function compareRecords(tag: string, question: string, rows: [Row, Row, Row]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag, question,
    scenes: rows.map(({ label, left, right, title, takeaway, narration, mentions }, current) => {
      const nodes = rows.flatMap((row, i) =>
        [row.left, row.right].map(([name, value], side): ShortNode => ({
          id: "r" + i + "c" + side,
          x: SHORT_COL[side],
          y: [SHORT_ROW[0], 113, SHORT_ROW[3]][i],
          label: name,
          role: value,
          tone: i === current ? (side ? "store" : "accent") : i < current ? "base" : "muted",
        })),
      );
      const edges = nodes.slice(2).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: i >= current * 2 }));
      const active = nodes.slice(2 * current, 2 * current + 2);
      return {
        label, title, subtitle: left[0] + " · " + right[0],
        diagram: {
          nodes, edges,
          highlight: active.map((node) => node.id),
          pulses: current === 0 ? [] : active.map((node, side) => ({
            from: nodes[(current - 1) * 2 + side].id,
            to: node.id,
            kind: "payload" as const,
          })),
        },
        takeaway, narration, mentions,
      };
    }),
  };
}
