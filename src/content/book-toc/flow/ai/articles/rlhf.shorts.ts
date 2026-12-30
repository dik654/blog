// 장면 1 overview, 장면 2 reward-model, 장면 3 ppo
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/rlhf(1권 4부 13장 13.1절). 장 층(chapter:alignment)의 "RLHF" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(3개, 순서 그대로): 위 주석의 목록과 같다. paper-instructgpt와 paper-rlaif는 절이 아니라 개요 절 안의 해설 블록이다.
 * 무대 틀: 주인공 "응답 쌍"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에서 시작하고, 상자가 시계 방향 한 길로 하나씩 이어진다.
 * 숫자는 모두 글에 있는 값이다: reward 1.0과 −0.5, 차이 1.5, σ(1.5)≈0.82, 벌점 0.20(순서가 뒤집히면 1.70). PPO 장면은 숫자 없이 온라인 생성·KL 감점·clip 갱신만 말한다.
 * 질문 하나: 비교 한 건을 어떻게 policy를 고치는 보상으로 바꿀까?
 */
const ZOOM = { path: ["1권 이론", "정렬", "RLHF"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 응답 쌍(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "응답 쌍", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rlhf",
  tag: "RLHF",
  question: "두 답을 비교한 기록으로 새 응답에 어떻게 점수를 매길까?",
  scenes: [
    scene(
      "개요",
      "한 사람이 두 답 중 A를 골랐다는 기록에서 시작한다",
      "1절 · 어떤 자료를 모았는지 살펴본다",
      "A가 B보다 낫다",
      [["선호", "사람이 고른 답 A"], ["세 질문", "자료·손실·생성"]],
      "**응답 쌍**에 남긴 선호는 사람이 이 비교에서 내린 판단이다",
      "같은 질문의 응답 쌍 A와 B 중 사람이 A를 골랐다. 이 기록을 어떻게 학습에 쓸지 세 질문으로 나눠 보자. 모범 답을 모았을까, 두 답의 비교를 모았을까? 그 자료로 어떤 손실을 계산할까? 학습 중에 모델이 직접 답을 써야 할까?",
      ["응답 쌍", "선호", "세 질문"],
    ),
    scene(
      "점수 모델",
      "점수 차이 1.5에서 예측한 선호 확률은 약 0.82다",
      "2절 · 사람이 고른 쪽에 더 높은 점수를 주도록 학습한다",
      "사람은 A를 선택",
      [["점수 두 개", "1.0과 −0.5"], ["차이 1.5", "σ로 확률 0.82"], ["벌점 0.20", "뒤집으면 1.70", "store"]],
      "**점수 차이**만 남겨 확률과 벌점을 만든다",
      "응답 쌍 A와 B에 점수 두 개를 매기자. A는 1.0, B는 −0.5로 가정한다. 차이 1.5에 시그모이드를 적용하면 사람이 A를 고를 확률을 약 0.82로 예측한다. 실제로 A를 골랐다면 벌점은 약 0.20이다. 같은 선택에 대해 두 점수를 거꾸로 매기면 벌점이 약 1.70으로 커진다.",
      ["응답 쌍", "점수 두 개", "차이 1.5", "벌점 0.20"],
    ),
    scene(
      "PPO",
      "학습한 보상 모델로 새 응답을 채점하고 정책을 고친다",
      "3절 · 생성할 때와 학습할 때의 토큰 확률을 비교한다",
      "점수 모델 완성",
      [["새 응답", "현재 정책이 생성"], ["KL 감점", "기준 정책과 차이"], ["PPO", "갱신 이득 제한", "accent"]],
      "**새 응답**을 채점한 뒤 기준 정책과의 차이도 따져 갱신한다",
      "응답 쌍으로 보상 모델을 학습한 뒤에는 현재 정책으로 새 응답을 만들고 채점한다. 기준 정책에서 멀어질수록 KL 감점이 커진다. PPO는 응답을 생성할 때와 학습할 때의 토큰 확률을 비교해, 이미 유리하게 바뀐 선택을 계속 밀어도 얻는 이득이 더 커지지 않도록 한다.",
      ["응답 쌍", "새 응답", "KL 감점", "PPO"],
    ),
  ],
};
