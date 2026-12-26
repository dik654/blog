import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** dezero-advanced의 절 머리 흐름 그림. 숫자는 본문의 설명용 가정 값이다. */

export const DZ_RNN_LSTM: ShortExplainerSpec = {
  id: "dz-rnn-lstm",
  tag: "상태 경로",
  question: "기억은 어디로 흐를까?",
  scenes: [
    {
      label: "RNN",
      title: "입력과 이전 hidden을 합쳐 tanh에 넣는다",
      subtitle: "상태 하나",
      diagram: {
        nodes: [
          { id: "in", label: "현재 입력", role: "이전 상태와 함께", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hidden", role: "tanh로 갱신", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "in", to: "h" }],
        pulses: [{ from: "in", to: "h", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "시점마다 반복", anchor: "middle", tone: "muted" }],
        highlight: ["h"],
      },
      takeaway: "**hidden** 하나에 과거를 담는다",
      narration: "기본 RNN은 현재 입력과 이전 hidden을 합쳐 tanh에 넣고 다음 hidden을 만든다.",
      mentions: ["현재 입력", "hidden"],
    },
    {
      label: "곱",
      title: "시간을 거슬러 같은 값이 거듭 곱해진다",
      subtitle: "J=0.5로 가정",
      diagram: {
        nodes: [
          { id: "in", label: "현재 입력", role: "이전 상태와 함께", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hidden", role: "tanh로 갱신", x: C[1], y: R[0], tone: "base" },
          { id: "mul", label: "반복 곱", role: "0.5¹⁰ ≈ .001", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "in", to: "h" }, { from: "h", to: "mul" }],
        pulses: [{ from: "h", to: "mul", kind: "request" }],
        highlight: ["mul"],
      },
      takeaway: "**반복 곱**에서 gradient가 사라지기 쉽다",
      narration: "뒤에서 앞으로 전할 때 Jacobian이 거듭 곱해진다. 그 값을 0.5로 가정하면 10시점 뒤의 반복 곱은 약 0.001이다. 1보다 크면 거꾸로 커진다.",
      mentions: ["반복 곱"],
    },
    {
      label: "LSTM",
      title: "cell state는 덧셈으로 이어진다",
      subtitle: "forget·input·output",
      diagram: {
        nodes: [
          { id: "in", label: "현재 입력", role: "이전 상태와 함께", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hidden", role: "tanh로 갱신", x: C[1], y: R[0], tone: "base" },
          { id: "mul", label: "반복 곱", role: "0.5¹⁰ ≈ .001", x: C[1], y: R[1], tone: "base" },
          { id: "c", label: "cell state", role: "더해서 전달", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "in", to: "h" }, { from: "h", to: "mul" }, { from: "mul", to: "c" }],
        pulses: [{ from: "mul", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**cell state**의 덧셈 경로가 통로를 넓힌다",
      narration: "LSTM은 cell state를 hidden과 따로 두고 덧셈으로 잇는다. gradient가 흐르기 쉬워지지만 긴 sequence 문제를 다 풀지는 못한다.",
      mentions: ["cell state"],
    },
    {
      label: "경계",
      title: "값은 넘기고 과거 그래프는 끊는다",
      subtitle: "sample이 바뀌면 0으로",
      diagram: {
        nodes: [
          { id: "in", label: "현재 입력", role: "이전 상태와 함께", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hidden", role: "tanh로 갱신", x: C[1], y: R[0], tone: "base" },
          { id: "mul", label: "반복 곱", role: "0.5¹⁰ ≈ .001", x: C[1], y: R[1], tone: "base" },
          { id: "c", label: "cell state", role: "더해서 전달", x: C[0], y: R[1], tone: "base" },
          { id: "cut", label: "detach", role: "chunk 경계", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "in", to: "h" }, { from: "h", to: "mul" }, { from: "mul", to: "c" }, { from: "c", to: "cut" }],
        pulses: [{ from: "c", to: "cut", kind: "request" }],
        highlight: ["cut"],
      },
      takeaway: "**detach**는 값은 두고 그래프만 끊는다",
      narration: "긴 sequence를 구간으로 자를 때는 상태 값을 넘기되 detach로 이전 그래프를 끊는다. 독립된 sample이 시작되면 상태를 0으로 되돌린다.",
      mentions: ["detach"],
    },
  ],
};

export const DZ_LSTM: ShortExplainerSpec = {
  id: "dz-lstm",
  tag: "LSTM cell",
  question: "c와 h는 어떻게 나올까?",
  scenes: [
    {
      label: "투영",
      title: "현재 입력과 이전 hidden을 네 갈래로 보낸다",
      subtitle: "fused면 큰 행렬곱 하나",
      diagram: {
        nodes: [
          { id: "in", label: "입력과 h", role: "이전 상태", x: C[0], y: R[0], tone: "base" },
          { id: "proj", label: "projection 넷", role: "gate와 후보", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "in", to: "proj" }],
        pulses: [{ from: "in", to: "proj", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "네 갈래", anchor: "middle", tone: "muted" }],
        highlight: ["proj"],
      },
      takeaway: "**projection 넷**이 세 gate와 후보를 만든다",
      narration: "입력과 h는 forget, input, output, candidate 네 갈래의 projection으로 들어간다. 셋에는 sigmoid, 후보에는 tanh를 씌운다.",
      mentions: ["입력과 h", "projection 넷"],
    },
    {
      label: "기억",
      title: "옛 기억 일부와 새 후보를 더한다",
      subtitle: "0.8×1 + 0.25×0.4",
      diagram: {
        nodes: [
          { id: "in", label: "입력과 h", role: "이전 상태", x: C[0], y: R[0], tone: "base" },
          { id: "proj", label: "projection 넷", role: "gate와 후보", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "cell state", role: "c = .9", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "in", to: "proj" }, { from: "proj", to: "c" }],
        pulses: [{ from: "proj", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**cell state**는 0.8+0.1=0.9가 된다",
      narration: "forget 0.8에 이전 c 1을 곱하고 input 0.25에 후보 0.4를 곱해 더하면 cell state는 0.9다.",
      mentions: ["cell state"],
    },
    {
      label: "내보냄",
      title: "output gate만큼만 밖에 드러낸다",
      subtitle: "0.5×tanh(0.9)",
      diagram: {
        nodes: [
          { id: "in", label: "입력과 h", role: "이전 상태", x: C[0], y: R[0], tone: "base" },
          { id: "proj", label: "projection 넷", role: "gate와 후보", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "cell state", role: "c = .9", x: C[1], y: R[1], tone: "base" },
          { id: "h", label: "hidden", role: "h ≈ .358", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "in", to: "proj" }, { from: "proj", to: "c" }, { from: "c", to: "h" }],
        pulses: [{ from: "c", to: "h", kind: "request" }],
        highlight: ["h"],
      },
      takeaway: "**hidden**은 0.5×tanh(0.9) ≈ 0.358이다",
      narration: "tanh(0.9)는 약 0.716이고 output 0.5를 곱하면 hidden은 약 0.358이다. 순서가 바뀌면 같은 shape라도 다른 cell이다.",
      mentions: ["hidden"],
    },
  ],
};

export const DZ_DROP_EMBED: ShortExplainerSpec = {
  id: "dz-drop-embed",
  tag: "선택 저장",
  question: "고른 자리를 왜 저장할까?",
  scenes: [
    {
      label: "가림",
      title: "확률 p로 지울 자리를 고른다",
      subtitle: "p = 0.25",
      diagram: {
        nodes: [
          { id: "x", label: "값 2", role: "p = 0.25", x: C[0], y: R[0], tone: "base" },
          { id: "mask", label: "mask", role: "0 또는 1", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "x", to: "mask" }],
        pulses: [{ from: "x", to: "mask", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "학습 중에만", anchor: "middle", tone: "muted" }],
        highlight: ["mask"],
      },
      takeaway: "**mask**가 남길 자리를 정한다",
      narration: "값 2에 확률 0.25의 mask를 씌운다. 0이면 지우고 1이면 남긴다.",
      mentions: ["값 2", "mask"],
    },
    {
      label: "보정",
      title: "남은 값은 1/(1−p)배로 키운다",
      subtitle: "평균은 2 유지",
      diagram: {
        nodes: [
          { id: "x", label: "값 2", role: "p = 0.25", x: C[0], y: R[0], tone: "base" },
          { id: "mask", label: "mask", role: "0 또는 1", x: C[1], y: R[0], tone: "base" },
          { id: "out", label: "학습 출력", role: "평균 2", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "mask" }, { from: "mask", to: "out" }],
        pulses: [{ from: "mask", to: "out", kind: "request" }],
        highlight: ["out"],
      },
      takeaway: "**학습 출력**의 평균은 다시 2다",
      narration: "남으면 2/.75, 지워지면 0이라 학습 출력의 평균은 2다. 평가 모드에서는 값을 그대로 돌려준다.",
      mentions: ["학습 출력"],
    },
    {
      label: "조회",
      title: "Embedding은 ID의 행만 읽는다",
      subtitle: "IDs [2,2,5]",
      diagram: {
        nodes: [
          { id: "x", label: "값 2", role: "p = 0.25", x: C[0], y: R[0], tone: "base" },
          { id: "mask", label: "mask", role: "0 또는 1", x: C[1], y: R[0], tone: "base" },
          { id: "out", label: "학습 출력", role: "0 또는 2/.75", x: C[1], y: R[1], tone: "base" },
          { id: "ids", label: "ID [2,2,5]", role: "lookup", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "x", to: "mask" }, { from: "mask", to: "out" }, { from: "out", to: "ids" }],
        pulses: [{ from: "out", to: "ids", kind: "request" }],
        highlight: ["ids"],
      },
      takeaway: "**ID [2,2,5]**를 forward에서 기억한다",
      narration: "Embedding은 곱셈 없이 ID [2,2,5]의 행만 읽는다. 읽은 ID는 backward까지 저장한다.",
      mentions: ["ID [2,2,5]"],
    },
    {
      label: "합산",
      title: "같은 ID의 기여는 한 행에 더한다",
      subtitle: "덮어쓰면 틀림",
      diagram: {
        nodes: [
          { id: "x", label: "값 2", role: "p = 0.25", x: C[0], y: R[0], tone: "base" },
          { id: "mask", label: "mask", role: "0 또는 1", x: C[1], y: R[0], tone: "base" },
          { id: "out", label: "학습 출력", role: "0 또는 2/.75", x: C[1], y: R[1], tone: "base" },
          { id: "ids", label: "ID [2,2,5]", role: "lookup", x: C[0], y: R[1], tone: "base" },
          { id: "row", label: "행 2에 합산", role: "두 번의 기여", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "x", to: "mask" }, { from: "mask", to: "out" }, { from: "out", to: "ids" }, { from: "ids", to: "row" }],
        pulses: [{ from: "ids", to: "row", kind: "request" }],
        highlight: ["row"],
      },
      takeaway: "**행 2에 합산**하고 행 5에는 한 번 더한다",
      narration: "두 위치에서 온 gradient는 행 2에 합산한다. 덮어쓰면 앞 위치의 기여가 사라진다.",
      mentions: ["행 2에 합산"],
    },
  ],
};
