import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #noise-score 절 머리: 모르는 score 대신 조건부 score를 목표로 삼는다. */
export const SCORE_TARGET: ShortExplainerSpec = {
  id: "score-target",
  tag: "3절 학습 목표",
  question: "정답은 어디서 오나?",
  scenes: branchSteps([
    {
      label: "모르는 값",
      title: "원하는 marginal score는 직접 계산할 수 없다",
      subtitle: "data 밀도를 모른다",
      add: [["px", "data 밀도", "p(x) 모름", 0, 0, "muted"], ["goal", "원하는 score", "모르는 값", 0, 1]],
      link: [["px", "goal"]],
      focus: ["goal"],
      takeaway: "**원하는 score**는 data 분포 전체의 것이다",
      narration: "원하는 score는 marginal density p(x)의 것인데 그 data 밀도를 모른다.",
    },
    {
      label: "흔들기",
      title: "data 하나에 잡음을 더하면 조건부 score는 식으로 나온다",
      subtitle: "x0에 Gaussian noise",
      add: [["cond", "조건부 score", "식으로 계산", 1, 1]],
      link: [["goal", "cond", "dashed"]],
      focus: ["cond"],
      takeaway: "**조건부 score**는 −(x−x0)/σ²로 닫힌 식이다",
      narration: "data 하나 x0에 잡음을 더하면 조건부 score는 −(x−x0)/σ²로 계산된다.",
    },
    {
      label: "맞히기",
      title: "신경망이 x만 보고 이 값을 맞히도록 배운다",
      subtitle: "상수 차이를 빼면 같은 목적",
      add: [["net", "신경망 sθ", "x만 본다", 1, 2]],
      link: [["cond", "net"]],
      focus: ["net"],
      takeaway: "**신경망 sθ**의 학습은 원하는 score 학습과 같은 목적이다",
      narration: "신경망 sθ가 x만 보고 조건부 값을 맞히면, θ와 무관한 상수 차이를 빼고는 marginal score를 배우는 것과 같다.",
    },
    {
      label: "diffusion",
      title: "diffusion은 잡음 예측을 score로 바꿔 쓴다",
      subtitle: "부호와 잡음 크기",
      add: [["eps", "잡음 예측", "−ε/σ", 0, 2, "store"]],
      link: [["net", "eps"]],
      focus: ["eps"],
      takeaway: "**잡음 예측**은 이 목적을 잡음 크기로 다시 적은 것이다",
      narration: "diffusion의 잡음 예측은 같은 목적을 잡음 크기로 다시 적은 특수한 경우다. 아래에서 부호와 나눗셈을 따라간다.",
    },
  ]),
};
