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

const rightRows = [["같은 지수", "내 권리"], ["ETF", "펀드 지분"], ["ETN", "돈 받을 권리"]] as const;

export const FUND_RIGHT: ShortExplainerSpec = {
  id: "fn-fund-right",
  tag: "주인",
  question: "모두 같은 돈을 받을까?",
  scenes: [
    {
      label: "같은 지수",
      title: "가격이 나란히 올랐다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(rightRows, 0),
      takeaway: "같은 지수에 따라 두 상품이 올라도 내 권리까지 같다고 볼 수 있을까?",
      narration: "발행자가 문을 닫았을 때 누구에게 무엇을 청구할 수 있을지부터 생각해 보자.",
      mentions: ["같은 지수", "내 권리"],
    },
    {
      label: "ETF",
      title: "재산에 대한 권리",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(rightRows, 1),
      takeaway: "ETF 투자자는 펀드가 가진 재산에 대해 지분을 갖는다.",
      narration: "같은 지수에 따라 두 상품이 올라도 내 권리까지 같다고 볼 수 있을까?",
      mentions: ["같은 지수", "내 권리"],
    },
    {
      label: "ETN",
      title: "발행자에 대한 권리",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(rightRows, 2),
      takeaway: "ETN 투자자는 약정에 따라 발행자에게 돈 받을 권리를 갖는다.",
      narration: "따라가는 지수가 같아도 한쪽은 펀드 지분을, 다른 쪽은 발행자에게 돈 받을 권리를 갖는다.",
      mentions: ["돈 받을 권리", "펀드 지분"],
    },
  ],
};

const payRows = [["투자자의 돈", "계약 내용"], ["공동 투자", "자산을 나눠 가짐"], ["지급 약속", "회사가 갚음"]] as const;

export const FUND_PAY: ShortExplainerSpec = {
  id: "fn-fund-pay",
  tag: "계약",
  question: "돈을 내고 무엇을 얻을까?",
  scenes: [
    {
      label: "투자자의 돈",
      title: "보관과 지급을 나눈다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(payRows, 0),
      takeaway: "투자자의 돈을 누가 보관하고 누구에게 갚을 의무가 있는지 계약 내용을 살핀다.",
      narration: "이 권리를 얼마에 되팔 수 있을지는 시장에서 정해진다.",
      mentions: ["투자자의 돈", "계약 내용"],
    },
    {
      label: "공동 투자",
      title: "여럿이 재산을 보유한다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(payRows, 1),
      takeaway: "공동 투자에서는 돈을 모아 자산을 산 뒤 각 사람의 몫을 기록한다.",
      narration: "투자자의 돈을 누가 보관하고 누구에게 갚을 의무가 있는지 계약 내용을 살핀다.",
      mentions: ["투자자의 돈", "계약 내용"],
    },
    {
      label: "지급 약속",
      title: "회사가 지급을 약속한다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(payRows, 2),
      takeaway: "지급 약속이 담긴 계약은 정해 둔 계산에 따라 회사가 돈을 갚아야 한다.",
      narration: "공동 투자라면 재산 중 내 몫이 생긴다. 지급 약속이라면 회사가 돈을 갚을 의무를 진다.",
      mentions: ["공동 투자", "지급 약속"],
    },
  ],
};

const priceRows = [["ETF 한 좌", "가격의 근거"], ["펀드 장부", "순자산 1만 원"], ["매매 주문", "체결 1만100원"]] as const;

export const FUND_PRICE: ShortExplainerSpec = {
  id: "fn-fund-price",
  tag: "가격",
  question: "100원 차이는 왜 생길까?",
  scenes: [
    {
      label: "ETF 한 좌",
      title: "같은 한 좌를 비교한다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(priceRows, 0),
      takeaway: "ETF 한 좌의 가격이 장부와 시장에서 각각 어떻게 정해지는지 살펴보자.",
      narration: "큰 거래자가 새 지분을 받아 시장에 팔면 두 가격이 가까워질 수 있다.",
      mentions: ["ETF 한 좌"],
    },
    {
      label: "펀드 장부",
      title: "자산에서 빚을 뺀다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(priceRows, 1),
      takeaway: "펀드 장부에 적힌 순자산 1억 원을 1만 좌로 나누면 한 좌는 1만 원이다.",
      narration: "ETF 한 좌의 가격이 장부와 시장에서 각각 어떻게 정해지는지 살펴보자.",
      mentions: ["ETF 한 좌", "펀드 장부"],
    },
    {
      label: "매매 주문",
      title: "주문이 서로 맞는다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(priceRows, 2),
      takeaway: "매매 주문이 1만100원에 맞으면 순자산보다 100원 높은 가격에 거래된다.",
      narration: "펀드 장부에서 구한 순자산 1만 원과 매매 주문이 만나 정해진 체결가는 100원 차이다.",
      mentions: ["순자산 1만 원", "펀드 장부"],
    },
  ],
};

const holdRows = [["100개 회사", "관리할 대상"], ["직접 보유", "종목별 주식"], ["펀드 투자", "내 지분"]] as const;

export const FUND_HOLD: ShortExplainerSpec = {
  id: "fn-fund-hold",
  tag: "보유",
  question: "종목마다 따로 팔아야 할까?",
  scenes: [
    {
      label: "100개 회사",
      title: "여러 종목을 갖는다면",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(holdRows, 0),
      takeaway: "100개 회사의 주식을 가지려면 무엇을 관리해야 할까?",
      narration: "펀드 투자에서는 투자자가 모든 종목을 직접 관리할 필요가 없다.",
      mentions: ["100개 회사", "펀드 투자"],
    },
    {
      label: "직접 보유",
      title: "주식을 각각 보유한다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(holdRows, 1),
      takeaway: "직접 보유하면 각 회사 주식을 사고팔 때 종목별로 챙겨야 한다.",
      narration: "100개 회사의 주식을 가지려면 무엇을 관리해야 할까?",
      mentions: ["100개 회사", "직접 보유"],
    },
    {
      label: "펀드 투자",
      title: "펀드 지분을 보유한다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(holdRows, 2),
      takeaway: "펀드 투자에서는 자산을 한 종목씩 정리하지 않고도 시장에서 내 지분만 팔 수 있다.",
      narration: "여러 사람의 돈을 모으면 100개 회사의 주식을 담고도 시장에서 내 지분만 팔 수 있다.",
      mentions: ["100개 회사", "펀드 투자"],
    },
  ],
};

const trackRows = [["ETF", "두 비교 기준"], ["체결가와 NAV", "괴리"], ["펀드와 지수 수익", "추적 차이"]] as const;

export const FUND_TRACK: ShortExplainerSpec = {
  id: "fn-fund-track",
  tag: "구분",
  question: "어떤 차이를 재는 걸까?",
  scenes: [
    {
      label: "ETF",
      title: "두 숫자를 짝짓는다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(trackRows, 0),
      takeaway: "ETF의 가격과 성과를 비교하려면 각각 어떤 기준이 필요할까?",
      narration: "NAV는 자산에서 부채를 뺀 순자산가치다. ETN은 발행자가 갚을 채무다.",
      mentions: ["ETF"],
    },
    {
      label: "체결가와 NAV",
      title: "거래한 값이 다르다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(trackRows, 1),
      takeaway: "체결가와 NAV 사이의 괴리는 한 좌가 얼마나 비싸거나 싸게 거래됐는지 보여 준다.",
      narration: "ETF의 가격과 성과를 비교하려면 각각 어떤 기준이 필요할까?",
      mentions: ["체결가와 NAV", "체결가와 NAV"],
    },
    {
      label: "펀드와 지수 수익",
      title: "같은 기간에 번 돈이 다르다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: reveal(trackRows, 2),
      takeaway: "펀드와 지수의 수익률을 비교해 추적 차이를 살핀다.",
      narration: "ETF 체결가와 좌당 NAV를 비교하면 괴리가, 지수와 펀드의 성과를 비교하면 추적 차이가 보인다.",
      mentions: ["추적 차이", "ETF"],
    },
  ],
};

const shareRows = [["순자산 1억 원", "1만 좌로 나눔"], ["한 좌의 몫", "1만 원"], ["시장 체결가", "1만100원"]] as const;

export const FUND_SHARE: ShortExplainerSpec = {
  id: "fn-fund-share",
  tag: "지분",
  question: "한 좌는 누구의 몫일까?",
  scenes: [
    {
      label: "순자산 1억 원",
      title: "재산을 나눈다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(shareRows, 0),
      takeaway: "순자산 1억 원을 1만 좌로 나눈 미국 ETF를 가정한다.",
      narration: "SEC가 설명한 미국 투자회사법상 해당 ETF를 예로 든다. 다른 상장상품은 법적 구조를 따로 살핀다.",
      mentions: ["순자산 1억 원"],
    },
    {
      label: "한 좌의 몫",
      title: "장부에서 지분을 구한다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(shareRows, 1),
      takeaway: "한 좌의 몫은 전체 재산의 1만분의 1이다. 금액으로는 1만 원이다.",
      narration: "순자산 1억 원을 1만 좌로 나눈 미국 ETF를 가정한다.",
      mentions: ["순자산 1억 원", "한 좌의 몫"],
    },
    {
      label: "시장 체결가",
      title: "시장의 가격과 비교한다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(shareRows, 2),
      takeaway: "시장 체결가가 1만100원이어도 한 좌의 몫을 계산하는 기준은 같다.",
      narration: "순자산 1억 원 중 한 좌의 몫은 1만 원이다. 1만100원에 샀다고 그 몫이 더 커지지 않는다.",
      mentions: ["순자산 1억 원", "한 좌의 몫"],
    },
  ],
};

const sellRows = [["1만100원 매수", "곧바로 매도"], ["상대방 매수 호가", "1만 원"], ["내 매매 손익", "100원 손실"]] as const;

export const FUND_SELL: ShortExplainerSpec = {
  id: "fn-fund-sell",
  tag: "매도",
  question: "지수가 그대로면 손익은?",
  scenes: [
    {
      label: "1만100원 매수",
      title: "매매 가격을 맞대 본다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(sellRows, 0),
      takeaway: "1만100원 매수 직후 시장에서 바로 되판다고 하자.",
      narration: "펀드 보수와 세금, 환율, 분배금을 어떻게 재투자하는지도 수익에 영향을 준다.",
      mentions: ["1만100원 매수"],
    },
    {
      label: "상대방 매수 호가",
      title: "얼마에 사 줄까?",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(sellRows, 1),
      takeaway: "상대방 매수 호가가 1만 원이면 그 가격에 팔 수 있다.",
      narration: "1만100원 매수 직후 시장에서 바로 되판다고 하자.",
      mentions: ["1만100원 매수", "상대방 매수 호가"],
    },
    {
      label: "내 매매 손익",
      title: "두 가격을 뺀다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: reveal(sellRows, 2),
      takeaway: "1만 원에서 1만100원을 빼면 100원 손실이다.",
      narration: "1만100원에 사서 1만 원에 바로 팔면 지수가 그대로여도 100원 손실이다.",
      mentions: ["100원 손실", "1만 원"],
    },
  ],
};
