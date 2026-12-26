// 장면 1 problem, 장면 2 generation-sources, 장면 3 verifier-filtering, 장면 4 difficulty-curriculum, 장면 5 trajectory-mining, 장면 6 flywheel-loop, 장면 7 paper-scope
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/synthetic-data-and-data-flywheel. 주인공은 모델이 만드는 후보이고, seed 175개에서 시작해 거르고 학습한 뒤 다음 seed로 돌아온다.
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
  ["seed task", "사람 175개"],
  ["후보 생성", "teacher·self"],
  ["채점·필터", "상위만 남김"],
  ["난이도", "pass rate"],
  ["trajectory", "실패·성공"],
  ["다음 seed", "flywheel"],
  ["논문 수치", "저자 보고"],
];

/** [놓인 상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const BEATS: readonly Beat[] = [
  [3, "출발", "SFT가 읽을 시연을 모델이 늘리는 곁가지", "1절 · 사람이 못 채우는 공백", "**SFT** 데이터가 **seed task**에서 시작", "12장 흐름의 SFT 칸에서 갈라지는 곁가지다. 사람이 다 못 쓰는 시연 데이터를 seed task 175개에서 모델이 늘려 간다."],
  [3, "생성", "seed를 teacher나 모델 자신이 늘린다", "2절 · 생성 소스", "**후보 생성**의 주체는 teacher나 self", "Self-Instruct와 Evol-Instruct 같은 후보 생성 절차가 지시와 응답의 후보를 만든다."],
  [4, "거르기", "후보를 채점해 상위만 남긴다", "3절 · best-of-N", "**채점·필터**를 넘는 후보만 남는다", "후보마다 verifier나 judge가 채점·필터하고, 중복을 뺀 뒤 기준선을 넘는 것만 학습 데이터로 둔다."],
  [5, "난이도", "통과 비율로 문제의 난이도를 잰다", "4절 · curriculum", "**난이도**는 pass rate로 잰다", "pass rate가 0%와 100%인 문제는 빼고, 3/8 같은 중간 난이도를 더 자주 뽑는다."],
  [6, "수집", "학습한 모델의 결과를 다시 모은다", "5절 · mining", "실패·성공 **trajectory**를 모은다", "갱신한 모델을 다시 채점해 실패한 trajectory와 성공한 trajectory를 나눠 모은다."],
  [7, "되먹임", "모은 결과가 다음 라운드의 출발이다", "6절 · data flywheel", "**다음 seed**로 돌아가 고리가 닫힌다", "모은 결과가 다음 seed pool이 되어 data flywheel이 한 바퀴를 마친다."],
  [8, "근거", "보고된 수치의 출처를 가른다", "7절 · 근거 문서", "**논문 수치**는 저자 자기보고다", "쓴 수치는 논문의 저자 자기보고와 공식 용어집에서 온 것이다."],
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
  id: "art-synthetic",
  tag: "합성 데이터",
  question: "모델이 만든 후보는 어디로?",
  scenes,
};
