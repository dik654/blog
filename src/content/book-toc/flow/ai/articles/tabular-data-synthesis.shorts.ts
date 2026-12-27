// 장면 1 overview, 장면 2 constraints, 장면 3 split-local, 장면 4 audit
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/tabular-data-synthesis. 1장 data-features의 곁가지이며 data-augmentation에서 갈라진다. 구체물은 계약 row 하나이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "허용 변화", "표 합성"], origin: { x: 66, y: 99 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tabsyn-art",
  tag: "1.3 더 읽기",
  question: "가능한 행인가?",
  scenes: [
    scene("행 전체", "값이 정상이어도 row는 틀릴 수 있다", "1절 · 가능한 row", "계약 row", [["행 관계", "시간 순서"]], "**행 관계**까지 맞아야 row다", "자료 한 행은 column마다 정상 범위여도 종료일이 시작일보다 빠르면 불가능하다. 행 관계와 순서를 함께 본다.", ["행 관계"], ZOOM),
    scene("규칙 장부", "invalid row는 실행 규칙으로 거른다", "2절 · constraint", "계약 row", [["행 관계", "시간 순서"], ["규칙 장부", "실패 처리"]], "**규칙 장부**가 row를 거부한다", "자료 한 행은 식·적용 entity·허용 오차·failure action을 적은 규칙 장부를 지나며, hard rule을 어기면 학습에 넣지 않는다.", ["규칙 장부"], ZOOM),
    scene("fold 안", "보간은 training fold 안에서 끝낸다", "3절 · split-local", "계약 row", [["행 관계", "시간 순서"], ["규칙 장부", "실패 처리"], ["train 보간", "fold 안에서"]], "**train 보간**은 split 뒤에 한다", "자료 한 행의 이웃은 train 보간에서 training fold 안에서만 고르고, constraint를 통과한 후보만 남긴다.", ["train 보간"], ZOOM),
    scene("감사", "유용해도 안전하지 않을 수 있다", "4절 · audit", "계약 row", [["행 관계", "시간 순서"], ["규칙 장부", "실패 처리"], ["train 보간", "fold 안에서"], ["유용과 안전", "따로 평가"]], "**유용과 안전**은 따로 본다", "자료 한 행이 합성돼 나온 뒤에는 유용과 안전을 따로 평가한다. utility가 높다고 privacy 실패를 평균에 묻지 않는다.", ["유용과 안전"], ZOOM),
  ],
};
