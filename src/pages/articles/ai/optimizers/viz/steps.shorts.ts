import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

// 같은 계산의 앞부분을 남기고 다음 연산을 한 칸씩 펼친다.
function steps(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: String(i), label, role, x: C[[0, 1, 1, 0, 0, 1][i]], y: R[Math.floor(i / 2)],
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "request" }], highlight: [nodes[nodes.length - 1].id] };
}

const start: Cell = ["매개변수 θ", "3"];
const slope: Cell = ["기울기 g", "32 ÷ 8 = 4"];
const move: Cell = ["이동량", "−0.1 × 4 = −0.4"];

export const NAMES: ShortExplainerSpec = {
  id: "sgd-direction",
  tag: "기울기와 이동량",
  question: "기울기 4와 이동량 −0.4는 어떻게 다를까?",
  scenes: [
    {
      label: "역전파", title: "어느 쪽으로 움직이면 손실이 커질까?",
      subtitle: "두 묶음에서 같은 θ로 미분한다 (가정).",
      diagram: steps(start, ["역전파 2회", "합 4 + 28"], slope),
      takeaway: "**역전파 2회**로 **기울기 g**를 구해도 θ는 여전히 3이다.",
      narration: "매개변수 θ를 3에 두고 역전파 2회를 마치면 합은 32다. 여덟 자료로 평균한 기울기 g는 4다.",
      mentions: ["매개변수 θ", "역전파 2회", "기울기 g", "32"],
    },
    {
      label: "학습률", title: "작아지는 쪽으로 얼마나 움직일까?",
      subtitle: "기울기의 부호를 바꾸고 학습률을 곱한다.",
      diagram: steps(start, ["역전파 2회", "합 4 + 28"], slope, ["학습률 η", "0.1"], move),
      takeaway: "**학습률 η**가 0.1이면 기울기 4에서 얻는 **이동량**은 −0.4다.",
      narration: "기울기 g가 양수이므로 매개변수 θ를 줄이는 쪽으로 간다. 학습률 η가 0.1일 때 이동량은 −0.4다.",
      mentions: ["기울기 g", "매개변수 θ", "학습률 η", "이동량"],
    },
    {
      label: "갱신", title: "계산한 이동량을 한 번 더한다",
      subtitle: "미분 횟수와 갱신 횟수를 따로 센다.",
      diagram: steps(start, ["역전파 2회", "합 4 + 28"], slope, ["학습률 η", "0.1"], move, ["갱신 1회", "3 − 0.4 = 2.6"]),
      takeaway: "**역전파 2회**와 **갱신 1회**가 한 묶음이다.",
      narration: "역전파 2회로 얻은 값에서 이동량을 정했다. 갱신 1회로 매개변수 θ가 3에서 2.6으로 바뀐다.",
      mentions: ["역전파 2회", "이동량", "갱신 1회", "매개변수 θ", "2.6"],
    },
  ],
};

const sample: Cell = ["뽑은 8개", "2개 + 6개"];
const sum: Cell = ["기울기 합", "4 + 28 = 32"];
const mean: Cell = ["표본 평균", "32 ÷ 8 = 4"];

export const ESTIMATE: ShortExplainerSpec = {
  id: "sgd-sample",
  tag: "표본과 전체",
  question: "여덟 자료의 기울기를 정확히 구했는데 왜 추정값일까?",
  scenes: [
    {
      label: "뽑기", title: "같은 θ에서 자료를 고른다",
      subtitle: "자료가 8개보다 많을 때 (가정)",
      diagram: steps(start, ["전체 자료", "8개보다 많음"], sample),
      takeaway: "이번에 미분할 자료는 **전체 자료**에서 **뽑은 8개**다.",
      narration: "매개변수 θ를 그대로 두고 전체 자료에서 뽑은 8개를 2개와 6개로 나눈다.",
      mentions: ["매개변수 θ", "전체 자료", "뽑은 8개"],
    },
    {
      label: "평균", title: "고른 여덟 자료에 한해서는 정확한 값이다",
      subtitle: "각 자료에 같은 비중을 둔다.",
      diagram: steps(start, ["전체 자료", "8개보다 많음"], sample, sum, mean),
      takeaway: "**기울기 합** 32를 8로 나누면 **표본 평균**은 4다.",
      narration: "뽑은 8개에서 기울기 합은 4와 28을 더한 32다. 이 자료들의 표본 평균은 정확히 4다.",
      mentions: ["뽑은 8개", "기울기 합", "32", "표본 평균"],
    },
    {
      label: "추정", title: "뽑지 않은 자료의 기울기는 아직 모른다",
      subtitle: "표본을 바꾸면 같은 θ에서도 다른 값이 나올 수 있다.",
      diagram: steps(start, ["전체 자료", "8개보다 많음"], sample, sum, mean, ["전체 평균", "추정값 4"]),
      takeaway: "**표본 평균** 4가 **전체 평균**과 일치한다고 단정할 수 없다.",
      narration: "뽑은 8개를 바꾸면 표본 평균도 달라질 수 있다. 4는 전체 평균을 가늠하는 추정값이다.",
      mentions: ["뽑은 8개", "표본 평균", "전체 평균", "4"],
    },
  ],
};

// 윗줄은 손실, 아랫줄은 기울기다. 아래쪽 계산만 매개변수 갱신으로 이어진다.
function parallel(showMean: boolean, update: boolean): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "loss", label: "오차 합", role: "2 + 18 = 20", x: C[0], y: R[0] },
    { id: "grad", label: "기울기 합", role: "4 + 28 = 32", x: C[0], y: R[1] },
  ];
  const edges: { from: string; to: string }[] = [];
  if (showMean) {
    nodes.push(
      { id: "score", label: "평균 오차", role: "20 ÷ 8 = 2.5", x: C[1], y: R[0] },
      { id: "mean", label: "평균 기울기", role: "32 ÷ 8 = 4", x: C[1], y: R[1], tone: "accent" },
    );
    edges.push({ from: "loss", to: "score" }, { from: "grad", to: "mean" });
  }
  if (update) {
    nodes.push(
      { id: "delta", label: "뺄 값", role: "0.1 × 4 = 0.4", x: C[1], y: R[2] },
      { id: "next", label: "새 매개변수", role: "3 − 0.4 = 2.6", x: C[0], y: R[2], tone: "store" },
    );
    edges.push({ from: "mean", to: "delta" }, { from: "delta", to: "next" });
  }
  return {
    nodes, edges,
    pulses: edges.map(edge => ({ ...edge, kind: edge.to === "next" ? "request" : "payload" })),
    highlight: update ? ["next"] : showMean ? ["score", "mean"] : ["loss", "grad"],
  };
}

export const TRACE: ShortExplainerSpec = {
  id: "sgd-two-means",
  tag: "오차와 기울기",
  question: "3에서 뺄 값을 계산할 때 두 평균 중 어느 쪽을 쓸까?",
  scenes: [
    {
      label: "합", title: "두 묶음에서 나온 수를 종류별로 더한다",
      subtitle: "θ를 3으로 고정한 여덟 자료 (가정)",
      diagram: parallel(false, false),
      takeaway: "**오차 합**은 20이고 **기울기 합**은 32다.",
      narration: "2와 18을 더한 오차 합을 위에, 4와 28을 더한 기울기 합을 아래에 적는다.",
      mentions: ["오차 합", "기울기 합", "20", "32"],
    },
    {
      label: "평균", title: "두 합을 같은 자료 수로 나눈다",
      subtitle: "각 자료를 한 번씩 센다.",
      diagram: parallel(true, false),
      takeaway: "**평균 오차**와 **평균 기울기**의 분모는 모두 8이다.",
      narration: "20을 8로 나눈 평균 오차는 2.5이고, 32를 8로 나눈 평균 기울기는 4다.",
      mentions: ["평균 오차", "평균 기울기", "2.5", "4"],
    },
    {
      label: "뺄 값", title: "기울기 쪽 계산만 아래로 이어진다",
      subtitle: "한 번 갱신할 때 쓸 학습률은 0.1이다.",
      diagram: parallel(true, true),
      takeaway: "**평균 기울기** 4에 0.1을 곱해 **뺄 값** 0.4를 얻는다.",
      narration: "평균 오차 2.5는 점수로 남겨 둔다. 3에서 뺄 값은 0.4이므로 새 매개변수는 2.6이다.",
      mentions: ["평균 오차", "평균 기울기", "뺄 값", "새 매개변수"],
    },
  ],
};

const param: Cell = ["param", "θ = 3"];
const grad: Cell = ["grad", "g = 4"];
const lr: Cell = ["lr", "η = 0.1"];
const alpha: Cell = ["alpha", "−lr = −0.1"];

export const UPDATE: ShortExplainerSpec = {
  id: "sgd-add",
  tag: "PyTorch v2.8.0",
  question: "값을 줄일 때도 왜 더하는 함수 add_를 쓸까?",
  scenes: [
    {
      label: "입력", title: "이미 구한 기울기를 받는다",
      subtitle: "모멘텀과 가중치 감쇠를 끈 최소화 문제 (가정)",
      diagram: steps(param, grad, lr),
      takeaway: "**param**은 현재 값, **grad**는 기울기, **lr**은 학습률이다.",
      narration: "param에 3이 들어 있다. grad로 4를 받고 lr은 실수 하나인 0.1로 둔다.",
      mentions: ["param", "grad", "lr", "0.1"],
    },
    {
      label: "부호", title: "학습률 앞에 붙은 음수 부호를 따라간다",
      subtitle: "375행의 alpha 인자",
      diagram: steps(param, grad, lr, alpha, ["더할 값", "−0.1 × 4 = −0.4"]),
      takeaway: "**alpha**에 −0.1을 넣으면 **더할 값**은 −0.4다.",
      narration: "lr의 부호를 뒤집어 alpha에 넘긴다. 여기에 grad를 곱한 값이 더할 값이다.",
      mentions: ["lr", "alpha", "grad", "더할 값"],
    },
    {
      label: "저장", title: "음수를 더하고 같은 자리에 기록한다",
      subtitle: "param.add_(grad, alpha=−lr)",
      diagram: steps(param, grad, lr, alpha, ["더할 값", "−0.1 × 4 = −0.4"], ["param.add_", "3 + (−0.4) = 2.6"]),
      takeaway: "**param.add_**를 실행하면 **param**에 2.6이 남는다.",
      narration: "param.add_는 param의 원래 값 3에 −0.4를 더한다. 이 줄에서 grad를 다시 구하지는 않는다.",
      mentions: ["param.add_", "param", "grad", "2.6"],
    },
  ],
};
