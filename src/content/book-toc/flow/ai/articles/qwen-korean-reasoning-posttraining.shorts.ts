// 장면 1 overview, 장면 2 rl-approach, 장면 3 sft-start, 장면 4 reward-mix, 장면 5 group-advantage, 장면 6 dr-grpo, 장면 7 oracle-judge, 장면 8 results
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/qwen-korean-reasoning-posttraining. 주인공은 한국어 질문 하나(9,600원을 세 사람이 나누는 예시)이며 점수는 본문의 값과 가정이다.
 * 장면 i ↔ 본문 절은 첫 줄의 목록과 같다. 왼쪽 위 상자는 12장 흐름(chapter-training-stages)에서 이 곁가지가 갈라지는 칸이고 점선으로 이어진다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "SFT"], origin: { x: 222, y: 99 } } as const;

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
  ["SFT", "12장의 칸"],
  ["질문 하나", "9,600원 나누기"],
  ["학습 순서", "SFT→RL"],
  ["출발 분포", "30,000개"],
  ["총 reward", "네 항목"],
  ["advantage", "σ로 안 나눔"],
  ["oracle", "frozen judge"],
  ["결과 범위", "논문 snapshot"],
];

/** [놓인 상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const BEATS: readonly Beat[] = [
  [3, "실험", "SFT 칸에서 갈라지는 재학습 실험", "1절 · policy를 다시 학습하기", "**SFT**에서 **질문 하나**를 따라간다", "12장 흐름의 SFT 칸에서 갈라지는 곁가지다. 9,600원을 세 사람이 나누는 질문 하나로 policy 재학습 실험을 따라간다."],
  [3, "순서", "예시를 주고 선호를 바꾼다", "2절 · SFT와 RL", "**학습 순서**는 SFT 다음 RL이다", "SFT로 경로를 보이고 그다음 RL로 후보 사이의 선호를 조정하는 순서다."],
  [4, "출발", "한국어 예시로 출발점을 만든다", "3절 · SFT", "**출발 분포**는 30,000개 예시", "한국어 reasoning 예시 30,000개로 response token의 NLL을 줄여 출발 분포를 만든다."],
  [5, "보상", "네 기준을 가중합한다", "4절 · reward", "**총 reward**는 네 항의 가중합", "accuracy에 1.0, 형식·언어·길이에 0.2를 곱해 총 reward를 만든다."],
  [6, "상대 점수", "같은 질문의 평균을 뺀다", "5절 · 12개 후보", "**advantage**는 평균과의 차이", "reward가 1.0, 0.7, 0.4면 평균은 0.7이고 advantage는 0.3, 0, −0.3이다."],
  [6, "정규화", "표준편차로 다시 나누지 않는다", "6절 · Dr.GRPO", "**advantage**를 σ로 나누지 않는다", "Dr.GRPO는 group 표준편차로 나누지 않고 길이 정규화도 없앤다."],
  [7, "측정기", "두 번째 측정기로 reward를 다시 본다", "7절 · oracle judge", "**oracle**도 틀릴 수 있다", "frozen oracle judge가 accuracy reward를 다시 보지만 정답지가 아니라 측정기다."],
  [8, "보고", "논문의 결과와 범위를 확인한다", "8절 · 결과", "**결과 범위**는 한 실험이다", "GPQA-Diamond 60.15, 62.12, 64.6은 한 실험의 보고이고 다른 환경의 recipe가 아니다."],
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
  id: "art-qwen-rl",
  tag: "정책 재학습",
  question: "한국어로 생각하게 하려면?",
  scenes,
};
