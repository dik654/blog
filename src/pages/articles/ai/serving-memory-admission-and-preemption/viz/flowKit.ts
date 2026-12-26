import type { ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 이 글의 절 머리 작은 흐름 그림이 함께 쓰는 틀. 두 칸 × 세 줄의 자리가 곧 상자 id다. */
export type Slot = "a" | "b" | "c" | "d" | "e" | "f";
const POS: Record<Slot, readonly [number, number]> = {
  a: [C[0], R[0]], b: [C[1], R[0]], c: [C[1], R[1]], d: [C[0], R[1]], e: [C[0], R[2]], f: [C[1], R[2]],
};
export const N = (id: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, label, role, x: POS[id][0], y: POS[id][1], tone,
});
const norm = (value: string) => value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** edges는 "a>b" 형식이고 끝의 "!"는 실제 값(byte)이 옮겨지는 선이다. */
export function sc(label: string, title: string, subtitle: string, nodes: readonly ShortNode[], edges: readonly string[], highlight: readonly Slot[], takeaway: string, narration: string, caption?: string): ShortScene {
  const list = edges.map((spec) => {
    const [from, to] = spec.replace("!", "").split(">");
    return { from, to, payload: spec.endsWith("!") };
  });
  const last = list[list.length - 1];
  const text = norm(`${takeaway} ${narration}`);
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: list.map(({ from, to }) => ({ from, to })),
      pulses: last ? [{ from: last.from, to: last.to, kind: last.payload ? "payload" : "request" }] : [],
      highlight,
      // 상자 두 개가 한 줄에만 놓이는 첫 장면은 아래에 한 줄 설명을 더해 무대를 채운다.
      ...(caption ? { marks: [{ x: 144, y: 116, text: caption }] } : {}),
    },
    takeaway,
    narration,
    mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
  };
}
