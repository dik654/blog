// 장면 1 overview, 장면 2 confusion-matrix, 장면 3 prevalence-shift, 장면 4 calibration, 장면 5 report
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/imbalanced-classification-evaluation. 1장 data-features의 곁가지이며 imbalanced-data에서 갈라진다. 구체물은 1,000건 중의 판정 하나이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "드문 양성", "결과 해석"], origin: { x: 66, y: 173 } } as const;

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
  id: "flow-imbeval-art",
  tag: "1.4 더 읽기",
  question: "무엇을 보고하나?",
  scenes: [
    scene("같은 40", "같은 40을 두 분모로 나눈다", "1절 · TP=40", "1,000건 중", [["같은 40", "둘 다 .8"]], "**같은 40**이 두 비율이 된다", "자료 한 행들 중 TP는 같은 40이고, alert도 positive도 50이라 두 비율이 .8이다.", ["같은 40"], ZOOM),
    scene("분모", "precision과 recall은 분모가 다르다", "2절 · 두 분모", "1,000건 중", [["같은 40", "둘 다 .8"], ["두 분모", "TP+FP·TP+FN"]], "**두 분모**는 서로 다른 질문이다", "자료 한 행을 세는 두 분모는 TP+FP인 alert 수와 TP+FN인 positive 수다.", ["두 분모"], ZOOM),
    scene("비율", "positive가 드물면 precision이 준다", "3절 · 양성 비율 .5 → .01", "1,000건 중", [["같은 40", "둘 다 .8"], ["두 분모", "TP+FP·TP+FN"], ["정밀도", ".89 → .075"]], "양성 비율이 낮아지면 **정밀도**도 낮아진다", "이번 예에서는 TPR을 .8, FPR을 .1로 고정한다. 양성 비율이 .5에서 .01로 낮아지면 정밀도는 약 .89에서 .075로 떨어진다.", ["정밀도"], ZOOM),
    scene("보정", "확률 말과 실제 빈도를 맞춘다", "4절 · bin", "1,000건 중", [["같은 40", "둘 다 .8"], ["두 분모", "TP+FP·TP+FN"], ["정밀도", ".89 → .075"], ["확률 보정", ".75 대 .55"]], "**확률 보정**은 따로 잰다", "자료 한 행들이 속한 bin의 평균 예측 .75와 실제 빈도 .55의 차이가 확률 보정의 문제다.", ["확률 보정"], ZOOM),
    scene("보고", "순위·행동·확률을 나란히 둔다", "5절 · report", "1,000건 중", [["같은 40", "둘 다 .8"], ["두 분모", "TP+FP·TP+FN"], ["정밀도", ".89 → .075"], ["확률 보정", ".75 대 .55"], ["세 층 보고", "조건과 구간"]], "**세 층 보고**로 실패를 가른다", "자료 한 행의 결과는 순위, 행동, 확률을 나란히 놓은 세 층 보고로 정리한다.", ["세 층 보고"], ZOOM),
  ],
};
