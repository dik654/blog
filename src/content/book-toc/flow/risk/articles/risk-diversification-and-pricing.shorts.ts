// 장면 1 overview, 장면 2 measuring-risk, 장면 3 covariance, 장면 4 systematic-risk, 장면 5 capm, 장면 6 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "손실과 자본", "위험 분산"], origin: { x: 222, y: 25 } },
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
  id: "fn-riskmix",
  tag: "위험 분산",
  question: "위험이 줄면 보상도 줄까?",
  scenes: [
    {
      label: "분산투자",
      title: "위험이 얼마나 줄어들까?",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: compare("두 자산 반씩", "각 변동성 20%", "상관 0", "약 14.1%", "남는 변동", "원인 구분"),
      takeaway: "상관 0에서 약 14.1%로 줄어든 뒤 어떤 위험이 남았는지 살핀다.",
      narration: "두 자산 반씩 담은 조합에서 출발한다. 위험이 줄어든 만큼과 여전히 남은 변동을 구분한다.",
      mentions: ["두 자산 반씩", "약 14.1%"],
    },
    {
      label: "측정",
      title: "어떤 변동을 재는 걸까?",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: compare("세 해 수익률", "평균 0%", "±10%p와 0", "편차 제곱", "분산 0.0067", "약 8.2%p"),
      takeaway: "편차 제곱의 평균을 낸 뒤 제곱근을 구하면 표준편차가 약 8.2%p다.",
      narration: "세 해 수익률이 10%, 0%, −10%라면 평균은 같아도 매년 값이 다르다.",
      mentions: ["세 해 수익률", "약 8.2%p"],
    },
    {
      label: "상관",
      title: "얼마나 함께 움직일까?",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: compare("각 20%", "반씩 보유", "상관 1", "그대로 20%", "상관 −1", "변동성 0"),
      takeaway: "각 20%인 두 자산을 반씩 보유할 때 상관에 따라 합친 변동성이 달라진다.",
      narration: "상관 1이면 편차가 겹치고, 상관 −1이면 같은 크기의 편차가 상쇄된다.",
      mentions: ["각 20%", "반씩 보유"],
    },
    {
      label: "시장 위험",
      title: "남은 위험은 무엇일까?",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: compare("각 30%", "평균 상관 0.3", "종목 20개", "약 17.4%", "더 늘리면", "약 16.4%"),
      takeaway: "평균 상관 0.3이 유지되면 종목을 더 늘려도 시장 공통의 변동이 남는다.",
      narration: "각 30%인 사례에서 표준편차는 평균 공분산의 제곱근에 가까워진다. CAPM은 시장 위험에 보상을 매긴다.",
      mentions: ["평균 상관 0.3", "각 30%"],
    },
    {
      label: "베타",
      title: "요구 수익률은 얼마일까?",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: compare("시장 프리미엄", "5%", "베타 1.2", "보상 6%", "무위험 3%", "합계 9%"),
      takeaway: "베타 1.2라면 무위험 3%에 시장 위험을 감수한 보상 6%를 더한다.",
      narration: "시장 프리미엄에 베타를 곱한다. 이 모형에서 요구 수익률은 9%다.",
      mentions: ["시장 프리미엄", "베타 1.2"],
    },
    {
      label: "위기",
      title: "자산을 그대로 두면?",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: compare("같은 20개", "각 30%", "상관 0.3", "약 17%", "상관 0.8", "약 27%"),
      takeaway: "같은 20개여도 상관 0.8에서는 변동성이 약 27%로 높아진다.",
      narration: "평소 상관으로 계산한 손실 한도만 믿으면 위험을 놓칠 수 있다. 상관이 오르는 상황을 따로 계산한다.",
      mentions: ["같은 20개", "상관 0.8"],
    },
  ],
};
