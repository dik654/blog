import type { ShortDiagram, ShortNode, ShortScene, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

// 4권 4부 글의 큰 그림과 절 머리 그림이 같이 쓰는 굽는 길: (C0,R0) → (C1,R0) → (C1,R1) → (C0,R1) → (C0,R2) → (C1,R2).
const PATH = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

export type Slot = readonly [label: string, role: string];
/** 버튼 이름, 제목, 부제, 결론, 설명, 부르는 대상("|"로 나눔) */
export type Beat = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string, mentions: string];

function draw(slots: readonly Slot[], active: number, zoom?: ShortZoom): ShortDiagram {
  const nodes = slots.map(([label, role], i): ShortNode => ({
    id: "s" + i,
    label,
    role,
    x: C[PATH[i][0]],
    y: R[PATH[i][1]],
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = nodes.slice(1, active + 1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: ["s" + active] };
}

function scene([label, title, subtitle, takeaway, narration, mentions]: Beat, diagram: ShortDiagram): ShortScene {
  return { label, title, subtitle, takeaway, narration, diagram, mentions: mentions.split("|") };
}

/** 절 머리 그림: 같은 칸들 위에서 장면마다 다음 칸이 켜진다. */
export function steps(slots: readonly Slot[], beats: readonly Beat[]): ShortScene[] {
  return beats.map((beat, i) => scene(beat, draw(slots, Math.min(i, slots.length - 1))));
}

/** 글 머리 큰 그림: 장면(=절)마다 같은 주인공이 겪는 다른 모습을 그린다. 마지막 칸이 그 장면의 결과다. */
export function story(zoom: ShortZoom, beats: readonly (readonly [...Beat, slots: readonly Slot[]])[]): ShortScene[] {
  return beats.map((beat) => {
    const slots = beat[6];
    return scene(beat.slice(0, 6) as unknown as Beat, draw(slots, slots.length - 1, zoom));
  });
}
