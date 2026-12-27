import {
  SHORT_COL,
  SHORT_ROW,
  SHORT_NODE_H,
  SHORT_NODE_W,
  type ShortNode,
  type ShortScene,
  type ShortZoom,
} from "../../../../components/viz/short-explainer-types.ts";
import type { FlowScene } from "../types.ts";

const cells = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
function point(i: number) {
  const [col, row] = cells[i];
  return { x: SHORT_COL[col], y: SHORT_ROW[row] };
}

export function expand(path: string[], index: 1 | 2 | 3 = 1): ShortZoom {
  const { x, y } = point(index);
  return { path, origin: { x: x + SHORT_NODE_W / 2, y: y + SHORT_NODE_H / 2 } };
}

// 위쪽 경로에는 방금 알아낸 값을 남긴다. 아래 줄에서 이번 판단의 앞뒤를 나란히 본다.
// 점선은 대안이나 관점을 바꿔 보는 곳이다. 여러 방식을 요청 하나에 차례로 적용하지 않는다.
interface Step {
  target?: string | null;
  node: [name: string, before: string, after: string];
  detail: [input: string, check: string, output: string];
  alternative?: boolean;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: string[];
}

export function follow(steps: Step[], zoom?: ShortZoom): (ShortScene & FlowScene)[] {
  return steps.map(({ target = null, node: [label], detail: [input, check, output], ...scene }, active) => {
    const path = steps.map(({ node: [name, before, after] }, i): ShortNode => ({
      id: "site" + i, label: name, ...point(i),
      role: i <= active ? after : before,
      tone: i === active ? "accent" : i < active ? "base" : "muted",
    }));
    const edges = steps.slice(1, active + 1).map(({ alternative }, i) => ({
      from: path[i].id, to: path[i + 1].id, dashed: alternative,
    }));
    const transfer = { from: "before", to: "after" };
    return {
      target,
      position: target?.startsWith("saas/") ? { input, label, output } : undefined,
      label,
      title: scene.title,
      subtitle: scene.subtitle,
      diagram: {
        nodes: [
          ...path,
          { id: "before", x: SHORT_COL[0], y: SHORT_ROW[3], label: "입력", role: input },
          { id: "after", x: SHORT_COL[1], y: SHORT_ROW[3], label: "결과", role: output, tone: "store" },
        ],
        edges: [...edges, transfer],
        marks: [{ x: 144, y: steps.length > 4 ? 210 : 176, text: check, tone: "accent" }],
        pulses: [
          ...(active && !scene.alternative ? [{ from: path[active - 1].id, to: path[active].id, kind: "request" as const }] : []),
          { ...transfer, kind: "request" },
        ],
        highlight: [path[active].id],
        zoom,
      },
      takeaway: scene.takeaway,
      narration: scene.narration,
      mentions: scene.mentions,
    };
  });
}
