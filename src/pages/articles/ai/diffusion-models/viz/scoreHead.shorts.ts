import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #score 절 머리 — 조건부 점수 = −ε/σₜ(σₜ=0.5, ε=2이면 −4), 주변(marginal) 점수는 후보들의 평균이며 한 쌍의 점수와 다르다.
 * 숫자는 절 안의 값이다.
 */

const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[1], y: R[2] },
] as const;

type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 잡음 낀 그림(req)에서 s1→s2→… 로 이어지는 한 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "base" }];
  steps.forEach(([l, role, tone], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label, title, subtitle,
    diagram: { nodes, edges, pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }], highlight: [last] },
    takeaway, narration, mentions,
  };
}

export const SCORE_HEAD_SHORT: ShortExplainerSpec = {
  id: "ddpm-score",
  tag: "점수",
  question: "예측한 잡음은 어떤 방향 화살표가 될까?",
  scenes: [
    scene(
      "−ε/σ",
      "잡음 크기로 나누고 부호를 뒤집는다",
      "σₜ=0.5, ε=2",
      "중심에서 벗어남",
      [["가우시안 밀도", "중심이 정해짐", "muted"], ["조건부 점수", "ε=2이면 −4"]],
      "점수는 **−ε/σₜ**이고 이 예에서는 −4이다",
      "가우시안 로그 밀도를 xₜ로 미분하면 중심에서 벗어난 방향의 반대쪽이 나오고, 잡음 크기 σₜ로 나누면 −ε/σₜ가 된다. σₜ=0.5, ε=2이면 조건부 점수는 −4이다.",
      ["조건부 점수"],
    ),
    scene(
      "중심 방향",
      "화살표는 벗어난 쪽의 반대, 곧 중심을 향한다",
      "밀도가 커지는 쪽",
      "중심에서 벗어남",
      [["조건부 점수", "ε=2이면 −4"], ["중심 방향", "벗어난 쪽의 반대"]],
      "화살표는 **중심 쪽**을 가리킨다",
      "점이 중심에서 벗어난 만큼 밀도가 작아지므로 점수의 중심 방향은 밀도가 커지는 쪽이다. 신경망의 잡음 예측에 알려진 배율 −1/σₜ를 곱하면 이 화살표를 얻는다.",
      ["중심 방향"],
    ),
    scene(
      "평균 점수",
      "xₜ만 알 때는 원본별 조건부 점수를 평균한다",
      "주변 점수",
      "중심에서 벗어남",
      [["조건부 점수", "ε=2이면 −4", "muted"], ["중심 방향", "벗어난 쪽의 반대", "muted"], ["평균 점수", "조건부 점수 평균", "warn"]],
      "**평균 점수**는 한 쌍의 점수와 다를 수 있다",
      "xₜ가 주어졌을 때 가능한 x₀가 여럿이면 그 조건부 점수들을 사후분포로 평균한 것이 주변 점수이다. 한 쌍의 조건부 점수와 다를 수 있다. 신경망의 예측 오차는 별도로 살핀다.",
      ["평균 점수"],
    ),
  ],
};
