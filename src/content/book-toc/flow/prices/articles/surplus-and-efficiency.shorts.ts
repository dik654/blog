// 장면 1 overview, 장면 2 two-surpluses, 장면 3 total-surplus, 장면 4 price-cap, 장면 5 not-fairness, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "가격의 역할", "거래 이득"], origin: { x: 222, y: 99 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "거래 이득", role: rule, tone: "base" },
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
  id: "ec-surplus",
  tag: "거래의 이득",
  question: "가격 7에 얼마가 남을까?",
  scenes: [
    {
      label: "첫 쌍",
      title: "가격 7을 두 번 적어 본다",
      subtitle: "앞 글의 첫 거래 (가정)",
      diagram: compare("한 개 거래", "양쪽의 몫",
        ["사는 쪽", "최대 금액 10"], ["파는 쪽", "비용 4"],
        ["덜 낸 돈", "10 − 7 = 3"], ["더 받은 돈", "7 − 4 = 3"]),
      takeaway: "**사는 쪽**이 덜 낸 돈과 파는 쪽이 더 받은 돈이 각각 3이다",
      narration: "사는 쪽은 최대 10까지 내려고 했다. 파는 쪽은 4가 들었다. 가격이 7이면 양쪽에 3씩 남는다.",
      mentions: ["사는 쪽", "파는 쪽"],
    },
    {
      label: "두 잉여",
      title: "네 건의 이득을 양쪽에서 더한다",
      subtitle: "같은 가격에 네 개 (가정)",
      diagram: compare("가격 7", "네 건 합계",
        ["사는 쪽", "10·9·8·7"], ["파는 쪽", "4·5·6·7"],
        ["소비자잉여", "3 + 2 + 1 + 0"], ["생산자잉여", "3 + 2 + 1 + 0"]),
      takeaway: "**소비자잉여**와 생산자잉여가 6씩이라 합이 12다",
      narration: "사는 쪽은 최대 금액에서 7을 뺀다. 파는 쪽은 7에서 비용을 뺀다. 네 번째 거래는 양쪽에 남는 것이 없다.",
      mentions: ["소비자잉여", "생산자잉여"],
    },
    {
      label: "합계",
      title: "넷째 거래를 넣으면 합이 커질까",
      subtitle: "한 건씩 더할 때 (가정)",
      diagram: compare("한 건의 차이", "누적 잉여",
        ["셋째까지", "6 + 4 + 2"], ["넷째 추가", "7 − 7 = 0"],
        ["세 건", "합계 12"], ["네 건", "합계 12"]),
      takeaway: "**세 건**과 네 건의 합이 똑같이 최대다. 다섯째부터 줄어든다",
      narration: "셋째까지 더하면 12다. 넷째 추가분이 0이라 합이 그대로다. 다음 거래의 이득은 음수이므로 합이 줄어든다.",
      mentions: ["세 건", "네 건"],
    },
    {
      label: "상한",
      title: "가격을 5로 묶으면 두 개만 나온다",
      subtitle: "최대 금액이 큰 순서 (가정)",
      diagram: compare("상한 5", "남는 몫",
        ["사는 쪽", "6에서 9로"], ["파는 쪽", "6에서 1로"],
        ["늘어난 몫", "3"], ["줄어든 몫", "5"]),
      takeaway: "**늘어난 몫**보다 줄어든 몫이 2만큼 더 크다",
      narration: "파는 쪽이 잃은 5 중 사는 쪽이 가져간 몫은 3이다. 나머지 2는 셋째 거래가 무산돼 누구에게도 돌아가지 않는다.",
      mentions: ["늘어난 몫", "줄어든 몫"],
    },
    {
      label: "분배",
      title: "이득을 다르게 나눠도 합은 같다",
      subtitle: "분배만 바꾼 가정",
      diagram: compare("합계 12", "누가 얻을까",
        ["반반씩", "사는 쪽 6"], ["한쪽에 모두", "사는 쪽 12"],
        ["파는 쪽 6", "합계 12"], ["파는 쪽 0", "합계 12"]),
      takeaway: "**합계 12**만으로는 누가 이득을 얻었는지 알 수 없다",
      narration: "반반씩 나눈 경우와 한쪽에 모두 준 경우를 견줘 보자. 양쪽의 몫이 달라져도 합은 같다. 공정했는지는 합으로 판단할 수 없다.",
      mentions: ["반반씩", "한쪽에 모두"],
    },
    {
      label: "두 줄",
      title: "각자의 금액을 한곳에 모아야 할까",
      subtitle: "다시 앞 글의 시장 (가정)",
      diagram: compare("가격 7", "각자의 판단",
        ["살 사람", "자기 한도와 비교"], ["팔 사람", "자기 비용과 비교"],
        ["구매 4명", "10·9·8·7"], ["판매 4명", "4·5·6·7"]),
      takeaway: "다음에는 **살 사람**과 팔 사람이 가격 하나로 결정한 과정을 살핀다",
      narration: "살 사람은 자기 한도를 알고 팔 사람은 자기 비용을 안다. 흩어진 정보를 한곳에 모으지 않고도 거래량이 네 개로 정해진 까닭은 무엇일까?",
      mentions: ["살 사람", "팔 사람"],
    },
  ],
};
