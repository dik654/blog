// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "가격과 증빙", "인도 가격"], origin: { x: 222, y: 25 } },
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
  id: "fn-corn",
  tag: "인도 가격",
  question: "5,000부셸은 얼마나 달라질까?",
  scenes: [
    {
      label: "가격",
      title: "부셸당 얼마가 더 붙을까?",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: compare("기준 5달러", "5,000부셸", "품질 할인", "−4센트", "지역 가산", "+6.25센트"),
      takeaway: "지역 가산에서 품질 할인을 빼면 부셸당 2.25센트가 남는다.",
      narration: "옥수수 선물가격이 5달러라도 정작 곡물을 넘길 때 받을 금액은 다를 수 있다.",
      mentions: ["품질 할인", "지역 가산"],
    },
    {
      label: "장부",
      title: "누가 증서를 넘길까?",
      subtitle: "4.1 · 인도 가격",
      diagram: compare("승인 시설", "증서 등록", "선물 매도자", "증서 인도", "선물 매수자", "대금 지급"),
      takeaway: "선물 매수자는 증서를 받은 뒤 출고를 요청할 수 있다.",
      narration: "시장가격이 실제 인도 대금으로 바뀌려면 어떤 기록이 필요할까?",
      mentions: ["선물 매수자"],
    },
    {
      label: "조정",
      title: "계약 전체의 조정액은?",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: compare("부셸당 달러", "5.0225", "기준과 차이", "0.0225", "5,000부셸", "112.50달러"),
      takeaway: "5,000부셸을 인도할 때 기준가격보다 112.50달러를 더 받는다.",
      narration: "등급에 따른 할인과 인도 지역에 따른 가산을 모두 부셸당 달러로 바꿔 계산한다.",
      mentions: ["112.50달러", "5,000부셸"],
    },
    {
      label: "출고",
      title: "증서가 오가면 곡물도 옮길까?",
      subtitle: "4.1 · 인도 가격",
      diagram: compare("계약 인도", "증서와 대금", "곡물 보관", "시설에 남음", "출고 요청", "운송과 적재"),
      takeaway: "출고 요청 뒤 운송 수단과 적재 일정을 확인한다.",
      narration: "매수자가 증서를 받는 시점과 실물이 움직이는 시점을 구분해 보자.",
      mentions: ["출고 요청"],
    },
    {
      label: "현물",
      title: "현금가격이 4.70달러라면?",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: compare("지역 현물", "4.70달러", "선물가격", "5달러", "지역 베이시스", "−0.30달러"),
      takeaway: "지역 베이시스는 거래소의 인도 가산액과 다르다.",
      narration: "거래소가 정한 인도 조정액과 지역의 현물가격 차이는 어떻게 다를까?",
      mentions: ["지역 베이시스"],
    },
    {
      label: "구분",
      title: "무엇이 가격을 바꿀까?",
      subtitle: "4.1 · 인도 가격",
      diagram: compare("품질 차등", "계약 등급", "지역 베이시스", "현물과 선물", "선적증서", "출고 권리"),
      takeaway: "선적증서는 승인 시설에 출고를 요청할 수 있는 권리를 나타낸다.",
      narration: "어느 가격을 기준으로 계산하는지, 누가 곡물을 내줄 의무를 지는지 살핀다.",
      mentions: ["선적증서"],
    },
    {
      label: "확인",
      title: "송장에 적을 금액은 맞을까?",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: compare("계약 월물", "규정표 선택", "품질과 지역", "+2.25센트", "총 조정액", "112.50달러"),
      takeaway: "총 조정액과 함께 증서 번호와 인도 통지를 대조한다.",
      narration: "계산한 조정액을 인도 통지부터 출고까지의 기록과 맞춰 본다.",
      mentions: ["총 조정액"],
    },
    {
      label: "규정",
      title: "3등급이면 늘 4센트를 뺄까?",
      subtitle: "4.1 · 인도 가격",
      diagram: compare("3등급 황색", "조건 수 확인", "한 조건", "2센트 할인", "두 조건", "4센트 할인"),
      takeaway: "두 조건은 깨진 낟알·이물질 비율과 총손상 비율이다.",
      narration: "시카고상품거래소(CBOT) 규정에서 품질 할인 4센트와 지역 가산 6.25센트가 적용될 조건을 찾는다.",
      mentions: ["두 조건"],
    },
    {
      label: "증서",
      title: "어느 시설에 요청할까?",
      subtitle: "4.1 · 인도 가격",
      diagram: compare("선적증서", "발행 시설", "보유자 요청", "출고 준비", "적재 단계", "등급과 무게"),
      takeaway: "선적증서에 적힌 발행 시설이 곡물을 내줄 의무를 진다.",
      narration: "증서 보유자는 어느 시설에 출고를 요청할 수 있을까?",
      mentions: ["발행 시설", "선적증서"],
    },
    {
      label: "물류",
      title: "인도 후에도 남는 비용은?",
      subtitle: "4.1 · 인도 가격",
      diagram: compare("승인 시설", "사업장 거리", "먼 사업장", "운송비", "수로 정체", "시간과 저장료"),
      takeaway: "승인 시설까지의 거리가 멀거나 수로가 막히면 물류비가 달라진다.",
      narration: "승인 시설에서 실제 사업장까지 곡물을 옮길 때 드는 비용과 시간은 별도로 남는다.",
      mentions: ["승인 시설"],
    },
  ],
};
