// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "위험과 주문", "지수선물"], origin: { x: 66, y: 99 } },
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
  id: "fn-krx",
  tag: "지수선물",
  question: "2포인트가 왜 50만 원일까?",
  scenes: [
    {
      label: "손익",
      title: "한 계약을 사면 어떻게 될까?",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: compare("매수가 330", "정산가 328", "가격 변화", "−2포인트", "승수 25만 원", "−50만 원"),
      takeaway: "**−2포인트**에 계약승수 25만 원을 곱하면 하루 손실은 50만 원이다.",
      narration: "330에 매수한 코스피 지수선물에서 하루 손실 50만 원이 어떻게 나오는지 계산한다.",
      mentions: ["승수 25만 원", "−2포인트"],
    },
    {
      label: "계약",
      title: "명세에서 무엇을 찾을까?",
      subtitle: "1.3 · 지수선물",
      diagram: compare("지수선물", "계약명세", "주문 전", "호가단위", "만기 전", "최종결제 방식"),
      takeaway: "**계약명세**에는 호가단위와 계약승수, 만기와 결제 방식이 있다.",
      narration: "거래소가 어떤 주문부터 체결하고 청산 과정에서 어떤 금액을 주고받는지 살핀다.",
      mentions: ["계약명세", "호가단위"],
    },
    {
      label: "잔액",
      title: "계좌에는 얼마가 남을까?",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: compare("계좌 300만 원", "하루 손익", "손실 50만 원", "잔액 250만 원", "유지증거금", "추가 납부 확인"),
      takeaway: "다른 입출금이 없다면 **잔액 250만 원**이 유지증거금보다 적은지 확인한다.",
      narration: "가격 차이에 계약승수와 계약 수를 곱해 하루 손익을 원으로 환산한다.",
      mentions: ["잔액 250만 원", "하루 손익"],
    },
    {
      label: "순서",
      title: "어느 주문을 먼저 체결할까?",
      subtitle: "1.3 · 지수선물",
      diagram: compare("맞은편 주문", "우선순위", "다른 가격", "유리한 가격", "같은 가격", "먼저 온 주문"),
      takeaway: "**같은 가격**에서는 먼저 들어온 주문이 우선한다.",
      narration: "거래소에 보낸 주문이 계좌에 반영되는 과정을 살핀다.",
      mentions: ["같은 가격"],
    },
    {
      label: "미체결",
      title: "3계약 중 2계약만 있다면?",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: compare("매수 3계약", "매도 2계약", "IOC", "남은 1 취소", "FOK", "전량 취소"),
      takeaway: "**IOC**는 체결한 두 계약이 남고 FOK는 한 계약도 체결되지 않는다.",
      narration: "미체결 수량과 이미 체결된 계약에는 서로 다른 규칙이 적용된다.",
      mentions: ["IOC", "FOK"],
    },
    {
      label: "정산",
      title: "언제 현금이 오갈까?",
      subtitle: "1.3 · 지수선물",
      diagram: compare("보유 계약", "일일정산", "장 마감", "당일 손익", "만기 보유", "최종결제"),
      takeaway: "**일일정산**으로 매일 계좌에 손익을 반영한다. 만기 보유분은 따로 최종결제한다.",
      narration: "가격과 수량을 정하는 단계부터 하루 손익이 현금으로 바뀌기까지 세 규칙을 연결한다.",
      mentions: ["만기 보유", "일일정산"],
    },
    {
      label: "기록",
      title: "손실 50만 원은 어디에 남을까?",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: compare("330 체결", "거래 식별자", "328 정산", "50만 원 차감", "계좌 점검", "증거금 부족"),
      takeaway: "**거래 식별자**로 체결과 정산 내역을 연결해 부족한 증거금이 있는지 확인한다.",
      narration: "체결번호와 시각, 정산가격과 입출금 내역을 대조한다.",
      mentions: ["거래 식별자"],
    },
    {
      label: "호가",
      title: "한 칸은 몇 원일까?",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: compare("호가 0.05", "1만2,500원", "2포인트 하락", "40칸 하락", "1계약 매수", "50만 원 손실"),
      takeaway: "**40칸 하락**에 한 칸의 가치 1만2,500원을 곱해 손실을 구한다.",
      narration: "교육용 예시의 가격 차이를 실제 호가단위로 다시 계산한다.",
      mentions: ["1만2,500원", "40칸 하락"],
    },
    {
      label: "종료",
      title: "남은 계약은 어떻게 끝날까?",
      subtitle: "1.3 · 지수선물",
      diagram: compare("미결제약정", "만기 전후", "반대거래", "상계", "최종결제", "현금·실물"),
      takeaway: "**미결제약정**을 반대거래로 없애거나 만기까지 남은 수량을 최종결제한다.",
      narration: "한국거래소(KRX)가 설명하는 주문조건과 체결 후 결제 방식을 구분한다.",
      mentions: ["미결제약정", "반대거래"],
    },
    {
      label: "위험",
      title: "손실 한도가 정해질까?",
      subtitle: "1.3 · 지수선물",
      diagram: compare("시장가 매수", "체결 가격", "얇은 호가", "분할 체결", "다음 날 급변", "추가 손실"),
      takeaway: "**시장가 매수**에는 원하는 체결 가격도 최대손실도 보장되지 않는다.",
      narration: "시장가로 주문해도 원하는 가격에 체결된다는 보장은 없다.",
      mentions: ["시장가 매수", "체결 가격"],
    },
  ],
};
