// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts,
// 장면 5 why-step-size, 장면 6 names, 장면 7 gradient-estimate, 장면 8 trace,
// 장면 9 update-contract, 장면 10 effective-batch, 장면 11 release-boundary.
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

const zoom = { path: ["1권", "8장", "경사하강"], origin: { x: 66, y: 25 } };
const theta: ShortNode = { id: "theta", x: C[0], y: R[0], label: "매개변수 θ", role: "시작값 3", tone: "accent" };
const next: Cell = ["새 값", "3 − 0.4 = 2.6"];
const slope: Cell = ["평균 기울기", "32 ÷ 8 = 4"];

function track(input: Cell, work: Cell, result: Cell): ShortDiagram {
  const edges = [
    { from: "theta", to: "input" },
    { from: "input", to: "work" },
    { from: "work", to: "result" },
  ];
  return {
    zoom,
    nodes: [
      theta,
      { id: "input", x: C[1], y: R[0], label: input[0], role: input[1] },
      { id: "work", x: C[1], y: R[1], label: work[0], role: work[1] },
      { id: "result", x: C[0], y: R[1], label: result[0], role: result[1], tone: "store" },
    ],
    edges,
    pulses: [{ ...edges[0], kind: "request" }, { ...edges[2], kind: "request", delay: 0.4 }],
    highlight: ["result"],
  };
}

// 한 출발점에서 두 계산으로 갈라진다. 각각의 결과는 바로 아래에 둔다.
function branch(input: Cell, a: Cell, b: Cell, outA: Cell, outB: Cell, warn = true): ShortDiagram {
  const edges = [
    { from: "theta", to: "input" },
    { from: "input", to: "result" }, { from: "input", to: "work" },
    { from: "result", to: "left" }, { from: "work", to: "right" },
  ];
  return {
    zoom,
    nodes: [
      theta,
      { id: "input", x: C[1], y: R[0], label: input[0], role: input[1] },
      { id: "result", x: C[0], y: R[1], label: a[0], role: a[1] },
      { id: "work", x: C[1], y: R[1], label: b[0], role: b[1] },
      { id: "left", x: C[0], y: R[2], label: outA[0], role: outA[1], tone: "store" },
      { id: "right", x: C[1], y: R[2], label: outB[0], role: outB[1], tone: warn ? "warn" : "store" },
    ],
    edges,
    pulses: [{ ...edges[0], kind: "request" }, { ...edges[3], kind: "request" }, { ...edges[4], kind: "request" }],
    highlight: ["left", "right"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-optimizers",
  tag: "경사하강",
  question: "자료를 두 번에 나눠 읽어도 θ를 한 번에 3에서 2.6으로 바꾸려면?",
  scenes: [
    {
      label: "두 묶음",
      title: "첫 묶음을 읽어도 θ는 3 그대로다",
      subtitle: "1절 · 여덟 자료를 나눠 읽는 경우 (가정)",
      diagram: track(["첫 묶음", "2개 · 합 4"], ["둘째 묶음", "6개 · 합 28"], ["기울기 합", "4 + 28 = 32"]),
      takeaway: "**매개변수 θ**를 3에 두고 두 묶음의 **기울기 합**을 구한다.",
      narration: "첫 묶음 2개에서 구한 기울기의 합은 4다. 매개변수 θ를 그대로 두고 둘째 묶음 6개에서 28을 더 얻으면 기울기 합이 32가 된다.",
      mentions: ["매개변수 θ", "첫 묶음", "둘째 묶음", "기울기 합", "32"],
    },
    {
      label: "한 번만",
      title: "32를 자료 수로 나눈 뒤 0.1을 곱한다",
      subtitle: "2절 · 여덟 자료가 한 번의 갱신에 미치는 영향",
      diagram: track(slope, ["뺄 값", "0.1 × 4 = 0.4"], next),
      takeaway: "**평균 기울기**가 4면 3에서 0.4를 한 번만 뺀다.",
      narration: "평균 기울기는 32를 8로 나눈 4다. 여기에 0.1을 곱하면 뺄 값이 0.4로 정해지고 새 값은 2.6이 된다.",
      mentions: ["평균 기울기", "뺄 값", "새 값", "2.6"],
    },
    {
      label: "비중",
      title: "반씩 섞으면 앞의 두 자료가 절반을 차지한다",
      subtitle: "3절 · 같은 여덟 자료로 얻은 두 결과",
      diagram: branch(["각 묶음 평균", "2와 14/3"], ["개수 비례", "평균 4"], ["반씩", "평균 10/3"], ["θ = 2.6", "2개 대 6개"], ["θ ≈ 2.666667", "묶음마다 절반"]),
      takeaway: "기울기를 **반씩** 섞으면 4가 나와야 할 자리에 10/3이 온다.",
      narration: "각 묶음 평균은 2와 14/3이다. 개수에 비례해 섞으면 θ가 2.6이지만 반씩 섞으면 약 2.666667이다.",
      mentions: ["각 묶음 평균", "반씩", "10/3", "2.666667"],
    },
    {
      label: "누적",
      title: "기울기를 더할 때마다 자료 수도 함께 센다",
      subtitle: "4절 · 합과 개수를 언제 비울까",
      diagram: track(["2개를 읽고", "합 4 · 개수 2"], ["6개 더 읽고", "합 32 · 개수 8"], ["θ = 2.6", "합 0 · 개수 0"]),
      takeaway: "**합 32**와 **개수 8**로 θ를 고친 뒤 두 기록을 비운다.",
      narration: "처음 2개를 읽고 합 4를 적는다. 6개 더 읽고 나면 합 32와 개수 8이 남는다. θ를 2.6으로 고친 뒤에는 합과 개수를 모두 0으로 돌린다.",
      mentions: ["2개를 읽고", "6개 더 읽고", "합 32", "개수 8", "2.6"],
    },
    {
      label: "이동 거리",
      title: "기울기가 같아도 너무 멀리 가면 오차가 커진다",
      subtitle: "5절 · 오차가 (θ−1)²인 별도 예 (가정)",
      diagram: branch(["기울기 4", "시작 오차 4"], ["0.1배", "3 − 0.4 = 2.6"], ["2배", "3 − 8 = −5"], ["오차 2.56", "θ = 2.6"], ["오차 36", "θ = −5"]),
      takeaway: "**기울기 4**를 2배로 키워 빼면 θ가 −5까지 가서 오차가 36이 된다.",
      narration: "기울기 4의 0.1배를 빼면 오차 2.56을 얻는다. 같은 출발점에서 2배를 빼면 가장 낮은 곳을 지나쳐 오차 36에 이른다.",
      mentions: ["기울기 4", "0.1배", "2배", "오차 2.56", "오차 36"],
    },
    {
      label: "이름",
      title: "기울기에 학습률을 곱하고 부호를 뒤집는다",
      subtitle: "6절 · 두 묶음의 계산으로 돌아와서",
      diagram: track(["기울기 g", "역전파로 얻은 4"], ["학습률 η", "0.1"], ["이동량", "−0.1 × 4 = −0.4"]),
      takeaway: "**기울기 g**와 **학습률 η**를 알면 θ에 더할 **이동량**을 구할 수 있다.",
      narration: "역전파로 구한 기울기 g가 4이고 학습률 η가 0.1이다. 이때 θ에 더할 이동량은 −0.4다.",
      mentions: ["기울기 g", "학습률 η", "이동량", "−0.4"],
    },
    {
      label: "표본",
      title: "4는 어느 자료의 평균일까?",
      subtitle: "7절 · 뽑은 자료의 평균으로 전체 기울기를 추정할 때",
      diagram: track(["표본 8개", "2개 + 6개"], slope, ["전체 기울기", "추정값 4"]),
      takeaway: "4는 **표본 8개**에서는 정확한 평균이지만 전체 자료가 더 많으면 추정값이다.",
      narration: "표본 8개의 평균 기울기는 4다. 자료가 더 많을 때는 같은 θ에서도 어떤 8개를 골랐는지에 따라 전체 기울기의 추정값이 달라진다.",
      mentions: ["표본 8개", "평균 기울기", "전체 기울기", "추정값"],
    },
    {
      label: "두 평균",
      title: "오차와 기울기는 따로 더한다",
      subtitle: "8절 · 두 번 미분하고 한 번 갱신하기",
      diagram: branch(["자료 8개", "2개 + 6개"], ["오차 합", "2 + 18 = 20"], ["기울기 합", "4 + 28 = 32"], ["평균 오차", "20 ÷ 8 = 2.5"], slope, false),
      takeaway: "**평균 오차** 2.5는 점수다. θ를 고칠 때는 **평균 기울기**인 4를 쓴다.",
      narration: "자료 8개에서 오차 합은 20이고 기울기 합은 32다. 각각을 8로 나누면 평균 오차는 2.5, 평균 기울기는 4다.",
      mentions: ["자료 8개", "오차 합", "기울기 합", "평균 오차", "평균 기울기"],
    },
    {
      label: "코드",
      title: "이미 구한 4를 PyTorch에 넘긴다",
      subtitle: "9절 · 모멘텀과 가중치 감쇠를 끈 SGD",
      diagram: track(["grad = 4", "lr = 0.1"], ["param.add_", "3 + (−0.1 × 4)"], ["저장한 θ", "2.6"]),
      takeaway: "**param.add_**가 3에 −0.4를 더한다.",
      narration: "grad = 4, lr = 0.1을 넣으면 param.add_는 3에 −0.4를 더한다. 저장한 θ는 2.6이다.",
      mentions: ["grad = 4", "lr = 0.1", "param.add_", "저장한 θ", "2.6"],
    },
    {
      label: "분모",
      title: "먼저 센 유효 위치 8개로 두 손실을 나눈다",
      subtitle: "10절 · Transformers가 기울기를 계산하기 전",
      diagram: track(["공통 분모", "2 + 6 = 8"], ["손실 평균", "0.25 + 2.25"], ["손실 2.5", "기울기 4"]),
      takeaway: "**공통 분모** 8로 나눈 뒤 더하면 손실은 2.5다. 다시 나누지 않는다.",
      narration: "공통 분모 8로 두 손실의 합을 각각 나누면 0.25와 2.25다. 손실 평균은 2.5다. 두 묶음의 미분값도 같은 분모로 나눠 더하면 기울기 4를 얻는다.",
      mentions: ["공통 분모", "0.25", "2.25", "손실 평균", "기울기 4"],
    },
    {
      label: "재개",
      title: "학습을 다시 시작해도 같은 곳에 도착할까?",
      subtitle: "11절 · 같은 자료와 누적 기록으로 다음 갱신을 대조하기",
      diagram: branch(["첫 묶음까지", "합 4 · 개수 2"], ["계속 학습", "합 32 · 개수 8"], ["저장 후 재개", "합 32 · 개수 8"], ["기준 θ", "2.6"], ["복원 후 θ", "2.6"], false),
      takeaway: "**저장 후 재개**해도 한 번 갱신한 θ가 2.6인지 확인한다.",
      narration: "첫 묶음까지 처리한 뒤 계속 학습해 한 번 갱신하면 기준 θ가 2.6이다. 저장 후 재개한 쪽의 합과 개수도 32와 8인지, 복원 후 θ가 같은 2.6인지 대조한다.",
      mentions: ["첫 묶음까지", "계속 학습", "저장 후 재개", "기준 θ", "복원 후 θ", "2.6"],
    },
  ],
};
