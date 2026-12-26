import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #training-step — θ=1 → 예측 1, 2 / 개별 손실 0.5, 2 → 기여 −1, −4 → 평균 −2.5 → θ′=1.25 → 새 평균 손실 0.703125.
 * 합계로 모으면 gradient −5, 이동 크기 0.1에서 θ′=1.5, 같은 갱신이면 이동 크기 0.05.
 */
const pred = box("pred", "예측", "1, 2", 0, 0);
const lossRows = box("lossrows", "개별 손실", "0.5, 2", 1, 0);
const part = box("part", "행별 기여", "−1, −4", 0, 1, "accent");
const grad = box("grad", "평균 기울기", "−2.5", 1, 1, "accent");
const newTheta = box("newtheta", "새 θ", "1.25", 0, 2, "store");
const step = box("step", "이동 크기", "0.1", 1, 2);
const newLoss = box("newloss", "새 평균 손실", "0.703125", 0, 3, "store", true);
const sum = box("sum", "합계로 모으면", "기울기 −5, θ′ 1.5", 0, 2, "warn", true);
const half = box("half", "이동 크기 0.05", "같은 갱신 유지", 0, 3, "accent", true);

export const SL_TRAINSTEP_SHORT: ShortExplainerSpec = {
  id: "sl-trainstep",
  tag: "지도학습 · 한 바퀴",
  question: "θ=1은 어떻게 1.25가 되나?",
  scenes: [
    {
      label: "예측과 손실",
      title: "θ=1에서 예측은 1, 2이고 손실은 0.5, 2다",
      subtitle: "½(θx−y)²",
      diagram: { nodes: [big(pred), big(lossRows)], edges: [{ from: "pred", to: "lossrows" }], highlight: ["pred", "lossrows"] },
      takeaway: "행마다 **개별 손실**이 따로 나온다",
      narration: "θ=1일 때 두 예측은 1과 2이고, 개별 손실은 0.5와 2다.",
      mentions: ["예측", "개별 손실"],
    },
    {
      label: "행별 기여",
      title: "각 행이 θ를 얼마나 움직이는지 구한다",
      subtitle: "(θx−y)x",
      diagram: { nodes: [dim(pred), dim(lossRows), part], edges: [{ from: "pred", to: "part" }], highlight: ["part"] },
      takeaway: "첫 행 **(1−2)×1=−1**, 둘째 행 **(2−4)×2=−4**",
      narration: "손실을 θ로 미분하면 (θx−y)x다. 안쪽 차이가 θ에 따라 x배로 움직이기 때문이다. 이 행별 기여는 첫 행이 −1, 둘째 행이 −4다.",
      mentions: ["행별 기여"],
    },
    {
      label: "평균",
      title: "두 기여를 평균해 평균 기울기를 만든다",
      subtitle: "(−1−4)/2",
      diagram: { nodes: [dim(pred), dim(lossRows), part, grad], edges: [{ from: "part", to: "grad" }], highlight: ["grad"] },
      takeaway: "현재 지점의 변화율이 **−2.5**다",
      narration: "−1과 −4를 평균하면 −2.5다. 이 평균 기울기가 gradient, 곧 현재 지점의 변화율이다.",
      mentions: ["평균 기울기"],
    },
    {
      label: "한 번 갱신",
      title: "이동 크기 0.1을 곱해 반대로 움직인다",
      subtitle: "1 − 0.1×(−2.5)",
      diagram: { nodes: [dim(part), dim(grad), newTheta, step], edges: [{ from: "grad", to: "newtheta" }, { from: "step", to: "newtheta" }], highlight: ["newtheta"] },
      takeaway: "θ′는 **1.25**다",
      narration: "이동 크기 0.1을 곱한 반대 방향으로 고치면 새 θ는 θ′=1−0.1×(−2.5)=1.25가 된다.",
      mentions: ["새 θ", "이동 크기"],
    },
    {
      label: "새 손실",
      title: "같은 두 문제의 평균 손실이 줄었다",
      subtitle: "예측 1.25, 2.5",
      diagram: { nodes: [dim(grad), dim(newTheta), dim(step), newLoss], edges: [{ from: "newtheta", to: "newloss" }], highlight: ["newloss"] },
      takeaway: "새 손실 0.28125, 1.125의 평균은 **0.703125**다",
      narration: "두 문제의 새 답은 1.25와 2.5, 손실은 0.28125와 1.125이고 새 평균 손실은 0.703125다. 이 예에서는 줄었지만 모든 이동 크기에서 그런 것은 아니다.",
      mentions: ["새 평균 손실"],
    },
    {
      label: "합계로 모으면",
      title: "평균을 합계로 바꾸면 이동이 커진다",
      subtitle: "이동 크기 0.1 유지",
      diagram: { nodes: [dim(grad), sum, half], edges: [{ from: "sum", to: "half", dashed: true }], highlight: ["sum", "half"] },
      takeaway: "묶음 크기와 손실 모으는 방식을 **함께 기록**한다",
      narration: "같은 두 문제를 합계로 모으면 gradient는 −5이고, 이동 크기 0.1을 그대로 쓰면 θ′=1.5로 더 멀리 움직인다. 같은 크기의 갱신을 유지하려면 이동 크기 0.05로 바꾼다.",
      mentions: ["합계로 모으면", "이동 크기 0.05"],
    },
  ],
};
