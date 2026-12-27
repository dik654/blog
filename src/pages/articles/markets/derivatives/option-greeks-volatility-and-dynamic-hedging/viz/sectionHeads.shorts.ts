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

const overviRows = [["주가 100", "옵션 가격"], ["하루 경과", "만기 접근"], ["예상 등락 변화", "변동성 효과"]] as const;

export const GREEK_OVERVI: ShortExplainerSpec = {
  id: "fn-greek-overvi",
  tag: "하루",
  question: "주가가 그대로라면?",
  scenes: [
    {
      label: "주가 100",
      title: "주가 100 · 옵션 가격",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "주가 100이 내일까지 그대로라고 가정한다.",
      narration: "주가가 그대로인 날에도 옵션 가격이 움직인다면 무엇부터 살펴야 할까?",
      mentions: ["주가 100", "옵션 가격"],
    },
    {
      label: "하루 경과",
      title: "하루 경과 · 만기 접근",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "하루 경과로 만기는 그만큼 가까워진다.",
      narration: "주가 100이 내일까지 그대로라고 가정한다.",
      mentions: ["주가 100", "하루 경과"],
    },
    {
      label: "예상 등락 변화",
      title: "예상 등락 변화 · 변동성 효과",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**주가 100**이 그대로여도 만기까지 남은 시간과 내재변동성은 달라질 수 있다.",
      narration: "하루 경과로 만기는 그만큼 가까워진다.",
      mentions: ["주가 100", "하루 경과"],
    },
  ],
};

const blackRows = [["옵션 가격 5", "요인별 변화"], ["주가 상승", "델타와 감마"], ["시간 경과", "세타"]] as const;

export const GREEK_BLACK: ShortExplainerSpec = {
  id: "fn-greek-black",
  tag: "민감도",
  question: "무엇이 바뀌었을까?",
  scenes: [
    {
      label: "옵션 가격 5",
      title: "옵션 가격 5 · 요인별 변화",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "옵션 가격 5를 기준으로 작은 변화만 살핀다.",
      narration: "베가는 내재변동성에, 로는 금리에 대한 민감도다.",
      mentions: ["옵션 가격 5"],
    },
    {
      label: "주가 상승",
      title: "주가 상승 · 델타와 감마",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "주가 상승으로 델타까지 달라지는 효과를 감마로 계산한다.",
      narration: "옵션 가격 5를 기준으로 작은 변화만 살핀다.",
      mentions: ["옵션 가격 5", "주가 상승"],
    },
    {
      label: "시간 경과",
      title: "시간 경과 · 세타",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "주가 상승의 영향은 **델타와 감마**로, 시간 경과의 영향은 세타로 나눠 본다.",
      narration: "주가 상승으로 델타까지 달라지는 효과를 감마로 계산한다.",
      mentions: ["델타와 감마", "주가 상승"],
    },
  ],
};

const picturRows = [["콜 한 단위", "매도"], ["처음 델타", "−0.50"], ["주식 반 주", "+0.50"]] as const;

export const GREEK_PICTUR: ShortExplainerSpec = {
  id: "fn-greek-pictur",
  tag: "헤지",
  question: "반 주로 계속 맞을까?",
  scenes: [
    {
      label: "콜 한 단위",
      title: "콜 한 단위 · 매도",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "콜 한 단위를 팔면 주가 상승으로 손실이 날 수 있다.",
      narration: "처음 델타가 0.50인 콜을 판 사람이 주식을 샀다. 주가가 오르면 어떤 문제가 생길까?",
      mentions: ["콜 한 단위", "처음 델타"],
    },
    {
      label: "처음 델타",
      title: "처음 델타 · −0.50",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "처음 델타가 −0.50인 매도 포지션을 가정한다.",
      narration: "콜 한 단위를 팔면 주가 상승으로 손실이 날 수 있다.",
      mentions: ["콜 한 단위", "처음 델타"],
    },
    {
      label: "주식 반 주",
      title: "주식 반 주 · +0.50",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "처음에는 주식 반 주로 델타를 맞춘다. **콜 한 단위**의 델타가 커지면 반 주로 부족하다.",
      narration: "처음 델타가 −0.50인 매도 포지션을 가정한다.",
      mentions: ["콜 한 단위", "주식 반 주"],
    },
  ],
};

const needRows = [["옵션 매도", "현금 필요액"], ["만기 손익표", "최종 지급"], ["만기 전", "증거금 납부"]] as const;

export const GREEK_NEED: ShortExplainerSpec = {
  id: "fn-greek-need",
  tag: "담보",
  question: "만기 표에서 빠진 것은?",
  scenes: [
    {
      label: "옵션 매도",
      title: "옵션 매도 · 현금 필요액",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(needRows, 0),
      takeaway: "옵션 매도 뒤에는 계약이 끝나기 전에도 현금이 필요할 수 있다.",
      narration: "만기 때 받을 돈이 같더라도 만기 전까지 마련해야 할 돈은 달라질 수 있다.",
      mentions: ["옵션 매도", "만기 전"],
    },
    {
      label: "만기 손익표",
      title: "만기 손익표 · 최종 지급",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(needRows, 1),
      takeaway: "만기 손익표에는 마지막 주가에 따른 지급액이 나온다.",
      narration: "옵션 매도 뒤에는 계약이 끝나기 전에도 현금이 필요할 수 있다.",
      mentions: ["만기 손익표", "만기 손익표"],
    },
    {
      label: "만기 전",
      title: "만기 전 · 증거금 납부",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(needRows, 2),
      takeaway: "**만기 손익표**로는 중간에 낼 증거금을 감당할 수 있는지 알기 어렵다.",
      narration: "만기 손익표에는 마지막 주가에 따른 지급액이 나온다.",
      mentions: ["만기 손익표", "만기 손익표"],
    },
  ],
};

const namesRows = [["변동성", "자료 출처"], ["옵션 가격", "내재변동성"], ["과거 수익률", "실현변동성"]] as const;

export const GREEK_NAMES: ShortExplainerSpec = {
  id: "fn-greek-names",
  tag: "입력",
  question: "변동성을 어디서 구할까?",
  scenes: [
    {
      label: "변동성",
      title: "변동성 · 자료 출처",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(namesRows, 0),
      takeaway: "변동성을 구할 때 어떤 자료를 쓰는지 확인한다.",
      narration: "민감도를 구하는 데 쓰는 입력값과 헤지를 할 때 필요한 거래를 나눠 보자.",
      mentions: ["변동성"],
    },
    {
      label: "옵션 가격",
      title: "옵션 가격 · 내재변동성",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(namesRows, 1),
      takeaway: "옵션 가격을 재현하는 변동성을 모형으로 찾는다.",
      narration: "변동성을 구할 때 어떤 자료를 쓰는지 확인한다.",
      mentions: ["옵션 가격", "옵션 가격"],
    },
    {
      label: "과거 수익률",
      title: "과거 수익률 · 실현변동성",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(namesRows, 2),
      takeaway: "현재 **옵션 가격**으로 내재변동성을 구한다. 실현변동성은 과거 수익률에서 계산한다.",
      narration: "옵션 가격을 재현하는 변동성을 모형으로 찾는다.",
      mentions: ["과거 수익률", "과거 수익률"],
    },
  ],
};

const sourceRows = [["베가 0.09", "단위 확인"], ["1%포인트 상승", "약 +0.09"], ["5%포인트 상승", "약 +0.45"]] as const;

export const GREEK_SOURCE: ShortExplainerSpec = {
  id: "fn-greek-source",
  tag: "단위",
  question: "베가 0.09는 무슨 뜻일까?",
  scenes: [
    {
      label: "베가 0.09",
      title: "베가 0.09 · 단위 확인",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "베가 0.09를 넣기 전에 표시 단위를 본다.",
      narration: "자료에서 민감도마다 어느 값이 얼마나 변한다고 보는지 확인해 보자.",
      mentions: ["베가 0.09"],
    },
    {
      label: "1%포인트 상승",
      title: "1%포인트 상승 · 약 +0.09",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "내재변동성이 1%포인트 상승하면 옵션 가격이 약 0.09 오른다.",
      narration: "베가 0.09를 넣기 전에 표시 단위를 본다.",
      mentions: ["1%포인트 상승", "1%포인트 상승"],
    },
    {
      label: "5%포인트 상승",
      title: "5%포인트 상승 · 약 +0.45",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**베가 0.09**가 1%포인트 기준이면 5%포인트 상승의 효과는 약 +0.45다.",
      narration: "내재변동성이 1%포인트 상승하면 옵션 가격이 약 0.09 오른다.",
      mentions: ["1%포인트 상승", "5%포인트 상승"],
    },
  ],
};

const comparRows = [["상장 옵션", "OCC 공시"], ["매수자", "대금 전액 가능"], ["일부 매도자", "대금 초과 가능"]] as const;

export const GREEK_COMPAR: ShortExplainerSpec = {
  id: "fn-greek-compar",
  tag: "의무",
  question: "얼마까지 잃을 수 있을까?",
  scenes: [
    {
      label: "상장 옵션",
      title: "상장 옵션 · OCC 공시",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(comparRows, 0),
      takeaway: "상장 옵션 계약의 권리와 의무, 시장 위험은 OCC 공시에 나온다.",
      narration: "민감도만으로 알기 어려운 손실 규모와 행사 조건은 계약에 달렸다.",
      mentions: ["OCC 공시", "상장 옵션"],
    },
    {
      label: "매수자",
      title: "매수자 · 대금 전액 가능",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(comparRows, 1),
      takeaway: "매수자는 계약한 권리의 대금을 전부 잃을 수도 있다.",
      narration: "상장 옵션 계약의 권리와 의무, 시장 위험은 OCC 공시에 나온다.",
      mentions: ["OCC 공시", "상장 옵션"],
    },
    {
      label: "일부 매도자",
      title: "일부 매도자 · 대금 초과 가능",
      subtitle: "3.2 · 옵션 민감도",
      diagram: reveal(comparRows, 2),
      takeaway: "매수자는 낸 프리미엄 전부를 잃을 수 있다. **일부 매도자**는 받은 금액을 훨씬 넘게 잃을 수 있다.",
      narration: "매수자는 계약한 권리의 대금을 전부 잃을 수도 있다.",
      mentions: ["일부 매도자", "일부 매도자"],
    },
  ],
};

const limitsRows = [["근사 +1.45", "작은 변화"], ["큰 변동", "민감도 변화"], ["동시 변화", "교차 효과"]] as const;

export const GREEK_LIMITS: ShortExplainerSpec = {
  id: "fn-greek-limits",
  tag: "한계",
  question: "왜 실제 값과 다를까?",
  scenes: [
    {
      label: "근사 +1.45",
      title: "근사 +1.45 · 작은 변화",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "근사 +1.45를 구할 때 민감도는 고정했다.",
      narration: "실제 손익과 비교하려면 평가 시각, 입력값, 단위와 모형을 남긴다. 유동성과 담보도 별도로 살핀다.",
      mentions: ["근사 +1.45"],
    },
    {
      label: "큰 변동",
      title: "큰 변동 · 민감도 변화",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "큰 변동 뒤에는 델타와 감마, 베가가 달라질 수 있다.",
      narration: "근사 +1.45를 구할 때 민감도는 고정했다.",
      mentions: ["근사 +1.45", "큰 변동"],
    },
    {
      label: "동시 변화",
      title: "동시 변화 · 교차 효과",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**근사 +1.45**는 출발점의 수치를 쓴다. 주가와 변동성이 함께 움직일 때 교차 효과가 생긴다.",
      narration: "큰 변동 뒤에는 델타와 감마, 베가가 달라질 수 있다.",
      mentions: ["근사 +1.45", "교차 효과"],
    },
  ],
};
