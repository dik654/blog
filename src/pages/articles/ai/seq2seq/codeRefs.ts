import type { CodeRef } from "@/components/code/types";
import seq2seqTutorialPy from "./codebase/pytorch-tutorials/intermediate_source/seq2seq_translation_tutorial.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "encoder-handoff": {
    path: "pytorch-tutorials/intermediate_source/seq2seq_translation_tutorial.py",
    code: seq2seqTutorialPy,
    lang: "python",
    highlight: [23, 52],
    desc: "인코더가 마지막에 남긴 상태를 디코더의 첫 계산에 어떻게 쓸까?\n\n파이토치 공식 예제의 EncoderRNN.forward가 원문을 차례로 읽고 마지막 은닉 상태를 돌려준다. DecoderRNN.forward는 그 값을 decoder_hidden에 그대로 넣는다.",
    annotations: [
      { lines: [28, 30], color: "sky", note: "e(x_j)에 해당하는 임베딩을 만든다. 예제는 GRU를 쓰고 본문은 LSTM을 쓴다. 둘 다 토큰을 하나씩 읽으면서 상태를 갱신한다." },
      { lines: [32, 35], color: "emerald", note: "forward는 입력의 각 위치에서 상태를 구한다. 본문의 LSTM은 은닉 상태와 셀 상태 (h_j, C_j)를 함께 갱신하지만 이 GRU에는 은닉 상태만 있다." },
      { lines: [46, 52], color: "amber", note: "본문의 s₀ = W_h hₛ + b_h에 해당하는 부분이다. 두 은닉 상태의 크기가 같아 투영을 생략하고 encoder_hidden을 그대로 넘긴다." },
    ],
  },
  "decoder-step": {
    path: "pytorch-tutorials/intermediate_source/seq2seq_translation_tutorial.py",
    code: seq2seqTutorialPy,
    lang: "python",
    highlight: [39, 78],
    desc: "같은 디코더가 직전 정답을 받을 때와 직접 고른 토큰을 받을 때 어떻게 달라질까?\n\nDecoderRNN.forward는 target_tensor가 있으면 정답을 다음 입력으로 쓴다. forward_step은 임베딩을 만들고 순환 상태를 갱신한 뒤 출력층에서 로짓을 구한다. 이 반복문은 최대 길이까지 돈다.",
    annotations: [
      { lines: [59, 61], color: "sky", note: "정답을 주면 직전 정답 토큰을 다음 입력으로 쓴다. 이 방식이 교사 강요다." },
      { lines: [62, 65], color: "emerald", note: "정답이 없으면 로짓이 가장 큰 토큰 하나를 다음 입력으로 쓴다. detach는 이 선택을 계산 그래프에서 떼어 낸다." },
      { lines: [73, 78], color: "amber", note: "입력 토큰을 임베딩으로 바꾼 뒤 ReLU를 적용하고 GRU로 상태를 갱신한다. 마지막 선형층 out이 로짓을 계산한다. 로그 확률은 68행에서 log_softmax로 구한다." },
    ],
  },
  "training-loop": {
    path: "pytorch-tutorials/intermediate_source/seq2seq_translation_tutorial.py",
    code: seq2seqTutorialPy,
    lang: "python",
    highlight: [83, 115],
    desc: "학습할 때 정답을 얼마나 자주 입력하고 패딩은 어떻게 처리할까?\n\ntrain_epoch은 인코더 실행 뒤 디코더에 항상 target_tensor를 넘긴다. 손실은 NLLLoss로 구한다. 정답을 줄지 확률로 정하는 분기와 본문의 패딩 마스크는 없다.",
    annotations: [
      { lines: [92, 98], color: "sky", note: "예제 문서에는 teacher_forcing_ratio가 나온다. 이 버전은 항상 target_tensor를 넘긴다. 정답을 입력하는 비율은 100%다." },
      { lines: [100, 107], color: "rose", note: "이 예제의 NLLLoss에서는 패딩으로 쓰는 0을 ignore_index로 지정하지 않았다. EOS 뒤의 패딩도 손실에 들어간다. 본문은 마스크 m_t로 패딩을 제외하고 실제 정답의 평균만 구한다." },
    ],
  },
};
