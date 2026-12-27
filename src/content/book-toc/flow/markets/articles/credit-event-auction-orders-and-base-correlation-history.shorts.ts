// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "손익 추적", "신용 경매"], origin: { x: 222, y: 99 } },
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
  id: "fn-auc",
  tag: "신용 경매",
  question: "왜 91.5에서 멈췄을까?",
  scenes: [
    {
      label: "공개 경매",
      title: "팔 물량은 얼마나 남았을까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("DISH DBS", "딜러 7곳", "매도 잔량", "1억 200만", "최종가격", "91.5"),
      takeaway: "딜러 7곳이 참여한 경매에서 1억 200만 달러의 매도 요청이 남았다.",
      narration: "2026년에 열린 신용사건 경매의 실제 주문과 가상의 신용부도스왑(CDS) 계약을 살펴보자.",
      mentions: ["1억 200만", "딜러 7곳"],
    },
    {
      label: "순서",
      title: "매도 잔량을 어떻게 채울까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("신용사건", "채무 확인", "실물 요청", "상계 후 잔량", "가격순 주문", "최종가격"),
      takeaway: "실물 요청을 먼저 상계하고 남은 수량을 가격순 주문으로 채운다.",
      narration: "어떤 채무를 얼마만큼 주고받아야 하는지 정한 다음 결제 가격을 구한다.",
      mentions: ["가격순 주문", "실물 요청"],
    },
    {
      label: "실제 주문",
      title: "91.5에서 얼마를 채울까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("백만 달러", "목표 102", "91.625 이상", "누계 60", "91.5에서", "나머지 42"),
      takeaway: "목표 102에서 누계 60을 빼면 백만 달러 단위로 42가 남는다.",
      narration: "공개 원장에 적힌 매수 주문을 제시한 가격이 높은 순서대로 더해 보자.",
      mentions: ["목표 102", "백만 달러"],
    },
    {
      label: "공개 가격",
      title: "마지막 가격은 어떻게 정할까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("매도 잔량", "매수 호가 순", "마지막 체결", "91.5", "가격 제한", "최종가 확인"),
      takeaway: "이 경매에서는 가격 제한을 확인한 뒤에도 최종가격은 91.5다.",
      narration: "매도하려는 물량을 모두 채우는 가격을 찾으면 계약상 지급액을 계산할 수 있다.",
      mentions: ["가격 제한", "91.5"],
    },
    {
      label: "실제 결제",
      title: "한 회사의 값으로 충분할까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("한 기업", "가격 91.5", "개별 CDS", "결제 기준", "여러 기업", "트랜치 호가"),
      takeaway: "여러 기업의 공동부도 위험은 한 기업의 결제 기준과 구분한다.",
      narration: "개별 회사의 회수 가격과 신용지수 손실 구간의 가격은 어떤 정보를 담고 있을까?",
      mentions: ["결제 기준", "여러 기업"],
    },
    {
      label: "구분",
      title: "무엇을 날짜별로 기록할까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("상관 이력", "상관의 변화", "계약 결제", "경매 가격", "모형 보정", "끝점별 상관"),
      takeaway: "경매 가격과 끝점별 상관은 서로 다른 정보다.",
      narration: "경매와 신용지수의 가격을 읽을 때 필요한 용어를 구분한다.",
      mentions: ["끝점별 상관", "경매 가격"],
    },
    {
      label: "지급",
      title: "명목 1천만 달러라면?",
      subtitle: "5.2 · 신용 경매 (가정)",
      diagram: compare("최종가 91.5", "지급률 8.5%", "명목원금", "1천만 달러", "단순 지급액", "85만 달러"),
      takeaway: "가정한 명목원금에 지급률 8.5%를 곱하면 85만 달러다.",
      narration: "경매 결과를 계약 명목원금에 적용한 뒤 위험을 분석할 때 따로 기록할 값까지 확인한다.",
      mentions: ["지급률 8.5%", "85만 달러"],
    },
    {
      label: "공개 자료",
      title: "공개 주문과 일치할까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("초기 중간값", "91.125", "매도 잔량", "1억 200만", "부분 체결", "91.5"),
      takeaway: "공개 주문에서 부분 체결까지 합산해 경매 결과를 검산한다.",
      narration: "2026년 경매의 공개 자료와 지급액 계산에 가정한 명목원금을 구분한다.",
      mentions: ["부분 체결"],
    },
    {
      label: "역사",
      title: "상관 곡선은 어떻게 바뀌었나?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("CDX", "끝점별 상관", "2005년", "비교 기준", "2008년", "곡선 상승"),
      takeaway: "CDX의 과거 곡선은 당시 시장가격을 맞춘 기록이다.",
      narration: "특정 사건의 최종가격과 여러 시점의 모형 입력값을 각각 어디에서 확인할까?",
      mentions: ["CDX"],
    },
    {
      label: "한계",
      title: "다음 부도에도 쓸 수 있을까?",
      subtitle: "5.2 · 신용 경매",
      diagram: compare("경매 가격", "특정 사건", "소수 주문", "가격 제한 영향", "상관 곡선", "모형에 의존"),
      takeaway: "경매 가격은 다른 기업의 회수율을 보장하지 않는다.",
      narration: "실제 경매 가격과 모형으로 역산한 상관에 각각 어떤 한계가 있는지 살핀다.",
      mentions: ["경매 가격"],
    },
  ],
};
