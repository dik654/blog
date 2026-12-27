import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../../components/viz/short-explainer-types.ts";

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

const overviRows = [["건물 감정가", "10억 원"], ["한 해 임대료", "1억 원"], ["비용을 뺀 돈", "8,500만 원"]] as const;

export const RENT_OVERVI: ShortExplainerSpec = {
  id: "fn-rent-overvi",
  tag: "임대료",
  question: "감정가로 배분액을 알 수 있을까?",
  scenes: [
    {
      label: "건물 감정가",
      title: "건물 감정가 · 10억 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "건물 감정가는 평가 시점의 자산 가치다.",
      narration: "앱에 표시된 가격과 투자자가 실제로 받을 돈은 어떻게 다를까?",
      mentions: ["건물 감정가"],
    },
    {
      label: "한 해 임대료",
      title: "한 해 임대료 · 1억 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "한 해 임대료에서 운영비와 보수 등을 뺀다.",
      narration: "건물 감정가는 평가 시점의 자산 가치다.",
      mentions: ["한 해 임대료", "한 해 임대료"],
    },
    {
      label: "비용을 뺀 돈",
      title: "비용을 뺀 돈 · 8,500만 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "건물 감정가보다 임대료와 비용을 알아야 배분액을 계산할 수 있다.",
      narration: "한 해 임대료에서 운영비와 보수 등을 뺀다.",
      mentions: ["한 해 임대료", "한 해 임대료"],
    },
  ],
};

const blackRows = [["원자산", "임대료"], ["수탁자", "자산과 현금"], ["발행회사", "권리와 설명서"]] as const;

export const RENT_BLACK: ShortExplainerSpec = {
  id: "fn-rent-black",
  tag: "신탁",
  question: "누가 무엇을 기록할까?",
  scenes: [
    {
      label: "원자산",
      title: "원자산 · 임대료",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(blackRows, 0),
      takeaway: "원자산인 건물에서 임대료가 나온다.",
      narration: "건물이 임대료를 벌어들여도 투자자가 이를 받으려면 계약상 권리와 기록이 필요하다.",
      mentions: ["원자산", "임대료"],
    },
    {
      label: "수탁자",
      title: "수탁자 · 자산과 현금",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(blackRows, 1),
      takeaway: "수탁자는 신탁계약에 따라 자산을 관리한다.",
      narration: "원자산인 건물에서 임대료가 나온다.",
      mentions: ["원자산", "임대료"],
    },
    {
      label: "발행회사",
      title: "발행회사 · 권리와 설명서",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(blackRows, 2),
      takeaway: "수탁자가 자산과 현금을 관리하고 수익자의 권리를 장부에 적는다.",
      narration: "수탁자는 신탁계약에 따라 자산을 관리한다.",
      mentions: ["자산과 현금", "수탁자"],
    },
  ],
};

const caseRows = [["배분할 현금", "8,500만 원"], ["동일한 권리", "1,000좌"], ["한 좌의 몫", "8만 5천 원"]] as const;

export const RENT_CASE: ShortExplainerSpec = {
  id: "fn-rent-case",
  tag: "배분",
  question: "1,000좌로 나누면?",
  scenes: [
    {
      label: "배분할 현금",
      title: "배분할 현금 · 8,500만 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "배분할 현금은 수입에서 비용을 뺀 금액이다.",
      narration: "임대수입과 비용을 이용해 나눌 수 있는 현금을 계산해 보자.",
      mentions: ["배분할 현금"],
    },
    {
      label: "동일한 권리",
      title: "동일한 권리 · 1,000좌",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "동일한 권리를 전제로 총좌수로 나눈다.",
      narration: "배분할 현금은 수입에서 비용을 뺀 금액이다.",
      mentions: ["배분할 현금", "동일한 권리"],
    },
    {
      label: "한 좌의 몫",
      title: "한 좌의 몫 · 8만 5천 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "동일한 권리의 1,000좌에 똑같이 나누면 좌당 8만 5천 원이다.",
      narration: "동일한 권리를 전제로 총좌수로 나눈다.",
      mentions: ["8만 5천 원", "동일한 권리"],
    },
  ],
};

const needRows = [["부동산 조각", "계약 확인"], ["등기 지분", "직접 소유"], ["신탁 수익권", "현금 청구"]] as const;

export const RENT_NEED: ShortExplainerSpec = {
  id: "fn-rent-need",
  tag: "계약",
  question: "어떤 권리를 샀을까?",
  scenes: [
    {
      label: "부동산 조각",
      title: "부동산 조각 · 계약 확인",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(needRows, 0),
      takeaway: "부동산 조각이라는 이름만 보고 소유권을 알기 어렵다.",
      narration: "건물을 직접 소유하는 경우와 증권에 따라 현금을 청구할 권리를 얻는 경우를 구분한다.",
      mentions: ["부동산 조각"],
    },
    {
      label: "등기 지분",
      title: "등기 지분 · 직접 소유",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(needRows, 1),
      takeaway: "등기 지분이 있으면 건물을 직접 소유한다.",
      narration: "부동산 조각이라는 이름만 보고 소유권을 알기 어렵다.",
      mentions: ["부동산 조각", "등기 지분"],
    },
    {
      label: "신탁 수익권",
      title: "신탁 수익권 · 현금 청구",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(needRows, 2),
      takeaway: "신탁 수익권과 건물의 등기 지분은 권리의 내용이 다르다.",
      narration: "등기 지분이 있으면 건물을 직접 소유한다.",
      mentions: ["신탁 수익권", "신탁 수익권"],
    },
  ],
};

const namesRows = [["투자자 권리", "증권성 판단"], ["발행회사", "투자금 수령"], ["시장 운영자", "기존 권리 거래"]] as const;

export const RENT_NAMES: ShortExplainerSpec = {
  id: "fn-rent-names",
  tag: "업무",
  question: "누가 시장을 운영할까?",
  scenes: [
    {
      label: "투자자 권리",
      title: "투자자 권리 · 증권성 판단",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(namesRows, 0),
      takeaway: "투자자 권리를 확인해 어떤 규율을 적용할지 검토한다.",
      narration: "부동산을 신탁하고 그 수익권을 증권으로 만든 사례에서 발행회사와 유통시장의 역할을 살핀다.",
      mentions: ["투자자 권리", "발행회사"],
    },
    {
      label: "발행회사",
      title: "발행회사 · 투자금 수령",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(namesRows, 1),
      takeaway: "발행회사는 설명서와 권리 구조를 마련한다.",
      narration: "투자자 권리를 확인해 어떤 규율을 적용할지 검토한다.",
      mentions: ["투자자 권리", "발행회사"],
    },
    {
      label: "시장 운영자",
      title: "시장 운영자 · 기존 권리 거래",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(namesRows, 2),
      takeaway: "발행회사와 시장 운영자가 각각 어떤 책임을 지는지 구분한다.",
      narration: "발행회사는 설명서와 권리 구조를 마련한다.",
      mentions: ["시장 운영자", "시장 운영자"],
    },
  ],
};

const mechanRows = [["입금과 비용", "8,500만 원"], ["기준일 좌수", "1,000좌"], ["명부 대조", "8만 5천 원"]] as const;

export const RENT_MECHAN: ShortExplainerSpec = {
  id: "fn-rent-mechan",
  tag: "대조",
  question: "지급 전에 대조할 자료는?",
  scenes: [
    {
      label: "입금과 비용",
      title: "입금과 비용 · 8,500만 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "입금과 비용은 계약과 증빙으로 확인한다.",
      narration: "좌당 배분액이 계산과 일치하는지 보려면 어떤 자료를 대조해야 할까?",
      mentions: ["입금과 비용"],
    },
    {
      label: "기준일 좌수",
      title: "기준일 좌수 · 1,000좌",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "기준일 좌수와 거래 결제 시각을 함께 살핀다.",
      narration: "입금과 비용은 계약과 증빙으로 확인한다.",
      mentions: ["입금과 비용", "기준일 좌수"],
    },
    {
      label: "명부 대조",
      title: "명부 대조 · 8만 5천 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "기준일 좌수와 권리자를 확인하고 배분액을 지급한다.",
      narration: "기준일 좌수와 거래 결제 시각을 함께 살핀다.",
      mentions: ["기준일 좌수", "기준일 좌수"],
    },
  ],
};

const sourceRows = [["2022년 지침", "권리의 실질"], ["사업 운영", "수익 의존도"], ["증권 해당", "규제 확인"]] as const;

export const RENT_SOURCE: ShortExplainerSpec = {
  id: "fn-rent-source",
  tag: "기준",
  question: "공동구매는 모두 증권일까?",
  scenes: [
    {
      label: "2022년 지침",
      title: "2022년 지침 · 권리의 실질",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(sourceRows, 0),
      takeaway: "2022년 지침에서 상품 이름보다 실제 권리를 본다.",
      narration: "상품을 부르는 이름만 보고 증권인지 판단할 수 없는 이유를 제도에서 찾아보자.",
      mentions: ["2022년 지침"],
    },
    {
      label: "사업 운영",
      title: "사업 운영 · 수익 의존도",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(sourceRows, 1),
      takeaway: "사업 운영을 다른 사람에게 맡기고 그 성과를 받는지도 따진다.",
      narration: "2022년 지침에서 상품 이름보다 실제 권리를 본다.",
      mentions: ["2022년 지침", "사업 운영"],
    },
    {
      label: "증권 해당",
      title: "증권 해당 · 규제 확인",
      subtitle: "4.4 · 신탁 수익",
      diagram: reveal(sourceRows, 2),
      takeaway: "2022년 지침은 계약과 사업 구조를 사안별로 살피도록 한다.",
      narration: "사업 운영을 다른 사람에게 맡기고 그 성과를 받는지도 따진다.",
      mentions: ["2022년 지침", "사업 운영"],
    },
  ],
};

const limitsRows = [["공실 증가", "수입 감소"], ["배분할 현금", "5,000만 원"], ["좌당 금액", "5만 원"]] as const;

export const RENT_LIMITS: ShortExplainerSpec = {
  id: "fn-rent-limits",
  tag: "공실",
  question: "배분할 돈이 줄면?",
  scenes: [
    {
      label: "공실 증가",
      title: "공실 증가 · 수입 감소",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "공실 증가나 수선비 지출이 배분액에 영향을 준다.",
      narration: "권리를 지키는 제도가 있어도 임대수입과 매도 가격은 달라질 수 있다.",
      mentions: ["공실 증가"],
    },
    {
      label: "배분할 현금",
      title: "배분할 현금 · 5,000만 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "배분할 현금이 5,000만 원으로 줄어든 경우다.",
      narration: "공실 증가나 수선비 지출이 배분액에 영향을 준다.",
      mentions: ["5,000만 원", "배분할 현금"],
    },
    {
      label: "좌당 금액",
      title: "좌당 금액 · 5만 원",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "공실 증가로 나눌 돈이 줄면 감정가가 같아도 좌당 금액은 줄어든다.",
      narration: "배분할 현금이 5,000만 원으로 줄어든 경우다.",
      mentions: ["5,000만 원", "배분할 현금"],
    },
  ],
};
