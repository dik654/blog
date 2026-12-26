// 장면 1 problem, 장면 2 pipeline, 장면 3 quality, 장면 4 dedup-contamination, 장면 5 annotation, 장면 6 mixture, 장면 7 paper-scope
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-dataset-engineering-and-cleaning. 주인공은 가상의 문서 여덟 개이고 남는 수 8 → 7 → 7 → 4 → 3은 본문 그림의 가정이다.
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
  ["문서 8개", "원본 (가정)"],
  ["Filtering", "8 → 7"],
  ["Cleaning", "7 → 7"],
  ["중복·오염", "7 → 3"],
  ["Annotation", "3개에 label"],
  ["Mixture", "비율과 순서"],
  ["논문 수치", "저자 보고"],
];

/** [놓인 상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const BEATS: readonly Beat[] = [
  [3, "원본", "학습 단계가 읽을 말뭉치를 만드는 곁가지다", "1절 · 원본을 그대로 쓰지 못하는 이유", "**학습 단계**의 말뭉치는 **문서 8개**에서 시작", "12장 흐름의 학습 단계 칸에서 갈라지는 곁가지다. 사전학습이 읽는 말뭉치를 어떻게 만드는지 문서 8개(가정)로 따라간다."],
  [3, "파이프라인", "source에서 curriculum까지 차례로 지난다", "2절 · pipeline의 첫 관문", "첫 관문 **Filtering**에서 8 → 7", "source를 고른 문서는 pipeline에 들어가 Filtering부터 지난다. 스팸이 과한 문서 하나가 빠진다."],
  [4, "품질", "지운 뒤 남은 문서는 고친다", "3절 · filtering과 cleaning", "**Cleaning**은 고치되 수를 줄이지 않는다", "Cleaning과 정규화는 깨진 인코딩과 표기를 고친다. 문서 수는 7개 그대로다."],
  [5, "겹침", "내부 중복과 평가 겹침을 지운다", "4절 · dedup과 contamination", "**중복·오염**을 걷어 7 → 3", "완전·거의·뜻 중복을 지우고 평가 문항과 겹치는 문서까지 걸러내면 3개가 남는다."],
  [6, "label", "남은 문서에 label을 붙인다", "5절 · 누가 붙이느냐", "**Annotation**은 문서를 줄이지 않는다", "Annotation은 남은 문서 3개에 label을 붙인다. 사람, 모델, 약한 규칙, 모델 자신이 붙이는 길이 있다."],
  [7, "혼합", "비율과 순서를 정해 batch에 놓는다", "6절 · mixture와 curriculum", "**Mixture**가 반복 빈도를 바꾼다", "Mixture는 domain별 비율을, curriculum은 순서를 정한다. 결과는 diversity·coverage·balance로 확인한다."],
  [8, "근거", "논문 수치가 말하는 범위를 가른다", "7절 · 근거 논문", "**논문 수치**는 조건 안에서만 읽는다", "앞에서 쓴 논문 수치는 저자 자기보고다. 실험 조건 밖으로 일반화하지 않는다."],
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
  id: "art-dataset",
  tag: "데이터셋",
  question: "원본 문서는 어떻게 batch가 될까?",
  scenes,
};
