import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #depth — h₁=φ₁(x), h₂=φ₂(h₁), ŷ=φ₃(h₂)와, 선형 층만 쌓으면 W₂(W₁x)=(W₂W₁)x로 합쳐지는 한계.
 */
export const DLO_DEPTH_SHORT: ShortExplainerSpec = {
  id: "dlo-depth",
  tag: "딥러닝 출발점 · 합성과 한계",
  question: "층을 쌓으면 무엇이 달라지고, 언제 달라지지 않을까?",
  scenes: [
    {
      label: "첫 층",
      title: "입력을 첫 표현으로 바꾼다",
      subtitle: "h₁ = φ₁(x)",
      diagram: {
        nodes: [
          box("x", "입력 x", "pixel·token", 0, 0, "muted"),
          box("h1", "표현 h₁", "φ₁(x)", 1, 1, "accent"),
        ],
        edges: [{ from: "x", to: "h1" }],
        pulses: [{ from: "x", to: "h1", kind: "payload" }],
        highlight: ["h1"],
      },
      takeaway: "첫 층이 입력 x를 **표현 h₁**으로 바꾼다",
      narration: "입력 x에 첫 변환 φ₁을 적용하면 표현 h₁이 된다.",
      mentions: ["입력 x", "표현 h₁"],
    },
    {
      label: "합성",
      title: "앞 결과를 다음 변환의 입력으로 넘긴다",
      subtitle: "h₂ = φ₂(h₁), ŷ = φ₃(h₂)",
      diagram: {
        nodes: [
          box("x", "입력 x", "pixel·token", 0, 0, "muted"),
          box("h1", "표현 h₁", "φ₁(x)", 1, 0, "muted"),
          box("h2", "표현 h₂", "φ₂(h₁)", 0, 1, "accent"),
          box("y", "예측 ŷ", "φ₃(h₂)", 1, 1, "accent"),
        ],
        edges: [{ from: "x", to: "h1" }, { from: "h1", to: "h2" }, { from: "h2", to: "y" }],
        pulses: [{ from: "h1", to: "h2", kind: "payload" }, { from: "h2", to: "y", kind: "payload" }],
        highlight: ["h2", "y"],
      },
      takeaway: "각 층은 **앞 결과만** 받아 작은 변환을 한다",
      narration: "표현 h₁에 φ₂를 적용하면 표현 h₂가 되고, h₂에 φ₃를 적용하면 예측 ŷ가 된다. 앞에서 만든 계산을 뒤에서 다시 쓴다.",
      mentions: ["표현 h₂", "예측 ŷ"],
    },
    {
      label: "선형만",
      title: "선형 층만 쌓으면 행렬 하나로 합쳐진다",
      subtitle: "W₂(W₁x) = (W₂W₁)x",
      diagram: {
        nodes: [
          box("two", "W₂(W₁x)", "선형 층 둘", 0, 0, "muted", true),
          box("one", "(W₂W₁)x", "층 하나와 같음", 0, 1, "warn", true),
        ],
        edges: [{ from: "two", to: "one" }],
        pulses: [{ from: "two", to: "one", kind: "payload" }],
        highlight: ["one"],
      },
      takeaway: "층 수를 늘려도 **행렬 하나**와 표현력이 같다",
      narration: "선형 층 둘을 이은 W₂(W₁x)는 행렬곱의 결합법칙으로 (W₂W₁)x가 되어 층 하나와 표현력이 같다.",
      mentions: ["W₂(W₁x)", "(W₂W₁)x"],
    },
    {
      label: "비선형",
      title: "사이에 비선형 계산을 넣어야 합쳐지지 않는다",
      subtitle: "조건에 따라 규칙이 바뀐다",
      diagram: {
        nodes: [
          box("nl", "비선형", "음수 지움", 0, 0, "accent"),
          box("no", "합칠 수 없다", "일반적으로", 1, 1, "base"),
        ],
        edges: [{ from: "nl", to: "no" }],
        highlight: ["nl", "no"],
      },
      takeaway: "비선형은 **가능성**일 뿐 성능을 보장하지 않는다",
      narration: "두 선형 층 사이에 비선형 계산을 넣으면 일반적으로 한 행렬로 합칠 수 없다. 다만 입력이 모두 같은 직선 구간에 머물거나 뒤 가중치가 0이면 결과가 여전히 선형일 수 있다.",
      mentions: ["비선형", "합칠 수 없다"],
    },
  ],
};
