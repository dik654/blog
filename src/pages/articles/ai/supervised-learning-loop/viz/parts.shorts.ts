import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #parts — 채점 상자 안의 두 비교(1−2, 2−4)와 하나의 합산(평균 1.25). 공통 수 1은 채점 중 그대로.
 */
const c1 = box("c1", "첫 비교", "답 1, 정답 2", 0, 0);
const c2 = box("c2", "둘째 비교", "답 2, 정답 4", 1, 0);
const sq = box("sq", "제곱 절반", "0.5, 2", 0, 1, "accent", true);
const mean = box("mean", "평균", "1.25", 0, 2, "store", true);
const fixed = box("fixed", "공통 수 1", "채점 중 그대로", 0, 3, "muted", true);

export const SL_PARTS_SHORT: ShortExplainerSpec = {
  id: "sl-parts",
  tag: "지도학습 · 채점 상자",
  question: "채점 상자 안에는 무엇이 있나?",
  scenes: [
    {
      label: "두 비교",
      title: "문제마다 답과 정답을 따로 비교한다",
      subtitle: "1−2, 2−4",
      diagram: { nodes: [big(c1), big(c2)], edges: [], highlight: ["c1", "c2"] },
      takeaway: "비교는 **문제마다 하나씩** 따로 진행한다",
      narration: "채점 단계를 열면 첫 답 1과 첫 정답 2를 보는 첫 비교, 둘째 답 2와 둘째 정답 4를 보는 둘째 비교가 있다.",
      mentions: ["첫 비교", "둘째 비교"],
    },
    {
      label: "제곱 절반",
      title: "각 차이를 제곱해 절반으로 줄인다",
      subtitle: "0.5와 2",
      diagram: { nodes: [dim(c1), dim(c2), sq], edges: [{ from: "c1", to: "sq" }, { from: "c2", to: "sq" }], highlight: ["sq"] },
      takeaway: "각 비교에서 점수 **0.5와 2**가 나온다",
      narration: "각 차이를 제곱하고 절반을 취하는 제곱 절반을 거치면 첫 문제는 0.5, 둘째 문제는 2가 된다.",
      mentions: ["제곱 절반"],
    },
    {
      label: "평균",
      title: "마지막 부분이 두 점수를 평균한다",
      subtitle: "(0.5 + 2) ÷ 2",
      diagram: { nodes: [dim(c1), sq, mean], edges: [{ from: "sq", to: "mean" }], highlight: ["mean"] },
      takeaway: "비교는 둘이지만 점수는 **하나**다",
      narration: "두 비교는 따로 진행하지만 마지막 부분이 두 값을 평균해 점수 하나 1.25를 낸다.",
      mentions: ["평균"],
    },
    {
      label: "공통 수",
      title: "답을 만드는 공통 수 1은 건드리지 않는다",
      subtitle: "채점은 읽기만 한다",
      diagram: { nodes: [dim(sq), dim(mean), fixed], edges: [], highlight: ["fixed"] },
      takeaway: "숫자는 **아직 바뀌지 않는다**",
      narration: "답을 만드는 데 쓰는 공통 수 1은 채점이 끝날 때까지 바꾸지 않는다. 같은 값을 언제 공유하고 숨길지는 다음 절에서 정한다.",
      mentions: ["공통 수 1"],
    },
  ],
};
