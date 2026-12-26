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
  question: "비교 한 건을 어떻게 policy를 고치는 보상으로 바꿀까?",
  scenes: [
    scene(
      "개요",
      "비교 label은 목표가 아니라 관측한 proxy이다",
      "1절 · feedback의 모양",
      "A가 B보다 낫다",
      [["비교 label", "사람이 남긴 기록"], ["세 질문", "모음·loss·생성"]],
      "feedback의 **모양**이 학습 경로를 정한다",
      "같은 질문에 대한 응답 쌍에서 사람이 A가 B보다 낫다고 고르면 비교 label이 남는다. 이 label로 무엇을 모았는지, 어떤 loss로 바꾸는지, 학습 중 응답을 직접 생성하는지가 세 질문이고 답에 따라 SFT나 RLHF 같은 길이 갈린다.",
      ["응답 쌍", "비교 label", "세 질문"],
    ),
    scene(
      "점수 모델",
      "점수 차이 1.5가 확률 0.82와 벌점 0.20이 된다",
      "2절 · pairwise를 scalar로",
      "chosen·rejected",
      [["점수 두 개", "1.0과 −0.5"], ["차이 1.5", "σ로 확률 0.82"], ["벌점 0.20", "뒤집으면 1.70", "store"]],
      "**점수 차이**만 남겨 확률과 벌점을 만든다",
      "응답 쌍에서 chosen은 1.0, rejected는 −0.5를 받아 점수 두 개가 나온다(가정). 두 점수의 차이 1.5를 sigmoid에 넣으면 chosen이 이길 확률이 0.82이고, 벌점은 0.20이다. 순서가 뒤집히면 벌점이 1.70으로 커진다.",
      ["응답 쌍", "점수 두 개", "차이 1.5", "벌점 0.20"],
    ),
    scene(
      "PPO",
      "현재 policy가 만든 응답을 점수와 KL 감점으로 반복해 고친다",
      "3절 · online 생성과 제한된 갱신",
      "점수 모델 완성",
      [["새 응답", "현재 policy 생성"], ["KL 감점", "reference와 거리"], ["clip 갱신", "한 번에 조금씩", "accent"]],
      "**새 응답**을 채점하고 이동 비용을 뺀 뒤 조금씩 고친다",
      "점수 모델이 완성되면 현재 policy가 직접 새 응답을 생성하고 그 응답에 점수를 받는다. reference policy에서 멀어진 만큼 KL 감점을 빼고, 확률 비율이 허용 폭을 넘으면 clip으로 잘라 한 번의 갱신을 제한한다. 이 반복에는 생성 engine이 필요하다.",
      ["응답 쌍", "새 응답", "KL 감점", "clip 갱신"],
    ),
  ],
};
