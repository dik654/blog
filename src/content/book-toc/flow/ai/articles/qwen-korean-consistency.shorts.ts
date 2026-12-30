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
  ["구간 진단", "네 유형 구분"],
  ["프롬프트", "요청 정책"],
  ["출력층", "lm_head"],
  ["SFT·RL", "정책 갱신"],
  ["가드", "검사와 재시도"],
  ["배포 결정", "후보 하나씩 비교"],
];

/** [놓인 상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const BEATS: readonly Beat[] = [
  [3, "출발", "한 답변에서 고칠 부분과 남길 부분을 구분한다", "1절 · 실패 정의", "**질문 하나**로 네 가지 경우를 구분한 뒤 개입할 곳을 고른다", "질문 하나로 9,600원을 세 명이 나눈 몫과 ‘서울’의 중국어 표기를 묻는다. 구간 진단에서는 문자 혼용, 문장 단위 언어 전환, 추론 구간의 언어 전환, 정상 예외를 구분한다. 한 사람 몫은 3,200원이고 요청한 번역 ‘首尔’은 그대로 둔다."],
  [4, "정책", "요청 시점의 정책을 문맥에 더한다", "2절 · 프롬프트", "**프롬프트**는 weight를 안 바꾼다", "기본 언어와 허용 예외를 프롬프트에 적는다. weight는 그대로다."],
  [5, "보정", "출력층 행을 조정한 후보를 만든다", "3절 · Smoothie-Qwen", "**출력층**의 lm_head를 고친다", "위험이 큰 token의 lm_head 행을 눌러 별도 모델 후보로 평가한다."],
  [6, "학습", "예시와 reward로 weight를 다시 학습한다", "4절 · SFT와 RL", "**SFT·RL**은 별도 실험이다", "reasoning 구간 전체의 정책이 어긋나면 SFT와 RL을 별도 후보로 만든다."],
  [7, "경계", "배포 경계에서 검사하고 재시도한다", "5절 · 런타임 가드", "**가드**는 checker 다음 judge", "checker가 문자를 찾고 judge가 허용 여부를 판정하며, 재시도에는 상한을 둔다."],
  [8, "결정", "기준 모델과 후보 하나를 같은 조건에서 비교한다", "6절 · 결정", "**배포 결정**은 짝 비교 뒤", "프롬프트, 출력층 조정, SFT·RL, 가드는 각각 별도 후보로 비교한다. 같은 질문과 생성 조건에서 기준 모델과 후보 하나를 짝지어 평가한 뒤 canary와 rollback 조건을 정한다."],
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
  // 네 후보는 적용 순서가 아니다. 점선은 선택지 사이의 관계만 나타낸다.
  const edges = nodes.slice(1).map((_, i) => ({
    from: nodes[i].id,
    to: nodes[i + 1].id,
    dashed: i === 0 || i >= 2,
    dir: i === 1 ? "forward" as const : "none" as const,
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
      edges,
      pulses: [{ from: "b1", to: "b2", kind: "request" as const }],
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
  question: "한국어 답변에 다른 언어가 섞이면 무엇을 점검할까?",
  scenes,
};
