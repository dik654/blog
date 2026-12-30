import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #schedule 절 머리 — β₁=0.1, β₂=0.2에서 ᾱ₂=0.9×0.8=0.72, 잡음 몫 1−0.72=0.28, linear와 cosine 일정.
 * 숫자는 모두 절 안의 값이다(원본 몫 1은 가정). 절 전체(곱하기 → 한 번에 → 일정 모양)를 장면 4개로 먼저 보인다.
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

export const SCHEDULE_HEAD_SHORT: ShortExplainerSpec = {
  id: "ddpm-schedule",
  tag: "잡음 일정",
  question: "걸음마다 남는 몫을 곱하면 임의의 잡음 수준을 어떻게 한 번에 만들까?",
  scenes: [
    scene(
      "첫 걸음",
      "첫 걸음에서 신호 분산은 0.9배가 된다",
      "β₁=0.1",
      "원본 몫 1",
      [["원본 몫", "1로 놓음(가정)", "muted"], ["첫 걸음", "β₁=0.1, 0.9배"]],
      "첫 걸음에서 신호 분산은 **0.9**, 잡음 분산은 0.1이다",
      "처음에 원본 신호의 분산을 1로 놓는다. 첫 걸음에서 β₁=0.1이면 신호 분산의 비율은 α₁=1−0.1=0.9다. 원본에는 √0.9를 곱하고 분산이 0.1인 잡음을 더한다.",
      ["첫 걸음"],
    ),
    scene(
      "곱하기",
      "신호 분산의 비율 0.9와 0.8을 곱하면 0.72다",
      "β₂=0.2",
      "신호 분산 0.9",
      [["첫 걸음", "0.9배"], ["둘째 걸음", "β₂=0.2, 0.8배"], ["누적 곱", "ᾱ₂=0.9×0.8"]],
      "누적 곱 **ᾱ₂=0.72**는 원본 신호 분산이 남은 비율이다",
      "둘째 걸음은 β₂=0.2이므로 이전 신호 분산의 0.8배가 남는다. 신호 분산의 누적 곱은 0.9×0.8=0.72다. 앞에서 더한 잡음의 분산도 0.8배가 되므로 새 잡음을 합친 분산은 0.1×0.8+0.2=0.28이다.",
      ["둘째 걸음", "누적 곱"],
    ),
    scene(
      "한 번에",
      "곱 하나로 중간 걸음 없이 잡음의 몫을 정한다",
      "x₀에서 x₂로 곧장",
      "신호 분산 0.72",
      [["첫 걸음", "건너뜀", "muted"], ["둘째 걸음", "건너뜀", "muted"], ["누적 곱", "ᾱ₂=0.72"], ["잡음 몫", "1−0.72=0.28"]],
      "잡음 분산은 **0.28**이고 표준 잡음에 곱할 값은 √0.28이다",
      "누적 곱으로 신호와 잡음 몫을 정하면 x₁을 거치지 않고 x₂를 만들 수 있다. 독립인 표준 가우시안 잡음 ε을 한 번 뽑아 x₂=√0.72 × x₀ + √0.28 × ε로 계산한다.",
      ["누적 곱", "잡음 몫"],
    ),
    scene(
      "일정 모양",
      "같은 T라도 모양에 따라 신호가 줄어드는 길이 다르다",
      "linear와 cosine",
      "신호 분산 0.72",
      [["첫 걸음", "건너뜀", "muted"], ["둘째 걸음", "건너뜀", "muted"], ["누적 곱", "ᾱ₂=0.72", "muted"], ["잡음 몫", "1−0.72=0.28", "muted"], ["일정 모양", "linear·cosine"]],
      "βₜ의 크기가 아니라 **일정 모양**이 난이도를 정한다",
      "linear 일정은 T에 닿기 전에 신호를 거의 다 없애서 끝 구간의 step들이 학습 신호를 낭비한다. cosine 일정은 앞뒤 구간에서 더 완만하게 줄어 잡음 수준이 고르게 학습된다.",
      ["일정 모양", "linear", "cosine"],
    ),
  ],
};
