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

const overviRows = [["DISH DBS", "딜러 7곳"], ["매도 잔량", "1억 200만"], ["최종가격", "91.5"]] as const;

export const AUC_OVERVI: ShortExplainerSpec = {
  id: "fn-auc-overvi",
  tag: "공개 경매",
  question: "팔 물량은 얼마나 남았을까?",
  scenes: [
    {
      label: "DISH DBS",
      title: "DISH DBS · 딜러 7곳",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(overviRows, 0),
      takeaway: "DISH DBS의 실제 신용사건 경매 기록이다.",
      narration: "2026년에 열린 신용사건 경매의 실제 주문과 가상의 신용부도스왑(CDS) 계약을 살펴보자.",
      mentions: ["DISH DBS"],
    },
    {
      label: "매도 잔량",
      title: "매도 잔량 · 1억 200만",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(overviRows, 1),
      takeaway: "매도 잔량은 실물결제 요청을 상계하고 남은 달러 금액이다.",
      narration: "DISH DBS의 실제 신용사건 경매 기록이다.",
      mentions: ["DISH DBS", "매도 잔량"],
    },
    {
      label: "최종가격",
      title: "최종가격 · 91.5",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(overviRows, 2),
      takeaway: "딜러 7곳이 참여한 경매에서 1억 200만 달러의 매도 요청이 남았다.",
      narration: "매도 잔량은 실물결제 요청을 상계하고 남은 달러 금액이다.",
      mentions: ["1억 200만", "딜러 7곳"],
    },
  ],
};

const blackRows = [["신용사건", "채무 확인"], ["실물 요청", "상계 후 잔량"], ["가격순 주문", "최종가격"]] as const;

export const AUC_BLACK: ShortExplainerSpec = {
  id: "fn-auc-black",
  tag: "순서",
  question: "매도 잔량을 어떻게 채울까?",
  scenes: [
    {
      label: "신용사건",
      title: "신용사건 · 채무 확인",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(blackRows, 0),
      takeaway: "신용사건 뒤 인도할 수 있는 채무를 확인한다.",
      narration: "어떤 채무를 얼마만큼 주고받아야 하는지 정한 다음 결제 가격을 구한다.",
      mentions: ["신용사건"],
    },
    {
      label: "실물 요청",
      title: "실물 요청 · 상계 후 잔량",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(blackRows, 1),
      takeaway: "실물 요청이 남은 방향에 따라 어떤 주문을 먼저 쓸지 정한다.",
      narration: "신용사건 뒤 인도할 수 있는 채무를 확인한다.",
      mentions: ["실물 요청", "실물 요청"],
    },
    {
      label: "가격순 주문",
      title: "가격순 주문 · 최종가격",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(blackRows, 2),
      takeaway: "실물 요청을 먼저 상계하고 남은 수량을 가격순 주문으로 채운다.",
      narration: "실물 요청이 남은 방향에 따라 어떤 주문을 먼저 쓸지 정한다.",
      mentions: ["가격순 주문", "가격순 주문"],
    },
  ],
};

const caseRows = [["백만 달러", "목표 102"], ["91.625 이상", "누계 60"], ["91.5에서", "나머지 42"]] as const;

export const AUC_CASE: ShortExplainerSpec = {
  id: "fn-auc-case",
  tag: "실제 주문",
  question: "91.5에서 얼마를 채울까?",
  scenes: [
    {
      label: "백만 달러",
      title: "백만 달러 · 목표 102",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(caseRows, 0),
      takeaway: "백만 달러를 기준으로 공개된 주문의 수량을 더한다.",
      narration: "공개 원장에 적힌 매수 주문을 제시한 가격이 높은 순서대로 더해 보자.",
      mentions: ["백만 달러"],
    },
    {
      label: "91.625 이상",
      title: "91.625 이상 · 누계 60",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(caseRows, 1),
      takeaway: "91.625 이상에서 15와 5, 10과 10, 20을 합한다.",
      narration: "백만 달러를 기준으로 공개된 주문의 수량을 더한다.",
      mentions: ["91.625 이상", "91.625 이상"],
    },
    {
      label: "91.5에서",
      title: "91.5에서 · 나머지 42",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(caseRows, 2),
      takeaway: "목표 102에서 누계 60을 빼면 백만 달러 단위로 42가 남는다.",
      narration: "91.625 이상에서 15와 5, 10과 10, 20을 합한다.",
      mentions: ["91.625 이상", "91.625 이상"],
    },
  ],
};

const needRows = [["한 기업", "가격 91.5"], ["개별 CDS", "결제 기준"], ["여러 기업", "트랜치 호가"]] as const;

export const AUC_NEED: ShortExplainerSpec = {
  id: "fn-auc-need",
  tag: "실제 결제",
  question: "한 회사의 값으로 충분할까?",
  scenes: [
    {
      label: "한 기업",
      title: "한 기업 · 가격 91.5",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(needRows, 0),
      takeaway: "한 기업의 경매에서 정한 기준은 해당 신용사건에 쓰인다.",
      narration: "개별 회사의 회수 가격과 신용지수 손실 구간의 가격은 어떤 정보를 담고 있을까?",
      mentions: ["한 기업"],
    },
    {
      label: "개별 CDS",
      title: "개별 CDS · 결제 기준",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(needRows, 1),
      takeaway: "개별 CDS에서는 최종가격을 보호 지급 계산에 쓴다.",
      narration: "한 기업의 경매에서 정한 기준은 해당 신용사건에 쓰인다.",
      mentions: ["개별 CDS", "개별 CDS"],
    },
    {
      label: "여러 기업",
      title: "여러 기업 · 트랜치 호가",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(needRows, 2),
      takeaway: "여러 기업의 공동부도 위험은 한 기업의 결제 기준과 구분한다.",
      narration: "개별 CDS에서는 최종가격을 보호 지급 계산에 쓴다.",
      mentions: ["개별 CDS", "개별 CDS"],
    },
  ],
};

const mechanRows = [["최종가 91.5", "지급률 8.5%"], ["명목원금", "1천만 달러"], ["단순 지급액", "85만 달러"]] as const;

export const AUC_MECHAN: ShortExplainerSpec = {
  id: "fn-auc-mechan",
  tag: "지급",
  question: "명목 1천만 달러라면?",
  scenes: [
    {
      label: "최종가 91.5",
      title: "최종가 91.5 · 지급률 8.5%",
      subtitle: "5.2 · 신용 경매 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "최종가 91.5를 액면 100에서 뺀다.",
      narration: "경매 결과를 계약 명목원금에 적용한 뒤 위험을 분석할 때 따로 기록할 값까지 확인한다.",
      mentions: ["최종가 91.5", "명목원금"],
    },
    {
      label: "명목원금",
      title: "명목원금 · 1천만 달러",
      subtitle: "5.2 · 신용 경매 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "명목원금은 실제 경매 결과와 별개로 가정한 값이다.",
      narration: "최종가 91.5를 액면 100에서 뺀다.",
      mentions: ["최종가 91.5", "명목원금"],
    },
    {
      label: "단순 지급액",
      title: "단순 지급액 · 85만 달러",
      subtitle: "5.2 · 신용 경매 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "가정한 명목원금에 지급률 8.5%를 곱하면 85만 달러다.",
      narration: "명목원금은 실제 경매 결과와 별개로 가정한 값이다.",
      mentions: ["지급률 8.5%", "85만 달러"],
    },
  ],
};

const sourceRows = [["초기 중간값", "91.125"], ["매도 잔량", "1억 200만"], ["부분 체결", "91.5"]] as const;

export const AUC_SOURCE: ShortExplainerSpec = {
  id: "fn-auc-source",
  tag: "공개 자료",
  question: "공개 주문과 일치할까?",
  scenes: [
    {
      label: "초기 중간값",
      title: "초기 중간값 · 91.125",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(sourceRows, 0),
      takeaway: "초기 중간값은 최종가격과 구분한다.",
      narration: "2026년 경매의 공개 자료와 지급액 계산에 가정한 명목원금을 구분한다.",
      mentions: ["초기 중간값"],
    },
    {
      label: "매도 잔량",
      title: "매도 잔량 · 1억 200만",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(sourceRows, 1),
      takeaway: "매도 잔량은 총 1억 200만 달러다.",
      narration: "초기 중간값은 최종가격과 구분한다.",
      mentions: ["1억 200만", "초기 중간값"],
    },
    {
      label: "부분 체결",
      title: "부분 체결 · 91.5",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(sourceRows, 2),
      takeaway: "공개 주문에서 부분 체결까지 합산해 경매 결과를 검산한다.",
      narration: "매도 잔량은 총 1억 200만 달러다.",
      mentions: ["1억 200만", "매도 잔량"],
    },
  ],
};

const comparRows = [["CDX", "끝점별 상관"], ["2005년", "비교 기준"], ["2008년", "곡선 상승"]] as const;

export const AUC_COMPAR: ShortExplainerSpec = {
  id: "fn-auc-compar",
  tag: "역사",
  question: "상관 곡선은 어떻게 바뀌었나?",
  scenes: [
    {
      label: "CDX",
      title: "CDX · 끝점별 상관",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(comparRows, 0),
      takeaway: "CDX의 손실 구간마다 다른 상관이 필요했다.",
      narration: "특정 사건의 최종가격과 여러 시점의 모형 입력값을 각각 어디에서 확인할까?",
      mentions: ["CDX"],
    },
    {
      label: "2005년",
      title: "2005년 · 비교 기준",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(comparRows, 1),
      takeaway: "2005년과 이후의 같은 끝점을 비교한다.",
      narration: "CDX의 손실 구간마다 다른 상관이 필요했다.",
      mentions: ["2005년", "2005년"],
    },
    {
      label: "2008년",
      title: "2008년 · 곡선 상승",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(comparRows, 2),
      takeaway: "CDX의 과거 곡선은 당시 시장가격을 맞춘 기록이다.",
      narration: "2005년과 이후의 같은 끝점을 비교한다.",
      mentions: ["2005년", "2005년"],
    },
  ],
};

const limitsRows = [["경매 가격", "특정 사건"], ["소수 주문", "가격 제한 영향"], ["상관 곡선", "모형에 의존"]] as const;

export const AUC_LIMITS: ShortExplainerSpec = {
  id: "fn-auc-limits",
  tag: "한계",
  question: "다음 부도에도 쓸 수 있을까?",
  scenes: [
    {
      label: "경매 가격",
      title: "경매 가격 · 특정 사건",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(limitsRows, 0),
      takeaway: "경매 가격에는 해당 사건의 채무와 주문 조건이 반영된다.",
      narration: "실제 경매 가격과 모형으로 역산한 상관에 각각 어떤 한계가 있는지 살핀다.",
      mentions: ["경매 가격"],
    },
    {
      label: "소수 주문",
      title: "소수 주문 · 가격 제한 영향",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(limitsRows, 1),
      takeaway: "소수 주문이 가격을 크게 바꿀 수도 있다.",
      narration: "경매 가격에는 해당 사건의 채무와 주문 조건이 반영된다.",
      mentions: ["경매 가격", "소수 주문"],
    },
    {
      label: "상관 곡선",
      title: "상관 곡선 · 모형에 의존",
      subtitle: "5.2 · 신용 경매",
      diagram: reveal(limitsRows, 2),
      takeaway: "경매 가격은 다른 기업의 회수율을 보장하지 않는다.",
      narration: "소수 주문이 가격을 크게 바꿀 수도 있다.",
      mentions: ["경매 가격", "소수 주문"],
    },
  ],
};
