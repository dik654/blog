// 장면 1 overview, 장면 2 why-regulate, 장면 3 loss-absorption, 장면 4 rwa, 장면 5 liquidity, 장면 6 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "손실과 자본", "손실 흡수"], origin: { x: 222, y: 99 } },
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
  id: "fn-bankcap",
  tag: "손실 흡수",
  question: "은행은 왜 자본을 쌓을까?",
  scenes: [
    {
      label: "전염",
      title: "손실이 어디로 번질까?",
      subtitle: "7.2 · 손실 흡수",
      diagram: compare("은행 A", "대금 미지급", "은행 B", "수금 차질", "공통 보유 자산", "급매로 하락"),
      takeaway: "은행 A의 손실이 미결제 대금과 자산 가격을 통해 다른 은행으로 번질 수 있다.",
      narration: "은행 B는 대금을 받지 못할 수 있다. 공통 보유 자산이 있다면 급매로 인한 평가손실도 생긴다.",
      mentions: ["공통 보유 자산", "은행 A"],
    },
    {
      label: "외부효과",
      title: "누가 비용을 치를까?",
      subtitle: "7.2 · 손실 흡수",
      diagram: compare("은행의 선택", "대출 확대", "미결제 대금", "상대방 손실", "예금자 불안", "다른 은행 인출"),
      takeaway: "다른 은행 인출까지 번지면 결정에 참여하지 않은 쪽도 비용을 치른다.",
      narration: "미결제 대금과 급매 외에 예금자 불안으로 인출이 번지는 경로도 있다.",
      mentions: ["다른 은행 인출", "미결제 대금"],
    },
    {
      label: "자본",
      title: "얼마까지 버틸까?",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: compare("자산 100", "부채 92", "자본 8", "손실 5", "남은 자본", "3"),
      takeaway: "자본 8에서 손실 5를 뺀다. 남은 자본은 3이다.",
      narration: "부채 92가 그대로인 예다. 손실이 자본을 넘으면 부채를 갚을 자산이 부족해진다.",
      mentions: ["부채 92", "남은 자본"],
    },
    {
      label: "위험 가중",
      title: "자본이 같아도 달라질까?",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: compare("자본 8", "총자산 100", "위험가중 50", "비율 16%", "위험가중 100", "비율 8%"),
      takeaway: "자본 8이 같아도 위험가중자산이 두 배면 비율은 절반이다.",
      narration: "국채와 대출을 반씩 담은 경우와 전부 대출인 경우를 비교한다. 위험 가중치는 예시다.",
      mentions: ["자본 8"],
    },
    {
      label: "유동성",
      title: "오늘 지급할 수 있을까?",
      subtitle: "7.2 · 손실 흡수",
      diagram: compare("대출 회수", "다음 달", "예금 인출", "오늘", "현금 부족", "급매 위험"),
      takeaway: "예금 인출이 대출 회수보다 앞서면 자본이 충분해도 지급이 막힐 수 있다.",
      narration: "급매 위험을 줄이려면 손실을 견딜 자본과 당장 지급할 자산을 따로 확인해야 한다.",
      mentions: ["대출 회수", "예금 인출"],
    },
    {
      label: "불황",
      title: "대출이 왜 위축될까?",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: compare("자본 8", "위험가중 100", "자본 7", "위험가중 110", "비율 6.4%", "대출 축소 압력"),
      takeaway: "비율 6.4%는 가정한 기준 8%를 밑돈다. 완충자본은 대출 축소 압력을 덜 수 있다.",
      narration: "자본 7을 위험가중자산 110으로 나눈 예다. 비율을 맞추려 은행들이 대출을 줄이면 경기가 더 나빠질 수 있다.",
      mentions: ["대출 축소 압력", "비율 6.4%"],
    },
  ],
};
