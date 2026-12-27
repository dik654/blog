// 장면 1 overview, 장면 2 encoding, 장면 3 aggregation, 장면 4 transformer
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/sequence-modeling-tabular. 8장 8.4 표 딥러닝 곁가지(더 읽기). 구체물은 user_42의 09:00 예측 한 건이고, 시각과 사건은 본문의 설명용 예다. */
const ZOOM = { path: ["4권 만들기", "표 데이터", "표 딥러닝", "행동 순서"], origin: { x: 66, y: 247 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
] as const;

/** 사용자 한 명의 질문에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "user_42", role: "09:00 예측", x: C[0], y: R[0], tone: "base" }];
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

const ORDER: Box = ["순서 묶음", "view→cart"];
const TOKEN: Box = ["token", "종류·값·간격"];
const FLAT: Box = ["요약 기준선", "횟수와 전이"];
const MASK: Box = ["읽기 mask", "보이는 범위"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "smt-head",
  tag: "8.4 더 읽기",
  question: "순서를 어떻게 남길까?",
  scenes: [
    scene("순서", "도착해 있던 사건만 시간순으로 묶는다", "1절 · cutoff", [ORDER], "**user_42**의 입력은 **순서 묶음** 하나다", "user_42의 09:00 질문에는 도착해 있던 view와 cart만 시간순으로 들어간다. 이 순서 묶음이 sample 하나다.", ["user_42", "순서 묶음"]),
    scene("token", "사건 하나를 vector 하나로 만든다", "2절 · 네 신호", [ORDER, TOKEN], "**token**에는 종류와 값, 순번, 간격이 들어간다", "사건마다 token을 하나씩 만든다. cart 사건이라면 종류와 수치에 순번, 직전 view 뒤 16분이라는 간격이 함께 실린다.", ["token"]),
    scene("요약", "순서를 덜 남기는 값싼 길도 잰다", "3절 · flat summary", [ORDER, TOKEN, FLAT], "**요약 기준선**이 버린 것을 알아야 한다", "비싼 모델에 앞서 횟수와 전이를 센 요약 기준선을 세운다. 무엇을 버렸는지 알아야 sequence model의 값어치를 따질 수 있다.", ["요약 기준선"]),
    scene("mask", "질문에 맞는 범위만 읽게 한다", "4절 · attention", [ORDER, TOKEN, FLAT, MASK], "**읽기 mask**는 예측 질문이 정한다", "Transformer를 쓸 때는 읽기 mask로 보이는 범위를 정한다. 다음 24시간 구매를 한 번 묻는지, 위치마다 다음 사건을 묻는지에 따라 다르다.", ["읽기 mask"]),
  ],
};
