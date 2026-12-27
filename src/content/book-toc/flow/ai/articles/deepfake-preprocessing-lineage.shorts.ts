// 장면 1 overview, 장면 2 detection-track, 장면 3 coverage, 장면 4 lineage
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/deepfake-preprocessing-lineage. 4권 9장 "데이터 경계" 칸에서 갈라지는 사례다. 주인공은 설명용 원본 영상 clip-042의 평가 시각 열 개이고 상태 값은 본문의 가정이다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "데이터 경계", "전처리 증거"], origin: { x: 222, y: 22 } } as const;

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
    { id: "parent", label: "데이터 경계", role: "장의 칸", x: C[0], y: R[0], tone: "muted" },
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
  id: "art-df-prep",
  tag: "9.1 사례",
  question: "무엇이 사라졌나?",
  scenes: [
    scene("시각", "평가할 시각 열 개부터 고정한다", "00:00부터 00:09까지", "평가 시각 10개", [], "**clip-042**의 시각 열 개가 분모다", "데이터 경계 칸에서 갈라져 나온 사례다. clip-042에서 평가할 시각 열 개를 먼저 정하고, 뒤에서 실패해도 지우지 않는다.", ["clip-042", "데이터 경계"]),
    scene("판정", "얼굴이 있어도 다른 인물일 수 있다", "위치와 동일 인물을 따로", "시각 10개", [["얼굴 위치", "8개 성공"], ["인물 추적", "7개 성공"]], "**얼굴 위치**와 **인물 추적**은 별개다", "얼굴 위치는 여덟 시각에서 찾았지만 00:05는 다른 인물로 바뀌어 인물 추적은 일곱 개만 성공한다.", ["얼굴 위치", "인물 추적"]),
    scene("비율", "분모는 끝까지 열 개다", "너무 작은 얼굴도 실패", "분모 10", [["얼굴 위치", "8개 성공"], ["인물 추적", "7개 성공"], ["유효 입력", "crop 6개"], ["coverage", "6/10=0.60"]], "**유효 입력** 6개, **coverage** 0.60", "00:08의 얼굴은 너무 작아 유효 입력은 crop 여섯 개다. coverage는 6/10=0.60이고 detector의 정답률과는 다른 값이다.", ["유효 입력", "coverage"]),
    scene("영수증", "입력 하나를 원본까지 되짚는다", "revision과 좌표를 남긴다", "00:04 frame", [["얼굴 위치", "8개 성공"], ["인물 추적", "7개 성공"], ["유효 입력", "crop 6개"], ["coverage", "6/10=0.60"], ["입력 영수증", "crop-04-a1"]], "**입력 영수증**이 원인을 찾게 해 준다", "crop-04-a1의 입력 영수증에는 원본 checksum, 시각, 검출기 revision, 좌표, 변환 값이 함께 남는다.", ["입력 영수증", "crop-04-a1"]),
  ],
};
