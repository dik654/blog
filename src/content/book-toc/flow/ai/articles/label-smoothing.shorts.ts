// 장면 1 problem, 장면 2 target, 장면 3 loss, 장면 4 composition
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/label-smoothing. 5장 곁가지(더 읽기). 구체물은 4-class 정답을 가진 자료 한 행이고, 값(ε=.1, K=4, λ=.7)은 본문의 설명용 가정이다. 마지막 절 anchor 앞의 바깥 wrapper id(overview)는 글 절이 아니다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "벌어진 오차", "Label smoothing"], origin: { x: 66, y: 142 } } as const;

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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ls-art",
  tag: "5.4 더 읽기",
  question: "정답을 어떻게 나눌까?",
  scenes: [
    scene("나눠 주기", "정답 1을 0.925로 낮춘다", "1절 · 네 class", "정답은 c₂", [["smoothing", "ε=0.1"]], "**smoothing**이 질량을 조금 나눠 준다", "자료 한 행의 정답 c₂가 1이던 target은 smoothing으로 0.925가 되고 나머지는 0.025씩 받는다.", ["smoothing"], ZOOM),
    scene("더하기", "one-hot 90%에 균등 10%를 더한다", "2절 · ỹ 만들기", "one-hot", [["smoothing", "ε=0.1"], ["ỹ", "합은 1"]], "**ỹ**는 정답에도 ε/K를 얹는다", "자료 한 행의 one-hot을 0.9로 남기고 균등분포 0.1을 더하면 ỹ는 (.025,.925,.025,.025)다.", ["ỹ"], ZOOM),
    scene("손실", "네 class의 log 확률이 모두 들어간다", "3절 · 가중합", "model 확률", [["smoothing", "ε=0.1"], ["ỹ", "합은 1"], ["cross-entropy", "네 항을 합함"]], "**cross-entropy**가 target 질량으로 가중한다", "자료 한 행의 cross-entropy는 정답 항뿐 아니라 나머지 세 class의 -log p에도 0.025를 곱해 더한다.", ["cross-entropy"], ZOOM),
    scene("겹치기", "Mixup 뒤에는 최종 target을 다시 셈", "4절 · λ=0.7", "두 sample", [["smoothing", "ε=0.1"], ["ỹ", "합은 1"], ["cross-entropy", "네 항을 합함"], ["Mixup", "(.655,.295)"]], "**Mixup**으로 섞은 target에 smoothing을 건다", "자료 한 행과 다른 sample의 target을 Mixup으로 0.7 대 0.3으로 섞은 뒤 smoothing하면 (.655,.295,.025,.025)다.", ["Mixup"], ZOOM),
  ],
};
