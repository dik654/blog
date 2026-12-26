import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/label-smoothing의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const LS_TARGET: ShortExplainerSpec = {
  id: "ls-target",
  tag: "2절 두 몫",
  question: "네 class의 몫은?",
  scenes: [
    scene("남기기", "one-hot의 0.9만 남긴다", "2절 · 정답 몫", "정답은 c₂", [["0.9 × y", "(0,.9,0,0)"]], "**0.9 × y**로 정답 몫이 줄어든다", "자료 한 행의 one-hot (0,1,0,0)에 1−ε=0.9를 곱하면 (0,.9,0,0)이다.", ["0.9 × y"]),
    scene("균등", "ε를 네 class에 나눈다", "2절 · 균등 몫", "K=4", [["0.9 × y", "(0,.9,0,0)"], ["0.1 ÷ K", "class마다 .025"]], "**0.1 ÷ K**가 모든 class의 몫이다", "자료 한 행의 class가 4개라 0.1 ÷ K는 0.025이고 정답 class도 함께 받는다.", ["0.1 ÷ K"]),
    scene("합", "더하면 0.925와 0.025", "2절 · 확인", "합은 1", [["0.9 × y", "(0,.9,0,0)"], ["0.1 ÷ K", "class마다 .025"], ["ỹ", "(.025,.925,…)"]], "**ỹ**의 합은 여전히 1이다", "자료 한 행의 최종 ỹ는 (.025,.925,.025,.025)이고 합은 1이다.", ["ỹ"]),
  ],
};
