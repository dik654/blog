import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/warmup-scheduling의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const WARM_MAGNITUDE: ShortExplainerSpec = {
  id: "warm-magnitude",
  tag: "3절 상대 갱신",
  question: "얼마나 움직였나?",
  scenes: [
    scene("갱신", "갱신 뒤에서 앞을 뺀다", "3절 · 차이", "갱신 하나", [["Δθ", "뒤 − 앞"]], "**Δθ**는 실제로 움직인 양이다", "자료 한 행이 만든 갱신의 Δθ는 update 뒤 parameter에서 전 값을 뺀 것이다.", ["Δθ"]),
    scene("크기", "좌표별 이동을 norm으로 모은다", "3절 · norm", "갱신 하나", [["Δθ", "뒤 − 앞"], ["‖Δθ‖", "0.5"]], "**‖Δθ‖**는 이동의 크기 하나다", "자료 한 행의 갱신을 norm으로 모은 ‖Δθ‖가 0.5라고 하자.", ["‖Δθ‖"]),
    scene("비율", "parameter 크기 50으로 나눈다", "3절 · 나눗셈", "갱신 하나", [["Δθ", "뒤 − 앞"], ["‖Δθ‖", "0.5"], ["ρ", "0.5÷50=0.01"]], "**ρ**는 크기에 대한 이동 비율이다", "자료 한 행의 ‖Δθ‖ 0.5를 parameter norm 50으로 나누면 ρ=0.01이다. ε는 norm이 0일 때의 나눗셈을 막는다.", ["ρ"]),
  ],
};
