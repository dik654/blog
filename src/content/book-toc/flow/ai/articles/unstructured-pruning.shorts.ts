// 장면 1 overview, 장면 2 storage-break-even, 장면 3 movement-score
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/unstructured-pruning. 4권 7부 28장 곁가지이고 "가지치기"(ai/pruning) 칸에서 갈라진다.
 * 구체물은 weight 행렬의 가중치다. 저장 값(value 2 byte, index 4 byte)과 w=0.1, g=−2는 본문의 값이다.
 */
const ZOOM = { path: ["모델 경량화", "가지치기", "개별 weight"], origin: { x: 222, y: 192 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[1] },
  { x: C[1], y: R[1] },
  { x: C[1], y: R[2] },
  { x: C[0], y: R[2] },
  { x: C[0], y: R[3] },
  { x: C[1], y: R[3] },
] as const;
const BOXES: readonly Box[] = [["좌표별 mask", "shape는 그대로"], ["value·index", "2+4 byte"], ["movement", "−gw = +0.2"]];

/** 첫 상자에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function diagram(count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role: "weight 행렬", x: C[0], y: R[0], tone: "base" }];
  BOXES.slice(0, count).forEach(([label, role], i) => nodes.push({ id: `s${i + 1}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pr-unstr",
  tag: "28.6 더 읽기",
  question: "낱개로 지우면?",
  scenes: [
    {
      label: "개요",
      title: "자리마다 골라 지우면 주소표가 따라온다",
      subtitle: "1절 · 개별 좌표 선택",
      diagram: diagram(1),
      takeaway: "**좌표별 mask**는 자유롭지만 위치를 기록해야 한다",
      narration: "가중치 행렬의 shape는 그대로 두고 좌표별 mask로 임의의 자리를 지운다. 남은 값의 위치를 알려 주는 index 비용이 생긴다.",
      mentions: ["좌표별 mask", "가중치"],
    },
    {
      label: "저장 임계",
      title: "남긴 비율 1/3 아래여야 작아진다",
      subtitle: "2절 · metadata 0 가정",
      diagram: diagram(2),
      takeaway: "**value·index**를 더하면 임계 density는 1/3이다",
      narration: "value 2 byte와 index 4 byte를 함께 적으면 metadata가 0일 때 density 1/3 미만에서만 dense보다 작다.",
      mentions: ["value·index"],
    },
    {
      label: "이동 방향",
      title: "작아도 멀어지는 연결은 지킬 수 있다",
      subtitle: "3절 · w=0.1, g=−2",
      diagram: diagram(3),
      takeaway: "**movement** 신호는 현재 크기가 아닌 방향을 본다",
      narration: "movement는 gradient와 weight를 곱한다. w가 0.1, g가 −2이면 −gw가 0.2로 0에서 멀어지는 신호다.",
      mentions: ["movement"],
    },
  ],
};
