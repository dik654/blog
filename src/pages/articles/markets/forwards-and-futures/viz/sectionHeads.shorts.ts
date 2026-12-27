import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 위에서부터 한 줄씩 조건에 따른 결과를 연다. 앞줄은 비교할 수 있도록 남겨 둔다.
type Pair = readonly [before: string, after: string];

function reveal(rows: readonly [Pair, Pair, Pair], active: number): ShortDiagram {
  const labels = ["거래 한 건", "조건", "비교"];
  return {
    nodes: rows.flatMap(([before, after], i) => [
      { id: "from" + i, x: C[0], y: R[i], label: labels[i], role: before, tone: i === active ? "accent" as const : "base" as const },
      { id: "to" + i, x: C[1], y: R[i], label: i === 0 ? "확인할 것" : "결과", role: i > active ? "?" : after, tone: i > active ? "muted" as const : "store" as const },
    ]),
    edges: rows.slice(0, active + 1).map((_, i) => ({ from: "from" + i, to: "to" + i, dashed: i < active })),
    pulses: [{ from: "from" + active, to: "to" + active, kind: "request" }],
    highlight: ["from" + active, "to" + active],
  };
}

const costRows = [["밀 거래", "걱정하는 변화"], ["빵집", "밀값 상승"], ["농가", "밀값 하락"]] as const;

export const WHEAT_COST: ShortExplainerSpec = {
  id: "fn-wheat-cost",
  tag: "밀값",
  question: "밀값이 어느 쪽으로 움직일까?",
  scenes: [
    {
      label: "밀 거래",
      title: "석 달 뒤 거래",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(costRows, 0),
      takeaway: "밀 거래를 앞둔 두 사람이 서로 어떤 변화를 걱정할까?",
      narration: "가격을 미리 정하면 양쪽이 각자 감당하기 어려운 변동을 줄일 수 있다.",
      mentions: ["밀 거래"],
    },
    {
      label: "빵집",
      title: "빵값부터 정했다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(costRows, 1),
      takeaway: "빵집은 원료비가 오르면 이익이 줄어든다.",
      narration: "밀 거래를 앞둔 두 사람이 서로 어떤 변화를 걱정할까?",
      mentions: ["밀 거래", "빵집"],
    },
    {
      label: "농가",
      title: "농가는 수확을 기다린다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(costRows, 2),
      takeaway: "농가에는 밀값 하락이 매출을 줄이는 위험이다.",
      narration: "빵집은 밀값 상승으로 이익이 줄까 걱정하고 농가는 밀값 하락으로 매출이 줄까 걱정한다.",
      mentions: ["밀값 상승", "밀값 하락"],
    },
  ],
};

const termsRows = [["거래 조건", "계약을 맺는 곳"], ["직접 약속", "품질과 날짜 조정"], ["거래소", "표준 규격"]] as const;

export const WHEAT_TERMS: ShortExplainerSpec = {
  id: "fn-wheat-terms",
  tag: "계약",
  question: "누가 품질과 날짜를 정할까?",
  scenes: [
    {
      label: "거래 조건",
      title: "거래 상대부터 확인한다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(termsRows, 0),
      takeaway: "거래 조건은 계약을 맺는 곳에 따라 달라진다.",
      narration: "중간에 손익을 정산한다면 물건 대금을 받기 전에 돈을 내야 할 수 있다.",
      mentions: ["계약을 맺는 곳", "거래 조건"],
    },
    {
      label: "직접 약속",
      title: "둘의 필요에 맞춘다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(termsRows, 1),
      takeaway: "직접 약속하면 밀의 품질과 날짜를 조정할 수 있다.",
      narration: "거래 조건은 계약을 맺는 곳에 따라 달라진다.",
      mentions: ["계약을 맺는 곳", "거래 조건"],
    },
    {
      label: "거래소",
      title: "여럿이 거래한다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(termsRows, 2),
      takeaway: "거래소에서 표준 규격을 쓰면 계약을 줄이려고 반대 방향으로 거래하기 쉽다.",
      narration: "직접 약속하면 품질과 날짜를 맞출 수 있다. 거래소에서는 여러 사람이 같은 규격으로 거래한다.",
      mentions: ["직접 약속", "표준 규격"],
    },
  ],
};

const cashRows = [["3개월 뒤", "약정 3000만 원"], ["톤당 35만 원", "500만 원 유리"], ["톤당 25만 원", "500만 원 불리"]] as const;

export const WHEAT_CASH: ShortExplainerSpec = {
  id: "fn-wheat-cash",
  tag: "약정",
  question: "구매자는 얼마를 아낄까?",
  scenes: [
    {
      label: "3개월 뒤",
      title: "약정한 총대금",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(cashRows, 0),
      takeaway: "3개월 뒤 100톤을 톤당 30만 원에 사는 약정 대금은 3000만 원이다.",
      narration: "같은 100톤을 파는 농가에서 보면 유리한 경우와 불리한 경우가 바뀐다.",
      mentions: ["3개월 뒤"],
    },
    {
      label: "톤당 35만 원",
      title: "시장 가격이 오르면",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(cashRows, 1),
      takeaway: "톤당 35만 원이면 시장에서 3500만 원을 내야 하므로 계약한 쪽이 500만 원 유리하다.",
      narration: "3개월 뒤 100톤을 톤당 30만 원에 사는 약정 대금은 3000만 원이다.",
      mentions: ["500만 원 유리", "톤당 35만 원"],
    },
    {
      label: "톤당 25만 원",
      title: "시장 가격이 내리면",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(cashRows, 2),
      takeaway: "톤당 25만 원이라면 시장에서 2500만 원이면 살 수 있어 계약한 쪽이 500만 원 불리하다.",
      narration: "구매자는 톤당 35만 원일 때 시장보다 500만 원 싸게 사고 25만 원일 때 그만큼 비싸게 산다.",
      mentions: ["500만 원 불리", "톤당 35만 원"],
    },
  ],
};

const moveRows = [["밀 100톤", "계약 이행"], ["실물 인도", "밀과 대금 교환"], ["차액 정산", "밀은 따로 구매"]] as const;

export const WHEAT_MOVE: ShortExplainerSpec = {
  id: "fn-wheat-move",
  tag: "인도",
  question: "밀을 실제로 받을까?",
  scenes: [
    {
      label: "밀 100톤",
      title: "계약서를 읽는다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(moveRows, 0),
      takeaway: "밀 100톤의 품질과 장소, 가격과 날짜 외에 무엇을 주고받을지 확인한다.",
      narration: "실제 구입할 밀의 품질이나 인도 장소가 다르면 가격도 다를 수 있다.",
      mentions: ["밀 100톤"],
    },
    {
      label: "실물 인도",
      title: "곡물을 넘긴다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(moveRows, 1),
      takeaway: "실물 인도라면 약속한 품질의 밀을 넘기고 대금을 받는다.",
      narration: "밀 100톤의 품질과 장소, 가격과 날짜 외에 무엇을 주고받을지 확인한다.",
      mentions: ["밀 100톤", "실물 인도"],
    },
    {
      label: "차액 정산",
      title: "가격 차이만 정산한다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(moveRows, 2),
      takeaway: "차액 정산 계약만으로는 빵을 만들 밀을 손에 넣지 못한다.",
      narration: "차액 정산 계약은 가격 차이만 주고받아 빵집이 밀 100톤을 따로 사야 한다.",
      mentions: ["밀 100톤", "차액 정산"],
    },
  ],
};

const earlyRows = [["100톤 매도", "톤당 1만 원 상승"], ["정산일", "100만 원 납부"], ["수확 전", "판매대금 없음"]] as const;

export const WHEAT_EARLY: ShortExplainerSpec = {
  id: "fn-wheat-early",
  tag: "현금",
  question: "수확 전에도 돈을 낼까?",
  scenes: [
    {
      label: "100톤 매도",
      title: "값이 오른 하루",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(earlyRows, 0),
      takeaway: "100톤 매도 계약에서 하루 만에 톤당 1만 원이 올랐다고 하자.",
      narration: "그날 정산하면 미지급액이 덜 쌓이지만 농가에는 현금이 필요하다.",
      mentions: ["100톤 매도"],
    },
    {
      label: "정산일",
      title: "손실을 정산한다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(earlyRows, 1),
      takeaway: "정산일에 농가가 낼 돈은 100톤에 톤당 1만 원을 곱한 100만 원이다.",
      narration: "100톤 매도 계약에서 하루 만에 톤당 1만 원이 올랐다고 하자.",
      mentions: ["100톤 매도", "정산일"],
    },
    {
      label: "수확 전",
      title: "매출은 아직 없다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(earlyRows, 2),
      takeaway: "수확 전에는 밀을 팔아 받는 대금이 없어 이 돈을 따로 마련해야 한다.",
      narration: "농가는 100톤 매도 계약에서 밀값이 톤당 1만 원 오르면 수확 전에 100만 원을 내야 할 수 있다.",
      mentions: ["100톤 매도", "수확 전"],
    },
  ],
};

const kindRows = [["가격 위험 축소", "헤지"], ["맞춤 계약", "선도"], ["거래소 표준 계약", "선물"]] as const;

export const WHEAT_KIND: ShortExplainerSpec = {
  id: "fn-wheat-kind",
  tag: "이름",
  question: "선도와 선물도 헤지일까?",
  scenes: [
    {
      label: "가격 위험 축소",
      title: "목적을 먼저 본다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(kindRows, 0),
      takeaway: "기존에 떠안은 가격 위험을 줄이려고 계약하는 것이 헤지다.",
      narration: "선물 거래의 이행을 뒷받침하는 증거금은 밀값의 선납금과 구별한다.",
      mentions: ["헤지"],
    },
    {
      label: "맞춤 계약",
      title: "둘이 가격과 날짜를 정한다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(kindRows, 1),
      takeaway: "당사자가 조건을 정한 맞춤 계약은 선도다.",
      narration: "기존에 떠안은 가격 위험을 줄이려고 계약하는 것이 헤지다.",
      mentions: ["맞춤 계약", "맞춤 계약"],
    },
    {
      label: "거래소 표준 계약",
      title: "규격과 정산을 따른다",
      subtitle: "1.1 · 밀 선물",
      diagram: reveal(kindRows, 2),
      takeaway: "거래소 표준 계약인 선물에서는 청산기관이 매일 손익을 정산한다.",
      narration: "선도와 선물 모두 기존의 위험을 줄이는 데 쓰면 헤지가 된다.",
      mentions: ["거래소 표준 계약", "거래소 표준 계약"],
    },
  ],
};

const dayRows = [["밀 100톤", "하루의 변동"], ["매수자", "100만 원 수취"], ["매도자", "100만 원 납부"]] as const;

export const WHEAT_DAY: ShortExplainerSpec = {
  id: "fn-wheat-day",
  tag: "정산",
  question: "누가 정산액을 받을까?",
  scenes: [
    {
      label: "밀 100톤",
      title: "가격 변화에 수량을 곱한다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(dayRows, 0),
      takeaway: "밀 100톤의 값이 톤당 1만 원 오르면 계약 양쪽에서 100만 원씩 움직인다.",
      narration: "다음 날 가격이 내리더라도 오늘의 정산액은 오늘 필요하다. 납부 시한은 계약에 따른다.",
      mentions: ["밀 100톤"],
    },
    {
      label: "매수자",
      title: "사겠다고 한 쪽",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(dayRows, 1),
      takeaway: "매수자는 오른 만큼 100만 원을 받는다.",
      narration: "밀 100톤의 값이 톤당 1만 원 오르면 계약 양쪽에서 100만 원씩 움직인다.",
      mentions: ["밀 100톤", "매수자"],
    },
    {
      label: "매도자",
      title: "팔겠다고 한 쪽",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(dayRows, 2),
      takeaway: "매도자는 같은 날 100만 원을 낸다.",
      narration: "밀 100톤의 가격 변화만큼 매수자가 100만 원을 받고 매도자가 그 돈을 낸다.",
      mentions: ["밀 100톤", "매수자"],
    },
  ],
};

const farmRows = [["500만 원 손실", "상쇄할 매출"], ["밀을 판 농가", "3000만 원 남음"], ["밀이 없는 매도자", "500만 원 잃음"]] as const;

export const WHEAT_FARM: ShortExplainerSpec = {
  id: "fn-wheat-farm",
  tag: "매출",
  question: "매도만 보면 헤지일까?",
  scenes: [
    {
      label: "500만 원 손실",
      title: "같은 손실을 가정한다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(farmRows, 0),
      takeaway: "선물에서 500만 원 손실을 봤다. 이를 상쇄할 매출이 있을까?",
      narration: "톤당 35만 원에 실제로 팔 수 있는 밀 100톤이 있는지가 관건이다.",
      mentions: ["500만 원 손실", "상쇄할 매출"],
    },
    {
      label: "밀을 판 농가",
      title: "가진 밀을 판다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(farmRows, 1),
      takeaway: "밀을 판 농가는 3500만 원을 받았다. 계약 손실을 내고 나면 3000만 원이 남는다.",
      narration: "선물에서 500만 원 손실을 봤다. 이를 상쇄할 매출이 있을까?",
      mentions: ["500만 원 손실", "밀을 판 농가"],
    },
    {
      label: "밀이 없는 매도자",
      title: "팔 밀이 없다",
      subtitle: "1.1 · 밀 선물 (가정)",
      diagram: reveal(farmRows, 2),
      takeaway: "밀이 없는 매도자는 가격이 올라도 현물로 벌 돈이 없어 500만 원 손실을 그대로 떠안는다.",
      narration: "밀을 판 농가는 매출 3500만 원에서 500만 원 손실을 뺀다. 밀이 없으면 손실만 남는다.",
      mentions: ["500만 원 손실", "밀이 없는 매도자"],
    },
  ],
};
