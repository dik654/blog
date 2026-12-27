// 장면 1 overview, 장면 2 two-advantages, 장면 3 trade-range, 장면 4 where-gain-comes-from, 장면 5 transaction-cost, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "교환의 이득", "교환 비율"], origin: { x: 222, y: 99 } },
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-exchange",
  tag: "나눠 굽기",
  question: "누가 케이크를 구울까?",
  scenes: [
    {
      label: "하루",
      title: "하루 생산량으로 일을 나눌 수 있을까",
      subtitle: "한 가지만 굽는 하루 (가정)",
      diagram: compare("누가 맡을까", "하루 생산량",
        ["가온", "빵 8판"], ["나루", "빵 3판"],
        ["케이크만", "4개"], ["케이크만", "3개"]),
      takeaway: "빵과 케이크를 번갈아 비교해도 **가온**이 둘 다 많이 굽는다",
      narration: "가온은 하루에 빵 8판이나 케이크 4개를 굽는다. 나루는 빵 3판이나 케이크 3개를 굽는다. 일을 나눌 이유는 어디에 있을까?",
      mentions: ["가온", "나루"],
    },
    {
      label: "한 개",
      title: "케이크 하나에 포기하는 빵은 몇 판일까",
      subtitle: "하루 생산량을 나눈다 (가정)",
      diagram: compare("케이크 한 개", "대신 구울 빵",
        ["가온", "8판 ÷ 4개"], ["나루", "3판 ÷ 3개"],
        ["빵 2판", "가온이 포기"], ["빵 1판", "나루가 포기"]),
      takeaway: "케이크는 **나루**가 빵을 덜 포기하고 굽는다",
      narration: "가온이 케이크를 하나 구우려면 빵 2판을 포기한다. 나루는 빵 1판만 포기한다. 빵 한 판을 구울 때는 가온이 케이크를 덜 포기한다.",
      mentions: ["빵 2판", "빵 1판"],
    },
    {
      label: "맞교환",
      title: "케이크 두 개를 빵 세 판과 바꾼다",
      subtitle: "한 개에 빵 1.5판 (가정)",
      diagram: compare("케이크 2개", "빵 3판",
        ["가온", "직접 구우면 4판"], ["나루", "직접 구우면 2판"],
        ["절약한 빵", "4 − 3 = 1판"], ["더 받은 빵", "3 − 2 = 1판"]),
      takeaway: "**케이크 2개**에 빵 3판이면 둘 다 빵 한 판씩 얻는다",
      narration: "가온은 직접 만들 때보다 한 판을 아끼고 나루는 직접 구울 때보다 빵을 한 판 더 받는다. 이득을 합치면 빵이 두 판이다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "소비",
      title: "같은 하루를 쓰고도 더 얻었다",
      subtitle: "일을 나누기 전과 후 (가정)",
      diagram: compare("하루 뒤", "각자의 몫",
        ["가온", "빵 4판·케이크 2"], ["나루", "빵 3판·케이크 0"],
        ["빵 5판", "케이크 2개"], ["케이크 1개", "빵 3판"]),
      takeaway: "**가온**은 빵이 한 판 늘었고 **나루**는 케이크가 한 개 늘었다",
      narration: "처음에 가온은 빵 4판과 케이크 두 개, 나루는 빵 3판뿐이었다. 가온이 빵만 굽고 나루가 케이크를 구운 뒤 서로 바꾼다. 가온에게 남는 빵 5판과 나루에게 남는 케이크 1개에 주목하자.",
      mentions: ["빵 5판", "케이크 1개"],
    },
    {
      label: "비용",
      title: "옮기는 데도 비용이 든다면",
      subtitle: "두 개를 바꾸는 경우 (가정)",
      diagram: compare("가온이 부담", "한 개당 비용",
        ["비용 0판", "상한 2판"], ["비용 0.5판", "상한 1.5판"],
        ["총이득 2판", "2 × (2 − 1)"], ["총이득 1판", "2 × (1.5 − 1)"]),
      takeaway: "가온이 한 개당 **0.5판**을 더 쓰면 총이득이 반으로 준다",
      narration: "처음에는 두 개를 바꾸면 총이득 2판이 생겼다. 한 개당 거래비용이 빵 반 판이면 총이득 1판만 남는다.",
      mentions: ["총이득 2판", "총이득 1판"],
    },
    {
      label: "여럿",
      title: "둘이 흥정하던 자리에 사람이 더 온다",
      subtitle: "거래비용이 없을 때 (가정)",
      diagram: compare("사람 수", "어디서 정할까",
        ["두 사람", "가온과 나루"], ["수천 명", "각자 비용을 앎"],
        ["1판과 2판", "그 사이에서 흥정"], ["시장 가격", "어떻게 정해질까"]),
      takeaway: "**두 사람**이 이득을 보는 범위를 알아도 정확한 비율은 남는다",
      narration: "두 사람은 1판과 2판 사이에서 흥정한다. 서로의 비용을 모르는 수천 명이 거래하면 어떻게 시장 가격 하나가 정해질까?",
      mentions: ["두 사람", "시장 가격"],
    },
  ],
};
