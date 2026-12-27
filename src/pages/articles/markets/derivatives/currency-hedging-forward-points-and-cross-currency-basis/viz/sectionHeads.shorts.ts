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

const overviRows = [["100만 달러", "석 달 뒤"], ["오늘 1,350원", "비교 기준"], ["나중 1,250원", "1억 원 감소"]] as const;

export const FX_OVERVI: ShortExplainerSpec = {
  id: "fn-fx-overvi",
  tag: "수출",
  question: "원화로 얼마가 줄까?",
  scenes: [
    {
      label: "100만 달러",
      title: "100만 달러 · 석 달 뒤",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "석 달 뒤 수출대금 100만 달러를 받는다.",
      narration: "수출기업이 같은 물건을 같은 달러 가격에 팔아도 결제일에 따라 원화 매출은 달라질 수 있다.",
      mentions: ["100만 달러", "석 달 뒤"],
    },
    {
      label: "오늘 1,350원",
      title: "오늘 1,350원 · 비교 기준",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "오늘 1,350원은 달러당 원화 가격이다.",
      narration: "석 달 뒤 수출대금 100만 달러를 받는다.",
      mentions: ["오늘 1,350원", "오늘 1,350원"],
    },
    {
      label: "나중 1,250원",
      title: "나중 1,250원 · 1억 원 감소",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "매출 **100만 달러**가 같아도 환율이 달러당 100원 내리면 원화로 1억 원이 줄어든다.",
      narration: "오늘 1,350원은 달러당 원화 가격이다.",
      mentions: ["오늘 1,350원", "오늘 1,350원"],
    },
  ],
};

const blackRows = [["달러 수입", "100만 달러"], ["원재료 대금", "20만 달러 지급"], ["남은 달러", "80만 달러"]] as const;

export const FX_BLACK: ShortExplainerSpec = {
  id: "fn-fx-black",
  tag: "원가",
  question: "달러로 낼 돈이 있다면?",
  scenes: [
    {
      label: "달러 수입",
      title: "달러 수입 · 100만 달러",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "두 거래의 날짜와 통화를 맞춰 달러 수입부터 적는다.",
      narration: "매출 100만 달러 중 원재료 대금을 주고 나면 원화로 바꿔야 할 돈은 얼마일까?",
      mentions: ["100만 달러", "원재료 대금"],
    },
    {
      label: "원재료 대금",
      title: "원재료 대금 · 20만 달러 지급",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "원재료 대금은 들어온 달러로 바로 치른다.",
      narration: "두 거래의 날짜와 통화를 맞춰 달러 수입부터 적는다.",
      mentions: ["원재료 대금", "원재료 대금"],
    },
    {
      label: "남은 달러",
      title: "남은 달러 · 80만 달러",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "같은 날 내는 원재료 대금을 빼면 **80만 달러**가 환율에 노출된다.",
      narration: "원재료 대금은 들어온 달러로 바로 치른다.",
      mentions: ["원재료 대금", "80만 달러"],
    },
  ],
};

const needRows = [["달러 매출", "결제일"], ["입금", "6월 17일"], ["선물 만기", "6월 말"]] as const;

export const FX_NEED: ShortExplainerSpec = {
  id: "fn-fx-need",
  tag: "날짜",
  question: "같은 달러가 맞을까?",
  scenes: [
    {
      label: "달러 매출",
      title: "달러 매출 · 결제일",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "달러 매출과 헤지 계약의 날짜를 대조한다.",
      narration: "매출 대금이 들어오는 날과 계약 만기가 다르면 그사이 환율은 다시 움직인다.",
      mentions: ["달러 매출"],
    },
    {
      label: "입금",
      title: "입금 · 6월 17일",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "먼저 입금되면 선물 만기까지 아직 시간이 남는다.",
      narration: "달러 매출과 헤지 계약의 날짜를 대조한다.",
      mentions: ["달러 매출", "선물 만기"],
    },
    {
      label: "선물 만기",
      title: "선물 만기 · 6월 말",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "**6월 17일**에 입금돼도 선물 만기가 6월 말이면 그사이의 환율 위험은 남는다.",
      narration: "먼저 입금되면 선물 만기까지 아직 시간이 남는다.",
      mentions: ["6월 17일", "선물 만기"],
    },
  ],
};

const mechanRows = [["순노출", "확정 여부"], ["확정 매출", "헤지 금액 계산"], ["예상 주문", "취소 때 조정"]] as const;

export const FX_MECHAN: ShortExplainerSpec = {
  id: "fn-fx-mechan",
  tag: "조정",
  question: "주문이 바뀌었다면?",
  scenes: [
    {
      label: "순노출",
      title: "순노출 · 확정 여부",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(mechanRows, 0),
      takeaway: "순노출을 계산할 때 통화와 날짜를 구분한다.",
      narration: "실제 위험을 줄였어도 지정과 문서화, 효과성 요건에 따라 회계상 손익 시점이 다를 수 있다.",
      mentions: ["순노출"],
    },
    {
      label: "확정 매출",
      title: "확정 매출 · 헤지 금액 계산",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(mechanRows, 1),
      takeaway: "확정 매출은 받을 날짜에 낼 돈과 함께 적는다.",
      narration: "순노출을 계산할 때 통화와 날짜를 구분한다.",
      mentions: ["확정 매출", "확정 매출"],
    },
    {
      label: "예상 주문",
      title: "예상 주문 · 취소 때 조정",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(mechanRows, 2),
      takeaway: "확정 매출과 **예상 주문**을 구분해 헤지 수량과 만기를 다시 맞춘다.",
      narration: "확정 매출은 받을 날짜에 낼 돈과 함께 적는다.",
      mentions: ["확정 매출", "예상 주문"],
    },
  ],
};

const sourceRows = [["달러 매수", "석 달 보유"], ["달러", "이자 수취"], ["원화", "이자 포기"]] as const;

export const FX_SOURCE: ShortExplainerSpec = {
  id: "fn-fx-source",
  tag: "보유",
  question: "이자는 어느 쪽에 붙을까?",
  scenes: [
    {
      label: "달러 매수",
      title: "달러 매수 · 석 달 보유",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(sourceRows, 0),
      takeaway: "달러 매수 전에 원화를 들고 있었다고 가정한다.",
      narration: "지금 현금을 들고 있는 동안 두 통화에서 각각 얼마의 이자를 얻거나 포기할까?",
      mentions: ["달러 매수", "달러"],
    },
    {
      label: "달러",
      title: "달러 · 이자 수취",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(sourceRows, 1),
      takeaway: "달러를 보유하면 그 기간에 달러 이자를 받을 수 있다.",
      narration: "달러 매수 전에 원화를 들고 있었다고 가정한다.",
      mentions: ["달러 매수", "달러"],
    },
    {
      label: "원화",
      title: "원화 · 이자 포기",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(sourceRows, 2),
      takeaway: "**달러 매수**로 얻는 이자와 원화를 썼기 때문에 포기한 이자를 같은 기간으로 비교한다.",
      narration: "달러를 보유하면 그 기간에 달러 이자를 받을 수 있다.",
      mentions: ["달러 매수", "달러"],
    },
  ],
};

const comparRows = [["달러 조달", "BIS 자료"], ["직접 차입", "현금시장 금리"], ["스왑 이용", "암묵 금리"]] as const;

export const FX_COMPAR: ShortExplainerSpec = {
  id: "fn-fx-compar",
  tag: "조달",
  question: "두 금리는 왜 다를까?",
  scenes: [
    {
      label: "달러 조달",
      title: "달러 조달 · BIS 자료",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(comparRows, 0),
      takeaway: "달러 조달에 두 가지 방법이 있다.",
      narration: "두 통화의 금리 차이만으로는 실제 외환스왑의 비용을 모두 설명하기 어렵다.",
      mentions: ["달러 조달"],
    },
    {
      label: "직접 차입",
      title: "직접 차입 · 현금시장 금리",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(comparRows, 1),
      takeaway: "직접 차입 비용은 현금시장 금리로 확인한다.",
      narration: "달러 조달에 두 가지 방법이 있다.",
      mentions: ["현금시장 금리", "달러 조달"],
    },
    {
      label: "스왑 이용",
      title: "스왑 이용 · 암묵 금리",
      subtitle: "4.1 · 환헤지",
      diagram: reveal(comparRows, 2),
      takeaway: "**직접 차입**과 스왑 이용의 비용 차이는 기관의 환헤지 수요나 딜러의 자금 제약에 따라 움직인다.",
      narration: "직접 차입 비용은 현금시장 금리로 확인한다.",
      mentions: ["현금시장 금리", "직접 차입"],
    },
  ],
};
