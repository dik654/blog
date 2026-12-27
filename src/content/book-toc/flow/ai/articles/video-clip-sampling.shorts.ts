// 장면 1 overview, 장면 2 coverage, 장면 3 algorithm, 장면 4 sampling, 장면 5 replay, 장면 6 return-map
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/video-clip-sampling. 4권 9장 곁가지(더 읽기). 구체물은 영상 글 네 편이 함께 쓰는 ‘영상 하나’이고, 이 글에서는 10초 길이에 4장짜리 clip 세 개를 읽는다(설명용 가정). */
const ZOOM: ShortZoom = { path: ["4권 만들기", "이미지 분류", "백본 선택", "clip 선택"], origin: { x: 222, y: 250 } };

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 9장의 "백본 선택" 칸에서 점선으로 갈라진 ‘영상 하나’에 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "parent", label: "백본 선택", role: "9.6 본편", x: C[0], y: R[0], tone: "muted" },
    { id: "video", label: "영상 하나", role: "10초", x: C[1], y: R[0], tone: "base" },
  ];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const chain = boxes.map((_, i) => ({ from: i === 0 ? "video" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = chain[chain.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges: [{ from: "parent", to: "video", dashed: true }, ...chain], pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-video-clip",
  tag: "9.6 더 읽기",
  question: "12장은 어디를 봤나?",
  scenes: [
    scene("세 clip", "12장이 읽는 구간은 셋이다", "1절 · 가정한 구간", [["세 clip", "4장씩 12장"]], "**세 clip**의 시작 시각이 관측 범위를 정한다", "영상 하나는 10초이고, 세 clip은 [0,2], [1,3], [8,10]초를 4장씩 읽는다.", ["영상 하나", "세 clip"]),
    scene("합집합", "6초가 아니라 5초를 봤다", "2절 · coverage", [["세 clip", "4장씩 12장"], ["합집합", "5초, 0.5"]], "**합집합**은 겹친 1초를 한 번만 센다", "합집합은 [0,3]과 [8,10]초로 모두 5초다. 10초로 나눈 coverage는 0.5다.", ["합집합"]),
    scene("병합", "정렬하면 이웃만 비교한다", "3절 · 알고리즘", [["세 clip", "4장씩 12장"], ["합집합", "5초, 0.5"], ["정렬·병합", "두 구간"]], "**정렬·병합**이 세 구간을 두 구간으로 줄인다", "정렬·병합은 시작 시각 순으로 놓고 겹치면 끝을 늘리며, 간격을 만나면 확정한다.", ["정렬·병합"]),
    scene("선택", "학습과 평가는 다르게 고른다", "4절 · sampling policy", [["세 clip", "4장씩 12장"], ["합집합", "5초, 0.5"], ["정렬·병합", "두 구간"], ["frame 선택", "학습≠평가"]], "**frame 선택**은 학습 무작위, 평가 중앙이다", "frame 선택은 segment마다 학습에서는 무작위로, 평가에서는 중앙으로 한다.", ["frame 선택"]),
    scene("기록", "처음 달라진 경계를 찾는다", "5절 · 평가 재현", [["세 clip", "4장씩 12장"], ["합집합", "5초, 0.5"], ["정렬·병합", "두 구간"], ["frame 선택", "학습≠평가"], ["재현 기록", "eval-017"]], "**재현 기록**이 입력과 판정을 잇는다", "재현 기록 eval-017은 source, 시간 선택, tensor, model, reducer를 한 줄로 잇는다.", ["재현 기록", "eval-017"]),
    scene("확인", "범위·선택·경계를 다시 묻는다", "6절 · 확인", [["세 clip", "4장씩 12장"], ["합집합", "5초, 0.5"], ["정렬·병합", "두 구간"], ["frame 선택", "학습≠평가"], ["재현 기록", "eval-017"], ["세 가지 확인", "범위·선택·경계"]], "**세 가지 확인**으로 세 판단을 되짚는다", "세 가지 확인은 왜 5초인지, 왜 다른 frame을 고르는지, score가 다르면 어디부터 볼지를 묻는다.", ["세 가지 확인"]),
  ],
};
