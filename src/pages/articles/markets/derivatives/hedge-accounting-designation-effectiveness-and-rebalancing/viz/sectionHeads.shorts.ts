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

const overviRows = [["변동금리 차입", "100억 원"], ["금리 3%→4%", "비용 1억 원 증가"], ["스왑 80억 원", "8천만 원 상쇄"]] as const;

export const ACC_OVERVI: ShortExplainerSpec = {
  id: "fn-acc-overvi",
  tag: "차입",
  question: "금리가 오르면 더 낼 돈은?",
  scenes: [
    {
      label: "변동금리 차입",
      title: "변동금리 차입 · 100억 원",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "변동금리 차입에 내는 이자가 얼마나 늘었는지 계산한다.",
      narration: "차입 이자와 스왑 수입이 서로 상쇄되더라도 재무제표에 손익을 표시하는 방식은 다를 수 있다.",
      mentions: ["변동금리 차입"],
    },
    {
      label: "금리 3%→4%",
      title: "금리 3%→4% · 비용 1억 원 증가",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "금리 3%→4%의 변화는 1%포인트 상승이다.",
      narration: "변동금리 차입에 내는 이자가 얼마나 늘었는지 계산한다.",
      mentions: ["금리 3%→4%", "금리 3%→4%"],
    },
    {
      label: "스왑 80억 원",
      title: "스왑 80억 원 · 8천만 원 상쇄",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**스왑 80억 원**에서 받는 변동 이자가 늘어 회사의 연간 순부담은 약 2천만 원 증가한다.",
      narration: "금리 3%→4%의 변화는 1%포인트 상승이다.",
      mentions: ["금리 3%→4%", "스왑 80억 원"],
    },
  ],
};

const blackRows = [["차입 이자", "기준금리 위험"], ["헤지대상", "변동 이자 일부"], ["헤지수단", "금리스왑"]] as const;

export const ACC_BLACK: ShortExplainerSpec = {
  id: "fn-acc-black",
  tag: "지정",
  question: "두 계약을 어떻게 연결할까?",
  scenes: [
    {
      label: "차입 이자",
      title: "차입 이자 · 기준금리 위험",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(blackRows, 0),
      takeaway: "차입 이자에서 기준금리 변동에 따른 위험을 구분한다.",
      narration: "차입 계약과 스왑 계약을 헤지회계로 연결하려면 대상과 수단을 정해야 한다.",
      mentions: ["차입 이자"],
    },
    {
      label: "헤지대상",
      title: "헤지대상 · 변동 이자 일부",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(blackRows, 1),
      takeaway: "헤지대상은 따로 식별하고 신뢰성 있게 측정할 수 있어야 한다.",
      narration: "차입 이자에서 기준금리 변동에 따른 위험을 구분한다.",
      mentions: ["차입 이자", "헤지대상"],
    },
    {
      label: "헤지수단",
      title: "헤지수단 · 금리스왑",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(blackRows, 2),
      takeaway: "**헤지대상**과 수단의 수량, 위험관리 목적과 평가 방법을 함께 문서화한다.",
      narration: "헤지대상은 따로 식별하고 신뢰성 있게 측정할 수 있어야 한다.",
      mentions: ["헤지대상", "헤지대상"],
    },
  ],
};

const picturRows = [["향후 1년", "금리 위험 축소"], ["회계 문서", "대상과 수단"], ["효과 평가", "상쇄 차이"]] as const;

export const ACC_PICTUR: ShortExplainerSpec = {
  id: "fn-acc-pictur",
  tag: "기록",
  question: "보고일에는 무엇을 볼까?",
  scenes: [
    {
      label: "향후 1년",
      title: "향후 1년 · 금리 위험 축소",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "향후 1년 동안 어떤 위험을 줄이려는지 기록한다.",
      narration: "회사가 실제로 관리하는 위험과 계약 수량이 회계 문서에 어떻게 반영되는지 확인한다.",
      mentions: ["향후 1년", "회계 문서"],
    },
    {
      label: "회계 문서",
      title: "회계 문서 · 대상과 수단",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "회계 문서에는 실제로 쓰는 수량을 담는다.",
      narration: "향후 1년 동안 어떤 위험을 줄이려는지 기록한다.",
      mentions: ["향후 1년", "회계 문서"],
    },
    {
      label: "효과 평가",
      title: "효과 평가 · 상쇄 차이",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "**효과 평가**에서는 두 계약의 경제적 관계와 신용위험의 영향, 지정 수량의 비율을 살핀다.",
      narration: "회계 문서에는 실제로 쓰는 수량을 담는다.",
      mentions: ["회계 문서", "효과 평가"],
    },
  ],
};

const namesRows = [["위험관리 목적", "유지 여부"], ["헤지비율", "요건 미충족"], ["재조정", "요건 다시 충족"]] as const;

export const ACC_NAMES: ShortExplainerSpec = {
  id: "fn-acc-names",
  tag: "조건",
  question: "비율을 바꾸면 모두 재조정일까?",
  scenes: [
    {
      label: "위험관리 목적",
      title: "위험관리 목적 · 유지 여부",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(namesRows, 0),
      takeaway: "기존 관계의 위험관리 목적이 그대로인지 확인한다.",
      narration: "헤지회계를 시작할 때와 유지하거나 바꿀 때 필요한 판단을 나눈다.",
      mentions: ["위험관리 목적"],
    },
    {
      label: "헤지비율",
      title: "헤지비율 · 요건 미충족",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(namesRows, 1),
      takeaway: "헤지비율이 효과 요건에 맞지 않게 된 이유를 살핀다.",
      narration: "기존 관계의 위험관리 목적이 그대로인지 확인한다.",
      mentions: ["위험관리 목적", "헤지비율"],
    },
    {
      label: "재조정",
      title: "재조정 · 요건 다시 충족",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(namesRows, 2),
      takeaway: "**재조정**은 목적이 유지될 때 효과 요건에 맞도록 기존 관계의 지정 수량을 조정하는 절차다.",
      narration: "헤지비율이 효과 요건에 맞지 않게 된 이유를 살핀다.",
      mentions: ["헤지비율", "헤지비율"],
    },
  ],
};

const mechanRows = [["스왑 80억 원", "계약은 그대로"], ["지정 40억 원", "관계 안"], ["남은 40억 원", "관계 밖"]] as const;

export const ACC_MECHAN: ShortExplainerSpec = {
  id: "fn-acc-mechan",
  tag: "대조",
  question: "지정만 바꾸면 수입도 줄까?",
  scenes: [
    {
      label: "스왑 80억 원",
      title: "스왑 80억 원 · 계약은 그대로",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "스왑 80억 원의 계약 자체는 바꾸지 않는다고 가정한다.",
      narration: "처음에 기록한 수량과 조기상환 뒤 남은 금액을 대조한다.",
      mentions: ["스왑 80억 원"],
    },
    {
      label: "지정 40억 원",
      title: "지정 40억 원 · 관계 안",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "지정 40억 원에 대한 평가와 나머지의 처리를 구별한다.",
      narration: "스왑 80억 원의 계약 자체는 바꾸지 않는다고 가정한다.",
      mentions: ["스왑 80억 원", "지정 40억 원"],
    },
    {
      label: "남은 40억 원",
      title: "남은 40억 원 · 관계 밖",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**스왑 80억 원**을 그대로 두면 일부만 지정해도 계약 전체에서 현금이 오간다.",
      narration: "지정 40억 원에 대한 평가와 나머지의 처리를 구별한다.",
      mentions: ["스왑 80억 원", "지정 40억 원"],
    },
  ],
};

const sourceRows = [["헤지 시작", "공식 지정"], ["문서화", "대상과 위험"], ["평가 방법", "시작일에 기록"]] as const;

export const ACC_SOURCE: ShortExplainerSpec = {
  id: "fn-acc-source",
  tag: "공식 지정",
  question: "사후에 지정해도 될까?",
  scenes: [
    {
      label: "헤지 시작",
      title: "헤지 시작 · 공식 지정",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(sourceRows, 0),
      takeaway: "헤지 시작 시점에 위험관리 목적과 전략을 밝힌다.",
      narration: "거래 결과를 본 뒤 처음부터 지정한 것처럼 처리할 수 없는 이유를 살핀다.",
      mentions: ["헤지 시작"],
    },
    {
      label: "문서화",
      title: "문서화 · 대상과 위험",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(sourceRows, 1),
      takeaway: "문서화할 때는 헤지수단과 효과를 평가할 방법도 적는다.",
      narration: "헤지 시작 시점에 위험관리 목적과 전략을 밝힌다.",
      mentions: ["헤지 시작", "문서화"],
    },
    {
      label: "평가 방법",
      title: "평가 방법 · 시작일에 기록",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(sourceRows, 2),
      takeaway: "**헤지 시작** 시점에 문서를 갖춘다. 거래 결과가 나온 뒤 소급해 지정할 수 없다.",
      narration: "문서화할 때는 헤지수단과 효과를 평가할 방법도 적는다.",
      mentions: ["헤지 시작", "문서화"],
    },
  ],
};

const comparRows = [["기존 관계", "목적 확인"], ["목적 유지", "효과 요건 점검"], ["목적 변경", "기존 관계 중단"]] as const;

export const ACC_COMPAR: ShortExplainerSpec = {
  id: "fn-acc-compar",
  tag: "변경",
  question: "목적이 바뀌면 어떻게 할까?",
  scenes: [
    {
      label: "기존 관계",
      title: "기존 관계 · 목적 확인",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(comparRows, 0),
      takeaway: "기존 관계를 유지할 경제적 근거를 살핀다.",
      narration: "위험관리 목적이 그대로여도 왜 지정 수량을 바꾸는지가 중요하다.",
      mentions: ["기존 관계"],
    },
    {
      label: "목적 유지",
      title: "목적 유지 · 효과 요건 점검",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(comparRows, 1),
      takeaway: "목적 유지와 별개로 지정 수량을 바꿀 이유가 있어야 한다.",
      narration: "기존 관계를 유지할 경제적 근거를 살핀다.",
      mentions: ["기존 관계", "목적 유지"],
    },
    {
      label: "목적 변경",
      title: "목적 변경 · 기존 관계 중단",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(comparRows, 2),
      takeaway: "**목적 변경**으로 기존 관계를 중단할 때는 누적액의 후속 처리와 새 지정을 구분한다.",
      narration: "목적 유지와 별개로 지정 수량을 바꿀 이유가 있어야 한다.",
      mentions: ["기존 관계", "목적 유지"],
    },
  ],
};

const limitsRows = [["헤지회계", "손익 표시"], ["현금 부담", "담보 납부"], ["거래 상대", "부도 위험"]] as const;

export const ACC_LIMITS: ShortExplainerSpec = {
  id: "fn-acc-limits",
  tag: "한계",
  question: "회계 처리로 무엇이 남을까?",
  scenes: [
    {
      label: "헤지회계",
      title: "헤지회계 · 손익 표시",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(limitsRows, 0),
      takeaway: "헤지회계는 관련 손익을 재무제표에 언제 표시할지 다룬다.",
      narration: "재무제표에 손익을 표시하는 시점과 실제로 현금이 오가는 시점을 구분한다.",
      mentions: ["헤지회계"],
    },
    {
      label: "현금 부담",
      title: "현금 부담 · 담보 납부",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(limitsRows, 1),
      takeaway: "현금 부담은 별도로 관리해야 한다.",
      narration: "헤지회계는 관련 손익을 재무제표에 언제 표시할지 다룬다.",
      mentions: ["현금 부담", "현금 부담"],
    },
    {
      label: "거래 상대",
      title: "거래 상대 · 부도 위험",
      subtitle: "3.2 · 헤지 지정",
      diagram: reveal(limitsRows, 2),
      takeaway: "**헤지회계**를 적용해도 기준금리 차이와 조기상환에 따른 현금흐름 위험은 남는다.",
      narration: "현금 부담은 별도로 관리해야 한다.",
      mentions: ["현금 부담", "현금 부담"],
    },
  ],
};
