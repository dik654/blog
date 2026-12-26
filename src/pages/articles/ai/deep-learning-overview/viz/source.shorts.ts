import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #source-xor — 교과서 식 (6.3) f(x)=wᵀ max{0, Wᵀx+c}+b 에 x=(1,1)을 넣는다.
 * W의 원소는 모두 1, c=(0,−1), w=(1,−2), b=0.
 */
export const DLO_SOURCE_SHORT: ShortExplainerSpec = {
  id: "dlo-source",
  tag: "딥러닝 출발점 · 원문 식",
  question: "교과서 식은 (1, 1)을 어떻게 0으로 보낼까?",
  scenes: [
    {
      label: "Wᵀx+c",
      title: "합을 만들고 이동량을 더한다",
      subtitle: "W의 원소는 모두 1, c = (0, −1)",
      diagram: {
        nodes: [
          box("x", "x", "(1, 1)", 0, 0, "muted"),
          box("lin", "Wᵀx+c", "(2, 1)", 1, 1, "accent"),
        ],
        edges: [{ from: "x", to: "lin" }],
        pulses: [{ from: "x", to: "lin", kind: "payload" }],
        highlight: ["lin"],
      },
      takeaway: "x=(1, 1)이면 **Wᵀx+c = (2, 1)** 이다",
      narration: "W의 원소가 모두 1이므로 Wᵀx는 (2, 2)이고, c=(0, −1)을 더한 Wᵀx+c는 (2, 1)이다.",
      mentions: ["Wᵀx+c", "x"],
    },
    {
      label: "max",
      title: "음수 성분만 0으로 바꾼다",
      subtitle: "max{0, ·}",
      diagram: {
        nodes: [
          box("lin", "Wᵀx+c", "(2, 1)", 0, 0, "muted"),
          box("mx", "max{0, ·}", "(2, 1) 그대로", 1, 1, "accent"),
        ],
        edges: [{ from: "lin", to: "mx" }],
        pulses: [{ from: "lin", to: "mx", kind: "payload" }],
        highlight: ["mx"],
      },
      takeaway: "음수 성분이 없으면 **값은 그대로**다",
      narration: "max{0, ·}는 음수 성분만 0으로 바꾼다. Wᵀx+c의 (2, 1)에는 음수가 없어 그대로 남는다.",
      mentions: ["max{0, ·}", "Wᵀx+c"],
    },
    {
      label: "wᵀ와 b",
      title: "w=(1, −2)로 읽고 b=0을 더한다",
      subtitle: "2 − 2 = 0",
      diagram: {
        nodes: [
          box("mx", "max{0, ·}", "(2, 1)", 0, 0, "muted"),
          box("out", "wᵀ·+b", "2 − 2 = 0", 1, 1, "accent"),
        ],
        edges: [{ from: "mx", to: "out" }],
        pulses: [{ from: "mx", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "마지막 결과는 **2−2=0**이다",
      narration: "max{0, ·}의 결과 (2, 1)을 w=(1, −2)로 읽으면 2−2×1이 되고, b=0을 더해도 wᵀ·+b는 0이다.",
      mentions: ["wᵀ·+b", "max{0, ·}"],
    },
    {
      label: "확인 범위",
      title: "식에 값을 넣어 확인한 것과 못 한 것",
      subtitle: "학습 실험이 아니다",
      diagram: {
        nodes: [
          box("did", "확인한 것", "표현 가능성", 0, 1, "accent"),
          box("not", "못 한 것", "학습·일반화", 1, 1, "warn"),
        ],
        marks: [{ x: 144, y: 28, text: "식 (6.3), 교과서 6.1절", anchor: "middle" }],
        highlight: ["did", "not"],
      },
      takeaway: "표현 가능성은 확인했지만 **학습은 확인 못 했다**",
      narration: "식 (6.3)에 정해진 해를 넣어 확인한 것은 구조가 답을 표현할 수 있다는 점이다. 못 한 것은 어떤 시작값에서도 학습이 이 숫자를 찾아낸다는 결론이다.",
      mentions: ["확인한 것", "못 한 것", "식 (6.3)"],
    },
  ],
};
