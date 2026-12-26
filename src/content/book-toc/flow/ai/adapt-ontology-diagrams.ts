import type { ShortDiagram, ShortNode, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

// 4권 4·5부의 부·장 흐름이 같이 쓰는 굽는 길. 0번은 주인공, 그다음 칸부터 (C1,R0) → (C1,R1) → (C0,R1) → (C0,R2) → (C1,R2) → (C1,R3) 순서다.
const PATH = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

type Slot = readonly [label: string, role: string];

/** active번째 칸을 켠다. 지나온 칸은 base, 남은 칸은 muted이고 선과 분홍 원 점은 켜진 칸까지만 잇는다. */
export function snakeFlow(zoom: ShortZoom, slots: readonly Slot[]) {
  return (active: number, roles: Readonly<Record<number, string>> = {}): ShortDiagram => {
    const nodes = slots.map(([label, role], i): ShortNode => ({
      id: "s" + i,
      label,
      role: roles[i] ?? role,
      x: C[PATH[i][0]],
      y: R[PATH[i][1]],
      tone: i === active ? "accent" : i < active ? "base" : "muted",
    }));
    const edges = nodes.slice(1, active + 1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
    const last = edges[edges.length - 1];
    return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: ["s" + active] };
  };
}
