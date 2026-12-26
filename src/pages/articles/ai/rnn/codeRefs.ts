import type { CodeRef } from "@/components/code/types";
import rnnPy from "./codebase/torch/nn/modules/rnn.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "recurrence-formula": {
    path: "torch/nn/modules/rnn.py",
    code: rnnPy,
    lang: "python",
    highlight: [8, 47],
    desc: "PyTorch 2.13에서 RNNCell의 가중치를 만들고 상태를 계산하는 부분을 줄여 옮겼다. 클래스 설명에 나온 식의 두 편향을 더하면 본문의 bₕ가 된다.\n\n초기화 코드에서 가중치의 크기를 확인할 수 있다. forward는 선택한 활성화 함수에 맞춰 실제 계산을 맡길 함수를 호출한다.",
    annotations: [
      { lines: [13, 16], color: "sky", note: "RNNCell에서 num_chunks는 1이다. 입력 가중치 Wₓₕ의 크기는 H×D, 순환 가중치 Wₕₕ의 크기는 H×H다." },
      { lines: [18, 20], color: "emerald", note: "편향을 쓸 때는 길이가 H인 bias_ih와 bias_hh를 따로 저장한다. 둘을 더하면 식의 bₕ가 된다." },
      { lines: [26, 27], color: "amber", note: "클래스 설명의 수식에서 x는 현재 입력, h는 직전 상태, h′는 새 상태를 가리킨다." },
      { lines: [33, 35], color: "sky", note: "이 예처럼 배치로 입력하고 초기 상태 hx를 생략하면 각 입력열의 첫 상태를 0으로 초기화한다." },
      { lines: [37, 42], color: "violet", note: "tanh를 고르면 C++ 함수 _VF.rnn_tanh_cell이 가중치와 편향을 적용하고 좌표마다 tanh를 계산한다." },
      { lines: [43, 46], color: "amber", note: "활성화 함수를 ReLU로 바꾸면 _VF.rnn_relu_cell을 호출한다. 본문 계산은 tanh를 썼다." },
    ],
  },
};
