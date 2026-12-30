import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/catboost-ordered-learning의 절 머리 흐름 그림. 구체물은 1절의 행 B(순서 A,C,B,D, label 1)다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 구체물에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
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
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const CBO_PREFIX: ShortExplainerSpec = {
  id: "cbo-prefix",
  tag: "01절 손실 기울기",
  question: "B의 기울기는 어떻게 구할까?",
  scenes: [
    scene("학습", "B보다 앞선 행을 고른다", "01절 · 학습 자료", ["B행", "정답 1"], [["A와 C", "두 행만 학습"]], "모델은 **A와 C**로만 학습한다", "순서는 A, C, B, D다. B행을 예측할 모델을 학습할 때는 B와 D를 뺀다.", ["B행", "A와 C"]),
    scene("예측", "B의 입력값을 넣는다", "01절 · 예측값", ["B행", "정답 1"], [["A와 C", "두 행만 학습"], ["예측값", "B의 입력 사용"]], "B의 정답을 쓰기 전에 **예측값**을 구한다", "A와 C로 학습한 모델에 B행의 입력값을 넣어 예측한다.", ["B행", "예측값"]),
    scene("기울기", "이제 B의 정답 1을 쓴다", "01절 · 손실의 변화", ["B행", "정답 1"], [["A와 C", "두 행만 학습"], ["예측값", "B의 입력 사용"], ["손실 기울기", "정답 y 사용"]], "예측값에서 **손실 기울기**를 구한다", "B행의 정답 1을 고정한다. 예측값이 조금 바뀔 때 손실이 얼마나 달라지는지 구한다.", ["B행", "손실 기울기"]),
    scene("의사 잔차", "기울기의 부호를 바꾼다", "01절 · 다음 트리의 목표", ["B행", "정답 1"], [["A와 C", "두 행만 학습"], ["예측값", "B의 입력 사용"], ["손실 기울기", "정답 y 사용"], ["의사 잔차", "부호를 바꿈"]], "**의사 잔차**는 손실이 줄어드는 방향을 가리킨다", "B행의 손실 기울기에 마이너스 부호를 붙인다. 이 값을 다음 트리의 학습 목표로 쓴다.", ["B행", "의사 잔차"]),
  ],
};
