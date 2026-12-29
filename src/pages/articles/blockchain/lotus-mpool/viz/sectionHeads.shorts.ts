import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const msg: ShortNode = { id: "msg", label: "보낸 메시지", role: "값 셋이 비었다", x: C[0], y: R[0], tone: "accent" };
const limit: ShortNode = { id: "limit", label: "GasLimit", role: "시험 실행+여유", x: C[0], y: R[1] };
const premium: ShortNode = { id: "premium", label: "GasPremium", role: "담기는 빠르기", x: C[0], y: R[2] };
const feecap: ShortNode = { id: "feecap", label: "GasFeeCap", role: "요금 인상 대비", x: C[0], y: R[3] };
const base: ShortNode = { id: "base", label: "base fee", role: "오를 수 있다", x: C[1], y: R[3], tone: "muted" };

function diagram(nodes: ShortNode[], highlight: string[]): ShortDiagram {
  const all = [
    { from: "msg", to: "limit" },
    { from: "limit", to: "premium" },
    { from: "premium", to: "feecap" },
    { from: "base", to: "feecap" },
  ];
  const ids = new Set(nodes.map(node => node.id));
  const edges = all.filter(edge => ids.has(edge.from) && ids.has(edge.to));
  return { nodes, edges, highlight, pulses: edges.slice(-1).map(edge => ({ ...edge, kind: "request" as const })) };
}

export const GAS_HEAD: ShortExplainerSpec = {
  id: "mpool-gas-three",
  tag: "gas 값 셋",
  question: "값 셋은 무엇을 정할까?",
  scenes: [
    {
      label: "계산량", title: "먼저 gas를 얼마나 쓸지 잡는다", subtitle: "시험 실행에서 시작한다",
      diagram: diagram([msg, limit], ["msg", "limit"]),
      takeaway: "**GasLimit**은 블록 한도를 넘지 않게 잡는다.",
      narration: "보낸 메시지를 시험 실행하고 설정된 여유분을 더해 GasLimit을 잡는다. 블록 한도를 넘기지는 않는다.",
      mentions: ["보낸 메시지", "시험 실행", "GasLimit"],
    },
    {
      label: "빠르기", title: "얼마나 빨리 담기길 바라는가", subtitle: "miner에게 제시하는 웃돈",
      diagram: diagram([msg, limit, premium], ["premium"]),
      takeaway: "**GasPremium**은 담기는 빠르기를 다룬다.",
      narration: "GasPremium은 gas당 얹어 주는 값이다. 얼마나 빨리 블록에 담기게 할지를 다룬다.",
      mentions: ["GasPremium", "빠르기"],
    },
    {
      label: "상한", title: "요금이 오르면 얼마까지 낼까", subtitle: "gas당 최고 가격",
      diagram: diagram([msg, limit, premium, feecap, base], ["feecap", "base"]),
      takeaway: "**GasFeeCap**은 base fee가 오를 위험을 다룬다.",
      narration: "네트워크의 base fee는 앞으로 오를 수 있다. GasFeeCap은 그 위험까지 보고 gas당 낼 수 있는 상한을 정한다.",
      mentions: ["base fee", "GasFeeCap"],
    },
  ],
};
