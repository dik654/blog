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

const navRows = [["처음 NAV 100", "재투자 안 함"], ["남은 자산 88", "분배금 12"], ["합계 100", "총수익률 0%"]] as const;

export const COVER_NAV: ShortExplainerSpec = {
  id: "fn-cover-nav",
  tag: "합산",
  question: "분배금 12를 벌었을까?",
  scenes: [
    {
      label: "처음 NAV 100",
      title: "투자한 원금을 찾는다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(navRows, 0),
      takeaway: "처음 NAV 100에 한 좌를 샀고 분배금은 다시 투자하지 않는다.",
      narration: "받은 돈을 다시 투자하지 않은 단순 계산이다.",
      mentions: ["처음 NAV 100"],
    },
    {
      label: "남은 자산 88",
      title: "계좌와 현금을 합친다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(navRows, 1),
      takeaway: "남은 자산 88과 분배금 12는 둘 다 투자자의 재산이다.",
      narration: "처음 NAV 100에 한 좌를 샀고 분배금은 다시 투자하지 않는다.",
      mentions: ["처음 NAV 100", "남은 자산 88"],
    },
    {
      label: "합계 100",
      title: "처음 값과 비교한다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(navRows, 2),
      takeaway: "합계 100이 처음과 같아 총수익률 0%다.",
      narration: "처음 NAV 100에서 88로 내리고 분배금 12를 받았다면 합계 100이다. 번 돈은 없다.",
      mentions: ["처음 NAV 100", "총수익률 0%"],
    },
  ],
};

const saleRows = [["주식을 보유", "주가 변화"], ["약정가 초과", "초과분을 넘김"], ["주가 하락", "보유자가 부담"]] as const;

export const COVER_SALE: ShortExplainerSpec = {
  id: "fn-cover-sale",
  tag: "약속",
  question: "현금을 왜 먼저 받을까?",
  scenes: [
    {
      label: "주식을 보유",
      title: "권리를 판다",
      subtitle: "1.3 · 커버드콜",
      diagram: reveal(saleRows, 0),
      takeaway: "주식을 보유한 사람이 상대에게 미리 정한 가격에 살 권리를 판다.",
      narration: "상대는 시장에서 더 싸게 살 수 있다면 권리를 쓰지 않을 수 있다.",
      mentions: ["주식을 보유"],
    },
    {
      label: "약정가 초과",
      title: "가격이 오르면",
      subtitle: "1.3 · 커버드콜",
      diagram: reveal(saleRows, 1),
      takeaway: "약정가 초과분은 권리를 산 사람에게 돌아간다.",
      narration: "주식을 보유한 사람이 상대에게 미리 정한 가격에 살 권리를 판다.",
      mentions: ["주식을 보유", "약정가 초과"],
    },
    {
      label: "주가 하락",
      title: "가격이 내리면",
      subtitle: "1.3 · 커버드콜",
      diagram: reveal(saleRows, 2),
      takeaway: "주가 하락에 따른 손실은 주식 보유자가 부담한다. 먼저 받은 돈만큼만 손실이 줄어든다.",
      narration: "주식을 보유한 사람은 먼저 돈을 받고 약정가 초과분을 넘긴다. 주가가 내리면 손실을 입는다.",
      mentions: ["보유자가 부담", "주식을 보유"],
    },
  ],
};

const downRows = [["1만 달러 투자", "주가 90달러"], ["주식 9000달러", "현금 300달러"], ["총 9300달러", "700달러 손실"]] as const;

export const COVER_DOWN: ShortExplainerSpec = {
  id: "fn-cover-down",
  tag: "현금",
  question: "받은 현금으로 충분할까?",
  scenes: [
    {
      label: "1만 달러 투자",
      title: "주식 100주를 산다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(downRows, 0),
      takeaway: "1만 달러 투자 후 주가가 90달러로 내렸다.",
      narration: "주당 100달러로 산 주식 100주에 콜을 팔아 주당 3달러를 받았다고 가정한다.",
      mentions: ["1만 달러 투자"],
    },
    {
      label: "주식 9000달러",
      title: "가진 주식에 현금을 더한다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(downRows, 1),
      takeaway: "주식 9000달러에 콜을 팔아 받은 현금 300달러를 더한다.",
      narration: "1만 달러 투자 후 주가가 90달러로 내렸다.",
      mentions: ["주식 9000달러", "주식 9000달러"],
    },
    {
      label: "총 9300달러",
      title: "처음보다 줄었다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(downRows, 2),
      takeaway: "총 9300달러가 남아 처음에 낸 1만 달러에 비해 700달러 손실이다.",
      narration: "주가가 90달러일 때 주식과 현금을 합쳐도 9300달러다. 처음보다 700달러 적다.",
      mentions: ["총 9300달러", "700달러 손실"],
    },
  ],
};

const spendRows = [["주가 100달러", "먼저 받은 돈"], ["현금 보유", "300달러 남음"], ["전액 생활비 지출", "계좌에 남지 않음"]] as const;

export const COVER_SPEND: ShortExplainerSpec = {
  id: "fn-cover-spend",
  tag: "사용",
  question: "생활비로 다 쓰면 어떨까?",
  scenes: [
    {
      label: "주가 100달러",
      title: "두 경우를 비교한다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(spendRows, 0),
      takeaway: "주가 100달러가 유지될 때 먼저 받은 돈을 어떻게 썼는지 살핀다.",
      narration: "현금을 받았다는 사실만으로 원금이 보호되지는 않는다.",
      mentions: ["주가 100달러", "먼저 받은 돈"],
    },
    {
      label: "현금 보유",
      title: "그대로 남긴 경우",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(spendRows, 1),
      takeaway: "현금 보유를 택하면 300달러가 주식과 함께 남는다.",
      narration: "주가 100달러가 유지될 때 먼저 받은 돈을 어떻게 썼는지 살핀다.",
      mentions: ["주가 100달러", "먼저 받은 돈"],
    },
    {
      label: "전액 생활비 지출",
      title: "꺼내 쓴 경우",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(spendRows, 2),
      takeaway: "전액 생활비 지출 뒤에는 하락 손실을 메울 현금이 계좌에 남지 않는다.",
      narration: "주가가 100달러일 때 받은 돈을 전부 생활비로 쓰면 계좌에 300달러가 남지 않는다.",
      mentions: ["전액 생활비 지출", "전액 생활비 지출"],
    },
  ],
};

const giveRows = [["주식 100주", "100주분 콜 매도"], ["인도 의무", "주식으로 이행"], ["주가 급락", "매도자가 감수"]] as const;

export const COVER_GIVE: ShortExplainerSpec = {
  id: "fn-cover-give",
  tag: "인도",
  question: "무엇을 준비해 둔 걸까?",
  scenes: [
    {
      label: "주식 100주",
      title: "먼저 수량을 맞춘다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(giveRows, 0),
      takeaway: "주식 100주를 보유하고 그 수량에 맞춰 콜을 판다.",
      narration: "기업 행사로 조정한 옵션이나 지수 옵션은 계약 명세가 다를 수 있다.",
      mentions: ["주식 100주"],
    },
    {
      label: "인도 의무",
      title: "주식을 넘겨야 할 때",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(giveRows, 1),
      takeaway: "인도 의무가 생기면 가진 주식으로 이행할 수 있다.",
      narration: "주식 100주를 보유하고 그 수량에 맞춰 콜을 판다.",
      mentions: ["주식 100주", "주식으로 이행"],
    },
    {
      label: "주가 급락",
      title: "값이 내렸을 때",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(giveRows, 2),
      takeaway: "주가 급락 때는 프리미엄을 넘는 손실을 그대로 떠안는다.",
      narration: "주식 100주를 갖고 있으면 주식을 넘길 수 있다. 하지만 주가 급락에 따른 손실까지 막지는 못한다.",
      mentions: ["주식 100주", "주가 급락"],
    },
  ],
};

const maxRows = [["행사가 105달러", "매수가 100달러"], ["주식 이익 5달러", "프리미엄 3달러"], ["주당 8달러", "100주 800달러"]] as const;

export const COVER_MAX: ShortExplainerSpec = {
  id: "fn-cover-max",
  tag: "상한",
  question: "주당 최대 얼마가 남을까?",
  scenes: [
    {
      label: "행사가 105달러",
      title: "두 가격을 뺀다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(maxRows, 0),
      takeaway: "행사가 105달러에서 매수가 100달러를 빼면 5달러다.",
      narration: "같은 주식에 수량을 맞춰 만기까지 보유하는 가정이다. 조기 배정되면 기대한 배당을 못 받을 수도 있다.",
      mentions: ["행사가 105달러", "매수가 100달러"],
    },
    {
      label: "주식 이익 5달러",
      title: "현금을 더한다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(maxRows, 1),
      takeaway: "주식 이익 5달러에 이미 받은 프리미엄 3달러를 더한다.",
      narration: "행사가 105달러에서 매수가 100달러를 빼면 5달러다.",
      mentions: ["행사가 105달러", "매수가 100달러"],
    },
    {
      label: "주당 8달러",
      title: "수량을 곱한다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(maxRows, 2),
      takeaway: "주당 8달러에 100주를 곱하면 최대 이익은 800달러다.",
      narration: "주식을 넘길 때 번 5달러에 프리미엄 3달러를 더한 8달러가 주당 최대 이익이다.",
      mentions: ["프리미엄 3달러", "주당 8달러"],
    },
  ],
};

const halfRows = [["주가 120달러", "주당 손익"], ["매도 비율 100%", "8달러"], ["매도 비율 50%", "14달러"]] as const;

export const COVER_HALF: ShortExplainerSpec = {
  id: "fn-cover-half",
  tag: "비율",
  question: "콜을 절반만 팔면 어떨까?",
  scenes: [
    {
      label: "주가 120달러",
      title: "같은 만기 주가를 둔다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(halfRows, 0),
      takeaway: "주가 120달러에서 보유 주식 전체를 기준으로 주당 손익을 비교해 보자.",
      narration: "실제 펀드는 콜의 행사 기준과 만기, 결제 방식, 분배 재원이 다를 수 있다.",
      mentions: ["주가 120달러", "주당 손익"],
    },
    {
      label: "매도 비율 100%",
      title: "전부에 콜을 팔면",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(halfRows, 1),
      takeaway: "매도 비율 100%라면 20달러에서 15달러를 넘기고 3달러를 받아 8달러가 남는다.",
      narration: "주가 120달러에서 보유 주식 전체를 기준으로 주당 손익을 비교해 보자.",
      mentions: ["매도 비율 100%", "매도 비율 100%"],
    },
    {
      label: "매도 비율 50%",
      title: "절반에 콜을 팔면",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: reveal(halfRows, 2),
      takeaway: "매도 비율 50%라면 주당 7.5달러만 넘기고 1.5달러를 받아 14달러가 남는다.",
      narration: "매도 비율 50%이면 전체 주식 기준으로 주당 20−7.5+1.5=14달러가 남는다.",
      mentions: ["매도 비율 50%", "매도 비율 50%"],
    },
  ],
};
