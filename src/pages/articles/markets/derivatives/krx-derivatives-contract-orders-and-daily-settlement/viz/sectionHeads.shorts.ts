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

const overviRows = [["매수가 330", "정산가 328"], ["가격 변화", "−2포인트"], ["승수 25만 원", "−50만 원"]] as const;

export const KRX_OVERVI: ShortExplainerSpec = {
  id: "fn-krx-overvi",
  tag: "손익",
  question: "한 계약을 사면 어떻게 될까?",
  scenes: [
    {
      label: "매수가 330",
      title: "매수가 330 · 정산가 328",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "매수가 330에 한 계약을 샀다고 하자.",
      narration: "330에 매수한 코스피 지수선물에서 하루 손실 50만 원이 어떻게 나오는지 계산한다.",
      mentions: ["매수가 330"],
    },
    {
      label: "가격 변화",
      title: "가격 변화 · −2포인트",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "가격 변화는 정산가에서 매수가를 빼서 구한다.",
      narration: "매수가 330에 한 계약을 샀다고 하자.",
      mentions: ["매수가 330", "가격 변화"],
    },
    {
      label: "승수 25만 원",
      title: "승수 25만 원 · −50만 원",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**−2포인트**에 계약승수 25만 원을 곱하면 하루 손실은 50만 원이다.",
      narration: "가격 변화는 정산가에서 매수가를 빼서 구한다.",
      mentions: ["승수 25만 원", "승수 25만 원"],
    },
  ],
};

const blackRows = [["지수선물", "계약명세"], ["주문 전", "호가단위"], ["만기 전", "최종결제 방식"]] as const;

export const KRX_BLACK: ShortExplainerSpec = {
  id: "fn-krx-black",
  tag: "계약",
  question: "명세에서 무엇을 찾을까?",
  scenes: [
    {
      label: "지수선물",
      title: "지수선물 · 계약명세",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(blackRows, 0),
      takeaway: "지수선물은 종류에 따라 계약명세가 다르다.",
      narration: "거래소가 어떤 주문부터 체결하고 청산 과정에서 어떤 금액을 주고받는지 살핀다.",
      mentions: ["지수선물", "계약명세"],
    },
    {
      label: "주문 전",
      title: "주문 전 · 호가단위",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(blackRows, 1),
      takeaway: "주문 전에는 가격을 어떤 단위로 적을 수 있는지 확인한다.",
      narration: "지수선물은 종류에 따라 계약명세가 다르다.",
      mentions: ["지수선물", "계약명세"],
    },
    {
      label: "만기 전",
      title: "만기 전 · 최종결제 방식",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(blackRows, 2),
      takeaway: "**계약명세**에는 호가단위와 계약승수, 만기와 결제 방식이 있다.",
      narration: "주문 전에는 가격을 어떤 단위로 적을 수 있는지 확인한다.",
      mentions: ["계약명세", "주문 전"],
    },
  ],
};

const caseRows = [["계좌 300만 원", "하루 손익"], ["손실 50만 원", "잔액 250만 원"], ["유지증거금", "추가 납부 확인"]] as const;

export const KRX_CASE: ShortExplainerSpec = {
  id: "fn-krx-case",
  tag: "잔액",
  question: "계좌에는 얼마가 남을까?",
  scenes: [
    {
      label: "계좌 300만 원",
      title: "계좌 300만 원 · 하루 손익",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "계좌 300만 원에서 그날의 손익을 반영한다.",
      narration: "가격 차이에 계약승수와 계약 수를 곱해 하루 손익을 원으로 환산한다.",
      mentions: ["계좌 300만 원", "하루 손익"],
    },
    {
      label: "손실 50만 원",
      title: "손실 50만 원 · 잔액 250만 원",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "손실 50만 원을 빼면 계좌에 250만 원이 남는다.",
      narration: "계좌 300만 원에서 그날의 손익을 반영한다.",
      mentions: ["계좌 300만 원", "손실 50만 원"],
    },
    {
      label: "유지증거금",
      title: "유지증거금 · 추가 납부 확인",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "다른 입출금이 없다면 **잔액 250만 원**이 유지증거금보다 적은지 확인한다.",
      narration: "손실 50만 원을 빼면 계좌에 250만 원이 남는다.",
      mentions: ["잔액 250만 원", "손실 50만 원"],
    },
  ],
};

const picturRows = [["맞은편 주문", "우선순위"], ["다른 가격", "유리한 가격"], ["같은 가격", "먼저 온 주문"]] as const;

export const KRX_PICTUR: ShortExplainerSpec = {
  id: "fn-krx-pictur",
  tag: "순서",
  question: "어느 주문을 먼저 체결할까?",
  scenes: [
    {
      label: "맞은편 주문",
      title: "맞은편 주문 · 우선순위",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(picturRows, 0),
      takeaway: "맞은편 주문 중 거래 조건에 맞는 주문을 찾는다.",
      narration: "거래소에 보낸 주문이 계좌에 반영되는 과정을 살핀다.",
      mentions: ["맞은편 주문"],
    },
    {
      label: "다른 가격",
      title: "다른 가격 · 유리한 가격",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(picturRows, 1),
      takeaway: "다른 가격이라면 매수자는 더 싼 가격에 먼저 체결된다.",
      narration: "맞은편 주문 중 거래 조건에 맞는 주문을 찾는다.",
      mentions: ["맞은편 주문", "다른 가격"],
    },
    {
      label: "같은 가격",
      title: "같은 가격 · 먼저 온 주문",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(picturRows, 2),
      takeaway: "**같은 가격**에서는 먼저 들어온 주문이 우선한다.",
      narration: "다른 가격이라면 매수자는 더 싼 가격에 먼저 체결된다.",
      mentions: ["다른 가격", "같은 가격"],
    },
  ],
};

const namesRows = [["보유 계약", "일일정산"], ["장 마감", "당일 손익"], ["만기 보유", "최종결제"]] as const;

export const KRX_NAMES: ShortExplainerSpec = {
  id: "fn-krx-names",
  tag: "정산",
  question: "언제 현금이 오갈까?",
  scenes: [
    {
      label: "보유 계약",
      title: "보유 계약 · 일일정산",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(namesRows, 0),
      takeaway: "보유 계약의 정산가격을 날마다 확인한다.",
      narration: "가격과 수량을 정하는 단계부터 하루 손익이 현금으로 바뀌기까지 세 규칙을 연결한다.",
      mentions: ["보유 계약"],
    },
    {
      label: "장 마감",
      title: "장 마감 · 당일 손익",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(namesRows, 1),
      takeaway: "장 마감에 계산한 차액을 계좌에 반영한다.",
      narration: "보유 계약의 정산가격을 날마다 확인한다.",
      mentions: ["보유 계약", "장 마감"],
    },
    {
      label: "만기 보유",
      title: "만기 보유 · 최종결제",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(namesRows, 2),
      takeaway: "**일일정산**으로 매일 계좌에 손익을 반영한다. 만기 보유분은 따로 최종결제한다.",
      narration: "장 마감에 계산한 차액을 계좌에 반영한다.",
      mentions: ["만기 보유", "만기 보유"],
    },
  ],
};

const mechanRows = [["330 체결", "거래 식별자"], ["328 정산", "50만 원 차감"], ["계좌 점검", "증거금 부족"]] as const;

export const KRX_MECHAN: ShortExplainerSpec = {
  id: "fn-krx-mechan",
  tag: "기록",
  question: "손실 50만 원은 어디에 남을까?",
  scenes: [
    {
      label: "330 체결",
      title: "330 체결 · 거래 식별자",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "330 체결 기록에 시각과 체결번호가 남는다.",
      narration: "체결번호와 시각, 정산가격과 입출금 내역을 대조한다.",
      mentions: ["330 체결"],
    },
    {
      label: "328 정산",
      title: "328 정산 · 50만 원 차감",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "328 정산 기록에서 계좌에 반영할 손실을 구한다.",
      narration: "330 체결 기록에 시각과 체결번호가 남는다.",
      mentions: ["330 체결", "328 정산"],
    },
    {
      label: "계좌 점검",
      title: "계좌 점검 · 증거금 부족",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**거래 식별자**로 체결과 정산 내역을 연결해 부족한 증거금이 있는지 확인한다.",
      narration: "328 정산 기록에서 계좌에 반영할 손실을 구한다.",
      mentions: ["거래 식별자", "328 정산"],
    },
  ],
};

const limitsRows = [["시장가 매수", "체결 가격"], ["얇은 호가", "분할 체결"], ["다음 날 급변", "추가 손실"]] as const;

export const KRX_LIMITS: ShortExplainerSpec = {
  id: "fn-krx-limits",
  tag: "위험",
  question: "손실 한도가 정해질까?",
  scenes: [
    {
      label: "시장가 매수",
      title: "시장가 매수 · 체결 가격",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(limitsRows, 0),
      takeaway: "시장가 매수는 체결 가능성을 높이지만 가격은 달라질 수 있다.",
      narration: "시장가로 주문해도 원하는 가격에 체결된다는 보장은 없다.",
      mentions: ["시장가 매수"],
    },
    {
      label: "얇은 호가",
      title: "얇은 호가 · 분할 체결",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(limitsRows, 1),
      takeaway: "얇은 호가 때문에 여러 가격에 나뉘어 체결될 수 있다.",
      narration: "시장가 매수는 체결 가능성을 높이지만 가격은 달라질 수 있다.",
      mentions: ["시장가 매수", "얇은 호가"],
    },
    {
      label: "다음 날 급변",
      title: "다음 날 급변 · 추가 손실",
      subtitle: "1.3 · 지수선물",
      diagram: reveal(limitsRows, 2),
      takeaway: "**시장가 매수**에는 원하는 체결 가격도 최대손실도 보장되지 않는다.",
      narration: "얇은 호가 때문에 여러 가격에 나뉘어 체결될 수 있다.",
      mentions: ["시장가 매수", "체결 가격"],
    },
  ],
};
