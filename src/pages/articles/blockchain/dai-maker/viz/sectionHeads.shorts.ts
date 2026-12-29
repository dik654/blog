import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells4 = [["보유한 토큰", "150달러"], ["최초 빚", "100 DAI"], ["수수료 누적", "rate 1.05"], ["늘어난 빚", "105 DAI"], ["가격 갱신", "120달러"], ["청산선 통과", "경매 지연"], ["별도 교환", "PSM 중지"], ["기록 대조", "블록과 버전"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc163-s4",
  tag: "시점",
  question: "언제 금고가 위험해졌을까?",
  scenes: [
    {
      label: "늘어난 빚",
      title: "빚이 먼저 늘었다",
      subtitle: "각 단계에서 같은 블록에 기록된 값과 설정을 대조한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "평가액이 같아도 **현재 빚**은 커질 수 있다.",
      narration: "최초 빚에 누적 계수 1.05를 곱하니 105 DAI가 된다.",
      mentions: ["최초 빚", "105 DAI"],
    },
    {
      label: "청산선 통과",
      title: "담보 평가액도 달라진다",
      subtitle: "각 단계에서 같은 블록에 기록된 값과 설정을 대조한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "가격을 읽은 **시점**을 기록한다.",
      narration: "가격 갱신 뒤 평가액은 120달러다. 청산선 통과 뒤에는 경매 지연이 있었는지도 확인한다.",
      mentions: ["가격 갱신", "120달러", "청산선 통과", "경매 지연"],
    },
    {
      label: "기록 대조",
      title: "계약의 상태와 시점을 맞춘다",
      subtitle: "각 단계에서 같은 블록에 기록된 값과 설정을 대조한다.",
      diagram: trace(cells4),
      takeaway: "**PSM 중지** 여부는 경매 진행과 따로 살펴야 한다.",
      narration: "경매 지연과 PSM 중지를 각각 기록한 뒤 블록과 버전을 대조한다.",
      mentions: ["경매 지연", "PSM 중지", "블록과 버전"],
    },
  ],
};
