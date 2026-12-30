import {
  SHORT_COL, SHORT_ROW,
  type ShortDiagram, type ShortEdge, type ShortNode, type ShortScene,
} from "../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];
type Line = readonly [left: Cell, right: Cell, caption: string, term: string];

export type Example = {
  label: string;
  question: string;
  title: string;
  layout: "path" | "parallel" | "join";
  rows: readonly [Line, Line, Line];
};

// 두 계산을 대조할 때는 각 열을 위에서 아래로 읽는다. 순서가 있는 계산만
// 오른쪽에서 왼쪽으로 꺾는다. 절을 펼쳐도 이미 읽은 수의 자리는 바뀌지 않는다.
function draw({ rows, layout }: Example, count: number): ShortDiagram {
  const nodes: ShortNode[] = [];
  const edges: ShortEdge[] = [];
  const link = (a: number, b: number) => edges.push({ from: nodes[a].id, to: nodes[b].id });
  // 다음 줄의 제목은 남겨 두고 그 단계에 이르면 값을 밝힌다.
  for (let i = 0; i < rows.length; i++) {
    const [left, right] = rows[i];
    for (const [j, [label, role]] of [left, right].entries()) {
      const column = layout === "path" && i === 1 ? 1 - j : j;
      nodes.push({
        id: "cell" + nodes.length, label, role: i < count ? role : undefined,
        x: SHORT_COL[column], y: SHORT_ROW[i] + (i < count ? 0 : 6),
        tone: i >= count ? "muted" : i === 2 ? "store" : i === 0 ? "accent" : "base",
      });
    }
    if (i >= count) continue;
    const first = i * 2;
    if (layout === "path") {
      if (i) link(first - 1, first);
      link(first, first + 1);
    } else if (i) {
      link(first - 2, first);
      link(first - 1, first + 1);
      if (i === 2 && layout === "join") link(first, first + 1);
    }
  }
  return {
    nodes, edges, highlight: nodes.slice(2 * count - 2, 2 * count).map(({ id }) => id),
    pulses: edges.map((edge, i) => ({
      ...edge, kind: "payload", delay: 0.22 * (layout === "path" ? i : Math.floor(i / 2)),
    })),
  };
}

export function overview(example: Example): ShortScene {
  const { label, title, question, rows } = example;
  return {
    label, title, subtitle: question, diagram: draw(example, 3),
    takeaway: rows[2][2],
    narration: rows.map((row) => row[2].replaceAll("**", "")).join(" "),
    mentions: rows.map((row) => row[3]),
  };
}

export function explain(example: Example): ShortScene[] {
  return example.rows.map(([[a, av], [b, bv], caption, term], step) => ({
    label: b, title: a + " · " + b, subtitle: "",
    diagram: draw(example, step + 1), takeaway: caption,
    narration: a + " " + av + ", " + b + " " + bv + ". " + caption.replaceAll("**", ""),
    mentions: [term],
  }));
}
