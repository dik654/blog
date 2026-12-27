// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "계약별 지급", "밀 선물"], origin: { x: 222, y: 25 } },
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
  id: "fn-wheat",
  tag: "밀 선물",
  question: "밀값을 정하면 언제 돈을 낼까?",
  scenes: [
    {
      label: "밀값",
      title: "석 달 뒤 밀값을 걱정하는 두 사람",
      subtitle: "1.1 · 밀 선물",
      diagram: compare("밀 거래", "걱정하는 변화", "빵집", "밀값 상승", "농가", "밀값 하락"),
      takeaway: "빵집은 **밀값 상승**으로 이익이 줄까 걱정하고 농가는 밀값 하락으로 매출이 줄까 걱정한다.",
      narration: "가격을 미리 정하면 양쪽이 각자 감당하기 어려운 변동을 줄일 수 있다.",
      mentions: ["밀값 상승", "밀값 하락"],
    },
    {
      label: "계약",
      title: "둘이 정할 것과 함께 맞출 것",
      subtitle: "1.1 · 밀 선물",
      diagram: compare("거래 조건", "계약을 맺는 곳", "직접 약속", "품질과 날짜 조정", "거래소", "표준 규격"),
      takeaway: "직접 약속하면 품질과 날짜를 맞출 수 있다. **거래소**에서는 여러 사람이 같은 규격으로 거래한다.",
      narration: "중간에 손익을 정산한다면 물건 대금을 받기 전에 돈을 내야 할 수 있다.",
      mentions: ["직접 약속", "거래소"],
    },
    {
      label: "약정",
      title: "밀 100톤을 톤당 30만 원에 산다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("3개월 뒤", "약정 3000만 원", "톤당 35만 원", "500만 원 유리", "톤당 25만 원", "500만 원 불리"),
      takeaway: "구매자는 **톤당 35만 원**일 때 시장보다 500만 원 싸게 사고 25만 원일 때 그만큼 비싸게 산다.",
      narration: "같은 100톤을 파는 농가에서 보면 유리한 경우와 불리한 경우가 바뀐다.",
      mentions: ["톤당 35만 원"],
    },
    {
      label: "인도",
      title: "마지막 날 무엇을 건넬까?",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("밀 100톤", "계약 이행", "실물 인도", "밀과 대금 교환", "차액 정산", "밀은 따로 구매"),
      takeaway: "**차액 정산** 계약은 가격 차이만 주고받아 빵집이 밀 100톤을 따로 사야 한다.",
      narration: "실제 구입할 밀의 품질이나 인도 장소가 다르면 가격도 다를 수 있다.",
      mentions: ["밀 100톤", "차액 정산"],
    },
    {
      label: "현금",
      title: "수확 전에 필요한 현금",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("100톤 매도", "톤당 1만 원 상승", "정산일", "100만 원 납부", "수확 전", "판매대금 없음"),
      takeaway: "농가는 **100톤 매도** 계약에서 밀값이 톤당 1만 원 오르면 수확 전에 100만 원을 내야 할 수 있다.",
      narration: "그날 정산하면 미지급액이 덜 쌓이지만 농가에는 현금이 필요하다.",
      mentions: ["100톤 매도", "수확 전"],
    },
    {
      label: "이름",
      title: "위험을 줄이는 계약의 두 방식",
      subtitle: "1.1 · 밀 선물",
      diagram: compare("가격 위험 축소", "헤지", "맞춤 계약", "선도", "거래소 표준 계약", "선물"),
      takeaway: "선도와 선물 모두 기존의 위험을 줄이는 데 쓰면 **헤지**가 된다.",
      narration: "선물 거래의 이행을 뒷받침하는 증거금은 밀값의 선납금과 구별한다.",
      mentions: ["헤지", "선도"],
    },
    {
      label: "지출",
      title: "밀 100톤을 사는 데 든 돈",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("차액 정산", "빵집 순지출", "3500만−500만", "3000만 원", "2500만+500만", "3000만 원"),
      takeaway: "실제 밀값과 정산가가 같으면 빵집 순지출은 두 경우 모두 **3000만 원**이다.",
      narration: "실제 밀값이 톤당 36만 원인데 정산가가 35만 원이면 순지출은 3100만 원으로 늘어난다.",
      mentions: ["3000만 원", "3000만 원"],
    },
    {
      label: "정산",
      title: "톤당 30만 원에서 31만 원으로",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("밀 100톤", "하루의 변동", "매수자", "100만 원 수취", "매도자", "100만 원 납부"),
      takeaway: "밀 100톤의 가격 변화만큼 **매수자**가 100만 원을 받고 매도자가 그 돈을 낸다.",
      narration: "다음 날 가격이 내리더라도 오늘의 정산액은 오늘 필요하다. 납부 시한은 계약에 따른다.",
      mentions: ["밀 100톤", "매수자"],
    },
    {
      label: "매출",
      title: "같은 매도 계약이 헤지가 될 때",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("500만 원 손실", "상쇄할 매출", "밀을 판 농가", "3000만 원 남음", "밀이 없는 매도자", "500만 원 잃음"),
      takeaway: "밀을 판 농가는 매출 3500만 원에서 **500만 원 손실**을 뺀다. 밀이 없으면 손실만 남는다.",
      narration: "톤당 35만 원에 실제로 팔 수 있는 밀 100톤이 있는지가 관건이다.",
      mentions: ["500만 원 손실", "밀을 판 농가"],
    },
    {
      label: "수확",
      title: "가뭄에 수확량이 줄었다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: compare("100톤 매도", "실제 수확량", "60톤", "밀 판매 가능", "나머지 40톤", "팔 밀 부족"),
      takeaway: "수확량이 **60톤**이면 나머지 40톤에는 가격 상승 때 선물 손실을 만회할 매출이 없다.",
      narration: "증거금을 내지 못해 만기 전에 거래를 끝내는 위험도 있다.",
      mentions: ["나머지 40톤", "60톤"],
    },
  ],
};
