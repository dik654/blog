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

const overviRows = [["회사채 100", "회수 40"], ["손실률", "60%"], ["1.2% ÷ 60%", "연 2%"]] as const;

export const HAZ_OVERVI: ShortExplainerSpec = {
  id: "fn-haz-overvi",
  tag: "보호료",
  question: "연 위험강도는 얼마일까?",
  scenes: [
    {
      label: "회사채 100",
      title: "회사채 100 · 회수 40",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "회사채 100에서 부도 뒤 회수할 금액을 뺀다.",
      narration: "부도 위험을 따지려면 부도가 날 가능성과 그때 잃을 금액을 구분해야 한다.",
      mentions: ["회사채 100"],
    },
    {
      label: "손실률",
      title: "손실률 · 60%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "손실률은 회수하지 못한 몫인 60%다.",
      narration: "회사채 100에서 부도 뒤 회수할 금액을 뺀다.",
      mentions: ["회사채 100", "손실률"],
    },
    {
      label: "1.2% ÷ 60%",
      title: "1.2% ÷ 60% · 연 2%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "연 보호료율을 **손실률**로 나누면 위험강도를 어림할 수 있다.",
      narration: "손실률은 회수하지 못한 몫인 60%다.",
      mentions: ["손실률", "60%"],
    },
  ],
};

const caseRows = [["연 위험강도", "2%"], ["1년 생존", "98.02%"], ["1년 부도", "약 1.98%"]] as const;

export const HAZ_CASE: ShortExplainerSpec = {
  id: "fn-haz-case",
  tag: "생존",
  question: "연 2%면 부도확률도 같을까?",
  scenes: [
    {
      label: "연 위험강도",
      title: "연 위험강도 · 2%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "연 위험강도가 2%로 일정하다고 가정한다.",
      narration: "부도 위험강도가 일정하다고 가정하고 생존확률부터 구한다.",
      mentions: ["연 위험강도", "2%"],
    },
    {
      label: "1년 생존",
      title: "1년 생존 · 98.02%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "1년 생존 확률은 지수함수로 구한 약 98.02%다.",
      narration: "연 위험강도가 2%로 일정하다고 가정한다.",
      mentions: ["연 위험강도", "98.02%"],
    },
    {
      label: "1년 부도",
      title: "1년 부도 · 약 1.98%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**1년 부도** 확률은 생존확률을 100%에서 뺀 값이다.",
      narration: "1년 생존 확률은 지수함수로 구한 약 98.02%다.",
      mentions: ["98.02%", "1년 생존"],
    },
  ],
};

const namesRows = [["위험강도", "부도 시점"], ["회수율", "손실 비율"], ["부도상관", "함께 날 손실"]] as const;

export const HAZ_NAMES: ShortExplainerSpec = {
  id: "fn-haz-names",
  tag: "개념",
  question: "어떤 위험을 구별할까?",
  scenes: [
    {
      label: "위험강도",
      title: "위험강도 · 부도 시점",
      subtitle: "4.3 · 부도 모형",
      diagram: reveal(namesRows, 0),
      takeaway: "위험강도는 부도가 언제 날 수 있는지 설명한다.",
      narration: "부도가 날 시점과 손실 비율, 함께 부도날 가능성을 구분한다.",
      mentions: ["위험강도"],
    },
    {
      label: "회수율",
      title: "회수율 · 손실 비율",
      subtitle: "4.3 · 부도 모형",
      diagram: reveal(namesRows, 1),
      takeaway: "회수율은 부도 뒤 얼마를 잃을지 결정한다.",
      narration: "위험강도는 부도가 언제 날 수 있는지 설명한다.",
      mentions: ["위험강도", "회수율"],
    },
    {
      label: "부도상관",
      title: "부도상관 · 함께 날 손실",
      subtitle: "4.3 · 부도 모형",
      diagram: reveal(namesRows, 2),
      takeaway: "**부도상관**이 크면 개별 회사의 부도확률이 같아도 손실이 한꺼번에 몰릴 수 있다.",
      narration: "회수율은 부도 뒤 얼마를 잃을지 결정한다.",
      mentions: ["부도상관", "부도상관"],
    },
  ],
};

const mechanRows = [["개별 손실", "각 6"], ["기대손실 합계", "12"], ["동시 손실", "120"]] as const;

export const HAZ_MECHAN: ShortExplainerSpec = {
  id: "fn-haz-mechan",
  tag: "결합",
  question: "공통 충격은 무엇을 바꿀까?",
  scenes: [
    {
      label: "개별 손실",
      title: "개별 손실 · 각 6",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "개별 손실의 기댓값이 회사마다 6인 예를 다시 본다.",
      narration: "회사별 신용보호 가격을 구한 뒤 여러 회사가 함께 부도나면 얼마나 잃을지 따진다.",
      mentions: ["개별 손실"],
    },
    {
      label: "기대손실 합계",
      title: "기대손실 합계 · 12",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "기대손실 합계가 같아도 동시부도 가능성은 달라진다.",
      narration: "개별 손실의 기댓값이 회사마다 6인 예를 다시 본다.",
      mentions: ["기대손실 합계", "기대손실 합계"],
    },
    {
      label: "동시 손실",
      title: "동시 손실 · 120",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**동시 손실**이 생길 확률은 공통 충격에 대한 두 회사의 민감도에 따라 달라진다.",
      narration: "기대손실 합계가 같아도 동시부도 가능성은 달라진다.",
      mentions: ["기대손실 합계", "기대손실 합계"],
    },
  ],
};

const sourceRows = [["보호료 1.2%", "회수율 확인"], ["회수율 0%", "강도 1.2%"], ["회수율 40%", "강도 2%"]] as const;

export const HAZ_SOURCE: ShortExplainerSpec = {
  id: "fn-haz-source",
  tag: "생존식",
  question: "회수율을 바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "보호료 1.2%",
      title: "보호료 1.2% · 회수율 확인",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "보호료 1.2%를 고정한 단순 근사다.",
      narration: "부도가 날 때까지 기다리는 시간과 생존확률이 어떻게 이어지는지 강의안에서 확인한다.",
      mentions: ["보호료 1.2%"],
    },
    {
      label: "회수율 0%",
      title: "회수율 0% · 강도 1.2%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "회수율 0%라면 전액이 손실이 된다.",
      narration: "보호료 1.2%를 고정한 단순 근사다.",
      mentions: ["보호료 1.2%", "회수율 0%"],
    },
    {
      label: "회수율 40%",
      title: "회수율 40% · 강도 2%",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**회수율 40%**일 때는 손실률이 60%라서 같은 보호료에 대응하는 강도가 더 크다.",
      narration: "회수율 0%라면 전액이 손실이 된다.",
      mentions: ["회수율 40%", "회수율 40%"],
    },
  ],
};

const comparRows = [["신용 스프레드", "위험보상 포함"], ["가격 평가", "위험중립 확률"], ["실제 부도", "별도 추정"]] as const;

export const HAZ_COMPAR: ShortExplainerSpec = {
  id: "fn-haz-compar",
  tag: "구분",
  question: "시장가격은 무엇을 담을까?",
  scenes: [
    {
      label: "신용 스프레드",
      title: "신용 스프레드 · 위험보상 포함",
      subtitle: "4.3 · 부도 모형",
      diagram: reveal(comparRows, 0),
      takeaway: "신용 스프레드에 반영된 부도 위험을 읽는다.",
      narration: "은행이 자본을 산정할 때와 신용가치조정(CVA)을 계산할 때 어떤 확률을 쓰는지 살핀다.",
      mentions: ["신용 스프레드"],
    },
    {
      label: "가격 평가",
      title: "가격 평가 · 위험중립 확률",
      subtitle: "4.3 · 부도 모형",
      diagram: reveal(comparRows, 1),
      takeaway: "가격 평가에 쓸 확률을 시장가격에서 구한다.",
      narration: "신용 스프레드에 반영된 부도 위험을 읽는다.",
      mentions: ["신용 스프레드", "가격 평가"],
    },
    {
      label: "실제 부도",
      title: "실제 부도 · 별도 추정",
      subtitle: "4.3 · 부도 모형",
      diagram: reveal(comparRows, 2),
      takeaway: "**위험중립 확률**에는 위험을 감수하는 대가가 반영된다. 실제 부도 빈도와 다를 수 있다.",
      narration: "가격 평가에 쓸 확률을 시장가격에서 구한다.",
      mentions: ["위험중립 확률", "가격 평가"],
    },
  ],
};
