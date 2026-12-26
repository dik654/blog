import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 곁가지 글의 큰 그림과 절 머리 그림이 함께 쓰는 한 길 흐름 빌더.
 * 상자는 두 칸 × 네 줄 격자를 뱀 모양(→ ↓ ← ↓)으로 채우고, 이웃한 상자만 화살표로 잇는다.
 * 장면마다 앞의 `show`개만 그리며, `set`으로 바꾼 역할은 다음 장면에도 남는다.
 */
const SLOT = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

export interface ChainScene {
  label: string;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  show: number;
  on: readonly string[];
  set?: Readonly<Record<string, string>>;
}

export interface Chain {
  tag: string;
  question: string;
  zoom?: ShortZoom;
  /** 첫 상자가 장 흐름의 칸(갈라져 나온 곳)이면 첫 화살표를 점선으로 긋는다. */
  branch?: boolean;
  nodes: readonly (readonly [id: string, label: string, role: string])[];
  scenes: readonly ChainScene[];
}

export function chain({ tag, question, zoom, branch, nodes, scenes }: Chain): Omit<ShortExplainerSpec, "id"> {
  const roles: Record<string, string> = Object.fromEntries(nodes.map(([key, , role]) => [key, role]));
  return {
    tag,
    question,
    scenes: scenes.map(({ show, on, set, ...scene }) => {
      Object.assign(roles, set);
      const drawn = nodes.slice(0, show).map(([key, label], i): ShortNode => ({
        id: key,
        label,
        role: roles[key],
        x: C[SLOT[i][0]],
        y: R[SLOT[i][1]],
        tone: on.includes(key) ? "accent" : branch && i === 0 ? "muted" : "base",
      }));
      const edges = drawn.slice(1).map((node, i) => ({ from: drawn[i].id, to: node.id, ...(branch && i === 0 ? { dashed: true } : {}) }));
      const into = edges.find((edge) => edge.to === on[0]);
      return {
        ...scene,
        diagram: {
          nodes: drawn,
          edges,
          pulses: into ? [{ from: into.from, to: into.to, kind: "request" as const }] : [],
          highlight: [...on],
          ...(zoom ? { zoom } : {}),
        },
      };
    }),
  };
}
