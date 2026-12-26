// 장면 1 overview, 장면 2 mask, 장면 3 mode, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/dropout-regularization. 5장 곁가지(더 읽기). 구체물은 학습 중 layer를 지나는 자료 한 행이고, 값(h=2, p=.25, 8/3, 4/3)은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "벌어진 오차", "Dropout"], origin: { x: 66, y: 142 } } as const;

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
  id: "flow-drop-art",
  tag: "5.4 더 읽기",
  question: "무엇을 끄는가?",
  scenes: [
    scene("끄기", "activation 2는 0 아니면 8/3이 된다", "1절 · 확률 연산", "h=2", [["mask", "p=.25로 끔"]], "**mask**가 activation 하나를 끄거나 남긴다", "자료 한 행이 만든 h=2에 mask를 곱하면 꺼지면 0, 남으면 2/.75=8/3이 된다.", ["mask"], ZOOM),
    scene("평균과 분산", "평균은 2지만 분산 4/3이 생긴다", "2절 · 1/q 배율", "0 또는 8/3", [["mask", "p=.25로 끔"], ["1/q 배율", "평균 2, 분산 4/3"]], "**1/q 배율**은 평균만 되돌린다", "자료 한 행의 값은 1/q 배율로 평균 2를 지키지만, 매번 0과 8/3으로 흔들려 분산 4/3이 생긴다.", ["1/q 배율"], ZOOM),
    scene("두 모드", "시험 때는 끄지 않고 2를 쓴다", "3절 · train과 eval", "같은 입력", [["mask", "p=.25로 끔"], ["1/q 배율", "평균 2, 분산 4/3"], ["eval mode", "mask 없이 2"]], "**eval mode**는 mask를 뽑지 않는다", "자료 한 행을 평가할 때 eval mode는 mask 없이 모든 경로를 써서 h=2가 그대로 나온다.", ["eval mode"], ZOOM),
    scene("비선형 뒤", "평균이 같아도 ReLU 뒤는 갈린다", "4절 · 가정한 f", "f를 지남", [["mask", "p=.25로 끔"], ["1/q 배율", "평균 2, 분산 4/3"], ["eval mode", "mask 없이 2"], ["1.25 대 1", "ReLU 뒤 평균"]], "**1.25 대 1**로 출력 평균이 갈린다", "자료 한 행의 두 결과를 가정한 ReLU에 넣고 평균하면 1.25이고, 평균 2를 먼저 넣으면 1이라 1.25 대 1로 갈린다.", ["1.25 대 1"], ZOOM),
  ],
};
