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

const choiceRows = [["주식 매수", "주가 하락"], ["선도 매수", "약속대로 매수"], ["콜 매수", "포기 가능"]] as const;

export const CALL_CHOICE: ShortExplainerSpec = {
  id: "fn-call-choice",
  tag: "거래",
  question: "값이 내려도 사야 할까?",
  scenes: [
    {
      label: "주식 매수",
      title: "사려던 주식이 싸졌다",
      subtitle: "1.2 · 콜옵션",
      diagram: reveal(choiceRows, 0),
      takeaway: "주식 매수 가격을 정한 뒤 주가가 떨어졌다. 사지 않을 수 있을까?",
      narration: "선택할 수 있는 권리에는 값을 지불해야 한다.",
      mentions: ["주식 매수"],
    },
    {
      label: "선도 매수",
      title: "거래를 약속한 쪽",
      subtitle: "1.2 · 콜옵션",
      diagram: reveal(choiceRows, 1),
      takeaway: "선도 매수자는 더 싸게 살 기회가 있어도 약속대로 매수해야 한다.",
      narration: "주식 매수 가격을 정한 뒤 주가가 떨어졌다. 사지 않을 수 있을까?",
      mentions: ["약속대로 매수", "주식 매수"],
    },
    {
      label: "콜 매수",
      title: "권리를 산 쪽",
      subtitle: "1.2 · 콜옵션",
      diagram: reveal(choiceRows, 2),
      takeaway: "콜 매수자는 행사하지 않을 수 있지만 처음에 낸 돈은 돌려받지 못한다.",
      narration: "선도 매수자는 약속대로 거래한다. 콜 매수자는 불리한 가격에 사지 않아도 된다.",
      mentions: ["선도 매수", "선도 매수"],
    },
  ],
};

const dutyRows = [["콜 한 단위", "행사할 때"], ["매수자", "행사 여부 결정"], ["매도자", "약속대로 이행"]] as const;

export const CALL_DUTY: ShortExplainerSpec = {
  id: "fn-call-duty",
  tag: "의무",
  question: "누구의 선택이 우선일까?",
  scenes: [
    {
      label: "콜 한 단위",
      title: "거래를 맺는다",
      subtitle: "1.2 · 콜옵션",
      diagram: reveal(dutyRows, 0),
      takeaway: "콜 한 단위를 사고팔면 누가 행사할지 결정할까?",
      narration: "매수자는 처음에 권리의 값을 내고 매도자는 그 돈을 받는다.",
      mentions: ["콜 한 단위", "매수자"],
    },
    {
      label: "매수자",
      title: "프리미엄을 낸다",
      subtitle: "1.2 · 콜옵션",
      diagram: reveal(dutyRows, 1),
      takeaway: "매수자는 유리할 때만 행사할 수 있다.",
      narration: "콜 한 단위를 사고팔면 누가 행사할지 결정할까?",
      mentions: ["콜 한 단위", "매수자"],
    },
    {
      label: "매도자",
      title: "프리미엄을 받는다",
      subtitle: "1.2 · 콜옵션",
      diagram: reveal(dutyRows, 2),
      takeaway: "매도자는 매수자가 행사하면 약속대로 이행해야 한다.",
      narration: "매수자가 행사 여부를 정하면 매도자는 그 선택에 따라야 한다.",
      mentions: ["약속대로 이행", "매수자"],
    },
  ],
};

const costRows = [["구입비 8", "만기 순손익"], ["주가 108", "본전"], ["주가 120", "순이익 12"]] as const;

export const CALL_COST: ShortExplainerSpec = {
  id: "fn-call-cost",
  tag: "본전",
  question: "처음 낸 8을 회수했을까?",
  scenes: [
    {
      label: "구입비 8",
      title: "순손익을 구한다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(costRows, 0),
      takeaway: "100에 살 권리의 차액에서 구입비 8을 빼면 만기 순손익이 나온다.",
      narration: "금액은 한 단위를 기준으로 했다. 거래비용과 이자, 세금은 뺐다.",
      mentions: ["만기 순손익", "구입비 8"],
    },
    {
      label: "주가 108",
      title: "차액이 8이면",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(costRows, 1),
      takeaway: "주가 108에서 100에 사면 차액 8로 구입비를 메워 본전이다.",
      narration: "100에 살 권리의 차액에서 구입비 8을 빼면 만기 순손익이 나온다.",
      mentions: ["만기 순손익", "주가 108"],
    },
    {
      label: "주가 120",
      title: "차액이 20이면",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(costRows, 2),
      takeaway: "주가 120에서 100에 사면 차액 20에서 8을 빼도 순이익 12가 남는다.",
      narration: "주가 108에서는 구입비 8을 회수한다. 주가 120이면 20을 얻어 12가 남는다.",
      mentions: ["주가 108", "주가 120"],
    },
  ],
};

const unitRows = [["계약 수량", "행사 가치"], ["한 주", "20"], ["100주", "2000"]] as const;

export const CALL_UNIT: ShortExplainerSpec = {
  id: "fn-call-unit",
  tag: "단위",
  question: "한 계약은 몇 주일까?",
  scenes: [
    {
      label: "계약 수량",
      title: "단위를 찾는다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(unitRows, 0),
      takeaway: "계약 수량을 알아야 한 계약의 행사 가치를 구할 수 있다.",
      narration: "지수옵션에는 포인트를 돈으로 바꾸는 별도 승수가 있다.",
      mentions: ["계약 수량", "행사 가치"],
    },
    {
      label: "한 주",
      title: "한 주의 차액",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(unitRows, 1),
      takeaway: "한 주를 100에 살 권리로 120짜리 주식을 사면 차액은 20이다.",
      narration: "계약 수량을 알아야 한 계약의 행사 가치를 구할 수 있다.",
      mentions: ["계약 수량", "행사 가치"],
    },
    {
      label: "100주",
      title: "계약의 차액",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(unitRows, 2),
      takeaway: "한 계약이 100주라면 20에 100을 곱한다. 행사 가치는 2000이다.",
      narration: "한 주에서 20이 생기면 100주 계약의 행사 가치는 2000이다.",
      mentions: ["행사 가치", "100주"],
    },
  ],
};

const dateRows = [["행사가 100", "남은 시간"], ["만기 전", "120도 가능"], ["만기 주가 90", "행사 가치 0"]] as const;

export const CALL_DATE: ShortExplainerSpec = {
  id: "fn-call-date",
  tag: "기간",
  question: "남은 시간이 왜 중요할까?",
  scenes: [
    {
      label: "행사가 100",
      title: "오늘의 주가는 90이다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(dateRows, 0),
      takeaway: "행사가 100인 콜의 즉시 행사 가치는 없다.",
      narration: "주가가 크게 오르면 처음에 8을 받은 매도자가 그보다 훨씬 큰 차액을 감당할 수도 있다.",
      mentions: ["행사가 100"],
    },
    {
      label: "만기 전",
      title: "시간이 남았다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(dateRows, 1),
      takeaway: "만기 전에는 120까지 오를 가능성에 값이 붙을 수 있다.",
      narration: "행사가 100인 콜의 즉시 행사 가치는 없다.",
      mentions: ["행사가 100", "만기 전"],
    },
    {
      label: "만기 주가 90",
      title: "더는 기다리지 못한다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(dateRows, 2),
      takeaway: "만기 주가 90이라면 100에 살 권리의 행사 가치는 0이다.",
      narration: "만기 전에는 주가가 오를 수 있지만 만기 주가 90이라면 더 기다릴 수 없다.",
      mentions: ["만기 주가 90", "만기 주가 90"],
    },
  ],
};

const putRows = [["주가 90", "행사가 100"], ["콜 매수", "사지 않는다"], ["풋 매수", "100에 판다"]] as const;

export const CALL_PUT: ShortExplainerSpec = {
  id: "fn-call-put",
  tag: "콜과 풋",
  question: "살 권리와 팔 권리의 차이는?",
  scenes: [
    {
      label: "주가 90",
      title: "두 권리를 나란히 둔다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(putRows, 0),
      takeaway: "주가 90에 행사가 100인 두 옵션을 비교한다.",
      narration: "만기에 행사할 수 있다고 두었다. 두 권리의 구입비는 아직 빼지 않았다.",
      mentions: ["행사가 100", "주가 90"],
    },
    {
      label: "콜 매수",
      title: "콜을 샀다면",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(putRows, 1),
      takeaway: "콜 매수자는 90에 살 수 있는 주식을 100에 사지 않는다.",
      narration: "주가 90에 행사가 100인 두 옵션을 비교한다.",
      mentions: ["행사가 100", "사지 않는다"],
    },
    {
      label: "풋 매수",
      title: "풋을 샀다면",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(putRows, 2),
      takeaway: "풋 매수자는 90짜리 주식을 100에 팔아 차액 10을 얻을 수 있다.",
      narration: "주가 90이면 100에 살 권리는 쓰지 않아도 된다. 100에 팔 권리의 가치는 10이다.",
      mentions: ["주가 90", "풋 매수"],
    },
  ],
};

const limitRows = [["콜 매수자", "행사가 100"], ["주가 90", "포기하고 −8"], ["주가 120", "행사하고 +12"]] as const;

export const CALL_LIMIT: ShortExplainerSpec = {
  id: "fn-call-limit",
  tag: "선택",
  question: "매수자의 손실은 어디까지일까?",
  scenes: [
    {
      label: "콜 매수자",
      title: "행사 여부를 고른다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(limitRows, 0),
      takeaway: "콜 매수자에게는 행사가 100에 살 권리가 있다.",
      narration: "행사 뒤에 보유하는 주식이나 대출에서 생기는 손실까지 이 한도가 막아 주지는 않는다.",
      mentions: ["행사가 100", "콜 매수자"],
    },
    {
      label: "주가 90",
      title: "불리하면 사지 않는다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(limitRows, 1),
      takeaway: "주가 90에서는 포기하고 구입비 8만 잃는다.",
      narration: "콜 매수자에게는 행사가 100에 살 권리가 있다.",
      mentions: ["행사가 100", "콜 매수자"],
    },
    {
      label: "주가 120",
      title: "유리하면 산다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(limitRows, 2),
      takeaway: "주가 120에서는 20의 차액에서 8을 뺀 12가 남는다.",
      narration: "콜 매수자는 행사하지 않을 수 있어 권리에 낸 8까지만 잃는다.",
      mentions: ["주가 120", "주가 120"],
    },
  ],
};

const moneyRows = [["20−8=12", "적용할 단위"], ["미국 100주", "1200달러"], ["KRX 25만 원", "300만 원"]] as const;

export const CALL_MONEY: ShortExplainerSpec = {
  id: "fn-call-money",
  tag: "시장",
  question: "같은 12는 얼마일까?",
  scenes: [
    {
      label: "20−8=12",
      title: "순손익을 구한다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(moneyRows, 0),
      takeaway: "20−8=12라는 숫자를 돈으로 바꾸려면 적용할 단위를 찾아야 한다.",
      narration: "미국의 조정 계약은 단위가 다를 수 있다. 가정한 한국 지수옵션은 만기에 현금으로 결제한다.",
      mentions: ["20−8=12", "적용할 단위"],
    },
    {
      label: "미국 100주",
      title: "주식 수를 곱한다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(moneyRows, 1),
      takeaway: "미국 100주 계약에서 주당 12달러를 벌면 1200달러다.",
      narration: "20−8=12라는 숫자를 돈으로 바꾸려면 적용할 단위를 찾아야 한다.",
      mentions: ["20−8=12", "미국 100주"],
    },
    {
      label: "KRX 25만 원",
      title: "승수를 곱한다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: reveal(moneyRows, 2),
      takeaway: "KRX 25만 원 승수를 적용하면 12포인트는 300만 원이다.",
      narration: "미국 100주 계약은 1200달러다. KOSPI 200 옵션은 점당 25만 원을 곱한 300만 원이다.",
      mentions: ["KRX 25만 원", "KRX 25만 원"],
    },
  ],
};
