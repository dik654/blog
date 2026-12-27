// 장면 1 overview, 장면 2 cashflow-to-price, 장면 3 ytm, 장면 4 duration, 장면 5 yield-curve, 장면 6 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "채권과 주식", "채권 가격"], origin: { x: 222, y: 25 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-bond",
  tag: "채권 가격",
  question: "금리가 오르면 채권값은?",
  scenes: [
    {
      label: "약속",
      title: "세 해에 걸쳐 약속한 돈을 펼친다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: compare("액면 100만 원", "연 3% 이자", "1년과 2년 뒤", "각 3만 원", "3년 뒤", "103만 원"),
      takeaway: "해마다 이자를 받고 **3년 뒤**에는 원금도 함께 받는다.",
      narration: "액면 100만 원의 3년 만기 채권이다. 연 3% 이자를 한 해에 한 번 받고 약속한 돈은 전부 들어온다고 가정한다.",
      mentions: ["액면 100만 원", "연 3% 이자"],
    },
    {
      label: "할인",
      title: "같은 세 금액을 다른 할인율로 더한다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: compare("3·3·103만 원", "오늘의 값", "할인율 3%", "100만 원", "할인율 5%", "약 94만 6천 원"),
      takeaway: "**할인율 5%**에서는 세 금액의 오늘 값이 합계 약 94만 6천 원이다.",
      narration: "모든 기간에 같은 할인율을 쓴다. 각 해의 금액을 할인해 더하고 마지막에 천 원 단위로 반올림했다.",
      mentions: ["약 94만 6천 원", "할인율 5%"],
    },
    {
      label: "역산",
      title: "시장에서 관측한 가격으로 금리를 찾는다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: compare("같은 채권", "시장 가격", "100만 원", "만기수익률 3%", "약 94만 6천 원", "약 5%"),
      takeaway: "**시장 가격**이 낮아지면 만기수익률은 높아진다.",
      narration: "약 94만 6천 원이 나오는 할인율은 약 5%다. 중간에 받은 이자를 어떤 금리로 굴리는지에 따라 실현 수익률은 달라질 수 있다.",
      mentions: ["약 94만 6천 원", "시장 가격"],
    },
    {
      label: "시점",
      title: "같은 만기라도 이자를 먼저 받는다면",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: compare("만기 10년", "듀레이션", "표면금리 8%", "10년보다 짧음", "무이표채", "10년"),
      takeaway: "**무이표채**는 모든 돈을 만기에 받아 듀레이션도 10년이다.",
      narration: "먼저 받은 이자의 현재가치가 커지면 평균 수령 시점이 당겨진다. 금리 변화에 대한 가격 민감도도 달라진다.",
      mentions: ["듀레이션", "무이표채"],
    },
    {
      label: "곡선",
      title: "시점마다 맞는 금리를 찾는다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: compare("현금흐름", "순수 할인율", "3년 뒤", "3년 금리", "10년 뒤", "10년 금리"),
      takeaway: "여러 시점의 돈을 정확히 할인하려면 만기별 **순수 할인율**이 필요하다.",
      narration: "3년 뒤와 10년 뒤에 받을 돈은 각각 그 시점의 무이표채 금리로 할인한다. 관측된 수익률 곡선은 예상과 기간 프리미엄을 함께 반영한다.",
      mentions: ["순수 할인율", "10년 뒤"],
    },
    {
      label: "주식",
      title: "미리 약속한 금액이 없는 경우",
      subtitle: "3.1 · 채권 가격",
      diagram: compare("청구권", "받을 돈", "채권", "이자와 원금", "주식", "채권자 몫 뺀 잔액"),
      takeaway: "**주식**을 할인하려면 먼저 받을 돈부터 추정해야 한다.",
      narration: "채권도 발행자가 갚지 못할 위험은 따로 살펴야 한다. 주식에는 표면금리도 만기도 없으니 무엇을 할인할까?",
      mentions: ["받을 돈", "채권"],
    },
  ],
};
