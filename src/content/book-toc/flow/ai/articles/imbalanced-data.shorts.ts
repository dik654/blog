// 장면 1 overview, 장면 2 prevalence-baseline, 장면 3 three-layers
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/imbalanced-data. 장 층의 '드문 양성' 칸을 확대한다. 구체물은 1,000명 중 한 명의 row다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "입력 만들기", "드문 양성"], origin: { x: 66, y: 173 } } as const;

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
  id: "flow-imbalance",
  tag: "드문 양성",
  question: "95%면 충분한가?",
  scenes: [
    scene("드문 정답", "1,000명 가운데 positive는 50명이다", "1절 · 비율과 recall", "1,000명 중 한 명", [["드문 positive", "50명, 5%"]], "**드문 positive** 앞에서는 정확도를 의심한다", "1,000명 가운데 드문 positive가 50명이면 5%다. 모두 negative라고 답해도 accuracy는 95%지만 recall은 0이다.", ["드문 positive"], ZOOM),
    scene("기준선", "높은 정확도는 비율이 만들어 준다", "2절 · 쉬운 baseline", "negative로 답", [["드문 positive", "50명, 5%"], ["쉬운 baseline", "1−π = 95%"]], "**쉬운 baseline**을 먼저 덜어 낸다", "π=.05이면 모두 negative라고만 해도 .95가 나온다. 이 쉬운 baseline을 먼저 덜어 내야 model이 실제로 더 한 일이 보인다.", ["쉬운 baseline"], ZOOM),
    scene("세 층", "순서·확률·행동은 다른 질문이다", "3절 · ranking·확률·decision", "score 0.8", [["드문 positive", "50명, 5%"], ["쉬운 baseline", "1−π = 95%"], ["세 층의 판정", "순위·확률·τ"]], "**세 층의 판정**은 따로 고친다", "score로 순서를 세우는 ranking, 0.8이 80%인지 보는 calibration, τ를 넘으면 알림을 보내는 decision은 세 층의 판정이다. 어느 층이 틀렸는지 따로 봐야 한다.", ["세 층의 판정"], ZOOM),
  ],
};
