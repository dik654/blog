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

// 앞 세 줄은 작업을 따라간다. 넷째 줄에서는 고른 지점의 입력과 출력을 따로 펼친다.
// 숫자 예가 새로 시작되는 자리는 점선으로 잇는다. 서로 다른 실험의 값을 더하지 않는다.
const cells = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
function point(index: number) {
  const [col, row] = cells[index];
  return { x: SHORT_COL[col], y: SHORT_ROW[row] };
}

export function expand(path: string[], index: 1 | 2 | 3): ShortZoom {
  const { x, y } = point(index);
  return { path, origin: { x: x + SHORT_NODE_W / 2, y: y + SHORT_NODE_H / 2 } };
}

interface Job {
  target: string | null;
  /** 위쪽 칸의 이름과 계산 전후에 보일 값 */
  node: [label: string, pending: string, result: string];
  title: string;
  subtitle: string;
  /** 글 머리 위치 그림에서도 같은 두 값을 쓴다. 가운데 줄은 이번에 할 계산이나 대조 기준이다. */
  values: [input: string, operation: string, output: string];
  example?: boolean;
  narration: string;
  takeaway: string;
  mentions: string[];
}

export function follow(jobs: Job[], zoom?: ShortZoom): (ShortScene & FlowScene)[] {
  return jobs.map((job, current) => {
    const { target, node: [label], values: [input, operation, output] } = job;
    const path = jobs.map(({ node: [name, pending, result] }, i): ShortNode => ({
      id: "work" + i,
      label: name,
      ...point(i),
      role: i <= current ? result : pending,
      tone: i === current ? "accent" : i < current ? "base" : "muted",
    }));
    const edges = jobs.slice(1, current + 1).map(({ example }, i) => ({
      from: path[i].id,
      to: path[i + 1].id,
      dashed: example,
    }));
    const stage = path[current].id;
    const pair = { from: "input", to: "output" };
    return {
      target,
      position: target?.startsWith("gpu/") ? { input, label, output } : undefined,
      label,
      title: job.title,
      subtitle: job.subtitle,
      diagram: {
        nodes: [
          ...path,
          { id: "input", x: SHORT_COL[0], y: SHORT_ROW[3], label: "입력", role: input, tone: "base" },
          { id: "output", x: SHORT_COL[1], y: SHORT_ROW[3], label: "출력", role: output, tone: "store" },
        ],
        marks: [{ x: 144, y: jobs.length > 4 ? 210 : 176, text: operation, tone: "accent" }],
        edges: [...edges, pair],
        pulses: [
          ...(current ? [{ from: path[current - 1].id, to: stage, kind: "request" as const }] : []),
          { ...pair, kind: "payload" },
        ],
        highlight: [stage],
        zoom,
      },
      takeaway: job.takeaway,
      narration: job.narration,
      mentions: job.mentions,
    };
  });
}
