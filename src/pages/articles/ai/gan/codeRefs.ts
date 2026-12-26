import type { CodeRef } from "@/components/code/types";
import dcganMainPy from "./codebase/pytorch-examples/dcgan/main.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "minimax-training-loop": {
    path: "pytorch-examples/dcgan/main.py",
    code: dcganMainPy,
    lang: "python",
    highlight: [6, 40],
    desc: "문제: D를 먼저 갱신하고 G를 나중에 갱신하는 순서, 그리고 포화하지 않는(non-saturating) G 손실이 실제 코드에서 어떻게 구현되는지 확인해야 한다.\n\n해결: 공식 PyTorch DCGAN 예제가 진짜·가짜 두 번의 D backward, optimizerD.step(), 그다음 G의 label을 뒤집는 non-saturating trick까지 정확한 순서로 보여 준다.",
    annotations: [
      { lines: [13, 19], color: "sky", note: "본문의 log D(x_i) 항을 BCE(D(x),1)로 구현한 부분이다" },
      { lines: [21, 29], color: "emerald", note: "본문의 log(1-D(G(z_i))) 항이다. fake.detach()로 D 갱신의 역전파가 G의 그래프까지 가지 않게 끊는다" },
      { lines: [32, 39], color: "amber", note: "포화하지 않는 G 갱신 단계이다. label을 진짜로 뒤집어 BCE(D(G(z)),1)을 최소화하는 것이 본문의 log D(G(z)) 최대화와 같다" },
    ],
  },
};
