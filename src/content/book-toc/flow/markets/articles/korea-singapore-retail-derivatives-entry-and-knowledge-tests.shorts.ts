// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "주문과 예치금", "주문 자격"], origin: { x: 222, y: 25 } },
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
  id: "fn-car",
  tag: "주문 자격",
  question: "첫 주문 전에 무엇을 확인할까?",
  scenes: [
    {
      label: "첫 주문",
      title: "같은 개인이 주문한다면?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("첫 선물 주문", "시장 확인", "한국 사례", "교육과 예탁금", "싱가포르 사례", "지식과 경험"),
      takeaway: "**첫 선물 주문**에 필요한 교육과 경험은 시장과 상품에 따라 달라진다.",
      narration: "같은 투자자가 파생상품을 처음 주문해도 국가와 상품에 따라 심사 조건은 다르다.",
      mentions: ["첫 선물 주문"],
    },
    {
      label: "고객",
      title: "누가 무엇을 주문할까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("고객 유형", "적용 규칙", "상품 이해", "경험과 평가", "주문 범위", "예탁금 확인"),
      takeaway: "**주문 범위**를 확인하고 상품을 권유받았다면 적합성도 따로 판단한다.",
      narration: "계좌를 여는 과정에서 금융회사는 서로 다른 판단을 내린다.",
      mentions: ["주문 범위"],
    },
    {
      label: "교육",
      title: "숫자의 단위가 같을까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("한국 사전교육", "1시간 이상", "모의거래", "3시간 이상", "싱가포르 CAR", "3년간 6회"),
      takeaway: "**싱가포르 CAR**에서 상장 복잡상품 거래 경험을 입증하는 한 가지 기준은 최근 3년간 6회 이상이다.",
      narration: "교육 시간과 거래 횟수는 서로 다른 요건을 확인하는 기준이다.",
      mentions: ["싱가포르 CAR", "3년간 6회"],
    },
    {
      label: "예탁금",
      title: "700만 원이면 충분할까?",
      subtitle: "1.1 · 주문 자격 (가정)",
      diagram: compare("교육과 모의거래", "이수", "예탁금 700만 원", "기준 미달", "1,000만 원", "첫 단계 충족"),
      takeaway: "**예탁금 700만 원**으로는 이 사례의 첫 단계 요건을 충족하지 못한다.",
      narration: "한국 사례는 단계별로 주문할 수 있는 상품을, 싱가포르 사례는 상품에 관한 지식과 경험을 따진다.",
      mentions: ["예탁금 700만 원"],
    },
    {
      label: "해외",
      title: "국내 경험을 그대로 쓸까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("해외 계좌", "법인 확인", "계약 법인", "등록 여부", "분쟁 처리", "담당 기관"),
      takeaway: "**해외 계좌**를 열 때 앱의 표시 언어만으로 등록 여부와 고객 자산 보관지를 알 수 없다.",
      narration: "한국에서 허용된 주문이라도 해외에서는 현지의 규칙을 확인해야 한다.",
      mentions: ["해외 계좌", "등록 여부"],
    },
    {
      label: "적합성",
      title: "상품을 이해하면 충분할까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("위험한 계약", "손실 구조", "지식 심사", "이해 여부", "적합성 판단", "목적과 재산"),
      takeaway: "**적합성 판단**에서는 손실이 생활비에 미칠 영향도 따져 본다.",
      narration: "거래할 수 있는 상품이 고객의 투자 목적에도 맞는지는 따로 살핀다.",
      mentions: ["적합성 판단"],
    },
    {
      label: "기록",
      title: "주문 전에 어떤 기록을 볼까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("거래 계좌", "계약 상대", "계좌 조건", "고객과 상품", "손실 설명", "추가증거금"),
      takeaway: "**손실 설명**과 고객 자금 보관, 주문 취소와 민원 절차도 기록해 둔다.",
      narration: "첫 주문에 필요한 조건과 문제가 생겼을 때 찾아볼 기록을 구분한다.",
      mentions: ["손실 설명"],
    },
    {
      label: "요건",
      title: "전체 옵션을 거래하려면?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("1단계 요건", "옵션 매수", "미결제약정", "10거래일 이상", "2단계 예탁금", "2,000만 원"),
      takeaway: "**2단계 예탁금**과 미결제약정 보유 경험이 있어야 전체 선물과 옵션으로 범위가 넓어진다.",
      narration: "거래소 안내에서 어떤 투자자와 상품에 적용하는 기준인지 확인한다.",
      mentions: ["2단계 예탁금", "미결제약정"],
    },
    {
      label: "기간",
      title: "언제 다시 심사할까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("싱가포르", "상장 여부", "상장 CAR", "3년간 1회 이하", "비상장 CKA", "1년간 유효"),
      takeaway: "**상장 CAR**은 해당 거래가 3년간 한 번 이하이면 3년 뒤 재심사가 필요하다.",
      narration: "싱가포르는 상품을 이해할 지식이나 경험이 있는지 여러 방법으로 확인한다.",
      mentions: ["상장 CAR", "싱가포르"],
    },
    {
      label: "한계",
      title: "무엇을 보장하지 않을까?",
      subtitle: "1.1 · 주문 자격",
      diagram: compare("주문 자격", "기준 충족", "교육 이수", "손실 가능", "기본예탁금", "최대 손실 별도"),
      takeaway: "**기본예탁금**이 최대 손실을 제한하거나 원금을 지켜 주지는 않는다.",
      narration: "주문 자격을 갖춰도 가격 변동과 유동성 부족, 중개업체에 따른 위험은 남는다.",
      mentions: ["주문 자격", "기본예탁금"],
    },
  ],
};
