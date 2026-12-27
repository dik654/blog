// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "지급과 헤지", "금리 고정"], origin: { x: 66, y: 99 } },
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
  id: "fn-fra",
  tag: "금리 고정",
  question: "500만 원을 다 받을까?",
  scenes: [
    {
      label: "대출",
      title: "오늘 정할 금리는?",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: compare("석 달 뒤 대출", "10억 원", "계약금리 4%", "미리 결정", "실제금리 6%", "차액 수취"),
      takeaway: "회사가 **석 달 뒤 대출**을 받는다. 계약금리 4%보다 실제금리 6%가 높으면 차액을 받는다.",
      narration: "다음 분기부터 이자를 낼 회사가 지금 금리를 정한다면 이자는 언제 얼마씩 달라질까?",
      mentions: ["석 달 뒤 대출", "계약금리 4%"],
    },
    {
      label: "방향",
      title: "누가 받을까?",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: compare("금리 상승", "고정 4%", "변동 수취", "차액 받음", "변동 지급", "차액 냄"),
      takeaway: "금리 상승으로 기준금리가 **고정 4%**를 넘으면 변동 수취 쪽이 차액을 받는다.",
      narration: "금리 차이를 금액으로 바꾸려면 어느 원금에 언제부터 언제까지 이율을 적용할지 정해야 한다.",
      mentions: ["금리 상승", "고정 4%"],
    },
    {
      label: "정산",
      title: "기간 초에 얼마를 받을까?",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: compare("10억 원", "연 2%p 차이", "기간 말 차액", "500만 원", "기간 초 결제", "492.5만 원"),
      takeaway: "**기간 말 차액**은 500만 원이다. 연준 지침서 식으로 할인한 기간 초 결제금은 492.5만 원이다.",
      narration: "연 금리 차이는 2%포인트다. 90일을 360일로 나눈 0.25와 시장금리 연 6%로 계산했다.",
      mentions: ["492.5만 원", "기간 말 차액"],
    },
    {
      label: "기간",
      title: "몇 번이나 정산할까?",
      subtitle: "3.3 · 금리 고정",
      diagram: compare("금리 차액", "지급 횟수", "FRA", "한 기간", "금리스왑", "여러 기간"),
      takeaway: "**FRA**는 한 기간의 금리 차액을 정산한다. 금리스왑은 여러 번 정산한다.",
      narration: "금리 차액을 몇 번 정산하는지, 불리한 때에도 지급할 의무가 있는지 살펴보자.",
      mentions: ["금리 차액", "한 기간"],
    },
    {
      label: "잔여",
      title: "대출과 기준이 다르다면?",
      subtitle: "3.3 · 금리 고정",
      diagram: compare("기존 대출", "별도 계약", "같은 기준", "상쇄 가능", "다른 기준", "베이시스 위험"),
      takeaway: "**기존 대출**과 헤지 계약의 기준금리가 다르면 베이시스 위험이 남는다.",
      narration: "이미 돈을 빌린 기업과 은행이 대출과 별도로 금리 계약을 맺는 데는 이유가 있다.",
      mentions: ["베이시스 위험", "기존 대출"],
    },
    {
      label: "보호",
      title: "어느 선을 넘을 때 받을까?",
      subtitle: "3.3 · 금리 고정",
      diagram: compare("금리 옵션", "지급 조건", "캡", "상한 초과", "플로어", "하한 미만"),
      takeaway: "금리가 상한을 넘으면 캡에서, 하한보다 낮아지면 **플로어**에서 돈을 받는다.",
      narration: "미래 한 기간의 금리부터 여러 기간의 지급과 행사 여부를 정하는 권리까지 비교한다.",
      mentions: ["플로어", "캡"],
    },
    {
      label: "선택",
      title: "차입이 아직 미정이라면?",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: compare("2년간 분기별", "차입 계획", "고정 의무", "금리스왑", "나중에 선택", "스왑션"),
      takeaway: "**금리스왑**으로 지급액을 바꾸거나 스왑션으로 나중에 스왑을 시작할 권리를 살 수 있다.",
      narration: "같은 선도금리계약을 이어 가는 방법과 금리 상한을 두는 방법은 어떤 차이가 있을까?",
      mentions: ["금리스왑", "스왑션"],
    },
    {
      label: "할인",
      title: "고정금리는 어떻게 정할까?",
      subtitle: "3.3 · 금리 고정",
      diagram: compare("스왑곡선", "각 지급일", "고정 지급", "현재가치 계산", "변동 지급", "현재가치 계산"),
      takeaway: "계약을 맺을 때 **고정 지급**과 변동 지급의 현재가치가 같아지는 금리를 찾는다.",
      narration: "스왑곡선은 만기별 스왑 금리를 보여 준다. 담보 약정에 따라 적용할 할인곡선도 달라진다.",
      mentions: ["고정 지급", "변동 지급"],
    },
    {
      label: "거래소",
      title: "긴 스왑을 어떻게 흉내 낼까?",
      subtitle: "3.3 · 금리 고정",
      diagram: compare("SOFR 선물", "만기 연결", "한 계약", "한 기간 OIS", "연속 계약", "긴 스왑 헤지"),
      takeaway: "CME는 **SOFR 선물**을 이어 긴 스왑을 헤지하는 예를 든다. 일일정산과 증거금은 따로 살핀다.",
      narration: "거래소 선물과 옵션을 묶으면 어떤 점에서 장외계약을 체결할 때와 효과가 비슷해질까?",
      mentions: ["SOFR 선물"],
    },
    {
      label: "위험",
      title: "10억 원이 최대손실일까?",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: compare("명목 10억 원", "이자 계산 기준", "금리 변동", "듀레이션 영향", "기준 차이", "베이시스 위험"),
      takeaway: "**명목 10억 원**만으로 현재가치나 최대손실을 알 수 없다. 담보와 지급 일정도 봐야 한다.",
      narration: "금리가 바뀔 때 계약의 가치가 얼마나 달라지는지 보려면 명목금액 외에 무엇이 더 필요할까?",
      mentions: ["명목 10억 원"],
    },
  ],
};
