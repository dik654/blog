// 장면 1 overview, 장면 2 state-step, 장면 3 architecture
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "순환 신경망", "상태 갱신"], origin: { x: 222, y: 25 } } as const;
const steps: ShortNode[] = [
  { id: "h0", label: "은닉 상태", role: "h₀ = 0", x: C[0], y: R[0], tone: "accent" },
  { id: "x1", label: "첫 입력 1", role: "합 = 0.5", x: C[1], y: R[0] },
  { id: "h1", label: "첫 상태", role: "h₁ ≈ 0.462", x: C[1], y: R[1] },
  { id: "x2", label: "둘째 입력 0", role: "합 ≈ 0.370", x: C[0], y: R[1] },
  { id: "h2", label: "둘째 상태", role: "h₂ ≈ 0.354", x: C[0], y: R[2] },
  { id: "x3", label: "셋째 입력 1", role: "합 ≈ 0.783", x: C[1], y: R[2] },
  { id: "h3", label: "셋째 상태", role: "h₃ ≈ 0.654", x: C[1], y: R[3] },
];

function update(call: 1 | 2 | 3): ShortDiagram {
  const nodes = steps.slice(0, 1 + 2 * call);
  const edges = nodes.slice(1).map(({ id }, i) => ({ from: steps[i].id, to: id, label: i % 2 ? "tanh" : undefined }));
  return {
    zoom,
    nodes,
    edges,
    pulses: edges.slice(-2).map((edge, i) => ({ from: edge.from, to: edge.to, kind: "request", delay: i * 0.4 })),
    highlight: nodes.slice(-2).map((node) => node.id),
    marks: call === 3
      ? [{ x: 66, y: 247, text: "가중치 한 벌", anchor: "middle" }]
      : [
          { x: 144, y: 222, text: "직전 상태 × 0.8", anchor: "middle" },
          { x: 144, y: 247, text: "+ 현재 입력 × 0.5", anchor: "middle" },
        ],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-rnn-state",
  tag: "20.1 상태 갱신",
  question: "1, 0, 1을 차례로 넣으면 앞서 읽은 1의 영향이 어디에 남을까?",
  scenes: [
    {
      label: "첫 입력",
      title: "1을 넣으면 첫 상태에 약 0.462가 남는다",
      subtitle: "1절 · 입력에 가중치를 곱한다",
      diagram: update(1),
      takeaway: "**은닉 상태**가 0에서 약 0.462로 바뀐다",
      narration: "은닉 상태를 0으로 두고 첫 입력 1에 0.5를 곱한다. 합은 0.5다. 여기에 tanh를 적용하면 첫 상태는 약 0.462다.",
      mentions: ["은닉 상태", "첫 입력 1", "tanh", "첫 상태"],
    },
    {
      label: "둘째 입력",
      title: "0을 넣어도 둘째 상태가 0으로 돌아가지는 않는다",
      subtitle: "2절 · 첫 상태에 0.8을 곱한 뒤 tanh를 적용한다",
      diagram: update(2),
      takeaway: "첫 상태가 남아 **둘째 상태**는 약 0.354가 된다",
      narration: "둘째 입력 0에 0.5를 곱하면 0이다. 첫 상태에 0.8을 곱한 값은 약 0.370이다. 이 값에 tanh를 적용하면 둘째 상태는 약 0.354다.",
      mentions: ["둘째 입력 0", "첫 상태", "tanh", "둘째 상태"],
    },
    {
      label: "세 번 호출",
      title: "같은 셀에 다시 1을 넣으니 약 0.654가 나온다",
      subtitle: "3절 · 세 시점의 계산을 순서대로 펼친다",
      diagram: update(3),
      takeaway: "**가중치 한 벌**로 세 번 계산해 셋째 상태를 얻는다",
      narration: "셋째 입력 1은 첫 입력과 같다. 이번에는 둘째 상태에 0.8을 곱하고 0.5를 더해 합이 약 0.783이다. 여기에 tanh를 적용해 약 0.654를 얻는다. 셀을 세 번 불러도 가중치 한 벌을 그대로 쓴다.",
      mentions: ["가중치 한 벌", "셋째 입력 1", "둘째 상태", "셋째 상태"],
    },
  ],
};
