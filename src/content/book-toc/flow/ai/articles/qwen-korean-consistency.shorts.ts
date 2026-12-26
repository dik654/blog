// 장면 1 overview, 장면 2 prompt-level, 장면 3 smoothie-qwen, 장면 4 rl-approach, 장면 5 runtime-guard, 장면 6 decision-matrix
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/qwen-korean-consistency. 주인공은 한국어 질문 하나(9,600원을 세 사람이 나누고 서울을 중국어로 번역)다.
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
  ["질문 하나", "9,600원·번역"],
  ["구간 진단", "네 label"],
  ["프롬프트", "요청 정책"],
  ["출력층", "lm_head"],
  ["SFT·RL", "정책 갱신"],
  ["가드", "검사와 재시도"],
  ["배포 결정", "paired 비교"],
];

/** [놓인 상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const BEATS: readonly Beat[] = [
  [3, "출발", "학습 단계 칸에서 갈라지는 곁가지", "1절 · 실패 정의", "**학습 단계**의 **질문 하나**, **구간 진단**", "12장 흐름의 학습 단계 칸에서 갈라진다. 9,600원 질문 하나로 문자 혼용·구간 전환·불일치·정상 예외를 따로 기록한다."],
  [4, "정책", "요청 시점의 정책을 문맥에 더한다", "2절 · 프롬프트", "**프롬프트**는 weight를 안 바꾼다", "기본 언어와 허용 예외를 프롬프트에 적는다. weight는 그대로다."],
  [5, "보정", "출력층 행을 조정한 후보를 만든다", "3절 · Smoothie-Qwen", "**출력층**의 lm_head를 고친다", "위험이 큰 token의 lm_head 행을 눌러 별도 모델 후보로 평가한다."],
  [6, "학습", "예시와 reward로 weight를 다시 학습한다", "4절 · SFT와 RL", "**SFT·RL**은 별도 실험이다", "reasoning 구간 전체의 정책이 어긋나면 SFT와 RL을 별도 후보로 만든다."],
  [7, "경계", "배포 경계에서 검사하고 재시도한다", "5절 · 런타임 가드", "**가드**는 checker 다음 judge", "checker가 문자를 찾고 judge가 허용 여부를 판정하며, 재시도에는 상한을 둔다."],
  [8, "결정", "같은 조건의 짝 비교로 고른다", "6절 · 결정", "**배포 결정**은 짝 비교 뒤", "같은 질문과 생성 조건에서 base와 후보를 비교해 canary와 rollback을 정한다."],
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
  const highlight = nodes.slice(before).map((n) => n.id);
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
  id: "art-qwen-ko",
  tag: "개입 고르기",
  question: "한국어가 섞이면 어디를 고칠까?",
  scenes,
};
