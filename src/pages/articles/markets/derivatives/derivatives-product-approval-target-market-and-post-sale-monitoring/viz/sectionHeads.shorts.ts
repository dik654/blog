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

const overviRows = [["투자액 100", "만기 지수"], ["80 이상", "지급 108"], ["지수 60", "지급 60"]] as const;

export const PROD_OVERVI: ShortExplainerSpec = {
  id: "fn-prod-overvi",
  tag: "손익",
  question: "만기에 얼마를 받을까?",
  scenes: [
    {
      label: "투자액 100",
      title: "투자액 100 · 만기 지수",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "투자액 100인 상품의 두 가지 경우를 비교한다.",
      narration: "원금 100을 넣는 구조화 상품을 설계한다고 하자.",
      mentions: ["투자액 100"],
    },
    {
      label: "80 이상",
      title: "80 이상 · 지급 108",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "만기 지수가 80 이상이면 지급액은 108로 같다.",
      narration: "투자액 100인 상품의 두 가지 경우를 비교한다.",
      mentions: ["투자액 100", "만기 지수"],
    },
    {
      label: "지수 60",
      title: "지수 60 · 지급 60",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**투자액 100**이 같아도 만기 지수에 따라 받는 금액은 달라진다.",
      narration: "만기 지수가 80 이상이면 지급액은 108로 같다.",
      mentions: ["투자액 100", "만기 지수"],
    },
  ],
};

const blackRows = [["상품 심사", "손실 가능성"], ["제조자", "목표 고객"], ["판매자", "판매 경로"]] as const;

export const PROD_BLACK: ShortExplainerSpec = {
  id: "fn-prod-black",
  tag: "담당자",
  question: "누가 판매 조건을 정할까?",
  scenes: [
    {
      label: "상품 심사",
      title: "상품 심사 · 손실 가능성",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(blackRows, 0),
      takeaway: "상품 심사에서는 비용과 이해상충도 살핀다.",
      narration: "상품을 만든 회사와 판매하는 회사는 출시한 뒤에도 판매 자료를 나눠 검토한다.",
      mentions: ["상품 심사", "판매자"],
    },
    {
      label: "제조자",
      title: "제조자 · 목표 고객",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(blackRows, 1),
      takeaway: "제조자는 누가 이 손실을 감당할 수 있을지 검토한다.",
      narration: "상품 심사에서는 비용과 이해상충도 살핀다.",
      mentions: ["상품 심사", "제조자"],
    },
    {
      label: "판매자",
      title: "판매자 · 판매 경로",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(blackRows, 2),
      takeaway: "**제조자**가 정한 고객 범위에 판매자가 실제 고객 정보를 대조한다.",
      narration: "제조자는 누가 이 손실을 감당할 수 있을지 검토한다.",
      mentions: ["제조자", "판매자"],
    },
  ],
};

const picturRows = [["최초 승인", "시장 가정"], ["출시 전", "손실 시험"], ["출시 뒤", "민원과 손실"]] as const;

export const PROD_PICTUR: ShortExplainerSpec = {
  id: "fn-prod-pictur",
  tag: "점검",
  question: "어떤 기록을 다시 볼까?",
  scenes: [
    {
      label: "최초 승인",
      title: "최초 승인 · 시장 가정",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(picturRows, 0),
      takeaway: "최초 승인 때 시장 급락과 유동성 부족을 가정한다.",
      narration: "처음 설계한 조건과 판매 후 자료를 대조해 무엇을 바꿀지 정한다.",
      mentions: ["최초 승인"],
    },
    {
      label: "출시 전",
      title: "출시 전 · 손실 시험",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(picturRows, 1),
      takeaway: "출시 전에는 발행자가 부도날 때의 손실도 살핀다.",
      narration: "최초 승인 때 시장 급락과 유동성 부족을 가정한다.",
      mentions: ["최초 승인", "출시 전"],
    },
    {
      label: "출시 뒤",
      title: "출시 뒤 · 민원과 손실",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(picturRows, 2),
      takeaway: "**출시 뒤** 판매 자료를 최초 승인 때 세운 가정과 비교한다.",
      narration: "출시 전에는 발행자가 부도날 때의 손실도 살핀다.",
      mentions: ["최초 승인", "출시 전"],
    },
  ],
};

const needRows = [["손실 40", "감당 여부"], ["상품 심사", "비용과 구조"], ["개별 판단", "고객 적합성"]] as const;

export const PROD_NEED: ShortExplainerSpec = {
  id: "fn-prod-need",
  tag: "적합성",
  question: "고객이 이해하면 충분할까?",
  scenes: [
    {
      label: "손실 40",
      title: "손실 40 · 감당 여부",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "손실 40을 감당할 수 있는 고객도 상품 설계에 따라 불리할 수 있다.",
      narration: "고객 한 사람에게 적합하더라도 상품 설계 자체에 문제가 있을 수 있다.",
      mentions: ["손실 40"],
    },
    {
      label: "상품 심사",
      title: "상품 심사 · 비용과 구조",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "상품 심사에서는 지급 구조가 복잡해진 이유도 확인한다.",
      narration: "손실 40을 감당할 수 있는 고객도 상품 설계에 따라 불리할 수 있다.",
      mentions: ["손실 40", "상품 심사"],
    },
    {
      label: "개별 판단",
      title: "개별 판단 · 고객 적합성",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "한 사람이 **손실 40**을 감당해도 상품의 설계와 비용이 적절한지 살핀다.",
      narration: "상품 심사에서는 지급 구조가 복잡해진 이유도 확인한다.",
      mentions: ["손실 40", "상품 심사"],
    },
  ],
};

const namesRows = [["판매 대상", "지급 조건"], ["목표시장", "필요에 맞음"], ["반대시장", "손실 감당 불가"]] as const;

export const PROD_NAMES: ShortExplainerSpec = {
  id: "fn-prod-names",
  tag: "시장",
  question: "어떤 고객에게 맞지 않을까?",
  scenes: [
    {
      label: "판매 대상",
      title: "판매 대상 · 지급 조건",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(namesRows, 0),
      takeaway: "판매 대상을 정할 때는 고객의 필요와 지식도 고려한다.",
      narration: "상품이 맞는 고객과 맞지 않는 고객을 가려내고 실제로 누구에게 팔렸는지 살핀다.",
      mentions: ["판매 대상"],
    },
    {
      label: "목표시장",
      title: "목표시장 · 필요에 맞음",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(namesRows, 1),
      takeaway: "목표시장에 속해도 판매 시점에 개별 판단이 필요하다.",
      narration: "판매 대상을 정할 때는 고객의 필요와 지식도 고려한다.",
      mentions: ["판매 대상", "목표시장"],
    },
    {
      label: "반대시장",
      title: "반대시장 · 손실 감당 불가",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(namesRows, 2),
      takeaway: "원금 손실을 감당할 수 없는 고객은 이 예에서 **반대시장**에 속한다.",
      narration: "목표시장에 속해도 판매 시점에 개별 판단이 필요하다.",
      mentions: ["목표시장", "반대시장"],
    },
  ],
};

const sourceRows = [["FCA 규칙", "상품 위험"], ["출시 전", "사전 승인"], ["중요한 변화", "재검토"]] as const;

export const PROD_SOURCE: ShortExplainerSpec = {
  id: "fn-prod-source",
  tag: "영국",
  question: "언제 다시 심사할까?",
  scenes: [
    {
      label: "FCA 규칙",
      title: "FCA 규칙 · 상품 위험",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(sourceRows, 0),
      takeaway: "FCA 규칙의 적용 대상인 제조자가 고객과 상품 위험을 확인한다.",
      narration: "영국 금융행위감독청(FCA)이 제조자에게 요구하는 절차를 확인한다.",
      mentions: ["FCA 규칙", "상품 위험"],
    },
    {
      label: "출시 전",
      title: "출시 전 · 사전 승인",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(sourceRows, 1),
      takeaway: "출시 전에는 신상품과 중요한 변경 사항을 승인한다.",
      narration: "FCA 규칙의 적용 대상인 제조자가 고객과 상품 위험을 확인한다.",
      mentions: ["FCA 규칙", "상품 위험"],
    },
    {
      label: "중요한 변화",
      title: "중요한 변화 · 재검토",
      subtitle: "5.4 · 상품 심사",
      diagram: reveal(sourceRows, 2),
      takeaway: "영국의 **FCA 규칙**은 중요한 변화 뒤 목표시장과 판매 방식도 검토하게 한다.",
      narration: "출시 전에는 신상품과 중요한 변경 사항을 승인한다.",
      mentions: ["FCA 규칙", "중요한 변화"],
    },
  ],
};

const limitsRows = [["민원 8건", "과거와 비교"], ["판매량 증가", "고객 유형"], ["시장 급변", "손실 원인"]] as const;

export const PROD_LIMITS: ShortExplainerSpec = {
  id: "fn-prod-limits",
  tag: "해석",
  question: "민원 8건이면 결함일까?",
  scenes: [
    {
      label: "민원 8건",
      title: "민원 8건 · 과거와 비교",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "민원 8건을 이전 기간의 민원과 비교한다.",
      narration: "민원이 늘어난 이유를 알아야 어떤 조치를 취할지 정할 수 있다.",
      mentions: ["민원 8건"],
    },
    {
      label: "판매량 증가",
      title: "판매량 증가 · 고객 유형",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "판매량 증가와 고객 유형 변화도 함께 살핀다.",
      narration: "민원 8건을 이전 기간의 민원과 비교한다.",
      mentions: ["판매량 증가", "판매량 증가"],
    },
    {
      label: "시장 급변",
      title: "시장 급변 · 손실 원인",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**민원 8건**만으로 상품 결함을 단정하기 어렵다.",
      narration: "판매량 증가와 고객 유형 변화도 함께 살핀다.",
      mentions: ["판매량 증가", "판매량 증가"],
    },
  ],
};
