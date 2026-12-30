// 장면 1 overview, 장면 2 prefix-gradient, 장면 3 symmetric-tree, 장면 4 evidence
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/catboost-ordered-learning. 8장 곁가지(더 읽기)로, 본편 gradient-boosting(8.1)에서 갈라진다. 구체물은 1절의 행 B(순서 A,C,B,D, label 1)다. */
const ZOOM = { path: ["4권 만들기", "표 데이터", "부스팅", "CatBoost"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 행 B에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: readonly [string, string], boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: row[0], role: row[1], x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cbo-head",
  tag: "8장 더 읽기",
  question: "자기 정답을 안 보려면?",
  scenes: [
    scene("순서", "B를 보지 않은 모델로 예측한다", "00절 · prediction shift", ["행 B", "label 1"], [["앞선 A·C", "prefix 모델"]], "**앞선 A·C**만 학습한 모델이 B를 예측한다", "순서가 A, C, B, D일 때 행 B의 예측 모델은 앞선 A·C만 학습한다.", ["행 B", "앞선 A·C"]),
    scene("기울기", "정답은 기울기 계산에만 들어간다", "01절 · prefix gradient", ["행 B", "label 1"], [["앞선 A·C", "prefix 모델"], ["loss 기울기", "B의 y로 계산"]], "**loss 기울기**에만 B의 정답이 들어간다", "행 B의 정답 1은 prefix fit에 쓰지 않고, 그 예측에서 loss 기울기를 계산할 때 쓴다.", ["행 B", "loss 기울기"]),
    scene("대칭 트리", "트리 모양은 따로 제한한다", "02절 · symmetric tree", ["행 B", "label 1"], [["앞선 A·C", "prefix 모델"], ["loss 기울기", "B의 y로 계산"], ["같은 질문", "깊이마다 하나"]], "**같은 질문**을 같은 깊이의 모든 node가 쓴다", "행 B가 내려가는 트리는 깊이마다 같은 질문 하나를 묻는 대칭 트리다.", ["행 B", "같은 질문"]),
    scene("두 길", "누출 길은 두 개다", "03절 · 두 경계", ["행 B", "label 1"], [["앞선 A·C", "prefix 모델"], ["loss 기울기", "B의 y로 계산"], ["같은 질문", "깊이마다 하나"], ["두 누출 길", "각각 막는다"]], "**두 누출 길**을 따로 막고 따로 test한다", "행 B의 label은 category 통계와 gradient prediction이라는 두 누출 길로 새어들 수 있어 각각 막는다.", ["행 B", "두 누출 길"]),
  ],
};
