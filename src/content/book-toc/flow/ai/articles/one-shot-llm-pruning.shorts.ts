// 장면 1 overview, 장면 2 calibration, 장면 3 reconstruction
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/one-shot-llm-pruning. 4권 7부 28장 곁가지이고 "가지치기"(ai/pruning) 칸에서 갈라진다.
 * 구체물은 한 layer의 가중치다. score .2와 2는 본문의 설명 값이다.
 */
const ZOOM = { path: ["모델 경량화", "가지치기", "One-shot LLM"], origin: { x: 222, y: 192 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[1] },
  { x: C[1], y: R[1] },
  { x: C[1], y: R[2] },
  { x: C[0], y: R[2] },
  { x: C[0], y: R[3] },
  { x: C[1], y: R[3] },
] as const;
const BOXES: readonly Box[] = [["prompt 표본", "layer 입력 X"], ["Wanda score", ".2 대 2"], ["XE 오차", "남은 값 보정"]];

/** 첫 상자에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function diagram(count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role: "layer의 연결", x: C[0], y: R[0], tone: "base" }];
  BOXES.slice(0, count).forEach(([label, role], i) => nodes.push({ id: `s${i + 1}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pr-oneshot",
  tag: "28.6 더 읽기",
  question: "어떤 가중치를 남길까?",
  scenes: [
    {
      label: "개요",
      title: "작은 prompt 묶음이 중요도를 정한다",
      subtitle: "1절 · calibration",
      diagram: diagram(1),
      takeaway: "**prompt 표본**이 배포 입력을 대표해야 한다",
      narration: "재학습 없이 prompt 표본을 흘려 layer 입력을 모으고, 그 값으로 가중치의 mask를 정한다.",
      mentions: ["prompt 표본", "가중치"],
    },
    {
      label: "입력 세기",
      title: "같은 크기라도 입력 세기가 다르다",
      subtitle: "2절 · |w|×norm",
      diagram: diagram(2),
      takeaway: "**Wanda score**는 자주 크게 쓰는 연결을 지킨다",
      narration: "Wanda score는 |w|에 input norm을 곱한다. |w|가 .2로 같아도 norm이 1과 10이면 .2와 2가 된다.",
      mentions: ["Wanda score"],
    },
    {
      label: "출력 오차",
      title: "가중치 오차에 입력을 곱해 본다",
      subtitle: "3절 · R = XE",
      diagram: diagram(3),
      takeaway: "**XE 오차**를 줄이도록 남은 값을 고친다",
      narration: "SparseGPT는 weight 차이 E에 입력을 곱한 XE 오차를 보고, 남은 weight를 조정해 원래 layer 출력에 맞춘다.",
      mentions: ["XE 오차"],
    },
  ],
};
