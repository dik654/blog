// 장면 1 conservation, 장면 2 finite-volume, 장면 3 time-step, 장면 4 gpu-mapping, 장면 5 verification
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["2권 GPU 실행", "커널의 수명", "보존 확인"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp31-main", tag: "보존 확인", question: "네 칸의 질량을 지키며 GPU로 1ms의 흐름을 어떻게 계산할까?",
  scenes: [
    {
      label: "질량", title: "이동 질량은 0.00005kg이다", subtitle: "10µs에 몇 kg이 옮겨 갈까?",
      diagram: { ...draw([["계산 격자", "두 칸의 면"], ["질량 유량", "초당 5kg"], ["이동 질량", "0.00005kg"], ["합계", "변화 0kg"]]), zoom },
      takeaway: "두 칸의 변화량 합계는 0kg이다",
      narration: "질량 유량이 초당 5kg인 채로 10µs가 흐른다. 한쪽에서 뺀 만큼 반대쪽에 더하므로 두 칸의 질량 합계는 달라지지 않는다.",
      mentions: ["질량 유량", "초당 5kg", "합계"],
    },
    {
      label: "밀도", title: "둘째 칸에서 0.005가 줄어든다", subtitle: "두 칸의 밀도는 어떻게 바뀔까?",
      diagram: { ...draw([["계산 격자", "같은 면"], ["한 칸 부피", "0.01m³"], ["둘째 칸", "0.005 감소"], ["셋째 칸", "0.005 증가"]]), zoom },
      takeaway: "셋째 칸에서 같은 만큼 늘어난다",
      narration: "한 칸 부피가 0.01m³라서 옮긴 질량을 이 값으로 나눈다. 둘째 칸의 밀도가 0.005kg/m³ 줄고 셋째 칸에서 그만큼 늘어난다.",
      mentions: ["한 칸 부피", "0.01m³", "둘째 칸", "셋째 칸"],
    },
    {
      label: "간격", title: "시간 간격을 10µs로 둔다", subtitle: "한 번에 얼마나 나아갈까?",
      diagram: { ...draw([["계산 격자", "셀 10mm"], ["빠른 신호", "360m/s"], ["시간 간격", "10µs"], ["100단계", "유동 1ms"]]), zoom },
      takeaway: "100단계가 모이면 1ms다",
      narration: "가장 빠른 신호가 초속 360m로 반 칸을 가는 데 약 13.9µs가 걸린다. 10µs씩 100단계를 계산하면 유체가 흐르는 1ms를 따라갈 수 있다.",
      mentions: ["빠른 신호", "10µs", "100단계"],
    },
    {
      label: "통신", title: "복사본을 서로 보낸다", subtitle: "경계에 필요한 값을 언제 받을까?",
      diagram: { ...draw([["계산 격자", "네 칸씩 분할"], ["내부 계산", "A0부터 A2"], ["복사본", "A3와 B0"], ["경계 계산", "수신 뒤 시작"]]), zoom },
      takeaway: "수신 뒤에 경계 계산을 한다",
      narration: "GPU 두 개에 네 칸씩 나눠 맡긴다. 이웃 장치가 필요 없는 내부 계산부터 시작한다. A3와 B0은 서로의 값을 받은 다음에야 경계 계산을 할 수 있다.",
      mentions: ["내부 계산", "A3와 B0", "경계 계산"],
    },
    {
      label: "검증", title: "절반 간격에서 0.02로 준다", subtitle: "오차가 줄면 충분할까?",
      diagram: { ...draw([["계산 격자", "간격 h"], ["오차", "0.08"], ["절반 간격", "0.02"], ["다시 절반", "0.005"]]), zoom },
      takeaway: "다시 절반이면 0.005다",
      narration: "수렴 차수 2를 기대하고 처음 오차를 0.08로 놓는다. 간격을 다시 절반으로 줄여도 오차가 4분의 1이 되면 차수 2에 맞는다. 실제 현상과의 일치는 실험으로 확인한다.",
      mentions: ["오차", "0.08", "다시 절반", "0.005"],
    },
  ],
};
