// 장면 1 overview, 장면 2 demand-side, 장면 3 supply-side, 장면 4 adjustment, 장면 5 shift-vs-move, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "가격의 역할", "거래량"], origin: { x: 222, y: 25 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "거래량", role: rule, tone: "base" },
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
  id: "ec-equilibrium",
  tag: "가격과 거래량",
  question: "가격이 왜 7에서 멈출까?",
  scenes: [
    {
      label: "두 줄",
      title: "두 빵집 대신 양쪽에 여섯 명씩 서면",
      subtitle: "한 사람당 한 개 (가정)",
      diagram: compare("가격 7", "작은 시장",
        ["살 사람", "최대 금액 ≥ 7"], ["팔 사람", "비용 ≤ 7"],
        ["수요 4개", "10·9·8·7"], ["공급 4개", "4·5·6·7"]),
      takeaway: "**가격 7**에 양쪽이 네 개씩 사고팔려고 한다",
      narration: "두 빵집이 흥정하던 자리에 여섯 명씩 서 있다. 가격을 7로 부르니 살 사람과 팔 사람이 넷씩이다. 어느 숫자까지 세었을까?",
      mentions: ["살 사람", "팔 사람"],
    },
    {
      label: "수요",
      title: "얼마까지 낼 수 있는지 순서대로 센다",
      subtitle: "최대 금액 10부터 5 (가정)",
      diagram: compare("한 명의 한도", "살 사람 수",
        ["가격 7", "7까지 포함"], ["가격 8", "8까지 포함"],
        ["네 명", "10·9·8·7"], ["세 명", "10·9·8"]),
      takeaway: "**가격 8**이 되면 7까지만 내려는 한 명이 빠진다",
      narration: "가격 7에 살 네 명 중 한 명이 더는 사려 하지 않는다. 가격 8에 살 사람은 세 명이다.",
      mentions: ["네 명", "세 명"],
    },
    {
      label: "공급",
      title: "한 개 더 만들 때 드는 비용을 센다",
      subtitle: "비용 4부터 9 (가정)",
      diagram: compare("한 개의 비용", "팔 사람 수",
        ["가격 6", "6까지 포함"], ["가격 7", "7까지 포함"],
        ["세 명", "4·5·6"], ["네 명", "4·5·6·7"]),
      takeaway: "**가격 7**이 되면 비용이 7인 사람도 팔 수 있다",
      narration: "가격 6에는 비용이 낮은 세 명만 판다. 가격 7에는 한 사람이 더 들어와 네 명이 판다.",
      mentions: ["세 명", "네 명"],
    },
    {
      label: "조정",
      title: "누가 가격을 바꾸고 싶을까",
      subtitle: "사려는 수 − 팔려는 수 (가정)",
      diagram: compare("남는 쪽", "가격의 방향",
        ["가격 5", "6 − 2 = 4"], ["가격 9", "2 − 6 = −4"],
        ["높여 부르기", "못 산 4명"], ["가격 깎기", "못 판 4명"]),
      takeaway: "**못 산 4명**과 못 판 4명은 서로 반대 방향으로 가격을 바꾼다",
      narration: "가격 5에서 사지 못한 사람이 더 부른다. 가격 9에서 팔지 못한 사람은 깎는다. 양쪽 모두 차이가 0인 7을 향한다.",
      mentions: ["가격 5", "가격 9"],
    },
    {
      label: "변화",
      title: "같은 다섯 개를 다른 가격에 거래한다",
      subtitle: "한쪽만 달라질 때 (가정)",
      diagram: compare("처음은 7", "다섯 개씩",
        ["최대 금액", "모두 2씩 상승"], ["생산 비용", "모두 2씩 하락"],
        ["가격 8", "한 칸 위"], ["가격 6", "한 칸 아래"]),
      takeaway: "**다섯 개**라는 거래량만으로는 어느 쪽이 움직였는지 모른다",
      narration: "최대 금액이 오르면 가격 8에, 생산 비용이 내리면 가격 6에 다섯 개가 거래된다. 가격이 움직인 방향을 함께 보자.",
      mentions: ["가격 8", "가격 6"],
    },
    {
      label: "평가",
      title: "거래가 끝나면 누가 얼마나 얻을까",
      subtitle: "처음 시장으로 복귀 (가정)",
      diagram: compare("균형 가격 7", "네 개 거래",
        ["사는 쪽", "10·9·8·7"], ["파는 쪽", "4·5·6·7"],
        ["낸 돈", "모두 7씩"], ["받은 돈", "모두 7씩"]),
      takeaway: "**네 개 거래**가 이뤄져도 거래에서 얻은 몫까지 같지는 않다",
      narration: "사는 쪽은 각자 내려고 했던 돈에서 낸 돈을 뺀다. 파는 쪽은 받은 돈에서 비용을 뺀다. 거래하지 않은 두 명씩은 어떻게 봐야 할까?",
      mentions: ["낸 돈", "받은 돈"],
    },
  ],
};
