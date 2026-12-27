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

const rateRows = [["공장 설비", "금리 변화"], ["대출만 유지", "이자 변동"], ["스왑을 결합", "고정 부담 가능"]] as const;

export const SWAP_RATE: ShortExplainerSpec = {
  id: "fn-swap-rate",
  tag: "설비",
  question: "설비 대출을 갚아야 할까?",
  scenes: [
    {
      label: "공장 설비",
      title: "이미 투자한 돈",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(rateRows, 0),
      takeaway: "공장 설비를 살 때 대출을 받아 금리 변화가 회사의 비용에 영향을 준다.",
      narration: "기준금리와 기간, 원금 등이 맞고 두 계약이 이행된다는 가정이다.",
      mentions: ["공장 설비", "금리 변화"],
    },
    {
      label: "대출만 유지",
      title: "금리가 바뀐다",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(rateRows, 1),
      takeaway: "대출만 유지하면 매출이 그대로여도 이자가 급증할 수 있다.",
      narration: "공장 설비를 살 때 대출을 받아 금리 변화가 회사의 비용에 영향을 준다.",
      mentions: ["대출만 유지", "대출만 유지"],
    },
    {
      label: "스왑을 결합",
      title: "다른 계약을 더한다",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(rateRows, 2),
      takeaway: "스왑을 결합해 같은 조건의 변동 이자를 받으면 순부담을 고정할 수 있다.",
      narration: "설비 대출만 유지하면 이자가 바뀐다. 스왑을 결합해 변동 이자를 상쇄할 수 있다.",
      mentions: ["대출만 유지", "스왑을 결합"],
    },
  ],
};

const legsRows = [["회사", "변동 이자"], ["대출 계약", "은행에 지급"], ["스왑 계약", "상대에게서 수취"]] as const;

export const SWAP_LEGS: ShortExplainerSpec = {
  id: "fn-swap-legs",
  tag: "방향",
  question: "회사가 어디서 돈을 받을까?",
  scenes: [
    {
      label: "회사",
      title: "두 계약을 나란히 놓는다",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(legsRows, 0),
      takeaway: "회사가 내고 받는 변동 이자를 비교한다.",
      narration: "두 계약이 다르므로 한쪽에서 돈이 늦게 들어와도 다른 쪽에는 제때 내야 할 수 있다.",
      mentions: ["변동 이자", "회사"],
    },
    {
      label: "대출 계약",
      title: "돈을 빌린 계약",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(legsRows, 1),
      takeaway: "대출 계약에 따라 은행에 변동 이자를 낸다.",
      narration: "회사가 내고 받는 변동 이자를 비교한다.",
      mentions: ["변동 이자", "대출 계약"],
    },
    {
      label: "스왑 계약",
      title: "이자를 교환할 계약",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(legsRows, 2),
      takeaway: "스왑 계약에서는 변동 이자를 받고 고정 이자를 낸다.",
      narration: "회사가 은행에 내는 변동 이자를 다른 계약에서 받으면 회사가 낼 고정 이자만 남는다.",
      mentions: ["변동 이자", "스왑 계약"],
    },
  ],
};

const baseRows = [["설비 10억 원", "필요한 것"], ["이자만 고정", "대출 유지"], ["외화 원금 필요", "원금 교환 가능"]] as const;

export const SWAP_BASE: ShortExplainerSpec = {
  id: "fn-swap-base",
  tag: "원금",
  question: "원금까지 바꿔야 할까?",
  scenes: [
    {
      label: "설비 10억 원",
      title: "어떤 돈이 필요할까?",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: reveal(baseRows, 0),
      takeaway: "설비 10억 원은 이미 공장에 썼다. 회사에 지금 필요한 것은 무엇일까?",
      narration: "원금을 실제로 주고받는지는 계약 조건으로 정한다.",
      mentions: ["설비 10억 원", "필요한 것"],
    },
    {
      label: "이자만 고정",
      title: "이자 부담을 고정한다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: reveal(baseRows, 1),
      takeaway: "이자만 고정하려면 설비를 팔거나 대출금을 다시 마련할 필요는 없다.",
      narration: "설비 10억 원은 이미 공장에 썼다. 회사에 지금 필요한 것은 무엇일까?",
      mentions: ["설비 10억 원", "이자만 고정"],
    },
    {
      label: "외화 원금 필요",
      title: "다른 통화로 돈을 마련한다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: reveal(baseRows, 2),
      takeaway: "외화 원금이 필요하면 시작과 만기에 원금을 교환하는 계약도 있다.",
      narration: "이자만 고정하면 대출 유지가 가능하고 외화 원금이 필요하면 원금을 교환할 수도 있다.",
      mentions: ["이자만 고정", "이자만 고정"],
    },
  ],
};

const cdsRows = [["스왑", "지급 기준"], ["금리 스왑", "이자율"], ["신용부도스왑", "신용 사건"]] as const;

export const SWAP_CDS: ShortExplainerSpec = {
  id: "fn-swap-cds",
  tag: "계약",
  question: "언제 돈을 주고받을까?",
  scenes: [
    {
      label: "스왑",
      title: "지급 조건부터 읽는다",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(cdsRows, 0),
      takeaway: "스왑 종류에 따라 지급 기준이 달라진다.",
      narration: "명목원금은 지급액의 계산 기준이다. 오늘 계약을 대체할 때의 가치와 구별한다.",
      mentions: ["지급 기준", "스왑"],
    },
    {
      label: "금리 스왑",
      title: "금리로 금액을 구한다",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(cdsRows, 1),
      takeaway: "금리 스왑에서 명목원금에 이자율과 기간 비율을 곱한다.",
      narration: "스왑 종류에 따라 지급 기준이 달라진다.",
      mentions: ["지급 기준", "금리 스왑"],
    },
    {
      label: "신용부도스왑",
      title: "신용 사건을 확인한다",
      subtitle: "1.4 · 금리 스왑",
      diagram: reveal(cdsRows, 2),
      takeaway: "신용부도스왑에서 보호를 산 쪽은 정기적으로 돈을 내고 신용 사건이 생기면 보상을 받는다.",
      narration: "금리 스왑은 이자율로 지급액을 구한다. 신용부도스왑은 계약에 정한 신용 사건이 중요하다.",
      mentions: ["신용부도스왑", "신용부도스왑"],
    },
  ],
};

const yearRows = [["명목원금 10억 원", "고정 연 4%"], ["1년 지급액", "4000만 원"], ["분기 지급액", "기간 비율 반영"]] as const;

export const SWAP_YEAR: ShortExplainerSpec = {
  id: "fn-swap-year",
  tag: "정의",
  question: "이자율을 그대로 곱할까?",
  scenes: [
    {
      label: "명목원금 10억 원",
      title: "기준을 확인한다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: reveal(yearRows, 0),
      takeaway: "명목원금 10억 원에 고정 연 4%를 약속했다.",
      narration: "이 예의 금리를 현재 시장 수준으로 읽으면 안 된다. 실제 계약서의 기준금리와 대체 조항을 확인한다.",
      mentions: ["명목원금 10억 원", "고정 연 4%"],
    },
    {
      label: "1년 지급액",
      title: "한 해 전체를 계산한다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: reveal(yearRows, 1),
      takeaway: "1년 지급액은 10억 원에 4%를 곱한 4000만 원이다.",
      narration: "명목원금 10억 원에 고정 연 4%를 약속했다.",
      mentions: ["명목원금 10억 원", "고정 연 4%"],
    },
    {
      label: "분기 지급액",
      title: "일부 기간만 계산한다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: reveal(yearRows, 2),
      takeaway: "분기 지급액은 연간 지급액에 그 기간이 차지하는 비율을 반영한다.",
      narration: "1년 지급액은 4000만 원이다. 분기라면 연이율에 실제 기간 비율을 곱한다.",
      mentions: ["4000만 원", "1년 지급액"],
    },
  ],
};
