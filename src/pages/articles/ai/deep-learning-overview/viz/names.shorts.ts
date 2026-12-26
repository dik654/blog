import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #names — 앞에서 본 역할에 표현·층·깊이·표현 학습이라는 이름을 붙인다.
 */
export const DLO_NAMES_SHORT: ShortExplainerSpec = {
  id: "dlo-names",
  tag: "딥러닝 출발점 · 이름",
  question: "앞에서 한 계산은 무슨 이름으로 불릴까?",
  scenes: [
    {
      label: "표현",
      title: "바꿔 적은 숫자를 표현이라 부른다",
      subtitle: "(1, 1) → (2, 1)",
      diagram: {
        nodes: [
          box("obs", "관측값", "(1, 1)", 0, 0, "muted"),
          box("rep", "표현", "(2, 1)", 1, 1, "accent"),
        ],
        edges: [{ from: "obs", to: "rep" }],
        pulses: [{ from: "obs", to: "rep", kind: "payload" }],
        highlight: ["rep"],
      },
      takeaway: "관측을 다른 숫자 좌표로 나타낸 것이 **표현**이다",
      narration: "원래 관측값 (1, 1)을 다른 숫자 좌표 (2, 1)로 나타낸 것이 표현이다.",
      mentions: ["표현", "관측값"],
    },
    {
      label: "층·깊이",
      title: "변환 하나가 층, 이어 붙인 수가 깊이다",
      subtitle: "앞 출력에 변환을 적용",
      diagram: {
        nodes: [
          box("obs", "관측값", "(1, 1)", 0, 0, "muted"),
          box("rep", "표현", "(2, 1)", 1, 0, "muted"),
          box("layer", "층", "변환 한 번", 0, 1, "accent"),
          box("depth", "깊이", "이어 붙인 수", 1, 1, "accent"),
        ],
        edges: [{ from: "obs", to: "rep" }, { from: "layer", to: "depth" }],
        highlight: ["layer", "depth"],
      },
      takeaway: "변환 한 번이 **층**, 이어 붙인 층 수가 **깊이**다",
      narration: "앞 출력에 변환을 한 번 적용하는 것이 층이고, 이런 층을 이어 붙인 수가 깊이이다.",
      mentions: ["층", "깊이"],
    },
    {
      label: "표현 학습",
      title: "중간 숫자를 만드는 조절값도 오차로 찾는다",
      subtitle: "정답과의 오차",
      diagram: {
        nodes: [
          box("rep", "표현", "(2, 1)", 0, 0, "muted"),
          box("layer", "층", "변환 한 번", 1, 0, "muted"),
          box("learn", "표현 학습", "조절값도 오차로", 0, 1, "store", true),
        ],
        edges: [{ from: "learn", to: "rep", dashed: true }, { from: "learn", to: "layer", dashed: true }],
        highlight: ["learn"],
      },
      takeaway: "어떤 표현을 만들지도 **학습으로 찾는 것**이 표현 학습이다",
      narration: "표현 학습은 층이 만드는 표현의 조절값도 정답과의 오차로 찾는다. 앞 절의 예에서는 그 값을 알고 넣었을 뿐이다.",
      mentions: ["표현 학습", "표현", "층"],
    },
  ],
};
