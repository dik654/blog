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

const overviRows = [["회사채 1억 원", "은행이 보유"], ["평소", "프리미엄 지급"], ["신용사건", "보전금 수취"]] as const;

export const CDS_OVERVI: ShortExplainerSpec = {
  id: "fn-cds-overvi",
  tag: "계약",
  question: "회사채를 그대로 둔다면?",
  scenes: [
    {
      label: "회사채 1억 원",
      title: "회사채 1억 원 · 은행이 보유",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "회사채 1억 원을 매각하지 않고 부도 위험만 줄이려 한다.",
      narration: "은행이 보유한 1억 원짜리 회사채에서 나오는 돈과 신용보호 계약에서 나오는 돈을 따로 기록하자.",
      mentions: ["회사채 1억 원", "은행이 보유"],
    },
    {
      label: "평소",
      title: "평소 · 프리미엄 지급",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "평소에 은행이 돈을 내는 상대는 신용보호를 파는 기관이다.",
      narration: "회사채 1억 원을 매각하지 않고 부도 위험만 줄이려 한다.",
      mentions: ["회사채 1억 원", "평소"],
    },
    {
      label: "신용사건",
      title: "신용사건 · 보전금 수취",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "은행은 회사채 1억 원을 보유한 채 프리미엄을 낸다. **신용사건** 때 계약 조건에 따라 보전금을 받는다.",
      narration: "평소에 은행이 돈을 내는 상대는 신용보호를 파는 기관이다.",
      mentions: ["회사채 1억 원", "신용사건"],
    },
  ],
};

const caseRows = [["명목 1억 원", "한 해 가정"], ["스프레드 2%", "연 200만 원"], ["회수율 40%", "6,000만 원"]] as const;

export const CDS_CASE: ShortExplainerSpec = {
  id: "fn-cds-case",
  tag: "금액",
  question: "얼마를 내고 받을까?",
  scenes: [
    {
      label: "명목 1억 원",
      title: "명목 1억 원 · 한 해 가정",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "명목 1억 원을 기준으로 계산한다.",
      narration: "부도 강도는 단순 모형에서 연 2%를 손실률 60%로 나눈 약 3.33%다.",
      mentions: ["명목 1억 원"],
    },
    {
      label: "스프레드 2%",
      title: "스프레드 2% · 연 200만 원",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "스프레드 2%는 손실률이나 실제 부도확률과 다르다.",
      narration: "명목 1억 원을 기준으로 계산한다.",
      mentions: ["명목 1억 원", "스프레드 2%"],
    },
    {
      label: "회수율 40%",
      title: "회수율 40% · 6,000만 원",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**회수율 40%**면 액면의 60%인 6,000만 원이 보호 지급액이다. 연 프리미엄은 200만 원이다.",
      narration: "스프레드 2%는 손실률이나 실제 부도확률과 다르다.",
      mentions: ["6,000만 원", "스프레드 2%"],
    },
  ],
};

const namesRows = [["신용보호", "계산 시점"], ["스프레드", "정기 프리미엄"], ["회수율", "남은 가치"]] as const;

export const CDS_NAMES: ShortExplainerSpec = {
  id: "fn-cds-names",
  tag: "개념",
  question: "어떤 비율을 쓸까?",
  scenes: [
    {
      label: "신용보호",
      title: "신용보호 · 계산 시점",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(namesRows, 0),
      takeaway: "신용보호의 대가와 신용사건 뒤 받을 돈을 구분한다.",
      narration: "정기적으로 내는 돈과 부도 뒤 남는 몫, 누적손실을 나누는 순서를 연결해 보자.",
      mentions: ["신용보호"],
    },
    {
      label: "스프레드",
      title: "스프레드 · 정기 프리미엄",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(namesRows, 1),
      takeaway: "정기 프리미엄은 스프레드를 명목원금에 적용해 계산한다.",
      narration: "신용보호의 대가와 신용사건 뒤 받을 돈을 구분한다.",
      mentions: ["정기 프리미엄", "신용보호"],
    },
    {
      label: "회수율",
      title: "회수율 · 남은 가치",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(namesRows, 2),
      takeaway: "**스프레드**는 보호의 대가를 구할 때 쓴다. 회수율로 손실을 구한 뒤 트랜치별로 나눈다.",
      narration: "정기 프리미엄은 스프레드를 명목원금에 적용해 계산한다.",
      mentions: ["정기 프리미엄", "스프레드"],
    },
  ],
};

const mechanRows = [["현금결제", "액면 100"], ["최종가격 40", "회수 40%"], ["남은 차액", "손실 60%"]] as const;

export const CDS_MECHAN: ShortExplainerSpec = {
  id: "fn-cds-mechan",
  tag: "경매",
  question: "최종가격 40의 뜻은?",
  scenes: [
    {
      label: "현금결제",
      title: "현금결제 · 액면 100",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "액면 100을 기준으로 경매 가격을 읽는다.",
      narration: "기업이 어렵다는 소식이 나왔다고 곧바로 돈을 주는 계약은 아니다. 정산까지 어떤 과정을 거칠까?",
      mentions: ["액면 100"],
    },
    {
      label: "최종가격 40",
      title: "최종가격 40 · 회수 40%",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "최종가격 40이면 액면에서 40%의 가치가 남는다.",
      narration: "액면 100을 기준으로 경매 가격을 읽는다.",
      mentions: ["최종가격 40", "최종가격 40"],
    },
    {
      label: "남은 차액",
      title: "남은 차액 · 손실 60%",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "신용사건을 인정하고 경매에서 **최종가격 40**이 나오면 현금결제 손실률은 60%다.",
      narration: "최종가격 40이면 액면에서 40%의 가치가 남는다.",
      mentions: ["최종가격 40", "최종가격 40"],
    },
  ],
};

const sourceRows = [["ISDA 자료", "계약 정의"], ["신용사건 판단", "해당 여부"], ["결제 절차", "경매와 인도"]] as const;

export const CDS_SOURCE: ShortExplainerSpec = {
  id: "fn-cds-source",
  tag: "판단",
  question: "회사가 어렵기만 해도 될까?",
  scenes: [
    {
      label: "ISDA 자료",
      title: "ISDA 자료 · 계약 정의",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(sourceRows, 0),
      takeaway: "ISDA 자료에서 같은 기준을 쓰는 절차를 살핀다.",
      narration: "같은 사건과 채무를 두고 당사자마다 판단이 엇갈리면 결제 금액도 달라질 수 있다.",
      mentions: ["ISDA 자료"],
    },
    {
      label: "신용사건 판단",
      title: "신용사건 판단 · 해당 여부",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(sourceRows, 1),
      takeaway: "신용사건 판단 뒤 경매가 필요한지와 인도할 수 있는 채무를 확인한다.",
      narration: "ISDA 자료에서 같은 기준을 쓰는 절차를 살핀다.",
      mentions: ["ISDA 자료", "신용사건 판단"],
    },
    {
      label: "결제 절차",
      title: "결제 절차 · 경매와 인도",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(sourceRows, 2),
      takeaway: "**신용사건 판단**은 계약에서 정한 기준에 따른다. 일반적인 경영난이 곧 지급 사유가 되지는 않는다.",
      narration: "신용사건 판단 뒤 경매가 필요한지와 인도할 수 있는 채무를 확인한다.",
      mentions: ["신용사건 판단", "신용사건 판단"],
    },
  ],
};

const comparRows = [["BIS 자료", "지수 트랜치"], ["첫 손실 구간", "작은 손실 부담"], ["선순위", "공동 충격 위험"]] as const;

export const CDS_COMPAR: ShortExplainerSpec = {
  id: "fn-cds-compar",
  tag: "상관",
  question: "선순위도 잃을 수 있을까?",
  scenes: [
    {
      label: "BIS 자료",
      title: "BIS 자료 · 지수 트랜치",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(comparRows, 0),
      takeaway: "지수 트랜치는 여러 기업의 신용위험을 구간마다 나눈다.",
      narration: "누적손실의 평균이 같아도 어느 구간에 손실이 집중되는지에 따라 계약의 위험은 달라진다.",
      mentions: ["지수 트랜치"],
    },
    {
      label: "첫 손실 구간",
      title: "첫 손실 구간 · 작은 손실 부담",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(comparRows, 1),
      takeaway: "첫 손실 구간에서는 손실을 먼저 받는 만큼 높은 프리미엄을 요구한다.",
      narration: "지수 트랜치는 여러 기업의 신용위험을 구간마다 나눈다.",
      mentions: ["첫 손실 구간", "첫 손실 구간"],
    },
    {
      label: "선순위",
      title: "선순위 · 공동 충격 위험",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(comparRows, 2),
      takeaway: "**첫 손실 구간**은 작은 손실도 부담한다. 여러 기업이 동시에 무너지면 선순위도 손실을 볼 수 있다.",
      narration: "첫 손실 구간에서는 손실을 먼저 받는 만큼 높은 프리미엄을 요구한다.",
      mentions: ["첫 손실 구간", "첫 손실 구간"],
    },
  ],
};

const limitsRows = [["실제 채권", "CDS 비교"], ["기준채무 차이", "가격차 변동"], ["공동부도", "보전금 미수"]] as const;

export const CDS_LIMITS: ShortExplainerSpec = {
  id: "fn-cds-limits",
  tag: "잔여",
  question: "채권과 보호가 어긋난다면?",
  scenes: [
    {
      label: "실제 채권",
      title: "실제 채권 · CDS 비교",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(limitsRows, 0),
      takeaway: "실제 채권이 계약이 지목한 채무와 같은지 확인한다.",
      narration: "채권과 계약의 차이부터 보호를 제공한 쪽의 지급 능력까지 확인한다.",
      mentions: ["실제 채권"],
    },
    {
      label: "기준채무 차이",
      title: "기준채무 차이 · 가격차 변동",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(limitsRows, 1),
      takeaway: "기준채무 차이가 있으면 채권 손실과 보전금이 다를 수 있다.",
      narration: "실제 채권이 계약이 지목한 채무와 같은지 확인한다.",
      mentions: ["기준채무 차이", "기준채무 차이"],
    },
    {
      label: "공동부도",
      title: "공동부도 · 보전금 미수",
      subtitle: "5.1 · 신용 보호",
      diagram: reveal(limitsRows, 2),
      takeaway: "실제 채권과 기준채무가 다르면 가격 차이가 바뀐다. **공동부도** 때는 보호금을 받지 못할 수 있다.",
      narration: "기준채무 차이가 있으면 채권 손실과 보전금이 다를 수 있다.",
      mentions: ["기준채무 차이", "기준채무 차이"],
    },
  ],
};
