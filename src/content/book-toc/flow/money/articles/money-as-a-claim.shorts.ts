// 장면 1 overview, 장면 2 exchange-problem, 장면 3 three-functions, 장면 4 credit-money, 장면 5 money-aggregates, 장면 6 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "돈과 시간", "예금과 빚"], origin: { x: 222, y: 25 } },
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
  id: "fn-claim",
  tag: "예금과 빚",
  question: "통장 잔액은 누구의 빚일까?",
  scenes: [
    {
      label: "통장",
      title: "같은 돈을 두 장부에 적는다",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: compare("통장 100만 원", "누가 갚을까", "예금자", "받을 돈", "은행", "갚을 돈"),
      takeaway: "예금자는 **은행**에 100만 원을 청구할 수 있다.",
      narration: "예금자에게 받을 돈이 생기면 은행에는 같은 금액을 내줄 의무가 생긴다.",
      mentions: ["받을 돈", "예금자"],
    },
    {
      label: "신발",
      title: "신발 주인이 쌀을 원하지 않는다면",
      subtitle: "1.1 · 예금과 빚",
      diagram: compare("쌀로 신발 사기", "받아 줄 물건", "직접 교환", "짝을 못 찾음", "소금을 거치면", "두 번에 교환"),
      takeaway: "신발 주인이 **소금**을 받는다면 두 거래가 이어진다.",
      narration: "쌀을 가진 사람이 신발을 원해도 상대가 쌀을 원하지 않으면 직접 교환은 막힌다. 둘 다 받아 줄 물건을 중간에 둔다.",
      mentions: ["받아 줄 물건", "직접 교환"],
    },
    {
      label: "점심값",
      title: "식당은 점심값을 받아 어디에 쓸까?",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: compare("점심값 1만 원", "돈의 역할", "메뉴판", "원으로 표시", "식재료 구매", "받은 돈을 건넴"),
      takeaway: "같은 **1만 원**이 값을 적는 단위이자 교환 매개가 된다.",
      narration: "메뉴판에는 원으로 적고 식당은 받은 돈을 재료상에게 건넨다. 나중에 쓰려고 남긴다면 구매력을 저장하는 일도 맡는다.",
      mentions: ["메뉴판"],
    },
    {
      label: "발행자",
      title: "지갑과 통장에 든 같은 액수",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: compare("각각 1억 원", "갚을 주체", "예금", "예금한 은행", "현금", "중앙은행"),
      takeaway: "같은 **1억 원**이라도 발행자가 달라 위험이 달라진다.",
      narration: "예금은 해당 은행의 빚이다. 현금은 중앙은행의 채무이고 현금으로 살 수 있는 양도 달라질 수 있다.",
      mentions: ["중앙은행", "예금"],
    },
    {
      label: "통화량",
      title: "예금을 얼마나 빨리 꺼내 쓸까?",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: compare("현금과 예금", "유동성", "바로 인출", "M1에 포함", "2년 미만 정기", "M2에 포함"),
      takeaway: "발행 기관끼리 주고받은 잔액은 빼고 **유동성**을 따진다.",
      narration: "현금과 즉시 쓸 수 있는 예금을 합치면 M1이다. 2년 미만 정기예적금까지 더하면 M2가 된다.",
      mentions: ["2년 미만 정기", "유동성"],
    },
    {
      label: "카드",
      title: "카드를 내밀면 어떤 돈을 쓸까?",
      subtitle: "1.1 · 예금과 빚",
      diagram: compare("카드 결제", "돈의 출처", "직불카드", "계좌의 예금", "신용카드", "나중에 갚을 돈"),
      takeaway: "**카드**는 결제 수단이다. 대금으로 쓰는 돈과 구분한다.",
      narration: "직불카드는 계좌의 예금을 쓰고 신용카드는 먼저 쓴 돈을 나중에 갚는다. 오늘의 1원과 1년 뒤 1원은 같은 값일까?",
      mentions: ["계좌의 예금", "직불카드"],
    },
  ],
};
