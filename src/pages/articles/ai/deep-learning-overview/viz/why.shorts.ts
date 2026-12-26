import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #why-parts — a×x₁+b×x₂+c로 네 답을 맞추려는 시도가 (1,1)에서 막히고,
 * 음수를 지우지 않으면 (0,0)이 (0,−1)로 남아 답이 2가 된다.
 */
export const DLO_WHY_SHORT: ShortExplainerSpec = {
  id: "dlo-why",
  tag: "딥러닝 출발점 · 실패 확인",
  question: "중간 처리 없이 곱하고 더하기만 하면 어디서 막힐까?",
  scenes: [
    {
      label: "c 정하기",
      title: "(0, 0)의 답 0이 c를 정한다",
      subtitle: "답 = a×첫 입력 + b×둘째 입력 + c",
      diagram: {
        nodes: [
          box("form", "한 번 계산", "a×x₁ + b×x₂ + c", 0, 0, "muted", true),
          box("p00", "(0, 0)", "답 0 → c = 0", 0, 1, "accent", true),
        ],
        edges: [{ from: "form", to: "p00" }],
        highlight: ["p00"],
      },
      takeaway: "입력 (0, 0)에서 **c = 0**이 정해진다",
      narration: "한 번 계산의 식에서 (0, 0)의 답을 0으로 맞추면 상수 c는 0이다.",
      mentions: ["(0, 0)", "한 번 계산"],
    },
    {
      label: "a, b 정하기",
      title: "(1, 0)과 (0, 1)이 a와 b를 정한다",
      subtitle: "둘 다 답이 1",
      diagram: {
        nodes: [
          box("p00", "(0, 0)", "c = 0", 0, 0, "muted"),
          box("p10", "(1, 0)", "답 1 → a = 1", 0, 1, "accent"),
          box("p01", "(0, 1)", "답 1 → b = 1", 1, 1, "accent"),
        ],
        highlight: ["p10", "p01"],
      },
      takeaway: "(1, 0)에서 **a = 1**, (0, 1)에서 **b = 1**",
      narration: "(1, 0)의 답이 1이므로 a는 1이고, (0, 1)의 답도 1이므로 b도 1이다.",
      mentions: ["(1, 0)", "(0, 1)"],
    },
    {
      label: "(1, 1) 막힘",
      title: "(1, 1)의 답이 2가 되어 요구한 0과 어긋난다",
      subtitle: "1 + 1 + 0 = 2",
      diagram: {
        nodes: [
          box("p10", "(1, 0)", "a = 1", 0, 0, "muted"),
          box("p01", "(0, 1)", "b = 1", 1, 0, "muted"),
          box("p11", "(1, 1)", "만든 답 2, 요구 답 0", 0, 1, "warn", true),
        ],
        edges: [{ from: "p10", to: "p11" }, { from: "p01", to: "p11" }],
        highlight: ["p11"],
      },
      takeaway: "일정한 계수의 합으로는 **(1, 1)이 틀린다**",
      narration: "a와 b가 정해지면 (1, 1)의 답은 2가 되어 요구한 0과 다르다. 일정한 계수로 더하기만 하는 구조의 한계이다.",
      mentions: ["(1, 1)"],
    },
    {
      label: "음수 안 지움",
      title: "음수를 지우지 않으면 (0, 0)이 틀린다",
      subtitle: "0 − 2×(−1) = 2",
      diagram: {
        nodes: [
          box("keep", "(0, −1)", "음수가 남음", 0, 0, "warn"),
          box("bad", "만든 답", "0 − 2×(−1) = 2", 1, 1, "warn"),
        ],
        edges: [{ from: "keep", to: "bad" }],
        pulses: [{ from: "keep", to: "bad", kind: "payload" }],
        highlight: ["keep", "bad"],
      },
      takeaway: "조건에 따른 변화가 없으면 **같은 계산이 틀린다**",
      narration: "음수를 지우지 않으면 합이 0인 입력이 (0, −1)로 남는다. 마지막 계산이 내는 만든 답은 0−2×(−1)=2이므로 요구한 0과 달라 이 입력에서 바로 틀린다.",
      mentions: ["(0, −1)", "만든 답"],
    },
  ],
};
