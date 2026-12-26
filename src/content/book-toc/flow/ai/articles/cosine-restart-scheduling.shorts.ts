// 장면 1 overview, 장면 2 cosine-progress, 장면 3 restart-state, 장면 4 comparison-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/cosine-restart-scheduling. 5장 곁가지(더 읽기). 구체물은 학습률을 따라 갱신되는 자료 한 행이고, 값(.1·.001·900·m=2)은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "학습률 일정", "Cosine 주기"], origin: { x: 66, y: 82 } } as const;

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
  id: "flow-cos-art",
  tag: "5.3 더 읽기",
  question: "보폭은 어떻게 휠까?",
  scenes: [
    scene("중간값", "cycle 중간의 보폭은 0.0505", "1절 · 진행률 보간", "update 450", [["cosine 보간", ".1에서 .001"]], "**cosine 보간**은 진행률을 LR로 바꾼다", "자료 한 행이 실린 update 450은 900 update cycle의 중간이라 cosine 보간이 LR를 0.0505로 정한다.", ["cosine 보간"], ZOOM),
    scene("진행률", "진행률 0.5가 반원의 꼭대기가 된다", "2절 · πr의 cos", "r=450/900", [["cosine 보간", ".1에서 .001"], ["scale a", "cos로 0.5"]], "**scale a**가 1에서 0으로 내려간다", "자료 한 행의 local progress r=0.5를 π배해 cos에 넣고, 1+cos를 2로 나누면 scale a가 0.5가 된다.", ["scale a"], ZOOM),
    scene("재시작", "900에서 시계만 0으로, 다음은 1,800", "3절 · 되돌릴 것", "update 900 뒤", [["cosine 보간", ".1에서 .001"], ["scale a", "cos로 0.5"], ["다음 cycle", "1,800, m=2"]], "**다음 cycle**은 cursor만 되감는다", "자료 한 행을 배운 parameter와 optimizer 기억은 남고, 다음 cycle은 길이 1,800으로 cursor와 LR phase만 다시 시작한다.", ["다음 cycle"], ZOOM),
    scene("비교", "같은 2,700 update 안에서 맞댄다", "4절 · 같은 compute", "같은 순서", [["cosine 보간", ".1에서 .001"], ["scale a", "cos로 0.5"], ["다음 cycle", "1,800, m=2"], ["single cosine", "같은 조건"]], "**single cosine**과 총 update를 맞춘다", "자료 한 행의 순서와 초기값, 총 update 수를 똑같이 두고 single cosine과 restart를 비교한다.", ["single cosine"], ZOOM),
  ],
};
