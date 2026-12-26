import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #shape — 가운데 계산의 세 부분. 입력 (0,0)이 (0,0)→(0,−1)→(0,0)으로 바뀐다.
 */
export const DLO_SHAPE_SHORT: ShortExplainerSpec = {
  id: "dlo-shape",
  tag: "딥러닝 출발점 · 가운데 계산",
  question: "가운데 계산의 세 부분 중 어느 것이 관계를 바꿀까?",
  scenes: [
    {
      label: "합 복사",
      title: "두 입력의 합을 두 칸에 복사한다",
      subtitle: "(0, 0) → (0, 0)",
      diagram: {
        nodes: [
          box("in", "스위치 쌍", "(0, 0)", 0, 0, "muted"),
          box("copy", "합 복사", "(0, 0)", 1, 1, "accent"),
        ],
        edges: [{ from: "in", to: "copy" }],
        pulses: [{ from: "in", to: "copy", kind: "payload" }],
        highlight: ["copy"],
      },
      takeaway: "먼저 입력의 **합을 두 칸**에 복사한다",
      narration: "스위치 쌍 (0, 0)의 합은 0이므로 합 복사 결과는 (0, 0)이다.",
      mentions: ["합 복사", "스위치 쌍"],
    },
    {
      label: "1 빼기",
      title: "둘째 칸에서 1을 뺀다",
      subtitle: "(0, 0) → (0, −1)",
      diagram: {
        nodes: [
          box("copy", "합 복사", "(0, 0)", 0, 0, "muted"),
          box("minus", "1 빼기", "(0, −1)", 1, 1, "accent"),
        ],
        edges: [{ from: "copy", to: "minus" }],
        pulses: [{ from: "copy", to: "minus", kind: "payload" }],
        highlight: ["minus"],
      },
      takeaway: "둘째 칸이 **−1**이 되어 음수가 생긴다",
      narration: "합 복사 결과 (0, 0)의 둘째 칸에서 1 빼기를 하면 (0, −1)이 된다.",
      mentions: ["합 복사", "1 빼기"],
    },
    {
      label: "음수 지움",
      title: "음수인 칸만 0으로 바꾼다",
      subtitle: "(0, −1) → (0, 0)",
      diagram: {
        nodes: [
          box("copy", "합 복사", "(0, 0)", 0, 0, "muted"),
          box("minus", "1 빼기", "(0, −1)", 1, 1, "muted"),
          box("relu", "음수 지움", "(0, 0)", 0, 2, "warn"),
        ],
        edges: [{ from: "copy", to: "minus" }, { from: "minus", to: "relu" }],
        pulses: [{ from: "minus", to: "relu", kind: "payload" }],
        highlight: ["relu"],
      },
      takeaway: "앞 둘은 한 번에 합쳐지지만 **이것은 안 된다**",
      narration: "음수 지움이 −1을 0으로 바꾼다. 앞의 합 복사와 1 빼기는 곱하고 더하는 한 번의 계산으로 합칠 수 있지만, 음수인지에 따라 규칙이 달라지는 음수 지움은 그럴 수 없다.",
      mentions: ["음수 지움", "합 복사", "1 빼기"],
    },
  ],
};
