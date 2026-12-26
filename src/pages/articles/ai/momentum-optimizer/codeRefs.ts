import type { CodeRef } from "@/components/code/types";
import sgdPy from "./codebase/torch/optim/sgd.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "velocity-update": {
    path: "torch/optim/sgd.py",
    lang: "python",
    highlight: [354, 375],
    desc: "PyTorch v2.8.0 @ ba56102387ef21a3b04b357e5b183d48f0afefc7. _single_tensor_sgd에서 기울기가 바뀌어도 매개변수가 계속 줄어드는 이유를 보자. momentum=.9, dampening=0, weight_decay=0, nesterov=False라면 직전 버퍼의 .9배에 이번 기울기를 더한다. 그 값에 lr을 곱해 매개변수에서 뺀다.",
    annotations: [
      {
        lines: [357, 361],
        color: "sky",
        note: "버퍼가 비어 있으면 첫 기울기를 복사한다. 다음부터는 직전 버퍼에 .9를 곱한 뒤 이번 기울기를 더한다.",
      },
      {
        lines: [365, 375],
        color: "emerald",
        note: "Nesterov가 꺼져 있으면 새 버퍼를 그대로 grad에 넣는다. lr이 스칼라일 때는 param.add_(grad, alpha=-lr)로 매개변수를 고친다.",
      },
    ],
    code: sgdPy,
  },
  "nesterov-formulation": {
    path: "torch/optim/sgd.py",
    lang: "python",
    highlight: [354, 369],
    desc: "같은 원문에서 nesterov를 켜면 이번 기울기에 새 버퍼의 .9배를 더해 이동 방향을 정한다. 순전파와 역전파를 다시 실행하지는 않는다. 변수의 정의나 시작 상태가 다른 식을 비교할 때는 각 구현의 갱신 규칙을 따로 적용해야 한다.",
    annotations: [
      {
        lines: [360, 366],
        color: "amber",
        note: "g=−1이고 새 버퍼가 .71이면 Nesterov에서는 −1+.9×.71=−.361을 쓴다. 일반 모멘텀에서 쓰는 .71과 부호도 반대다.",
      },
    ],
    code: sgdPy,
  },
};
