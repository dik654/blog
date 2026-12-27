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

const overviRows = [["각각 20%", "같은 비중"], ["상관 0", "약 14.14%"], ["상관 0.5", "약 17.32%"]] as const;

export const CORR_OVERVI: ShortExplainerSpec = {
  id: "fn-corr-overvi",
  tag: "변동성",
  question: "두 종목을 반씩 담으면?",
  scenes: [
    {
      label: "각각 20%",
      title: "각각 20% · 같은 비중",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "각각 20%인 두 종목을 지수에 반씩 담는다.",
      narration: "각각 변동성이 20%인 종목을 반씩 담아 지수의 변동성이 얼마나 달라지는지 보자.",
      mentions: ["각각 20%"],
    },
    {
      label: "상관 0",
      title: "상관 0 · 약 14.14%",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "상관 0에서는 두 종목의 변동이 일부 상쇄된다.",
      narration: "각각 20%인 두 종목을 지수에 반씩 담는다.",
      mentions: ["각각 20%", "상관 0"],
    },
    {
      label: "상관 0.5",
      title: "상관 0.5 · 약 17.32%",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "같은 비중이라도 종목들이 함께 움직일수록 지수 변동성이 커진다.",
      narration: "상관 0에서는 두 종목의 변동이 일부 상쇄된다.",
      mentions: ["같은 비중", "상관 0"],
    },
  ],
};

const blackRows = [["비중 0.5", "변동성 0.2"], ["두 값의 곱", "0.1"], ["곱의 제곱", "0.01"]] as const;

export const CORR_BLACK: ShortExplainerSpec = {
  id: "fn-corr-black",
  tag: "입력",
  question: "각 종목의 몫은 얼마일까?",
  scenes: [
    {
      label: "비중 0.5",
      title: "비중 0.5 · 변동성 0.2",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "비중 0.5를 각 종목의 변동성에 곱한다.",
      narration: "종목별 자료로 계산한 지수 분산을 실제 옵션 거래에 쓰려면 어떤 조건을 더 확인해야 할까?",
      mentions: ["비중 0.5"],
    },
    {
      label: "두 값의 곱",
      title: "두 값의 곱 · 0.1",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "두 값의 곱은 비중을 반영한 변동성이다.",
      narration: "비중 0.5를 각 종목의 변동성에 곱한다.",
      mentions: ["비중 0.5", "두 값의 곱"],
    },
    {
      label: "곱의 제곱",
      title: "곱의 제곱 · 0.01",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "곱의 제곱은 개별 종목이 단독으로 기여한 분산이다.",
      narration: "두 값의 곱은 비중을 반영한 변동성이다.",
      mentions: ["두 값의 곱", "두 값의 곱"],
    },
  ],
};

const needRows = [["평균 분산", "0.04"], ["지수 분산", "0.03"], ["분산 차이", "0.01"]] as const;

export const CORR_NEED: ShortExplainerSpec = {
  id: "fn-corr-need",
  tag: "차이",
  question: "0.01만큼 수익이 날까?",
  scenes: [
    {
      label: "평균 분산",
      title: "평균 분산 · 0.04",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "평균 분산은 종목별 분산을 비중에 따라 평균한 값이다.",
      narration: "분산 차이만으로는 실제 거래 손익을 계산할 수 없다. 무엇을 더 고려해야 할까?",
      mentions: ["평균 분산", "분산 차이"],
    },
    {
      label: "지수 분산",
      title: "지수 분산 · 0.03",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "지수 분산은 상관에 따라 달라진다.",
      narration: "평균 분산은 종목별 분산을 비중에 따라 평균한 값이다.",
      mentions: ["평균 분산", "지수 분산"],
    },
    {
      label: "분산 차이",
      title: "분산 차이 · 0.01",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "분산 차이가 있어도 비용과 실현 상관에 따라 손실이 날 수 있다.",
      narration: "지수 분산은 상관에 따라 달라진다.",
      mentions: ["지수 분산", "분산 차이"],
    },
  ],
};

const namesRows = [["상관 표면", "만기와 행사가"], ["1개월", "등가격"], ["1년", "하락 구간"]] as const;

export const CORR_NAMES: ShortExplainerSpec = {
  id: "fn-corr-names",
  tag: "상관",
  question: "만기가 달라지면?",
  scenes: [
    {
      label: "상관 표면",
      title: "상관 표면 · 만기와 행사가",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(namesRows, 0),
      takeaway: "상관 표면에서 옵션과 같은 조건을 찾는다.",
      narration: "지수와 개별 종목 옵션을 비교할 때 쓰는 내재 평균상관과 디스퍼전, 상관 표면을 구분한다.",
      mentions: ["상관 표면"],
    },
    {
      label: "1개월",
      title: "1개월 · 등가격",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(namesRows, 1),
      takeaway: "1개월 뒤 만기인 등가격 옵션을 한 지점에 표시한다.",
      narration: "상관 표면에서 옵션과 같은 조건을 찾는다.",
      mentions: ["상관 표면", "1개월"],
    },
    {
      label: "1년",
      title: "1년 · 하락 구간",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(namesRows, 2),
      takeaway: "상관 표면에서 조건이 다른 두 지점은 서로 다른 값을 가질 수 있다.",
      narration: "1개월 뒤 만기인 등가격 옵션을 한 지점에 표시한다.",
      mentions: ["상관 표면", "1개월"],
    },
  ],
};

const mechanRows = [["종목별 20%", "지수 17.32%"], ["비중 절반씩", "상관 약 0.5"], ["위험 비교", "베가 조정"]] as const;

export const CORR_MECHAN: ShortExplainerSpec = {
  id: "fn-corr-mechan",
  tag: "거래",
  question: "상관은 얼마로 추정할까?",
  scenes: [
    {
      label: "종목별 20%",
      title: "종목별 20% · 지수 17.32%",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "종목별 20%는 같은 만기의 옵션에서 읽은 가정이다.",
      narration: "옵션 가격에서 상관을 추정한 뒤 두 쪽의 계약 수량을 정하고 위험을 관리하는 과정을 살핀다.",
      mentions: ["종목별 20%"],
    },
    {
      label: "비중 절반씩",
      title: "비중 절반씩 · 상관 약 0.5",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "비중 절반씩인 지수의 변동성으로 상관을 역산한다.",
      narration: "종목별 20%는 같은 만기의 옵션에서 읽은 가정이다.",
      mentions: ["종목별 20%", "비중 절반씩"],
    },
    {
      label: "위험 비교",
      title: "위험 비교 · 베가 조정",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "상관 약 0.5를 추정한 다음 양쪽의 베가도 비교한다.",
      narration: "비중 절반씩인 지수의 변동성으로 상관을 역산한다.",
      mentions: ["상관 약 0.5", "비중 절반씩"],
    },
  ],
};

const comparRows = [["디스퍼전", "분산 차이"], ["매매 비용", "호가 간격"], ["헤지 비용", "조정 빈도"]] as const;

export const CORR_COMPAR: ShortExplainerSpec = {
  id: "fn-corr-compar",
  tag: "손익",
  question: "산식에 없는 비용은 무엇일까?",
  scenes: [
    {
      label: "디스퍼전",
      title: "디스퍼전 · 분산 차이",
      subtitle: "3.3 · 내재상관",
      diagram: reveal(comparRows, 0),
      takeaway: "디스퍼전은 분산을 비교한 값이다.",
      narration: "개별 종목과 지수의 분산 차이가 무엇을 알려 주는지 거래소 설명에 비춰 확인한다.",
      mentions: ["분산 차이", "디스퍼전"],
    },
    {
      label: "매매 비용",
      title: "매매 비용 · 호가 간격",
      subtitle: "3.3 · 내재상관",
      diagram: reveal(comparRows, 1),
      takeaway: "매매 비용은 매수와 매도 호가의 간격에도 영향을 받는다.",
      narration: "디스퍼전은 분산을 비교한 값이다.",
      mentions: ["매매 비용", "매매 비용"],
    },
    {
      label: "헤지 비용",
      title: "헤지 비용 · 조정 빈도",
      subtitle: "3.3 · 내재상관",
      diagram: reveal(comparRows, 2),
      takeaway: "디스퍼전의 분산 차이에는 실제 헤지 비용이 들어 있지 않다.",
      narration: "매매 비용은 매수와 매도 호가의 간격에도 영향을 받는다.",
      mentions: ["분산 차이", "매매 비용"],
    },
  ],
};

const limitsRows = [["평균 0.5", "쌍별 차이"], ["평소 관계", "서로 다름"], ["급락할 때", "동반 하락"]] as const;

export const CORR_LIMITS: ShortExplainerSpec = {
  id: "fn-corr-limits",
  tag: "위기",
  question: "평균상관이 가리는 것은?",
  scenes: [
    {
      label: "평균 0.5",
      title: "평균 0.5 · 쌍별 차이",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "평균 0.5는 모든 종목 쌍에 일률적으로 적용할 수 없다.",
      narration: "평균상관 하나로는 어떤 종목들이 언제 같이 떨어질지 알기 어렵다.",
      mentions: ["평균 0.5"],
    },
    {
      label: "평소 관계",
      title: "평소 관계 · 서로 다름",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "평소 관계도 종목 쌍마다 다르다.",
      narration: "평균 0.5는 모든 종목 쌍에 일률적으로 적용할 수 없다.",
      mentions: ["평균 0.5", "평소 관계"],
    },
    {
      label: "급락할 때",
      title: "급락할 때 · 동반 하락",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "평균 0.5만으로 급락할 때의 상관을 확정할 수 없다.",
      narration: "평소 관계도 종목 쌍마다 다르다.",
      mentions: ["평균 0.5", "평소 관계"],
    },
  ],
};
