// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "담보와 심사", "상품 심사"], origin: { x: 66, y: 173 } },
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
  id: "fn-prod",
  tag: "상품 심사",
  question: "이익 8이라면 손실은 얼마일까?",
  scenes: [
    {
      label: "손익",
      title: "만기에 얼마를 받을까?",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: compare("투자액 100", "만기 지수", "80 이상", "지급 108", "지수 60", "지급 60"),
      takeaway: "**투자액 100**이 같아도 만기 지수에 따라 받는 금액은 달라진다.",
      narration: "원금 100을 넣는 구조화 상품을 설계한다고 하자.",
      mentions: ["투자액 100", "만기 지수"],
    },
    {
      label: "담당자",
      title: "누가 판매 조건을 정할까?",
      subtitle: "5.4 · 상품 심사",
      diagram: compare("상품 심사", "손실 가능성", "제조자", "목표 고객", "판매자", "판매 경로"),
      takeaway: "**제조자**가 정한 고객 범위에 판매자가 실제 고객 정보를 대조한다.",
      narration: "상품을 만든 회사와 판매하는 회사는 출시한 뒤에도 판매 자료를 나눠 검토한다.",
      mentions: ["제조자", "판매자"],
    },
    {
      label: "비대칭",
      title: "이익과 손실은 몇 배 차이일까?",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: compare("원금 100", "지급액 비교", "108 수령", "이익 8", "60 수령", "손실 40"),
      takeaway: "**손실 40**은 이익 8의 다섯 배다. 나머지 구간의 지급액은 주어지지 않았다.",
      narration: "만기에 받는 금액에서 원금을 빼면 두 경우의 손익을 비교할 수 있다.",
      mentions: ["손실 40", "이익 8"],
    },
    {
      label: "점검",
      title: "어떤 기록을 다시 볼까?",
      subtitle: "5.4 · 상품 심사",
      diagram: compare("최초 승인", "시장 가정", "출시 전", "손실 시험", "출시 뒤", "민원과 손실"),
      takeaway: "**출시 뒤** 판매 자료를 최초 승인 때 세운 가정과 비교한다.",
      narration: "처음 설계한 조건과 판매 후 자료를 대조해 무엇을 바꿀지 정한다.",
      mentions: ["최초 승인", "출시 뒤"],
    },
    {
      label: "적합성",
      title: "고객이 이해하면 충분할까?",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: compare("손실 40", "감당 여부", "상품 심사", "비용과 구조", "개별 판단", "고객 적합성"),
      takeaway: "한 사람이 **손실 40**을 감당해도 상품의 설계와 비용이 적절한지 살핀다.",
      narration: "고객 한 사람에게 적합하더라도 상품 설계 자체에 문제가 있을 수 있다.",
      mentions: ["손실 40"],
    },
    {
      label: "시장",
      title: "어떤 고객에게 맞지 않을까?",
      subtitle: "5.4 · 상품 심사",
      diagram: compare("판매 대상", "지급 조건", "목표시장", "필요에 맞음", "반대시장", "손실 감당 불가"),
      takeaway: "원금 손실을 감당할 수 없는 고객은 이 예에서 **반대시장**에 속한다.",
      narration: "상품이 맞는 고객과 맞지 않는 고객을 가려내고 실제로 누구에게 팔렸는지 살핀다.",
      mentions: ["반대시장"],
    },
    {
      label: "민원",
      title: "민원이 예상보다 늘었을까?",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: compare("고객 200명", "민원 비교", "예상 2명", "실제 8명", "6명 초과", "원인 조사"),
      takeaway: "**실제 8명**이 같은 조건을 잘못 이해했다면 설명 자료와 판매 경로를 점검한다.",
      narration: "출시 전에 예상한 민원과 실제 접수된 민원을 비교해 본다.",
      mentions: ["실제 8명"],
    },
    {
      label: "영국",
      title: "언제 다시 심사할까?",
      subtitle: "5.4 · 상품 심사",
      diagram: compare("FCA 규칙", "상품 위험", "출시 전", "사전 승인", "중요한 변화", "재검토"),
      takeaway: "영국의 **FCA 규칙**은 중요한 변화 뒤 목표시장과 판매 방식도 검토하게 한다.",
      narration: "영국 금융행위감독청(FCA)이 제조자에게 요구하는 절차를 확인한다.",
      mentions: ["FCA 규칙", "중요한 변화"],
    },
    {
      label: "공유",
      title: "정보는 어느 쪽으로 흐를까?",
      subtitle: "5.4 · 상품 심사",
      diagram: compare("판매 결과", "양쪽 공유", "제조자", "설계 정보", "판매자", "고객 정보"),
      takeaway: "**판매 결과**를 공유해 설계 가정과 실제 고객의 차이를 찾는다.",
      narration: "제조자의 설계 자료와 판매자가 파악한 개별 고객 정보를 대조한다.",
      mentions: ["판매 결과", "고객 정보"],
    },
    {
      label: "해석",
      title: "민원 8건이면 결함일까?",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: compare("민원 8건", "과거와 비교", "판매량 증가", "고객 유형", "시장 급변", "손실 원인"),
      takeaway: "**민원 8건**만으로 상품 결함을 단정하기 어렵다.",
      narration: "민원이 늘어난 이유를 알아야 어떤 조치를 취할지 정할 수 있다.",
      mentions: ["민원 8건"],
    },
  ],
};
