/**
 * 상자를 한 장면에 하나씩 잇는 쇼츠 그림의 공통 뼈대(11장 RAG 곁가지 글).
 * 두 칸 × 네 줄 격자를 뱀 모양으로 채운다. 런타임 import는 상대 경로 .ts뿐이라 node 감사도 읽는다.
 */
import type { ShortNode, ShortScene, ShortZoom } from "./short-explainer-types.ts";
import { SHORT_COL as C, SHORT_NODE_W, SHORT_ROW as R } from "./short-explainer-types.ts";

const SLOTS = [
  [C[0], R[0]], [C[1], R[0]], [C[1], R[1]], [C[0], R[1]],
  [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
/** 상자가 한두 개뿐일 때의 높이 */
const TALL = 96;

export interface ChainStep {
  /** 조작부 버튼 이름 */
  label: string;
  title: string;
  subtitle: string;
  /** 이번 장면에 더하는 상자 [이름, 역할]. 더하지 않으면 생략 */
  add?: readonly (readonly [string, string])[];
  /** 앞서 놓인 상자(0부터)의 역할을 바꾼다. 바뀐 값은 다음 장면에도 남는다. */
  set?: Readonly<Record<number, string>>;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

export function chain(steps: readonly ChainStep[], zoom?: ShortZoom): ShortScene[] {
  const boxes: [string, string][] = [];
  return steps.map(({ add = [], set = {}, ...text }) => {
    for (const [label, role] of add) boxes.push([label, role]);
    for (const [i, role] of Object.entries(set)) boxes[Number(i)] = [boxes[Number(i)][0], role];
    const changed = Object.keys(set).map(Number);
    const active = add.length ? boxes.length - 1 : changed.length ? changed[changed.length - 1] : boxes.length - 1;
    const nodes: ShortNode[] = boxes.map(([label, role], i) => ({
      id: `b${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === active ? "accent" : "base",
      // 첫 줄뿐인 장면은 상자를 키워 무대가 비지 않게 한다.
      ...(boxes.length === 1 ? { w: C[1] - C[0] + SHORT_NODE_W, h: TALL } : boxes.length === 2 ? { h: TALL } : {}),
    }));
    const edges = boxes.slice(1).map((_, i) => ({ from: `b${i}`, to: `b${i + 1}` }));
    const into = edges[active - 1];
    return {
      ...text,
      diagram: { nodes, edges, pulses: into ? [{ ...into, kind: "request" as const }] : [], zoom, highlight: [`b${active}`] },
    };
  });
}
