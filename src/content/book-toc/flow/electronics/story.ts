import {
  SHORT_COL as C,
  SHORT_ROW as R,
  SHORT_NODE_H,
  SHORT_NODE_W,
  type ShortNode,
  type ShortScene,
  type ShortZoom,
} from "../../../../components/viz/short-explainer-types.ts";
import type { FlowScene } from "../types.ts";

// 첫 칸은 질문에 등장한 대상이다. 다음 다섯 칸은 본문 순서대로 오른쪽부터 번갈아 채운다.
// 맨 아래 줄은 매번 해당 장면의 계산을 보여 준다. 위쪽의 분홍 원은 살펴볼 곳을,
// 아래쪽의 하늘색 네모는 그곳에서 구한 값을 가리킨다.
const cells = [
  [C[0], R[0]], [C[1], R[0]], [C[1], R[1]],
  [C[0], R[1]], [C[0], R[2]], [C[1], R[2]],
] as const;

export function expand(path: string[], index: 1 | 2 | 3 | 4): ShortZoom {
  const [x, y] = cells[index];
  return { path, origin: { x: x + SHORT_NODE_W / 2, y: y + SHORT_NODE_H / 2 } };
}

interface Step {
  target: string | null;
  node: [label: string, pending: string, result: string];
  title: string;
  subtitle: string;
  /** 같은 회로나 칩의 수치가 이어지지 않는 곳은 위쪽 연결선을 점선으로 그린다. */
  newExample?: boolean;
  /** 동시에 성립하는 두 상태에는 한쪽 값이 다른 쪽으로 흐르는 화살표를 쓰지 않는다. */
  compare?: boolean;
  detail: [inputLabel: string, input: string, outputLabel: string, output: string];
  calculation: string;
  /** 글 머리에는 아래쪽 두 값만 남으므로 단위만으로 뜻이 불분명하면 조건을 덧붙인다. */
  position?: [input: string, output: string];
  takeaway: string;
  narration: string;
  mentions: string[];
}

export function trace(steps: Step[], zoom?: ShortZoom): (ShortScene & FlowScene)[] {
  return steps.map((step, current) => {
    const { target, node: [label], title, subtitle, takeaway, narration, mentions } = step;
    const [left, before, right, after] = step.detail;
    const [input, output] = step.position ?? [before, after];
    const nodes = steps.map(({ node: [name, pending, result] }, i): ShortNode => {
      const [x, y] = cells[i];
      return {
        id: "s" + i, x, y, label: name, role: i > current ? pending : result,
        tone: i === current ? "accent" : i < current ? "base" : "muted",
      };
    });
    const edges = steps.slice(1, current + 1).map(({ newExample }, i) => ({
      from: nodes[i].id, to: nodes[i + 1].id, dashed: newExample,
    }));
    const pair = { from: "before", to: "after" };
    const here = nodes[current].id;
    return {
      target,
      position: target?.includes("/") ? { label, input, output } : undefined,
      label, title, subtitle, takeaway, narration, mentions,
      diagram: {
        nodes: [
          ...nodes,
          { id: "before", x: C[0], y: R[3], label: left, role: before, tone: "base" },
          { id: "after", x: C[1], y: R[3], label: right, role: after, tone: "store" },
        ],
        edges: [...edges, step.compare ? { ...pair, dir: "none" } : pair],
        pulses: [
          ...(current ? [{ from: nodes[current - 1].id, to: here, kind: "request" as const }] : []),
          ...(step.compare ? [] : [{ ...pair, kind: "payload" as const }]),
        ],
        marks: [{ x: 144, y: steps.length > 4 ? 210 : 178, text: step.calculation, tone: "accent" }],
        highlight: [here],
        zoom,
      },
    };
  });
}
