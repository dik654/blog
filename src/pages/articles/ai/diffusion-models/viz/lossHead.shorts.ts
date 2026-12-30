import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #loss-derivation 절 머리 — log pθ(x₀)를 직접 최적화하지 못해 증거 하한의 음수(−ELBO)를 L_T+ΣL_{t−1}+L₀로 쪼개고,
 * 같은 분산 두 가우시안의 KL = 평균 차이²/(2σₜ²), 잡음 예측으로 다시 표현해 w_t=1로 두면 L_simple.
 * 숫자와 식은 모두 절 안의 값이다.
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

export const LOSS_HEAD_SHORT: ShortExplainerSpec = {
  id: "ddpm-loss",
  tag: "손실 유도",
  question: "잡음을 맞히는 손실은 어떤 하한에서 나올까?",
  scenes: [
    scene(
      "직접 못 구함",
      "확산 모델에서 원본의 로그 가능도는 직접 계산하기 어렵다",
      "log pθ(x₀)",
      "x₀ 하나",
      [["정방향 q", "학습 전에 고정", "muted"], ["로그 가능도", "직접 못 최적화", "warn"]],
      "log pθ(x₀)를 **직접 최적화하지 못한다**",
      "이 확산 모델에서는 원본 x₀의 로그 가능도 log pθ(x₀)를 직접 최적화하기 어렵다. 그래서 고정한 정방향 분포 q를 이용해 만든 하한을 대신 최대화한다.",
      ["로그 가능도"],
    ),
    scene(
      "세 항으로",
      "하한의 부호를 바꾼 손실은 세 종류의 항으로 나뉜다",
      "L_T + ΣL_{t−1} + L₀",
      "x₀ 하나",
      [["로그 가능도", "직접 못 최적화", "muted"], ["증거 하한", "ELBO"], ["세 항", "−ELBO의 구성"]],
      "**L_{t−1}**과 마지막 복원 항 **L₀**에 학습 매개변수가 들어간다",
      "증거 하한의 부호를 바꾼 손실은 세 항으로 나뉜다. 사전분포를 맞추는 L_T는 고정이다. t=2…T의 L_{t−1}은 한 걸음씩 역방향 분포를 비교하고, L₀는 x₁에서 x₀를 복원하는 비용이다.",
      ["증거 하한", "세 항"],
    ),
    scene(
      "평균 맞히기",
      "같은 분산의 가우시안 사이 KL은 평균 차이의 제곱에 비례한다",
      "‖μ̃−μ_θ‖² / 2σₜ²",
      "x₀ 하나",
      [["로그 가능도", "직접 못 최적화", "muted"], ["증거 하한", "ELBO", "muted"], ["세 항", "−ELBO의 구성", "muted"], ["평균 맞히기", "KL∝차이 제곱"]],
      "KL은 **평균 차이의 제곱**을 분산의 두 배로 나눈 값이다",
      "정답 분포와 신경망 분포의 분산을 같게 두면 KL은 ‖μ̃−μ_θ‖²/(2σₜ²)가 되어 평균 맞히기 문제가 된다. 평균을 xₜ와 ε의 식으로 쓰면 평균 대신 잡음 ε_θ를 예측하는 것으로 바꿔 쓸 수 있다.",
      ["평균 맞히기"],
    ),
    scene(
      "가중치 1",
      "남는 계수를 1로 두면 잡음 예측 손실이 된다",
      "w_t = 1",
      "x₀ 하나",
      [["로그 가능도", "직접 못 최적화", "muted"], ["증거 하한", "ELBO", "muted"], ["세 항", "−ELBO의 구성", "muted"], ["평균 맞히기", "KL∝차이 제곱", "muted"], ["L_simple", "w_t를 1로"]],
      "w_t를 전부 **1**로 둔 재가중치가 L_simple이다",
      "치환 뒤 남는 계수 w_t는 유도가 정한 값이다. 이 값을 전부 1로 두면 L_ε(=L_simple)이 된다. 유도에서 저절로 나온 결과가 아니라 Ho 등이 실험으로 고른 재가중치이다.",
      ["L_simple"],
    ),
  ],
};
