// 장면 1 overview, 장면 2 class-weight, 장면 3 focal-modulation, 장면 4 noise-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/imbalance-loss-weighting. 1장 data-features의 곁가지이며 imbalanced-data에서 갈라진다. 구체물은 positive 행 하나이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "드문 양성", "학습 신호"], origin: { x: 66, y: 173 } } as const;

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
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lossw-art",
  tag: "1.4 더 읽기",
  question: "배점은 누가 정하나?",
  scenes: [
    scene("배점", "행은 그대로, 배점만 바꾼다", "1절 · weight 9", "positive 행", [["배점 9", "loss 1 → 9"]], "**배점 9**는 행 복제가 아니다", "자료 한 행의 loss 1에 weight 9를 주면 배점 9가 되고 row 수는 늘지 않는다.", ["배점 9"], ZOOM),
    scene("나누기", "총 weight로 나눠 크기를 맞춘다", "2절 · risk", "positive 행", [["배점 9", "loss 1 → 9"], ["총합 나눔", "Σw로 정규화"]], "**총합 나눔**은 크기를 맞춘다", "자료 한 행들의 weighted loss를 합친 뒤 총합 나눔을 하면 batch objective의 scale이 안정된다.", ["총합 나눔"], ZOOM),
    scene("focal", "쉬운 예일수록 배점을 더 많이 줄인다", "3절 · γ=2", "positive 행", [["배점 9", "loss 1 → 9"], ["총합 나눔", "Σw로 정규화"], ["focal 인자", ".01과 .64"]], "**focal 인자**는 난이도를 본다", "자료 한 행의 pt가 .9면 focal 인자는 .01, .2면 .64다.", ["focal 인자"], ZOOM),
    scene("오표기", "라벨이 틀린 예도 높은 배점을 받을 수 있다", "4절 · noise", "positive 행", [["배점 9", "loss 1 → 9"], ["총합 나눔", "Σw로 정규화"], ["focal 인자", ".01과 .64"], ["오표기 확인", "slice로 비교"]], "**오표기 확인**이 따로 필요하다", "자료 한 행에 라벨을 잘못 붙여도 pt가 계속 낮아 배점이 커질 수 있다. 그래서 오표기 확인이 따로 필요하다.", ["오표기 확인"], ZOOM),
  ],
};
