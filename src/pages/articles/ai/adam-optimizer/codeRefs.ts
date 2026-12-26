import type { CodeRef } from "@/components/code/types";
import adamPy from "./codebase/torch/optim/adam.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "moment-update": {
    path: "torch/optim/adam.py",
    lang: "python",
    highlight: [446, 464],
    desc: "PyTorch v2.8.0의 _single_tensor_adam 함수다. 리비전은 ba56102387ef21a3b04b357e5b183d48f0afefc7이다. beta는 스칼라로 두고 differentiable=False로 설정한다. 빈 장부에 g=2를 넣으면 exp_avg=.2와 exp_avg_sq=.004가 남는다.",
    annotations: [
      { lines: [447, 447], color: "sky", note: "lerp_(g,1−β₁)로 이전 평균의 β₁배에 이번 기울기의 (1−β₁)배를 더한다." },
      { lines: [463, 464], color: "emerald", note: "이전 제곱 평균에 β₂를 곱하고 이번 기울기를 제곱한 값의 (1−β₂)배를 더한다." },
    ],
    code: adamPy,
  },
  "bias-correction-update": {
    path: "torch/optim/adam.py",
    lang: "python",
    highlight: [517, 535],
    desc: "같은 코드에서 capturable=False와 differentiable=False로 둔다. 이때 amsgrad=False이면 다음과 같이 계산한다. 편향 보정은 step_size와 분모에 나눠 적용한다. 그래서 m̂를 별도 텐서에 저장하지 않아도 실수 계산 결과는 논문과 같다.",
    annotations: [
      { lines: [519, 524], color: "sky", note: "t=1일 때 두 보정량은 .1과 .001이다. lr=.1을 첫 보정량 .1로 나누면 step_size=1이 된다." },
      { lines: [532, 535], color: "emerald", note: "분모는 √.004/√.001+ε=2+ε다. 매개변수에서 1×.2/(2+ε)를 빼므로 첫 이동 거리는 거의 .1이다." },
    ],
    code: adamPy,
  },
};
