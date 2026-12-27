import {
  SHORT_COL,
  SHORT_ROW,
  SHORT_NODE_W,
  SHORT_NODE_H,
  type ShortNode,
  type ShortScene,
  type ShortZoom,
} from "../../../../components/viz/short-explainer-types.ts";
import type { FlowScene } from "../types.ts";

interface Stop {
  target: string | null;
  node: [label: string, input: string, output: string];
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

// 다음 줄에서는 읽는 방향을 바꾼다. 선이 이미 읽은 칸을 가로지르지 않는다.
const cells = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;
function point(index: number) {
  const [column, row] = cells[index];
  return { x: SHORT_COL[column], y: SHORT_ROW[row] };
}

export function fromParent(path: string[], selected: number): ShortZoom {
  const { x, y } = point(selected);
  return { path, origin: { x: x + SHORT_NODE_W / 2, y: y + SHORT_NODE_H / 2 } };
}

// 점선은 독자가 읽는 순서다. 서로 다른 체인이나 서비스가 값을 직접 주고받지는 않는다.
// 아래 두 칸은 지금 읽는 곳에서 다루는 입력과 결과를 보여 준다.
export function follow(stops: readonly Stop[], zoom?: ShortZoom, example?: string): (ShortScene & FlowScene)[] {
  const overview = stops.length > 6;
  return stops.map(({ target, node: [label, input, output], ...scene }, current) => {
    const nodes = stops.map(({ node: [name, before, after] }, i): ShortNode => ({
      id: "step" + i,
      label: name,
      role: i > current || i === 0 ? before : after,
      ...point(i),
      tone: i === current ? "accent" : i < current ? "base" : "muted",
    }));
    const stage = nodes[current].id;
    const edges = nodes.slice(1).map((node, i) => ({
      from: nodes[i].id, to: node.id, dashed: true,
    }));
    const reading = current
      ? [{ from: nodes[current - 1].id, to: stage, kind: "request" as const }]
      : [];
    const detail = { from: "start", to: "result" };
    const pair: ShortNode[] = [
      { id: detail.from, label: "먼저 볼 것", role: input, x: SHORT_COL[0], y: SHORT_ROW[3], tone: "base" },
      { id: detail.to, label: "확인한 것", role: output, x: SHORT_COL[1], y: SHORT_ROW[3], tone: "store" },
    ];
    return {
      ...scene,
      target,
      label,
      originNode: target ? stage : undefined,
      position: target?.startsWith("blockchain/") ? { input, label, output } : undefined,
      diagram: {
        nodes: overview ? nodes : [...nodes, ...pair],
        edges: overview ? edges : [...edges, detail],
        pulses: overview ? reading : [...reading, { ...detail, kind: "payload" }],
        marks: example ? [{ x: 144, y: 173, text: example, tone: "accent" }] : undefined,
        highlight: [stage],
        zoom,
      },
    };
  });
}
