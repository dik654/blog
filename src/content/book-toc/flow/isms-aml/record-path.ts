import { SHORT_COL, SHORT_ROW } from "../../../../components/viz/short-explainer-types.ts";
import type { ShortDiagram, ShortNode, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";

type Step = readonly [question: string, before: string, after: string];
type RecordPair = readonly [title: string, first: string, a: string, second: string, b: string];

// 위에서는 한 사건의 처리 순서를 따라간다. 아래 두 칸에는 그 단계에서 대조할 기록을 둔다.
export function recordPath(steps: readonly Step[], zoom?: ShortZoom) {
  return (index: number, pair?: RecordPair): ShortDiagram => {
    const current = index - 1;
    if (!steps[current] || steps.length > (pair ? 6 : 8)) throw new RangeError("그림의 단계 수를 확인한다");
    const nodes: ShortNode[] = steps.map(([label, before, after], i) => {
      const row = Math.floor(i / 2);
      return {
        id: "step" + i,
        x: SHORT_COL[row % 2 ? 1 - i % 2 : i % 2],
        y: SHORT_ROW[row],
        label,
        role: i <= current ? after : before,
        tone: i === current ? "accent" : i < current ? "base" : "muted",
      };
    });
    const links = nodes.slice(1).map((node, i) => ({
      from: nodes[i].id, to: node.id, dashed: i >= current,
    }));
    const active = nodes[current].id;
    const start = Math.max(0, current - 1);
    const pulses = links.slice(start, Math.max(1, current)).map(({ from, to }) => ({
      from, to, kind: "request" as const,
    }));
    if (!pair) return { nodes, edges: links, pulses, highlight: [active], zoom };

    const [title, left, a, right, b] = pair;
    const y = SHORT_ROW[Math.ceil(steps.length / 2)];
    nodes.push(
      { id: "record-a", x: SHORT_COL[0], y, label: left, role: a, tone: "store" },
      { id: "record-b", x: SHORT_COL[1], y, label: right, role: b, tone: "store" },
    );
    return { nodes, edges: links, pulses, highlight: [active], marks: [{ x: 144, y: y - 14, text: title }], zoom };
  };
}
