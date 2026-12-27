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

const overviRows = [["주가 100", "연 20%"], ["252거래일", "하루 1.26%"], ["한 표준편차", "약 ±1.26"]] as const;

export const ITO_OVERVI: ShortExplainerSpec = {
  id: "fn-ito-overvi",
  tag: "하루",
  question: "연간 수치를 하루로 바꾸면?",
  scenes: [
    {
      label: "주가 100",
      title: "주가 100 · 연 20%",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "주가 100의 연 변동성을 20%로 가정한다.",
      narration: "연간 변동성을 하루 단위로 바꾸고 한 표준편차만큼 움직였을 때의 주가를 구해 보자.",
      mentions: ["주가 100", "한 표준편차"],
    },
    {
      label: "252거래일",
      title: "252거래일 · 하루 1.26%",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "252거래일의 제곱근으로 연 변동성을 나눈다.",
      narration: "주가 100의 연 변동성을 20%로 가정한다.",
      mentions: ["주가 100", "252거래일"],
    },
    {
      label: "한 표준편차",
      title: "한 표준편차 · 약 ±1.26",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "평균 이동을 잠시 빼면 **주가 100**에서 한 표준편차 위는 101.26, 아래는 98.74다.",
      narration: "252거래일의 제곱근으로 연 변동성을 나눈다.",
      mentions: ["주가 100", "252거래일"],
    },
  ],
};

const picturRows = [["평균 수익률", "계산 목적"], ["실제 전망", "실적과 위험"], ["위험중립 평가", "무위험금리 5%"]] as const;

export const ITO_PICTUR: ShortExplainerSpec = {
  id: "fn-ito-pictur",
  tag: "평균",
  question: "내일 주가 예측일까?",
  scenes: [
    {
      label: "평균 수익률",
      title: "평균 수익률 · 계산 목적",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "평균 수익률은 어떤 계산을 하는지에 따라 다르게 둔다.",
      narration: "가격을 예측할 때와 무차익 가격을 구할 때는 같은 변동성을 쓰더라도 평균을 다르게 둘 수 있다.",
      mentions: ["평균 수익률"],
    },
    {
      label: "실제 전망",
      title: "실제 전망 · 실적과 위험",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "실제 전망에는 기업 실적과 위험프리미엄이 들어간다.",
      narration: "평균 수익률은 어떤 계산을 하는지에 따라 다르게 둔다.",
      mentions: ["평균 수익률", "실적과 위험"],
    },
    {
      label: "위험중립 평가",
      title: "위험중립 평가 · 무위험금리 5%",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "**위험중립 평가**에서 하루 뒤 평균은 약 100.0198이다. 무차익 가격을 구하기 위한 값이다.",
      narration: "실제 전망에는 기업 실적과 위험프리미엄이 들어간다.",
      mentions: ["위험중립 평가", "위험중립 평가"],
    },
  ],
};

const needRows = [["1초와 0.1초", "방향 변화"], ["0.01초", "기울기 불안정"], ["구간 변화", "평균과 분산"]] as const;

export const ITO_NEED: ShortExplainerSpec = {
  id: "fn-ito-need",
  tag: "경로",
  question: "시간을 더 잘게 나눈다면?",
  scenes: [
    {
      label: "1초와 0.1초",
      title: "1초와 0.1초 · 방향 변화",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "1초와 0.1초의 구간을 비교한다.",
      narration: "짧은 구간의 변화를 제곱해 더한 값이 사라지지 않는 이유를 살핀다.",
      mentions: ["1초와 0.1초"],
    },
    {
      label: "0.01초",
      title: "0.01초 · 기울기 불안정",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "0.01초까지 줄여도 브라운 운동의 방향은 계속 바뀐다.",
      narration: "1초와 0.1초의 구간을 비교한다.",
      mentions: ["1초와 0.1초", "0.01초"],
    },
    {
      label: "구간 변화",
      title: "구간 변화 · 평균과 분산",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "**구간 변화**의 평균과 분산으로 경로를 설명한다. 보통 방식으로 순간 기울기를 구하기 어렵다.",
      narration: "0.01초까지 줄여도 브라운 운동의 방향은 계속 바뀐다.",
      mentions: ["평균과 분산", "0.01초"],
    },
  ],
};

const namesRows = [["브라운 운동", "구간 분산"], ["제곱합의 극한", "이차변동"], ["곡률 반영", "이토 보정"]] as const;

export const ITO_NAMES: ShortExplainerSpec = {
  id: "fn-ito-names",
  tag: "보정",
  question: "어떤 값이 계산에 남을까?",
  scenes: [
    {
      label: "브라운 운동",
      title: "브라운 운동 · 구간 분산",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(namesRows, 0),
      takeaway: "브라운 운동에서 구간별로 얼마나 변했는지 기록한다.",
      narration: "무작위 경로의 성질과 그 경로에 함수를 적용하는 방법, 가격을 구할 때 쓰는 확률을 구분한다.",
      mentions: ["브라운 운동"],
    },
    {
      label: "제곱합의 극한",
      title: "제곱합의 극한 · 이차변동",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(namesRows, 1),
      takeaway: "제곱합의 극한으로 이차변동을 구한다.",
      narration: "브라운 운동에서 구간별로 얼마나 변했는지 기록한다.",
      mentions: ["제곱합의 극한", "제곱합의 극한"],
    },
    {
      label: "곡률 반영",
      title: "곡률 반영 · 이토 보정",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(namesRows, 2),
      takeaway: "**이차변동** 때문에 함수의 이차미분이 들어간 보정항이 생긴다.",
      narration: "제곱합의 극한으로 이차변동을 구한다.",
      mentions: ["제곱합의 극한", "제곱합의 극한"],
    },
  ],
};

const sourceRows = [["하루 길이", "1÷252년"], ["연간 변동폭 20", "하루 약 1.26"], ["하루 분산", "약 1.59"]] as const;

export const ITO_SOURCE: ShortExplainerSpec = {
  id: "fn-ito-source",
  tag: "분산",
  question: "강의의 식에 대입하면?",
  scenes: [
    {
      label: "하루 길이",
      title: "하루 길이 · 1÷252년",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "하루 길이를 연 단위로 바꾼다.",
      narration: "표준편차를 제곱하면 구간의 길이에 비례하는 분산이 나온다.",
      mentions: ["하루 길이"],
    },
    {
      label: "연간 변동폭 20",
      title: "연간 변동폭 20 · 하루 약 1.26",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "연간 변동폭 20에 하루 길이의 제곱근을 곱한다.",
      narration: "하루 길이를 연 단위로 바꾼다.",
      mentions: ["연간 변동폭 20", "연간 변동폭 20"],
    },
    {
      label: "하루 분산",
      title: "하루 분산 · 약 1.59",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**하루 분산**은 금액 기준으로 20의 제곱을 252로 나눈 값이다.",
      narration: "연간 변동폭 20에 하루 길이의 제곱근을 곱한다.",
      mentions: ["연간 변동폭 20", "연간 변동폭 20"],
    },
  ],
};

const comparRows = [["무차익 가격", "복제 가능"], ["주식과 현금", "복제 비용"], ["위험중립 확률", "할인한 평균"]] as const;

export const ITO_COMPAR: ShortExplainerSpec = {
  id: "fn-ito-compar",
  tag: "평가",
  question: "두 방법이 왜 일치할까?",
  scenes: [
    {
      label: "무차익 가격",
      title: "무차익 가격 · 복제 가능",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(comparRows, 0),
      takeaway: "무차익 가격을 구할 때 복제가 가능한지 살핀다.",
      narration: "거래로 무작위 변화를 상쇄하면 가격식에서 실제 기대수익률이 빠진다.",
      mentions: ["무차익 가격"],
    },
    {
      label: "주식과 현금",
      title: "주식과 현금 · 복제 비용",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(comparRows, 1),
      takeaway: "주식과 현금으로 같은 지급을 만들 때 드는 비용을 구한다.",
      narration: "무차익 가격을 구할 때 복제가 가능한지 살핀다.",
      mentions: ["무차익 가격", "주식과 현금"],
    },
    {
      label: "위험중립 확률",
      title: "위험중립 확률 · 할인한 평균",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(comparRows, 2),
      takeaway: "복제가 가능한 모형에서 **복제 비용**은 위험중립 확률로 구한 만기 지급의 할인 평균과 같다.",
      narration: "주식과 현금으로 같은 지급을 만들 때 드는 비용을 구한다.",
      mentions: ["위험중립 확률", "위험중립 확률"],
    },
  ],
};

const limitsRows = [["거래 제약", "헤지 오차"], ["가격 점프", "즉시 조정 곤란"], ["매수·매도 차이", "거래비용"]] as const;

export const ITO_LIMITS: ShortExplainerSpec = {
  id: "fn-ito-limits",
  tag: "한계",
  question: "주가가 한 번에 뛴다면?",
  scenes: [
    {
      label: "거래 제약",
      title: "거래 제약 · 헤지 오차",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(limitsRows, 0),
      takeaway: "거래 제약이 있다면 모형이 정한 시점에 헤지하지 못할 수 있다.",
      narration: "현실에서 주식을 얼마나 자주 사고팔 수 있는지에 따라 헤지 오차가 달라진다.",
      mentions: ["거래 제약", "헤지 오차"],
    },
    {
      label: "가격 점프",
      title: "가격 점프 · 즉시 조정 곤란",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(limitsRows, 1),
      takeaway: "가격 점프가 생기면 주식을 조정하기 전에 이미 주가가 달라져 있다.",
      narration: "거래 제약이 있다면 모형이 정한 시점에 헤지하지 못할 수 있다.",
      mentions: ["거래 제약", "가격 점프"],
    },
    {
      label: "매수·매도 차이",
      title: "매수·매도 차이 · 거래비용",
      subtitle: "3.1 · 제곱항",
      diagram: reveal(limitsRows, 2),
      takeaway: "**가격 점프**와 거래비용, 자금 한도가 있으면 무작위 변화를 완전히 상쇄하기 어렵다.",
      narration: "가격 점프가 생기면 주식을 조정하기 전에 이미 주가가 달라져 있다.",
      mentions: ["가격 점프", "가격 점프"],
    },
  ],
};
