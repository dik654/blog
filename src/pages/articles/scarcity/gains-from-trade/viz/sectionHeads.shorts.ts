import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "교환 비율", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const TRADE_COSTS: ShortExplainerSpec = {
  id: "ec-reciprocal",
  tag: "서로 다른 우위",
  question: "누가 덜 포기할까?",
  scenes: [
    {
      label: "생산량",
      title: "같은 하루에 가능한 양을 비교한다",
      subtitle: "하루에 한 종류만 (가정)",
      diagram: compare("하루 쓰기", "최대 생산량",
        ["가온", "빵 8판"], ["나루", "빵 3판"],
        ["케이크만", "4개"], ["케이크만", "3개"]),
      takeaway: "같은 시간에 더 많이 만드는 **가온**이 두 가지 모두에 절대우위가 있다",
      narration: "가온과 나루 중 누가 더 많이 만드는지부터 보자. 빵을 구워도 케이크를 구워도 가온이 앞선다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "케이크",
      title: "케이크를 하나 구울 시간에 빵을 굽는다면",
      subtitle: "빵으로 잰 기회비용 (가정)",
      diagram: compare("케이크 한 개", "포기한 빵",
        ["가온", "8 ÷ 4"], ["나루", "3 ÷ 3"],
        ["빵 2판", "한 개의 값"], ["빵 1판", "한 개의 값"]),
      takeaway: "케이크는 **나루**가 가온의 절반 비용으로 만든다",
      narration: "케이크 한 개에 가온은 빵 2판을, 나루는 빵 1판을 포기한다. 나루가 케이크를 맡을 이유다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "빵",
      title: "빵 한 판을 구울 시간에 케이크를 굽는다면",
      subtitle: "케이크로 잰 기회비용 (가정)",
      diagram: compare("빵 한 판", "포기한 케이크",
        ["가온", "4 ÷ 8"], ["나루", "3 ÷ 3"],
        ["케이크 0.5개", "한 판의 값"], ["케이크 1개", "한 판의 값"]),
      takeaway: "빵은 **가온**이 더 싸게 만든다. 두 비용이 서로 역수라 순위가 바뀐다",
      narration: "이번에는 하루에 만들 케이크 수를 빵의 수로 나눈다. 가온은 케이크 0.5개만 포기하고 나루는 케이크 1개를 포기한다.",
      mentions: ["가온", "나루"],
    },
  ],
};

export const TRADE_FEES: ShortExplainerSpec = {
  id: "ec-fees",
  tag: "거래비용",
  question: "얼마가 들면 멈출까?",
  scenes: [
    {
      label: "처음",
      title: "거래비용이 없으면 한 판의 차이가 난다",
      subtitle: "케이크 한 개당 빵 (가정)",
      diagram: compare("가온이 지불", "비용 0판",
        ["나루의 하한", "빵 1판"], ["가온의 상한", "빵 2판"],
        ["구간의 폭", "2 − 1 = 1판"], ["두 개를 교환", "총이득 2판"]),
      takeaway: "두 개를 바꿀 때 총이득은 **구간의 폭**을 두 배 한 값이다",
      narration: "나루의 하한은 한 판, 가온의 상한은 두 판이다. 구간의 폭은 한 판이니 케이크 두 개를 바꾸면 총이득은 빵 두 판이다.",
      mentions: ["나루의 하한", "가온의 상한"],
    },
    {
      label: "운반비",
      title: "가온이 반 판을 부담한다",
      subtitle: "케이크 한 개당 빵 (가정)",
      diagram: compare("가온이 지불", "비용 0.5판",
        ["나루의 하한", "빵 1판"], ["가온의 상한", "2 − 0.5 = 1.5판"],
        ["구간의 폭", "1.5 − 1 = 0.5판"], ["두 개를 교환", "총이득 1판"]),
      takeaway: "**가온의 상한**이 1.5판으로 내려가 구간의 폭이 절반이 된다",
      narration: "나루의 하한은 그대로다. 가온의 상한이 내려간 만큼 이득이 줄어 케이크 두 개를 바꿔도 합해서 한 판만 남는다.",
      mentions: ["가온의 상한", "구간의 폭"],
    },
    {
      label: "끝점",
      title: "운반과 확인에 한 판이 다 든다",
      subtitle: "케이크 한 개당 빵 (가정)",
      diagram: compare("가온이 지불", "비용 1판",
        ["나루의 하한", "빵 1판"], ["가온의 상한", "2 − 1 = 1판"],
        ["구간의 폭", "1 − 1 = 0판"], ["두 개를 교환", "가정해도 0판"]),
      takeaway: "**나루의 하한**과 가온의 상한이 닿으면 둘 다 이득인 비율이 없다",
      narration: "구간의 폭이 0이 된다. 비용이 더 들면 나루의 하한보다 가온의 상한이 더 낮아지므로 두 사람이 모두 받아들일 비율은 없다.",
      mentions: ["구간의 폭", "가온의 상한"],
    },
  ],
};

export const TRADE_PRICES: ShortExplainerSpec = {
  id: "ec-bargain",
  tag: "가격의 출발점",
  question: "비율은 누가 정할까?",
  scenes: [
    {
      label: "낮게",
      title: "케이크 한 개에 빵 0.8판을 제안한다",
      subtitle: "거래비용 없이 두 개 (가정)",
      diagram: compare("0.8판씩", "거래를 가정",
        ["가온", "2 × (2 − 0.8)"], ["나루", "2 × (0.8 − 1)"],
        ["이득 2.4판", "가온은 수락"], ["손해 0.4판", "나루는 거부"]),
      takeaway: "**나루**는 한 판보다 적게 받고는 넘길 이유가 없다",
      narration: "가온은 두 개를 받으면 이득이지만 나루는 두 개를 넘기면 손해를 본다. 실제 교환은 없다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "높게",
      title: "한 개에 빵 2.4판이면 어떨까",
      subtitle: "거래비용 없이 두 개 (가정)",
      diagram: compare("2.4판씩", "거래를 가정",
        ["가온", "2 × (2 − 2.4)"], ["나루", "2 × (2.4 − 1)"],
        ["손해 0.8판", "가온은 거부"], ["이득 2.8판", "나루는 수락"]),
      takeaway: "두 판보다 많이 달라고 하면 **가온**이 거절한다",
      narration: "가온이 직접 구울 때 포기할 빵보다 더 많이 줘야 한다. 나루가 받아들여도 거래는 이뤄지지 않는다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "사이",
      title: "둘 다 이득을 보려면 어디까지 줄까",
      subtitle: "거래비용 없이 두 개 (가정)",
      diagram: compare("1.5판씩", "두 한계 사이",
        ["가온", "2 × (2 − 1.5)"], ["나루", "2 × (1.5 − 1)"],
        ["이득 1판", "가온은 수락"], ["이득 1판", "나루는 수락"]),
      takeaway: "한 판과 두 판 사이라면 **1.5판** 외에도 여러 비율이 가능하다",
      narration: "가온과 나루는 각각 빵 한 판씩 얻는다. 이 계산만으로 비율이 하나로 정해지지는 않는다. 사람이 여럿인 시장에서는 어떨까?",
      mentions: ["가온", "나루"],
    },
  ],
};
