import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #target 절 머리 — 예측 대상 ε·x₀·v, x̂₀=(xₜ−σₜε̂)/αₜ와 오차 σₜ/αₜ배 증폭, B×4×64×64 입출력 계약.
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

export const TARGET_HEAD_SHORT: ShortExplainerSpec = {
  id: "ddpm-target",
  tag: "예측 대상",
  question: "같은 잡음 낀 그림에서 신경망이 무엇을 맞히게 할까?",
  scenes: [
    scene(
      "대상 고르기",
      "맞힐 양을 먼저 하나 고른다",
      "ε, x₀, v 가운데",
      "xₜ 하나",
      [["받는 값", "xₜ와 시간", "muted"], ["예측 대상", "ε·x₀·v 중 하나"]],
      "신경망이 맞힐 양을 **먼저 하나 고른다**",
      "같은 xₜ에서도 주입한 잡음 ε, 원본 x₀, 속도 v 가운데 무엇을 맞힐지 정하는 예측 대상을 고를 수 있다. 이 선택이 잡음 수준별 손실 가중치와 함께 학습 계약이 된다.",
      ["예측 대상"],
    ),
    scene(
      "서로 바꿈",
      "바꿔 쓸 수는 있어도 같은 문제는 아니다",
      "ε̂에서 x̂₀로",
      "xₜ 하나",
      [["예측 대상", "ε·x₀·v 중 하나"], ["변환식", "ε̂에서 x̂₀로"], ["오차 증폭", "σₜ/αₜ배", "warn"]],
      "바꿔 쓸 수 있어도 **작은 α에서는 오차가 커진다**",
      "여기서는 αₜ=√ᾱₜ, σₜ=√(1−ᾱₜ)로 쓴다. ε̂를 얻으면 변환식 x̂₀=(xₜ−σₜε̂)/αₜ로 바꿀 수 있다. 하지만 αₜ가 작으면 ε̂의 예측 오차도 σₜ/αₜ만큼 오차 증폭이 일어나서 대수적으로 바뀌어도 같은 학습 문제가 되지는 않는다.",
      ["변환식", "오차 증폭"],
    ),
    scene(
      "입출력 모양",
      "구조가 무엇이든 받는 모양과 내는 모양을 먼저 정한다",
      "B×4×64×64",
      "xₜ 하나",
      [["예측 대상", "ε·x₀·v 중 하나", "muted"], ["변환식", "ε̂에서 x̂₀로", "muted"], ["오차 증폭", "σₜ/αₜ배", "muted"], ["입출력 모양", "B×4×64×64"]],
      "받는 모양과 내는 모양을 **같게** 정한다",
      "입출력 모양은 잡음 낀 텐서와 시간, 선택 조건을 받아 같은 모양의 예측을 내는 것이다. 예를 들어 B×4×64×64 잠재 텐서와 시간 B, 글 B×L×D에서 B×4×64×64 ε̂를 낸다. U-Net이나 교차 어텐션은 필수가 아니다.",
      ["입출력 모양"],
    ),
  ],
};
