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
  tag: "2절 prefix 기울기",
  question: "B의 기울기는 어디서?",
  scenes: [
    scene("prefix", "앞선 행만 골라 fit한다", "2절 · 앞부분 자료", ["행 B", "label 1"], [["앞선 A·C", "prefix fit"]], "**앞선 A·C**가 prefix 자료다", "행 B 앞에 있는 앞선 A·C만 골라 모델을 학습한다.", ["행 B", "앞선 A·C"]),
    scene("예측", "그 모델로 B를 예측한다", "2절 · 누출 없는 예측", ["행 B", "label 1"], [["앞선 A·C", "prefix fit"], ["B 예측", "B 없이 낸 값"]], "**B 예측**은 B를 fit하지 않은 모델의 값이다", "행 B의 B 예측은 B의 label을 학습에 쓰지 않은 모델이 낸다.", ["행 B", "B 예측"]),
    scene("기울기", "이제야 정답을 쓴다", "2절 · loss slope", ["행 B", "label 1"], [["앞선 A·C", "prefix fit"], ["B 예측", "B 없이 낸 값"], ["loss 기울기", "B의 y 사용"]], "**loss 기울기** 계산에서 B의 y를 쓴다", "행 B의 정답 1과 예측을 견주어 loss 기울기를 구한다.", ["행 B", "loss 기울기"]),
    scene("잔차", "방향을 뒤집어 다음 트리에 준다", "2절 · pseudo-residual", ["행 B", "label 1"], [["앞선 A·C", "prefix fit"], ["B 예측", "B 없이 낸 값"], ["loss 기울기", "B의 y 사용"], ["잔차", "부호를 뒤집음"]], "**잔차**는 기울기의 부호를 뒤집은 값이다", "행 B의 잔차는 loss가 줄어드는 쪽을 가리키는 pseudo-residual이다.", ["행 B", "잔차"]),
  ],
};
