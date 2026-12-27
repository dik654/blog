// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "주문과 예치금", "배율 비교"], origin: { x: 66, y: 99 } },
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
  id: "fn-lev",
  tag: "배율 비교",
  question: "같은 현금인데 왜 더 잃을까?",
  scenes: [
    {
      label: "비교",
      title: "현금 100으로 어디까지일까?",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: compare("현금 100", "한도 비교", "일본 장외 FX", "2,500", "호주 소매 CFD", "3,000 또는 200"),
      takeaway: "**호주 소매 CFD**도 주요 통화쌍을 거래할 때와 암호자산을 거래할 때 한도가 다르다.",
      narration: "레버리지 한도를 비교할 때는 어느 고객과 상품에 적용하는지 함께 살핀다.",
      mentions: ["호주 소매 CFD"],
    },
    {
      label: "증거금",
      title: "현금 4로 얼마나 거래할까?",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: compare("명목금액 100", "현금 4", "증거금률", "4%", "최대 배수", "25배"),
      takeaway: "**증거금률**이 낮을수록 같은 현금으로 더 큰 금액에 노출된다.",
      narration: "최대 배수를 정하는 기준을 하나씩 확인한다.",
      mentions: ["최대 배수", "증거금률"],
    },
    {
      label: "손실",
      title: "1% 불리하게 움직이면?",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: compare("일본 25배", "손실 25", "호주 30배", "손실 30", "호주 2배", "손실 2"),
      takeaway: "**호주 30배**와 2배의 손실은 같은 현금에 같은 변동률을 적용해도 열다섯 배 차이가 난다.",
      narration: "현금 100을 넣어 두고 상품마다 얼마나 큰 금액이 가격 변동의 영향을 받는지 계산한다.",
      mentions: ["호주 30배"],
    },
    {
      label: "보호",
      title: "청산과 판매는 어떻게 볼까?",
      subtitle: "1.3 · 배율 비교",
      diagram: compare("일본 장외 FX", "로스컷 규칙", "호주 소매 CFD", "계좌 청산", "판매 경로", "목표시장 확인"),
      takeaway: "**판매 경로**를 확인할 때는 상품을 구매한 고객이 목표시장에 속하는지도 본다.",
      narration: "일본의 개인 장외 외환 거래와 호주의 소매 차액결제계약에 적용되는 규칙을 구분한다.",
      mentions: ["판매 경로"],
    },
    {
      label: "분류",
      title: "고객 유형이 바뀌면?",
      subtitle: "1.3 · 배율 비교",
      diagram: compare("소매 고객", "현재 보호", "전문 고객", "요건 확인", "분쟁 절차", "변경 가능"),
      takeaway: "**전문 고객**으로 바뀌면 음수 잔액 보호가 유지되는지도 살펴야 한다.",
      narration: "한도가 늘어날 때 달라지거나 사라질 수 있는 권리도 살핀다.",
      mentions: ["전문 고객"],
    },
    {
      label: "판매",
      title: "어떤 사람에게 팔 수 있을까?",
      subtitle: "1.3 · 배율 비교",
      diagram: compare("상품 한도", "노출 크기", "목표시장", "소비자 특성", "판매 결과", "대상과 대조"),
      takeaway: "**목표시장**은 고객의 목적과 재산 상황, 필요를 고려해 정한다.",
      narration: "명목금액을 제한하는 규칙과 판매할 고객을 정하는 절차를 구별한다.",
      mentions: ["목표시장"],
    },
    {
      label: "충격",
      title: "5% 움직이면 얼마를 잃을까?",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: compare("노출 2,500", "125", "노출 3,000", "150", "노출 200", "10"),
      takeaway: "**노출 3,000**에서 150은 비용과 청산, 잔액 보호를 적용하기 전의 단순 손실이다.",
      narration: "먼저 고객 유형과 상품, 계약 상대인 법인을 확인해야 한다.",
      mentions: ["노출 3,000", "150"],
    },
    {
      label: "규정",
      title: "일본의 한도가 보장하는 것은?",
      subtitle: "1.3 · 배율 비교",
      diagram: compare("개인 장외 FX", "통화쌍 공통", "증거금률", "4% 이상", "레버리지", "25배 이하"),
      takeaway: "**레버리지** 한도가 있어도 환율이 급변하면 로스컷 뒤 손실이 증거금을 넘을 수 있다.",
      narration: "증거금률의 역수를 구하면 레버리지 한도가 나온다.",
      mentions: ["증거금률", "레버리지"],
    },
    {
      label: "기준",
      title: "호주에서는 무엇을 살필까?",
      subtitle: "1.3 · 배율 비교",
      diagram: compare("호주 소매 CFD", "상품별 한도", "주요 통화쌍", "30배", "암호자산", "2배"),
      takeaway: "**상품별 한도**와 별도로 실제 판매가 목표시장에 맞는지도 감독한다.",
      narration: "감독기관은 상품의 조건과 실제로 누구에게 판매하는지를 함께 살핀다.",
      mentions: ["상품별 한도"],
    },
    {
      label: "한계",
      title: "더 낮은 배수가 더 안전할까?",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: compare("배수 비교", "25배와 30배", "적용 대상", "고객과 상품", "손실 차이", "유동성과 청산"),
      takeaway: "**배수 비교**만으로는 거래가 끊기거나 가격이 급변할 때 얼마를 잃을지 알 수 없다.",
      narration: "거래할 상품과 청산 방식, 보호 규칙이 실제로 적용되는 범위까지 비교한다.",
      mentions: ["배수 비교"],
    },
  ],
};
