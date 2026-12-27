// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "조건과 가격", "환헤지"], origin: { x: 222, y: 25 } },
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
  id: "fn-fx",
  tag: "환헤지",
  question: "얼마를 미리 팔까?",
  scenes: [
    {
      label: "수출",
      title: "원화로 얼마가 줄까?",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: compare("100만 달러", "석 달 뒤", "오늘 1,350원", "비교 기준", "나중 1,250원", "1억 원 감소"),
      takeaway: "매출 **100만 달러**가 같아도 환율이 달러당 100원 내리면 원화로 1억 원이 줄어든다.",
      narration: "수출기업이 같은 물건을 같은 달러 가격에 팔아도 결제일에 따라 원화 매출은 달라질 수 있다.",
      mentions: ["100만 달러"],
    },
    {
      label: "원가",
      title: "달러로 낼 돈이 있다면?",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: compare("달러 수입", "100만 달러", "원재료 대금", "20만 달러 지급", "남은 달러", "80만 달러"),
      takeaway: "같은 날 내는 원재료 대금을 빼면 **80만 달러**가 환율에 노출된다.",
      narration: "매출 100만 달러 중 원재료 대금을 주고 나면 원화로 바꿔야 할 돈은 얼마일까?",
      mentions: ["100만 달러", "원재료 대금"],
    },
    {
      label: "가격",
      title: "선도환율은 얼마일까?",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: compare("현물 1,350원", "석 달 단리", "원화 3%", "1.0075배", "달러 5%", "1.0125배"),
      takeaway: "현물 1,350원에 1.0075를 곱해 1.0125로 나누면 **약 1,343원**이다.",
      narration: "원화 3%와 달러 5%는 연이율이다. 반올림 전 환율에 80만 달러를 곱하면 약 10억 7,467만 원이다.",
      mentions: ["현물 1,350원", "원화 3%"],
    },
    {
      label: "취소",
      title: "수출이 줄었다면?",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: compare("원가 별도", "매출만 비교", "선도 매도", "100만 달러", "실제 수출", "60만 달러"),
      takeaway: "**선도 매도**한 금액에 실제 수출대금이 40만 달러 못 미치면 부족한 만큼 새로 사야 한다.",
      narration: "예상 매출을 모두 미리 팔아 놓고 주문이 줄면 달러를 새로 사야 할 수도 있다.",
      mentions: ["선도 매도", "실제 수출"],
    },
    {
      label: "날짜",
      title: "같은 달러가 맞을까?",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: compare("달러 매출", "결제일", "입금", "6월 17일", "선물 만기", "6월 말"),
      takeaway: "**6월 17일**에 입금돼도 선물 만기가 6월 말이면 그사이의 환율 위험은 남는다.",
      narration: "매출 대금이 들어오는 날과 계약 만기가 다르면 그사이 환율은 다시 움직인다.",
      mentions: ["6월 17일", "선물 만기"],
    },
    {
      label: "비용",
      title: "가격 차이를 어떻게 나눌까?",
      subtitle: "4.1 · 환헤지",
      diagram: compare("외환스왑", "비용 비교", "두 통화 금리", "선도포인트", "실제 조달비용", "베이시스 반영"),
      takeaway: "두 통화 금리로 **선도포인트**를 구한 뒤 실제 조달비용이 얼마나 다른지 살핀다.",
      narration: "달러를 현금시장에서 직접 빌리는 비용과 스왑을 거쳐 빌리는 비용을 비교한다.",
      mentions: ["두 통화 금리", "실제 조달비용"],
    },
    {
      label: "조정",
      title: "주문이 바뀌었다면?",
      subtitle: "4.1 · 환헤지",
      diagram: compare("순노출", "확정 여부", "확정 매출", "헤지 금액 계산", "예상 주문", "취소 때 조정"),
      takeaway: "확정 매출과 **예상 주문**을 구분해 헤지 수량과 만기를 다시 맞춘다.",
      narration: "실제 위험을 줄였어도 지정과 문서화, 효과성 요건에 따라 회계상 손익 시점이 다를 수 있다.",
      mentions: ["확정 매출", "예상 주문"],
    },
    {
      label: "보유",
      title: "이자는 어느 쪽에 붙을까?",
      subtitle: "4.1 · 환헤지",
      diagram: compare("달러 매수", "석 달 보유", "달러", "이자 수취", "원화", "이자 포기"),
      takeaway: "**달러 매수**로 얻는 이자와 원화를 썼기 때문에 포기한 이자를 같은 기간으로 비교한다.",
      narration: "지금 현금을 들고 있는 동안 두 통화에서 각각 얼마의 이자를 얻거나 포기할까?",
      mentions: ["달러 매수", "달러"],
    },
    {
      label: "조달",
      title: "두 금리는 왜 다를까?",
      subtitle: "4.1 · 환헤지",
      diagram: compare("달러 조달", "BIS 자료", "직접 차입", "현금시장 금리", "스왑 이용", "암묵 금리"),
      takeaway: "**직접 차입**과 스왑 이용의 비용 차이는 기관의 환헤지 수요나 딜러의 자금 제약에 따라 움직인다.",
      narration: "두 통화의 금리 차이만으로는 실제 외환스왑의 비용을 모두 설명하기 어렵다.",
      mentions: ["직접 차입", "스왑 이용"],
    },
    {
      label: "선택",
      title: "환율이 오르면?",
      subtitle: "4.1 · 환헤지",
      diagram: compare("달러 매도", "원화 수입", "선도", "약정 가격", "옵션 매수", "프리미엄 부담"),
      takeaway: "**선도**는 환율 상승의 이익도 포기한다. 옵션 매수자는 프리미엄을 내고 선택권을 얻는다.",
      narration: "거래 취소 때 생길 부족분과 담보, 상대방 위험에 대비할 현금도 필요하다.",
      mentions: ["옵션 매수", "선도"],
    },
  ],
};
