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
  question: "B의 정답은 언제 쓸까?",
  scenes: [
    scene("순서", "A와 C로 학습해 B를 예측한다", "00절 · 예측에 섞이는 정답", ["B행", "정답 1"], [["A와 C", "두 행만 학습"]], "**A와 C**로만 학습한 모델이 B를 예측한다", "순서가 A, C, B, D이면 B행 앞에는 A와 C가 있다. B와 D는 이 모델의 학습에서 뺀다.", ["B행", "A와 C"]),
    scene("기울기", "예측값에서 손실 기울기를 구한다", "01절 · 손실 기울기", ["B행", "정답 1"], [["A와 C", "두 행만 학습"], ["손실 기울기", "정답 y 사용"]], "예측값에서 **손실 기울기**를 구한다", "B행의 정답 1은 예측값을 구한 뒤에 쓴다. 손실 기울기의 부호를 바꾸면 의사 잔차가 된다.", ["B행", "손실 기울기"]),
    scene("대칭 트리", "깊이가 같으면 같은 질문을 한다", "02절 · 대칭 트리", ["B행", "정답 1"], [["A와 C", "두 행만 학습"], ["손실 기울기", "정답 y 사용"], ["같은 질문", "깊이마다 하나"]], "같은 깊이의 모든 노드는 **같은 질문**을 한다", "대칭 트리에서는 B행이 어느 갈래로 가더라도 같은 깊이에서 받는 질문은 같다.", ["B행", "같은 질문"]),
    scene("두 경로", "범주 통계와 예측값을 따로 살핀다", "03절 · 정답이 섞이는 두 경로", ["B행", "정답 1"], [["A와 C", "두 행만 학습"], ["손실 기울기", "정답 y 사용"], ["같은 질문", "깊이마다 하나"], ["두 경로", "범주 통계·예측값"]], "정답이 미리 들어갈 수 있는 **두 경로**를 각각 확인한다", "B행의 범주 통계에는 앞선 행 중 범주가 같은 행의 정답만 쓴다. B의 예측값은 A와 C로 학습한 모델에서 얻는다.", ["B행", "두 경로"]),
  ],
};
