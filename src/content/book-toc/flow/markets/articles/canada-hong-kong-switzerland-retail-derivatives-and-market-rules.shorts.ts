// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "위험과 주문", "손실 한도"], origin: { x: 222, y: 99 } },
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
  id: "fn-law",
  tag: "손실 한도",
  question: "손실 12가 한도 10을 넘으면?",
  scenes: [
    {
      label: "노출",
      title: "예치금이 얼마나 줄어들까?",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: compare("예치금 20", "5배 노출", "시장 노출", "100", "12% 하락", "손실 12"),
      takeaway: "**예치금 20**으로 100에 노출되면 단순 손실 12가 한도 10을 넘는다.",
      narration: "손실을 10까지 감당할 수 있다고 밝힌 고객에게 시장 노출이 100인 거래를 제안했다고 하자.",
      mentions: ["예치금 20", "시장 노출"],
    },
    {
      label: "구분",
      title: "어떤 정보를 먼저 모을까?",
      subtitle: "1.2 · 손실 한도",
      diagram: compare("거래 조건", "관할 확인", "고객 분류", "일반과 전문", "서비스 종류", "권유와 실행"),
      takeaway: "**거래 조건**에 따라 고객과 서비스, 상품에 관한 규칙을 살핀다.",
      narration: "고객에게 제공하는 서비스와 상품의 종류부터 확인한다.",
      mentions: ["거래 조건"],
    },
    {
      label: "초과액",
      title: "한도를 얼마나 넘을까?",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: compare("노출 100", "12% 하락", "단순 손실", "12", "고객 한도 10", "2 초과"),
      takeaway: "**단순 손실** 12에서 고객 한도 10을 빼면 초과액은 2다.",
      narration: "레버리지 거래에서 생길 수 있는 손실을 고객이 밝힌 한도와 같은 단위로 비교한다.",
      mentions: ["고객 한도 10", "단순 손실"],
    },
    {
      label: "관할",
      title: "손실 12를 어떻게 해석할까?",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: compare("손실 12", "고객 지위", "홍콩", "복잡상품", "스위스", "서비스 종류"),
      takeaway: "**손실 12**를 두고 고객 지위와 상품, 서비스에 적용할 규칙을 살핀다.",
      narration: "세 관할에서 살펴볼 쟁점을 하나씩 골라 비교한다.",
      mentions: ["손실 12", "고객 지위"],
    },
    {
      label: "지식",
      title: "자산이 많으면 잘 알까?",
      subtitle: "1.2 · 손실 한도",
      diagram: compare("보유 자산", "분류 요건", "상품 지식", "구조 이해", "손실 감당력", "추가 납입"),
      takeaway: "**보유 자산**만으로는 상품 지식과 손실 감당력을 알 수 없다.",
      narration: "법에서 정한 자산 기준과 특정 상품을 이해하는 능력은 별개다.",
      mentions: ["손실 감당력", "보유 자산"],
    },
    {
      label: "검사",
      title: "누구에게 무엇을 물을까?",
      subtitle: "1.2 · 손실 한도",
      diagram: compare("스위스 자문", "대상 범위", "개별 거래", "지식과 경험", "포트폴리오", "재무·목표도"),
      takeaway: "**스위스 자문**이 포트폴리오 전체를 고려하면 재무상황과 목표도 확인한다.",
      narration: "각 제도가 어떤 정보를 바탕으로 판단하는지 살핀다.",
      mentions: ["스위스 자문", "포트폴리오"],
    },
    {
      label: "기록",
      title: "어떤 근거를 남길까?",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: compare("손실 12", "한도 10", "거래 전", "판단 근거", "거래 뒤", "평가와 민원"),
      takeaway: "**거래 전** 판단 근거와 거래 뒤 결과를 관할별 보존 의무에 맞춰 기록한다.",
      narration: "국경을 넘는 거래라면 먼저 어느 관할의 규칙을 적용할지 판단한다.",
      mentions: ["판단 근거", "거래 전"],
    },
    {
      label: "규정",
      title: "캐나다의 추가 보호 대상은?",
      subtitle: "1.2 · 손실 한도",
      diagram: compare("NI 93-101", "당사자 지위", "비적격", "추가 보호", "일부 적격", "포기 여부"),
      takeaway: "**일부 적격** 당사자도 보호를 포기하지 않았다면 추가 의무가 적용된다.",
      narration: "캐나다 장외파생상품 영업행위 기준 중 당사자에 따라 달라지는 의무를 살핀다.",
      mentions: ["일부 적격"],
    },
    {
      label: "조건",
      title: "홍콩과 스위스는 어떻게 다를까?",
      subtitle: "1.2 · 손실 한도",
      diagram: compare("홍콩 선물", "거래소·권유", "복잡상품", "지식 확인", "단순 실행", "사전 고지"),
      takeaway: "스위스에서 주문의 **단순 실행**이나 전달만 맡는다면 검사 생략을 미리 알린다.",
      narration: "복잡상품에 관한 규정과 서비스별 검사 의무는 적용 조건이 다르다.",
      mentions: ["단순 실행", "복잡상품"],
    },
    {
      label: "한계",
      title: "비교표로 결론을 낼 수 있을까?",
      subtitle: "1.2 · 손실 한도",
      diagram: compare("거래 시점", "현행 규칙", "회사 정보", "면허와 법인", "거래 장소", "관할과 예외"),
      takeaway: "**거래 시점**의 규칙과 적용 예외를 확인하기 전에는 허용 여부를 단정할 수 없다.",
      narration: "고객의 거주지와 회사의 면허, 실제 서비스를 제공한 장소도 확인해야 한다.",
      mentions: ["거래 시점"],
    },
  ],
};
