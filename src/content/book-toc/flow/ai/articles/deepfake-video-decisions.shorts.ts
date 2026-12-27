// 장면 1 overview, 장면 2 aggregation, 장면 3 parity, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/deepfake-video-decisions. 4권 9장 "확률 판정" 칸에서 갈라지는 사례다. 주인공은 설명용 원본 영상 clip-042의 유효 입력 여섯 개이고 점수와 문턱은 본문의 가정이다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "확률 판정", "영상 판정"], origin: { x: 222, y: 138 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[2] },
  { id: "s2", x: C[1], y: R[3] },
  { id: "s3", x: C[0], y: R[3] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[0], y: R[1] },
] as const;

/** 장의 칸에서 원본 영상 clip-042로 갈라진 뒤 상자를 하나씩 잇는다. fresh는 이번 장면에서 새로 더한 상자 수다. */
function scene(label: string, title: string, subtitle: string, role: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "parent", label: "확률 판정", role: "장의 칸", x: C[0], y: R[0], tone: "muted" },
    { id: "clip", label: "clip-042", role, x: C[1], y: R[1], tone: boxes.length ? "base" : "accent" },
  ];
  boxes.forEach(([l, r], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = [
    { from: "parent", to: "clip", dashed: true },
    ...boxes.map((_, i) => ({ from: i === 0 ? "clip" : SLOTS[i - 1].id, to: SLOTS[i].id, dashed: false })),
  ];
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-df-video",
  tag: "9.4 사례",
  question: "영상의 답은 무엇?",
  scenes: [
    scene("점수", "점수 여섯 개로는 아직 답이 없다", "시각 10개 중 입력 6개", "점수 6개", [], "**clip-042**의 영상 답은 아직 없다", "확률 판정 칸에서 갈라져 나온 사례다. clip-042의 유효 입력 여섯 개가 각각 점수를 내지만 영상 전체의 답은 따로 만들어야 한다.", ["clip-042", "확률 판정"]),
    scene("집계", "합치는 규칙에 따라 점수가 달라진다", "평균·최댓값·상위 2개", "점수 6개", [["전체 평균", "0.395"], ["상위 2개", "0.79"]], "**전체 평균**과 **상위 2개**는 다르다", "같은 여섯 점수의 전체 평균은 0.395, 최댓값은 0.82, 상위 2개 평균은 0.79다.", ["전체 평균", "상위 2개"]),
    scene("비교", "두 모델에 같은 문제를 준다", "원본·crop·판정·측정", "crop 6개", [["전체 평균", "0.395"], ["상위 2개", "0.79"], ["비교 조건", "같은 입력"]], "**비교 조건**이 같아야 구조를 읽는다", "공간 모델과 시간 모델에 같은 입력, 집계, 검증 split을 주고 보정 계수만 따로 맞춘다. 비교 조건이 다르면 원인이 섞인다.", ["비교 조건"]),
    scene("판정", "문턱을 넘어도 증거가 모자라면 멈춘다", "점수와 coverage", "유효 6/10", [["전체 평균", "0.395"], ["상위 2개", "0.79"], ["비교 조건", "같은 입력"], ["보정값", "0.72≥0.70"], ["증거 부족", "0.60<0.70"]], "**증거 부족**이 최종 상태다", "보정값 0.72는 임계값 0.70을 넘지만 coverage 0.60이 최소 0.70보다 작아 증거 부족으로 끝난다.", ["보정값", "증거 부족"]),
  ],
};
