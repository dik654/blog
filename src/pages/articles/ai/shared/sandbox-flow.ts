/**
 * 샌드박스 네 글(agent-sandbox-security, sandbox-runtime-isolation, sandbox-gpu-isolation,
 * sandbox-deployment-controls)의 쇼츠 그림을 만드는 작은 틀. 장면마다 보이는 상자 id만 적으면
 * 선·강조·이동 점을 맞춰 준다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/** [이름, 역할, 칸(0·1), 줄(0~3), 색] */
export type FlowNode = readonly [label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];
/** [from, to, 점선] */
export type FlowEdge = readonly [from: string, to: string, dashed?: boolean];
/** [버튼 이름, 제목, 부제, 보이는 상자 id(공백 구분), 결론, 설명, 부르는 말] */
export type FlowSceneRow = readonly [
  label: string,
  title: string,
  subtitle: string,
  visible: string,
  takeaway: string,
  narration: string,
  mentions: readonly string[],
];

export function sandboxFlow({
  tag,
  question,
  path,
  nodes,
  edges = [],
  scenes,
}: {
  tag: string;
  question: string;
  /** 있으면 확대 경로를 붙인다(글 머리 큰 그림). */
  path?: readonly string[];
  nodes: Readonly<Record<string, FlowNode>>;
  edges?: readonly FlowEdge[];
  scenes: readonly FlowSceneRow[];
}): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: scenes.map(([label, title, subtitle, visible, takeaway, narration, mentions], index) => {
      const ids = visible.split(" ");
      const before = index ? scenes[index - 1][3].split(" ") : [];
      const added = ids.filter((key) => !before.includes(key));
      const lit = added.length ? added : [ids[ids.length - 1]];
      const shown: ShortNode[] = ids.map((key) => {
        const [name, role, col, row, tone] = nodes[key];
        return { id: key, label: name, role, x: C[col], y: R[row], tone: tone ?? (lit.includes(key) ? "accent" : "base") };
      });
      const lines = edges
        .filter(([from, to]) => ids.includes(from) && ids.includes(to))
        .map(([from, to, dashed]) => ({ from, to, dashed }));
      const moving = [...lines].reverse().find((line) => lit.includes(line.to) && !line.dashed);
      return {
        label,
        title,
        subtitle,
        diagram: {
          nodes: shown,
          edges: lines,
          pulses: moving ? [{ from: moving.from, to: moving.to, kind: "request" as const }] : [],
          highlight: lit,
          ...(path ? { zoom: { path, origin: { x: 222, y: 25 } } } : {}),
        },
        takeaway,
        narration,
        mentions,
      };
    }),
  };
}
