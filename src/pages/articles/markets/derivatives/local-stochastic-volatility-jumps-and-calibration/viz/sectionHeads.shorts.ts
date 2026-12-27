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

const overviRows = [["고정 20%", "중앙만 일치"], ["90 풋", "30%"], ["110 콜", "24%"]] as const;

export const VOL_OVERVI: ShortExplainerSpec = {
  id: "fn-vol-overvi",
  tag: "표면",
  question: "어느 가격만 맞을까?",
  scenes: [
    {
      label: "고정 20%",
      title: "고정 20% · 중앙만 일치",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "고정 20%와 시장가격에서 구한 내재변동성을 비교한다.",
      narration: "모든 옵션의 변동성이 20%라고 가정하고 시장가격에서 구한 변동성과 비교한다.",
      mentions: ["고정 20%"],
    },
    {
      label: "90 풋",
      title: "90 풋 · 30%",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "90 풋은 변동성을 30%로 둬야 시장가격에 맞는다.",
      narration: "고정 20%와 시장가격에서 구한 내재변동성을 비교한다.",
      mentions: ["고정 20%", "90 풋"],
    },
    {
      label: "110 콜",
      title: "110 콜 · 24%",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**고정 20%**로는 같은 만기의 행사가 100만 맞고 양쪽 끝의 가격은 어긋난다.",
      narration: "90 풋은 변동성을 30%로 둬야 시장가격에 맞는다.",
      mentions: ["고정 20%", "90 풋"],
    },
  ],
};

const blackRows = [["주가와 시간", "변동성"], ["시장 상황 변화", "변동성 자체 변화"], ["실적 발표", "가격 점프"]] as const;

export const VOL_BLACK: ShortExplainerSpec = {
  id: "fn-vol-black",
  tag: "변화",
  question: "변동성은 언제 달라질까?",
  scenes: [
    {
      label: "주가와 시간",
      title: "주가와 시간 · 변동성",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(blackRows, 0),
      takeaway: "주가와 시간에 따라 변동성이 다를 수 있다.",
      narration: "주가의 현재 위치를 아는 것만으로는 설명하기 어려운 변화도 있다.",
      mentions: ["주가와 시간", "변동성"],
    },
    {
      label: "시장 상황 변화",
      title: "시장 상황 변화 · 변동성 자체 변화",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(blackRows, 1),
      takeaway: "시장 상황 변화에 따라 변동성 자체가 오르내릴 수도 있다.",
      narration: "주가와 시간에 따라 변동성이 다를 수 있다.",
      mentions: ["시장 상황 변화", "시장 상황 변화"],
    },
    {
      label: "실적 발표",
      title: "실적 발표 · 가격 점프",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(blackRows, 2),
      takeaway: "**실적 발표** 때 주가가 한순간에 뛸 수 있다. 변동성이 변하는 경우와 구분한다.",
      narration: "시장 상황 변화에 따라 변동성 자체가 오르내릴 수도 있다.",
      mentions: ["시장 상황 변화", "시장 상황 변화"],
    },
  ],
};

const needRows = [["오늘 호가", "보정 오차 0"], ["내일 표면 변화", "헤지 손익"], ["시작값 변경", "보정 안정성"]] as const;

export const VOL_NEED: ShortExplainerSpec = {
  id: "fn-vol-need",
  tag: "헤지",
  question: "오늘 가격이 모두 맞으면?",
  scenes: [
    {
      label: "오늘 호가",
      title: "오늘 호가 · 보정 오차 0",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "오늘 호가를 모두 재현한 모형을 가정한다.",
      narration: "오늘 가격의 오차가 0일 때도 확인해야 할 위험이 있다.",
      mentions: ["오늘 호가"],
    },
    {
      label: "내일 표면 변화",
      title: "내일 표면 변화 · 헤지 손익",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "내일 표면 변화가 예상과 다르면 헤지 손익도 달라진다.",
      narration: "오늘 호가를 모두 재현한 모형을 가정한다.",
      mentions: ["내일 표면 변화", "내일 표면 변화"],
    },
    {
      label: "시작값 변경",
      title: "시작값 변경 · 보정 안정성",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "**오늘 호가**가 모두 맞아도 내일의 헤지 손익이 모형과 다를 수 있다.",
      narration: "내일 표면 변화가 예상과 다르면 헤지 손익도 달라진다.",
      mentions: ["내일 표면 변화", "내일 표면 변화"],
    },
  ],
};

const mechanRows = [["기준 호가", "가중 오차"], ["다른 시작값", "매개변수 비교"], ["하루 −10%", "헤지 손익 확인"]] as const;

export const VOL_MECHAN: ShortExplainerSpec = {
  id: "fn-vol-mechan",
  tag: "보정",
  question: "큰 하락까지 설명할까?",
  scenes: [
    {
      label: "기준 호가",
      title: "기준 호가 · 가중 오차",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "기준 호가와 할인율, 배당을 고정한다.",
      narration: "오늘 호가를 얼마나 잘 맞췄는지와 급변할 때 어떤 손익이 생기는지를 따로 검사한다.",
      mentions: ["기준 호가"],
    },
    {
      label: "다른 시작값",
      title: "다른 시작값 · 매개변수 비교",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "다른 시작값을 넣어도 비슷한 매개변수가 나오는지 살핀다.",
      narration: "기준 호가와 할인율, 배당을 고정한다.",
      mentions: ["다른 시작값", "다른 시작값"],
    },
    {
      label: "하루 −10%",
      title: "하루 −10% · 헤지 손익 확인",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**하루 −10%**는 하루 표준편차 1.26%의 약 7.9배에 해당하는 설명용 충격이다.",
      narration: "다른 시작값을 넣어도 비슷한 매개변수가 나오는지 살핀다.",
      mentions: ["하루 −10%", "하루 −10%"],
    },
  ],
};

const sourceRows = [["수익률 자료", "과거 변동성"], ["옵션 호가", "내재변동성"], ["비교 조건", "기간과 연율"]] as const;

export const VOL_SOURCE: ShortExplainerSpec = {
  id: "fn-vol-source",
  tag: "관측",
  question: "같은 변동성일까?",
  scenes: [
    {
      label: "수익률 자료",
      title: "수익률 자료 · 과거 변동성",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(sourceRows, 0),
      takeaway: "수익률 자료로 변동성이 큰 시기가 모이는지 본다.",
      narration: "관측 수익률로 구한 변동성과 옵션 가격에 반영된 내재변동성을 비교한다.",
      mentions: ["수익률 자료"],
    },
    {
      label: "옵션 호가",
      title: "옵션 호가 · 내재변동성",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(sourceRows, 1),
      takeaway: "옵션 호가를 모형에 넣어 내재변동성을 구한다.",
      narration: "수익률 자료로 변동성이 큰 시기가 모이는지 본다.",
      mentions: ["수익률 자료", "옵션 호가"],
    },
    {
      label: "비교 조건",
      title: "비교 조건 · 기간과 연율",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(sourceRows, 2),
      takeaway: "**내재변동성**에는 위험프리미엄도 들어간다. 과거 수익률과 비교할 때 같은 기간과 연율 기준을 쓴다.",
      narration: "옵션 호가를 모형에 넣어 내재변동성을 구한다.",
      mentions: ["기간과 연율", "옵션 호가"],
    },
  ],
};

const comparRows = [["시장위험 모형", "위험요인"], ["옵션 장부", "비선형성"], ["재보정", "시장과 대조"]] as const;

export const VOL_COMPAR: ShortExplainerSpec = {
  id: "fn-vol-compar",
  tag: "검증",
  question: "은행은 무엇을 확인할까?",
  scenes: [
    {
      label: "시장위험 모형",
      title: "시장위험 모형 · 위험요인",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(comparRows, 0),
      takeaway: "시장위험 모형이 어떤 위험을 반영하는지 살핀다.",
      narration: "옵션 가격을 보정할 때의 가정과 은행에서 위험을 측정할 때의 기준을 구별한다.",
      mentions: ["시장위험 모형"],
    },
    {
      label: "옵션 장부",
      title: "옵션 장부 · 비선형성",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(comparRows, 1),
      takeaway: "옵션 장부에서는 작은 가격 변화와 큰 가격 변화의 효과가 다르다.",
      narration: "시장위험 모형이 어떤 위험을 반영하는지 살핀다.",
      mentions: ["시장위험 모형", "옵션 장부"],
    },
    {
      label: "재보정",
      title: "재보정 · 시장과 대조",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(comparRows, 2),
      takeaway: "**옵션 장부**의 비선형성과 상관 위험을 확인한다. 호가에 맞춰 모형도 다시 보정한다.",
      narration: "옵션 장부에서는 작은 가격 변화와 큰 가격 변화의 효과가 다르다.",
      mentions: ["옵션 장부", "옵션 장부"],
    },
  ],
};

const limitsRows = [["비슷한 가격", "여러 조합"], ["드문 호가", "불안정한 추정"], ["모형 비교", "가격과 헤지"]] as const;

export const VOL_LIMITS: ShortExplainerSpec = {
  id: "fn-vol-limits",
  tag: "한계",
  question: "매개변수는 하나로 정해질까?",
  scenes: [
    {
      label: "비슷한 가격",
      title: "비슷한 가격 · 여러 조합",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(limitsRows, 0),
      takeaway: "비슷한 가격을 만드는 서로 다른 점프 빈도와 크기가 있을 수 있다.",
      narration: "가격의 오차와 헤지 성과, 추정의 안정성, 계산비용을 함께 살핀다.",
      mentions: ["비슷한 가격"],
    },
    {
      label: "드문 호가",
      title: "드문 호가 · 불안정한 추정",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(limitsRows, 1),
      takeaway: "드문 호가 하나가 바뀌면 추정값이 크게 달라질 수 있다.",
      narration: "비슷한 가격을 만드는 서로 다른 점프 빈도와 크기가 있을 수 있다.",
      mentions: ["비슷한 가격", "드문 호가"],
    },
    {
      label: "모형 비교",
      title: "모형 비교 · 가격과 헤지",
      subtitle: "4.1 · 모형 보정",
      diagram: reveal(limitsRows, 2),
      takeaway: "**여러 조합**에서 비슷한 가격이 나오면 안정성과 스트레스 손익도 비교한다.",
      narration: "드문 호가 하나가 바뀌면 추정값이 크게 달라질 수 있다.",
      mentions: ["비슷한 가격", "여러 조합"],
    },
  ],
};
