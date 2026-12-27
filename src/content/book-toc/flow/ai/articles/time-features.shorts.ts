// 장면 1 overview, 장면 2 lag, 장면 3 rolling, 장면 4 cyclic, 장면 5 leakage
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/time-features. 8장 8.1 부스팅 곁가지(더 읽기). 구체물은 매장 A의 8월 1일 예측 행 한 줄이고, 값은 본문의 설명용 예다. */
const ZOOM = { path: ["4권 만들기", "표 데이터", "부스팅", "시간 특성"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
] as const;

/** 예측 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "예측 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

const PAST: Box = ["도착한 기록", "2건만 남김"];
const LAG: Box = ["lag-1", "값 15"];
const WIN: Box = ["7일 평균", "1건, 15"];
const CYC: Box = ["주기 좌표", "cos와 sin"];
const BACK: Box = ["과거 재생", "origin 전진"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "tf-head",
  tag: "8.1 더 읽기",
  question: "그때 알던 과거만?",
  scenes: [
    scene("기록 고르기", "cutoff까지 도착한 기록만 남긴다", "1절 · 네 가지 시간", "매장 A, 8/1", [PAST], "**예측 한 행**은 **도착한 기록**만 입력으로 받는다", "예측 한 행은 매장 A의 8월 1일 질문이다. 8월 5일에야 들어온 기록을 빼면 도착한 기록은 두 건이 남는다.", ["예측 한 행", "도착한 기록"]),
    scene("lag", "한 칸 전 값 15를 열로 옮긴다", "2절 · 칸과 시간", "매장 A, 8/1", [PAST, LAG], "**lag-1**은 과거 값을 지금 행의 열로 복사한다", "남은 기록에서 가장 최근 값은 15다. lag-1은 이 값을 예측 한 행에 붙이며, 몇 칸 전인지와 며칠 전인지는 다른 질문이다.", ["lag-1", "예측 한 행"]),
    scene("창", "창의 양끝을 정해 평균을 낸다", "3절 · 창과 EMA", "매장 A, 8/1", [PAST, LAG, WIN], "**7일 평균**은 몇 건으로 냈는지까지 남긴다", "예측 한 행의 7일 평균은 창 안의 한 건으로 낸 15다. 관측 수를 함께 두어야 한 건짜리 평균임을 알 수 있다.", ["7일 평균", "예측 한 행"]),
    scene("주기", "23시와 0시를 이웃으로 놓는다", "4절 · 원 위 좌표", "매장 A, 8/1", [PAST, LAG, WIN, CYC], "**주기 좌표**는 끝과 시작을 원 위에서 잇는다", "하루 안의 시각처럼 도는 값은 주기 좌표로 바꾼다. cos와 sin 두 값을 써야 서로 다른 시각이 겹치지 않는다.", ["주기 좌표", "cos와 sin"]),
    scene("재생", "과거 시점으로 돌아가 다시 시험한다", "5절 · rolling-origin", "매장 A, 8/1", [PAST, LAG, WIN, CYC, BACK], "**과거 재생**은 origin보다 앞선 자료로만 배운다", "마지막으로 과거 재생이다. origin을 앞으로 옮겨 가며 그때 알던 자료로만 배우고 뒤 구간을 맞혀 본다.", ["과거 재생", "origin"]),
  ],
};
