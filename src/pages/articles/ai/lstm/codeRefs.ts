import type { CodeRef } from "@/components/code/types";
import rnnPy from "./codebase/torch/nn/modules/rnn.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "gate-formula": {
    path: "torch/nn/modules/rnn.py",
    code: rnnPy,
    lang: "python",
    highlight: [9, 43],
    desc: "PyTorch의 LSTMCell은 세 게이트와 후보로 셀 상태 C와 은닉 상태 h를 어떻게 구할까?\n\n공식 설명에는 i, f, g, o 순으로 식이 나온다. 본문의 f, i, g, o는 설명 순서다. 입력과 이전 은닉 상태에 곱할 가중치를 각각 네 묶음으로 저장한다.",
    annotations: [
      { lines: [15, 18], color: "sky", note: "입력 i, 망각 f, 출력 o에는 시그모이드를 쓰고 후보 g에는 tanh를 쓴다." },
      { lines: [19, 20], color: "emerald", note: "이전 셀과 후보에서 가져온 몫을 더해 Cₜ를 만들고, tanh(Cₜ)에 출력 게이트를 곱해 hₜ를 얻는다." },
      { lines: [24, 27], color: "sky", note: "입력 쪽 weight_ih와 은닉 상태 쪽 weight_hh의 행 수는 각각 4H다." },
      { lines: [31, 33], color: "amber", note: "num_chunks=4는 각 행렬을 네 구간으로 나눈다는 뜻이다. 이 숫자만으로 실제 저장 순서를 알 수는 없다." },
      { lines: [40, 42], color: "violet", note: "두 가중치와 두 편향을 C++ 함수 _VF.lstm_cell에 넘긴다. 원소별 계산은 이 함수 안에서 이뤄진다." },
    ],
  },
};
