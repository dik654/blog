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

const overviRows = [["생우", "4만 파운드"], ["비육우", "5만 파운드"], ["실물인도", "지수 현금정산"]] as const;

export const COWS_OVERVI: ShortExplainerSpec = {
  id: "fn-cows-overvi",
  tag: "규정 단위",
  question: "만기에 무엇을 줄까?",
  scenes: [
    {
      label: "생우",
      title: "생우 · 4만 파운드",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(overviRows, 0),
      takeaway: "생우 한 계약을 인도하려면 실제 소가 필요하다.",
      narration: "소 가격을 헤지하는 선물 두 종목을 만기까지 보유하면 각각 무엇을 주고받을까?",
      mentions: ["생우"],
    },
    {
      label: "비육우",
      title: "비육우 · 5만 파운드",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(overviRows, 1),
      takeaway: "비육우 한 계약은 5만 파운드에 해당하는 차액을 정산한다.",
      narration: "생우 한 계약을 인도하려면 실제 소가 필요하다.",
      mentions: ["5만 파운드", "비육우"],
    },
    {
      label: "실물인도",
      title: "실물인도 · 지수 현금정산",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(overviRows, 2),
      takeaway: "생우는 실물인도, 비육우는 지수 현금정산 계약이다.",
      narration: "비육우 한 계약은 5만 파운드에 해당하는 차액을 정산한다.",
      mentions: ["지수 현금정산", "5만 파운드"],
    },
  ],
};

const blackRows = [["생우 등급", "시설과 계량"], ["적격 거래", "지역과 무게"], ["수율 조정", "지수 산출"]] as const;

export const COWS_BLACK: ShortExplainerSpec = {
  id: "fn-cows-black",
  tag: "정보",
  question: "어떤 자료를 쓸까?",
  scenes: [
    {
      label: "생우 등급",
      title: "생우 등급 · 시설과 계량",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(blackRows, 0),
      takeaway: "생우 등급을 매길 때는 승인 시설에서 무게를 잰다.",
      narration: "실물을 넘길 때 필요한 정보와 현금으로 정산할 때 필요한 자료를 비교한다.",
      mentions: ["생우 등급"],
    },
    {
      label: "적격 거래",
      title: "적격 거래 · 지역과 무게",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(blackRows, 1),
      takeaway: "적격 거래를 고를 때는 거래 지역과 소의 무게를 확인한다.",
      narration: "생우 등급을 매길 때는 승인 시설에서 무게를 잰다.",
      mentions: ["생우 등급", "적격 거래"],
    },
    {
      label: "수율 조정",
      title: "수율 조정 · 지수 산출",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(blackRows, 2),
      takeaway: "생우 등급은 실제 소로 판정하고 지수는 적격 거래 자료로 계산한다.",
      narration: "적격 거래를 고를 때는 거래 지역과 소의 무게를 확인한다.",
      mentions: ["생우 등급", "적격 거래"],
    },
  ],
};

const needRows = [["출하 지연", "사료비와 증체"], ["배송 일정", "동물 복지"], ["지수 정산", "지역 가격 차이"]] as const;

export const COWS_NEED: ShortExplainerSpec = {
  id: "fn-cows-need",
  tag: "출하",
  question: "일정이 늦어지면?",
  scenes: [
    {
      label: "출하 지연",
      title: "출하 지연 · 사료비와 증체",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(needRows, 0),
      takeaway: "출하 지연으로 사료비가 들고 체중도 달라진다.",
      narration: "사료비와 출하 시기가 달라지면 표준 규격을 맞추는 일도 달라진다.",
      mentions: ["출하 지연"],
    },
    {
      label: "배송 일정",
      title: "배송 일정 · 동물 복지",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(needRows, 1),
      takeaway: "배송 일정을 잡을 때도 동물 복지를 고려해야 한다.",
      narration: "출하 지연으로 사료비가 들고 체중도 달라진다.",
      mentions: ["출하 지연", "배송 일정"],
    },
    {
      label: "지수 정산",
      title: "지수 정산 · 지역 가격 차이",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(needRows, 2),
      takeaway: "지수 정산으로 배송 부담을 덜어도 지역 가격 차이는 남는다.",
      narration: "배송 일정을 잡을 때도 동물 복지를 고려해야 한다.",
      mentions: ["지역 가격 차이", "배송 일정"],
    },
  ],
};

const namesRows = [["기준 인도 단위", "무게와 품질"], ["수율 조정", "도체 비중"], ["지수 정산", "계약가와 차이"]] as const;

export const COWS_NAMES: ShortExplainerSpec = {
  id: "fn-cows-names",
  tag: "용어",
  question: "무엇을 기준으로 삼을까?",
  scenes: [
    {
      label: "기준 인도 단위",
      title: "기준 인도 단위 · 무게와 품질",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(namesRows, 0),
      takeaway: "기준 인도 단위는 조정 없이 넘길 수 있는 소의 묶음이다.",
      narration: "실물을 넘길 때의 기준과 지수를 적용할 때의 기준을 구분한다.",
      mentions: ["기준 인도 단위"],
    },
    {
      label: "수율 조정",
      title: "수율 조정 · 도체 비중",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(namesRows, 1),
      takeaway: "수율 조정에서는 도축 전 무게에 견줘 남은 도체 비중을 본다.",
      narration: "기준 인도 단위는 조정 없이 넘길 수 있는 소의 묶음이다.",
      mentions: ["기준 인도 단위", "수율 조정"],
    },
    {
      label: "지수 정산",
      title: "지수 정산 · 계약가와 차이",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(namesRows, 2),
      takeaway: "수율 조정에는 도체 비중을 쓰고 지수 정산에는 가격 차이를 쓴다.",
      narration: "수율 조정에서는 도축 전 무게에 견줘 남은 도체 비중을 본다.",
      mentions: ["수율 조정", "도체 비중"],
    },
  ],
};

const sourceRows = [["기준 63%", "4만 파운드"], ["생체 등급", "추정 60% 이상"], ["도체 등급", "실제 평균 수율"]] as const;

export const COWS_SOURCE: ShortExplainerSpec = {
  id: "fn-cows-source",
  tag: "규정 수율",
  question: "어떤 수율을 쓸까?",
  scenes: [
    {
      label: "기준 63%",
      title: "기준 63% · 4만 파운드",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(sourceRows, 0),
      takeaway: "기준 63%는 도축 직후 냉각 전 도체 무게를 기준으로 한 비율이다.",
      narration: "도체 수율을 어떻게 적용하는지 2026년에 시행 중인 규칙과 대조한다.",
      mentions: ["기준 63%"],
    },
    {
      label: "생체 등급",
      title: "생체 등급 · 추정 60% 이상",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(sourceRows, 1),
      takeaway: "생체 등급으로 인도할 때는 추정 수율이 60% 이상이어야 한다.",
      narration: "기준 63%는 도축 직후 냉각 전 도체 무게를 기준으로 한 비율이다.",
      mentions: ["기준 63%", "생체 등급"],
    },
    {
      label: "도체 등급",
      title: "도체 등급 · 실제 평균 수율",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(sourceRows, 2),
      takeaway: "생체 등급에는 추정 수율을, 도체 등급에는 실제 평균 수율을 쓴다.",
      narration: "생체 등급으로 인도할 때는 추정 수율이 60% 이상이어야 한다.",
      mentions: ["실제 평균 수율", "생체 등급"],
    },
  ],
};

const comparRows = [["생우", "실제 인도"], ["비육우", "현물지수"], ["돈육", "별도 지수"]] as const;

export const COWS_COMPAR: ShortExplainerSpec = {
  id: "fn-cows-compar",
  tag: "상품",
  question: "돈육은 어떻게 정산할까?",
  scenes: [
    {
      label: "생우",
      title: "생우 · 실제 인도",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(comparRows, 0),
      takeaway: "생우는 승인 시설에서 실물로 넘길 수 있다.",
      narration: "기초가 되는 현물의 유통 과정이 달라지면 만기 정산 방식도 달라진다.",
      mentions: ["생우"],
    },
    {
      label: "비육우",
      title: "비육우 · 현물지수",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(comparRows, 1),
      takeaway: "비육우 선물은 현물지수로 가격을 정한다.",
      narration: "생우는 승인 시설에서 실물로 넘길 수 있다.",
      mentions: ["현물지수", "비육우"],
    },
    {
      label: "돈육",
      title: "돈육 · 별도 지수",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(comparRows, 2),
      takeaway: "비육우와 돈육은 각각의 현물지수로 현금정산한다.",
      narration: "비육우 선물은 현물지수로 가격을 정한다.",
      mentions: ["현물지수", "비육우"],
    },
  ],
};

const limitsRows = [["등급 차이", "정산액 조정"], ["지역 가격", "베이시스"], ["사료비와 질병", "출하량 변동"]] as const;

export const COWS_LIMITS: ShortExplainerSpec = {
  id: "fn-cows-limits",
  tag: "농가",
  question: "어떤 위험이 남을까?",
  scenes: [
    {
      label: "등급 차이",
      title: "등급 차이 · 정산액 조정",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(limitsRows, 0),
      takeaway: "등급 차이에 따라 인도 대금을 조정할 수 있다.",
      narration: "농가가 선물로 가격 변동에 대비해도 생산 여건과 지역별 가격 차이는 남는다.",
      mentions: ["등급 차이"],
    },
    {
      label: "지역 가격",
      title: "지역 가격 · 베이시스",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(limitsRows, 1),
      takeaway: "지역 가격이 지수와 다르면 베이시스가 남는다.",
      narration: "등급 차이에 따라 인도 대금을 조정할 수 있다.",
      mentions: ["등급 차이", "지역 가격"],
    },
    {
      label: "사료비와 질병",
      title: "사료비와 질병 · 출하량 변동",
      subtitle: "6.3 · 축산 정산",
      diagram: reveal(limitsRows, 2),
      takeaway: "지역 가격과 생산 여건이 달라지면 헤지한 뒤에도 손익이 달라진다.",
      narration: "지역 가격이 지수와 다르면 베이시스가 남는다.",
      mentions: ["지역 가격", "지역 가격"],
    },
  ],
};
