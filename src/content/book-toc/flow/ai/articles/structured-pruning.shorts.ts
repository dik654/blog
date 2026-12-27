// 장면 1 overview, 장면 2 compression-taxonomy, 장면 3 shape-propagation, 장면 4 nm-pattern, 장면 5 pruning-granularity, 장면 6 sparse-kernel-execution
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/structured-pruning. 4권 7부 28장 곁가지이고 "가지치기"(ai/pruning) 칸에서 갈라진다.
 * 구체물은 layer 사이의 weight 행렬이다. 비율·pattern·배수는 본문의 값이다.
 */
const ZOOM = { path: ["모델 경량화", "가지치기", "구조 단위"], origin: { x: 222, y: 192 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[1] },
  { x: C[1], y: R[1] },
  { x: C[1], y: R[2] },
  { x: C[0], y: R[2] },
  { x: C[0], y: R[3] },
  { x: C[1], y: R[3] },
] as const;
const BOXES: readonly Box[] = [["channel 제거", "앞뒤 축 함께"], ["세 lever", "지우기는 하나"], [".75×.75", "56.25% 남음"], ["2:4 규칙", "네 자리마다"], ["지울 단위", "head·layer"], ["kernel", "인식해야 빠름"]];

/** 첫 상자에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function diagram(count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role: "weight 행렬", x: C[0], y: R[0], tone: "base" }];
  BOXES.slice(0, count).forEach(([label, role], i) => nodes.push({ id: `s${i + 1}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pr-struct",
  tag: "28.6 더 읽기",
  question: "덩어리로 지우면?",
  scenes: [
    {
      label: "개요",
      title: "channel을 지우면 행렬이 작아진다",
      subtitle: "1절 · 차원 축소",
      diagram: diagram(1),
      takeaway: "**channel 제거**는 앞 출력과 뒤 입력을 함께 줄인다",
      narration: "가중치 행렬에서 channel 제거를 하면 현재 layer의 output과 다음 layer의 input이 함께 줄어 더 작은 dense matrix가 된다.",
      mentions: ["channel 제거", "가중치"],
    },
    {
      label: "세 갈래",
      title: "줄이는 길 셋 가운데 지우기다",
      subtitle: "2절 · compression 분류",
      diagram: diagram(2),
      takeaway: "**세 lever**는 정밀도, 증류, 가지치기다",
      narration: "모델을 줄이는 세 lever는 quantization, distillation, pruning이다. 이 글은 pruning 가운데 연결된 단위를 지운다.",
      mentions: ["세 lever"],
    },
    {
      label: "두 축",
      title: "두 축을 75%씩 남기면 9/16이다",
      subtitle: "3절 · 계산량 근사",
      diagram: diagram(3),
      takeaway: "**.75×.75**라서 주된 계산은 56.25%가 남는다",
      narration: "input과 output 폭을 각각 75% 남기면 .75×.75로 주된 dense 계산은 56.25%가 남는다.",
      mentions: [".75×.75"],
    },
    {
      label: "N:M",
      title: "전체 절반이어도 규칙은 깨질 수 있다",
      subtitle: "4절 · local group",
      diagram: diagram(4),
      takeaway: "**2:4 규칙**은 모든 네 자리 묶음을 본다",
      narration: "2:4 규칙은 shape를 두고 네 자리 묶음마다 두 개를 남긴다. 전체 비율만 맞춰서는 안 된다.",
      mentions: ["2:4 규칙"],
    },
    {
      label: "단위",
      title: "head, layer, expert도 지울 수 있다",
      subtitle: "5절 · 지우는 크기",
      diagram: diagram(5),
      takeaway: "**지울 단위**에 따라 품질과 절약량이 달라진다",
      narration: "지울 단위를 attention head, layer, expert로 바꿔도 연결된 축을 함께 줄이는 계약은 같다.",
      mentions: ["지울 단위"],
    },
    {
      label: "실행",
      title: "지워도 kernel이 모르면 그대로다",
      subtitle: "6절 · tactic 선택",
      diagram: diagram(6),
      takeaway: "**kernel**이 pattern을 읽어야 계산이 준다",
      narration: "줄인 shape나 2:4 pattern도 kernel이 받아 주지 않으면 wall-clock 시간은 기대만큼 줄지 않는다.",
      mentions: ["kernel"],
    },
  ],
};
