// 장면 1 overview, 장면 2 rnn-vs-lstm, 장면 3 lstm, 장면 4 normalization, 장면 5 dropout-embedding
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["줄이고 짜기", "학습 엔진", "기억하는 층"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dz-advanced",
  tag: "상태가 있는 층",
  question: "다음 호출로 무엇을 넘길까?",
  scenes: [
    {
      label: "상태",
      title: "현재 입력만으로는 정해지지 않는 층이 있다",
      subtitle: "1절 · hidden 차원 1",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "시간마다 씀", x: C[0], y: R[0], tone: "base" },
          { id: "seq", label: "짧은 순서열", role: "hidden 1칸", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "w", to: "seq" }],
        pulses: [{ from: "w", to: "seq", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "새 표본은 0부터", anchor: "middle", tone: "muted" }],
        highlight: ["seq"],
        zoom: ZOOM,
      },
      takeaway: "**짧은 순서열**은 앞 시점의 값을 이어받는다",
      narration: "가중치 하나가 시점마다 다시 쓰이고, 짧은 순서열을 따라 상태가 넘어간다. 새 표본에서는 상태를 0으로 되돌린다.",
      mentions: ["가중치 하나", "짧은 순서열"],
    },
    {
      label: "경로",
      title: "장기 상태는 덧셈 경로를 따로 둔다",
      subtitle: "2절 · RNN과 LSTM",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "시간마다 씀", x: C[0], y: R[0], tone: "base" },
          { id: "seq", label: "짧은 순서열", role: "hidden 1칸", x: C[1], y: R[0], tone: "base" },
          { id: "cell", label: "cell state", role: "덧셈 경로", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "seq" }, { from: "seq", to: "cell" }],
        pulses: [{ from: "seq", to: "cell", kind: "request" }],
        highlight: ["cell"],
        zoom: ZOOM,
      },
      takeaway: "LSTM은 **cell state**를 따로 흘려 보낸다",
      narration: "기본 RNN은 hidden 하나를 거듭 갱신하는데, 거슬러 갈 때 Jacobian이 계속 곱해져 gradient가 사라지거나 커질 수 있다. LSTM은 cell state를 덧셈으로 이어 그 통로를 넓히되, 문제를 다 풀지는 못한다.",
      mentions: ["cell state"],
    },
    {
      label: "게이트",
      title: "비율로 지우고 쓰고 내보낸다",
      subtitle: "3절 · f=.8, i=.25, o=.5",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "시간마다 씀", x: C[0], y: R[0], tone: "base" },
          { id: "seq", label: "짧은 순서열", role: "hidden 1칸", x: C[1], y: R[0], tone: "base" },
          { id: "cell", label: "cell state", role: "덧셈 경로", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "게이트 셋", role: "c .9 · h .358", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "seq" }, { from: "seq", to: "cell" }, { from: "cell", to: "gate" }],
        pulses: [{ from: "cell", to: "gate", kind: "request" }],
        highlight: ["gate"],
        zoom: ZOOM,
      },
      takeaway: "**게이트 셋**이 c=.9, h≈.358을 만든다",
      narration: "게이트 셋의 값을 f=.8, i=.25, o=.5로 가정하고 c 이전값 1, 후보 .4를 쓴다. 그러면 c는 .9가 되고 h는 약 .358이 된다.",
      mentions: ["게이트 셋"],
    },
    {
      label: "정규화",
      title: "한 sample의 feature 축만으로 크기를 맞춘다",
      subtitle: "4절 · [1,3] 예제",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "시간마다 씀", x: C[0], y: R[0], tone: "base" },
          { id: "seq", label: "짧은 순서열", role: "hidden 1칸", x: C[1], y: R[0], tone: "base" },
          { id: "cell", label: "cell state", role: "덧셈 경로", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "게이트 셋", role: "c .9 · h .358", x: C[0], y: R[1], tone: "base" },
          { id: "norm", label: "LayerNorm", role: "[1,3]→[−1,1]", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "seq" }, { from: "seq", to: "cell" }, { from: "cell", to: "gate" }, { from: "gate", to: "norm" }],
        pulses: [{ from: "gate", to: "norm", kind: "request" }],
        highlight: ["norm"],
        zoom: ZOOM,
      },
      takeaway: "**LayerNorm**은 batch가 아니라 sample 안에서 잰다",
      narration: "feature [1,3]은 평균 2, 분산 1이라 LayerNorm을 거치면 약 [−1,1]이다. 그때 쓴 통계는 backward까지 보관한다.",
      mentions: ["LayerNorm"],
    },
    {
      label: "선택",
      title: "forward에서 고른 위치를 backward가 다시 쓴다",
      subtitle: "5절 · Dropout과 Embedding",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "시간마다 씀", x: C[0], y: R[0], tone: "base" },
          { id: "seq", label: "짧은 순서열", role: "hidden 1칸", x: C[1], y: R[0], tone: "base" },
          { id: "cell", label: "cell state", role: "덧셈 경로", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "게이트 셋", role: "c .9 · h .358", x: C[0], y: R[1], tone: "base" },
          { id: "norm", label: "LayerNorm", role: "[1,3]→[−1,1]", x: C[0], y: R[2], tone: "base" },
          { id: "mask", label: "mask와 ID", role: "다시 쓰는 기록", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "seq" }, { from: "seq", to: "cell" }, { from: "cell", to: "gate" }, { from: "gate", to: "norm" }, { from: "norm", to: "mask" }],
        pulses: [{ from: "norm", to: "mask", kind: "request" }],
        highlight: ["mask"],
        zoom: ZOOM,
      },
      takeaway: "**mask와 ID**를 저장해 같은 자리로 gradient를 보낸다",
      narration: "Dropout은 고른 mask를, Embedding은 읽은 행의 ID를 저장한다. mask와 ID를 그대로 써야 gradient가 forward와 같은 자리를 지난다.",
      mentions: ["mask와 ID"],
    },
  ],
};
