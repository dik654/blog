import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #training-boundary 절 머리: 점별 최적값과 실제 교대 학습을 갈라 놓는다. */
export const RATIO_TRAINING: ShortExplainerSpec = {
  id: "ratio-train",
  tag: "3절 실제 학습",
  question: "최적값에 닿을까?",
  scenes: branchSteps([
    {
      label: "최적값",
      title: "점별 최적값을 원래 목적식에 넣으면 JS divergence와 이어진다",
      subtitle: "이론 쪽의 결론",
      add: [["opt", "점별 최적값", "D*", 0, 0], ["js", "JS 발산", "분포의 차이", 0, 1]],
      link: [["opt", "js"]],
      focus: ["js"],
      takeaway: "**JS 발산**과의 연결은 D가 점마다 최적일 때의 이야기다",
      narration: "점별 최적값 D*를 minimax 목적식에 대입하면 JS 발산, 곧 Jensen–Shannon divergence와 연결된다.",
    },
    {
      label: "교대 학습",
      title: "실제 학습은 유한한 신경망 둘이 번갈아 움직인다",
      subtitle: "전제가 달라지는 곳",
      add: [["alt", "교대 학습", "optimizer 둘", 1, 1]],
      link: [["js", "alt", "dashed"]],
      focus: ["alt"],
      takeaway: "**교대 학습**은 점별 최적해와 다른 문제다",
      narration: "교대 학습에서는 finite network와 mini-batch, 두 optimizer가 함께 움직인다. 점별 최적해를 그대로 가정할 수 없다.",
    },
    {
      label: "실패",
      title: "수렴하지 않거나 일부 mode만 남을 수 있다",
      subtitle: "이 글이 멈추는 곳",
      add: [["fail", "실패 양상", "mode collapse", 1, 2, "warn"]],
      link: [["alt", "fail"]],
      focus: ["fail"],
      takeaway: "**실패 양상**과 안정화는 다음 글에서 다룬다",
      narration: "실패 양상으로는 non-convergence와 mode collapse가 있다. generator loss와 detach, 안정화는 GAN 기초와 후속 글에서 다룬다.",
    },
  ]),
};
