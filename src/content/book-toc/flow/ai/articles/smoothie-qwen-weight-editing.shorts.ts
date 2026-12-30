// 장면 1 overview, 장면 2 smoothie-qwen, 장면 3 risk-scale, 장면 4 risk-tokens, 장면 5 renormalize, 장면 6 paired-eval
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/smoothie-qwen-weight-editing. 주인공은 token 하나이며 위험도 r=0.5와 logit (4,2,0)은 본문의 예시 값이다.
 * 장면 i ↔ 본문 절은 첫 줄의 목록과 같다. 왼쪽 위 상자는 12장 흐름(chapter-training-stages)에서 이 곁가지가 갈라지는 칸이고 점선으로 이어진다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "학습 단계"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

/** 앞의 것이 12장의 칸, 그 뒤가 이 글에서 차례로 놓이는 상자다. */
const BOXES: readonly (readonly [label: string, role: string])[] = [
  ["학습 단계", "12장의 칸"],
  ["출력층", "lm_head만"],
  ["위험도 r", "token마다"],
  ["배율 S", "1에서 m까지"],
  ["세 token", "target·조각"],
  ["softmax", "전체 재정규화"],
  ["짝 평가", "3,200원·首尔"],
];

/** [놓인 상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const BEATS: readonly Beat[] = [
  [3, "범위", "학습 없이 출력층만 고치는 곁가지", "1절 · 다시 학습하지 않는 방법", "**학습 단계**에서 **출력층**만 손댄다", "12장 흐름의 학습 단계 칸에서 갈라지는 곁가지다. 다시 학습하지 않고 출력층 weight만 고치는 방법을 본다."],
  [3, "위험도", "token마다 목표 문자 위험을 잰다", "2절 · post-hoc 편집", "token마다 **위험도 r**을 잰다", "Smoothie-Qwen은 token마다 선택한 Unicode 문자군으로 decode될 위험도 r을 계산한다."],
  [4, "배율", "로그 곡선으로 위험도에 따른 배율을 구한다", "3절 · S(r)", "**배율 S**는 r=0.5에서 약 0.630", "r=0.5, m=0.5, s=10이면 배율 S는 약 0.630이다. 위험도가 1이어도 m만큼은 남긴다."],
  [5, "token 종류", "직접 드는 token과 조각을 달리 본다", "4절 · 세 종류", "**세 token**: target, 조각, 조합", "target token, broken 조각, 그리고 2~4-gram 조합으로 확인하는 경우를 달리 다룬다."],
  [6, "재정규화", "행을 줄이면 확률이 함께 다시 나뉜다", "5절 · logit과 확률", "**softmax**가 전체를 다시 나눈다", "이번에는 배율을 0.5로 둔다. 출력층의 첫 행에 이 배율을 곱하면 로짓 (4,2,0)이 (2,2,0)으로 바뀐다. softmax를 계산하면 확률은 약 (0.468, 0.468, 0.063)이다."],
  [7, "검증", "억제와 정상 예외를 짝지어 본다", "6절 · paired evaluation", "**짝 평가**로 억제와 회귀를 본다", "원본과 변환본에 같은 질문을 넣고 원치 않은 전환, 3,200원, 首尔을 함께 채점한다."],
];

let before = 0;
const scenes = BEATS.map(([use, label, title, subtitle, takeaway, narration]) => {
  const nodes: ShortNode[] = BOXES.slice(0, use).map(([l, role], i) => ({
    id: `b${i}`,
    label: l,
    role,
    x: SLOTS[i].x,
    y: SLOTS[i].y,
    tone: i === 0 ? "muted" : i >= before ? "accent" : "base",
  }));
  const highlight = nodes.slice(Math.min(before, use - 1)).map((n) => n.id);
  before = use;
  const text = norm(takeaway + narration);
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: nodes.slice(1).map((_, i) => ({ from: `b${i}`, to: `b${i + 1}`, dashed: i === 0 })),
      pulses: [{ from: `b${use - 2}`, to: `b${use - 1}`, kind: "request" as const }],
      zoom: ZOOM,
      highlight,
    },
    takeaway,
    narration,
    mentions: nodes.map((n) => n.label).filter((l) => text.includes(norm(l))),
  };
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-smoothie",
  tag: "출력층 보정",
  question: "학습 없이 출력을 고칠까?",
  scenes,
};
