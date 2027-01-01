import type { ShortDiagram } from "./short-explainer-types.ts";

/**
 * 글에 그린 실선 화살표가 모든 칸을 한 번씩 잇는 경우에만 그 길을 따라 읽는다.
 * 배열 순서나 좌표로 순서를 만들지 않는다. 분기, 회귀, 따로 정한 신호 시차는 그대로 둔다.
 */
export function readingPath({ nodes, edges = [], pulses = [] }: ShortDiagram): string[] | null {
  if (nodes.length < 3 || edges.length !== nodes.length - 1) return null;
  const ids = new Set(nodes.map(node => node.id));
  if (ids.size !== nodes.length) return null;
  const next = new Map<string, string>();
  const arrived = new Set<string>();
  for (const { from, to, dir, dashed } of edges) {
    if (dashed || (dir && dir !== "forward") || !ids.has(from) || !ids.has(to) ||
        next.has(from) || arrived.has(to)) return null;
    next.set(from, to);
    arrived.add(to);
  }
  const signals = new Set<string>();
  for (const { from, to, delay } of pulses) {
    if (delay || next.get(from) !== to || signals.has(from)) return null;
    signals.add(from);
  }
  const path: string[] = [];
  let id = nodes.find(node => !arrived.has(node.id))?.id;
  while (id !== undefined && path.length < nodes.length) {
    path.push(id);
    id = next.get(id);
  }
  return path.length === nodes.length && id === undefined ? path : null;
}
