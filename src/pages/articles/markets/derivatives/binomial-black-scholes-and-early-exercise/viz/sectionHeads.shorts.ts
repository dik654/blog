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

const overviRows = [["시작 주가 100", "두 번 변동"], ["만기 144와 96", "지급 0과 4"], ["만기 64", "지급 36"]] as const;

export const PUT_OVERVI: ShortExplainerSpec = {
  id: "fn-put-overvi",
  tag: "만기",
  question: "어느 때 풋으로 돈을 받을까?",
  scenes: [
    {
      label: "시작 주가 100",
      title: "시작 주가 100 · 두 번 변동",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "시작 주가 100이 한 번에 20%씩 오르거나 내린다.",
      narration: "오늘 가격에서 두 갈래로 갈라지는 주가 경로를 따라가 보자.",
      mentions: ["시작 주가 100"],
    },
    {
      label: "만기 144와 96",
      title: "만기 144와 96 · 지급 0과 4",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "만기 144와 96에서 받을 수 있는 금액은 각각 0과 4다.",
      narration: "시작 주가 100이 한 번에 20%씩 오르거나 내린다.",
      mentions: ["만기 144와 96", "만기 144와 96"],
    },
    {
      label: "만기 64",
      title: "만기 64 · 지급 36",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "행사가 100에서 만기 주가를 뺀 값이 양수일 때 그 차이를 받는다. **만기 64**라면 36이다.",
      narration: "만기 144와 96에서 받을 수 있는 금액은 각각 0과 4다.",
      mentions: ["만기 144와 96", "만기 144와 96"],
    },
  ],
};

const blackRows = [["무위험 배수", "1.05"], ["상승 1.2", "가중치 0.625"], ["하락 0.8", "가중치 0.375"]] as const;

export const PUT_BLACK: ShortExplainerSpec = {
  id: "fn-put-black",
  tag: "가중치",
  question: "오를 확률을 알아야 할까?",
  scenes: [
    {
      label: "무위험 배수",
      title: "무위험 배수 · 1.05",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "무위험 배수는 주가의 상승배수와 하락배수 사이다.",
      narration: "주가가 오를 가능성을 직접 예측할 필요는 없다. 두 가지 주가에서 똑같은 지급을 만들려면 얼마가 들까?",
      mentions: ["무위험 배수"],
    },
    {
      label: "상승 1.2",
      title: "상승 1.2 · 가중치 0.625",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "상승 1.2에 붙일 가중치는 (1.05−0.8)÷(1.2−0.8)이다.",
      narration: "무위험 배수는 주가의 상승배수와 하락배수 사이다.",
      mentions: ["무위험 배수", "상승 1.2"],
    },
    {
      label: "하락 0.8",
      title: "하락 0.8 · 가중치 0.375",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "두 배수의 가중평균은 **1.05**다. 실제 주가가 오를 확률을 추정한 값은 아니다.",
      narration: "상승 1.2에 붙일 가중치는 (1.05−0.8)÷(1.2−0.8)이다.",
      mentions: ["상승 1.2", "상승 1.2"],
    },
  ],
};

const picturRows = [["같은 만기 지급", "행사 시점"], ["유럽형 풋", "약 6.29"], ["미국형 풋", "약 7.99"]] as const;

export const PUT_PICTUR: ShortExplainerSpec = {
  id: "fn-put-pictur",
  tag: "비교",
  question: "조기행사권은 얼마일까?",
  scenes: [
    {
      label: "같은 만기 지급",
      title: "같은 만기 지급 · 행사 시점",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "같은 만기 지급을 약속해도 행사할 수 있는 때가 다르다.",
      narration: "만기에 받을 돈은 두 풋이 같다. 도중에 행사할 수 있는 권리가 오늘 가격을 얼마나 바꾸는지 계산해 보자.",
      mentions: ["같은 만기 지급"],
    },
    {
      label: "유럽형 풋",
      title: "유럽형 풋 · 약 6.29",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "유럽형 풋은 만기에만 행사할 수 있다.",
      narration: "같은 만기 지급을 약속해도 행사할 수 있는 때가 다르다.",
      mentions: ["같은 만기 지급", "유럽형 풋"],
    },
    {
      label: "미국형 풋",
      title: "미국형 풋 · 약 7.99",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "하락한 가지에서 일찍 행사할 수 있어 **미국형 풋**이 약 1.70 더 비싸다.",
      narration: "유럽형 풋은 만기에만 행사할 수 있다.",
      mentions: ["유럽형 풋", "미국형 풋"],
    },
  ],
};

const namesRows = [["미국형 풋", "남은 기간"], ["즉시 가치 우세", "바로 행사"], ["보유 가치 우세", "기다림"]] as const;

export const PUT_NAMES: ShortExplainerSpec = {
  id: "fn-put-names",
  tag: "경계",
  question: "언제 선택이 바뀔까?",
  scenes: [
    {
      label: "미국형 풋",
      title: "미국형 풋 · 남은 기간",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(namesRows, 0),
      takeaway: "남은 기간과 금리, 배당에 따라 경계가 달라진다.",
      narration: "각 갈림길에서 어떤 비율로 미래 지급액을 더하고, 언제 행사를 선택할까?",
      mentions: ["남은 기간"],
    },
    {
      label: "즉시 가치 우세",
      title: "즉시 가치 우세 · 바로 행사",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(namesRows, 1),
      takeaway: "즉시 가치 우세는 행사해서 받을 돈이 보유 가치보다 크다는 뜻이다.",
      narration: "남은 기간과 금리, 배당에 따라 경계가 달라진다.",
      mentions: ["즉시 가치 우세", "즉시 가치 우세"],
    },
    {
      label: "보유 가치 우세",
      title: "보유 가치 우세 · 기다림",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(namesRows, 2),
      takeaway: "**미국형 풋**을 즉시 행사할 가치와 보유할 가치가 같은 주가와 시간이 조기행사 경계를 이룬다.",
      narration: "즉시 가치 우세는 행사해서 받을 돈이 보유 가치보다 크다는 뜻이다.",
      mentions: ["즉시 가치 우세", "즉시 가치 우세"],
    },
  ],
};

const mechanRows = [["만기 4와 36", "가중평균"], ["가중평균 16", "1.05로 할인"], ["보유 가치", "약 15.24"]] as const;

export const PUT_MECHAN: ShortExplainerSpec = {
  id: "fn-put-mechan",
  tag: "역진",
  question: "직전 단계의 가치는 얼마일까?",
  scenes: [
    {
      label: "만기 4와 36",
      title: "만기 4와 36 · 가중평균",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "만기 4와 36에 각각 0.625와 0.375를 곱해 더한다.",
      narration: "먼저 만기 주가별로 받을 돈을 적어야 직전 단계의 가치를 구할 수 있다.",
      mentions: ["만기 4와 36"],
    },
    {
      label: "가중평균 16",
      title: "가중평균 16 · 1.05로 할인",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "가중평균 16을 직전 단계로 할인한다.",
      narration: "만기 4와 36에 각각 0.625와 0.375를 곱해 더한다.",
      mentions: ["만기 4와 36", "가중평균 16"],
    },
    {
      label: "보유 가치",
      title: "보유 가치 · 약 15.24",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "계산한 **보유 가치**와 행사가치를 비교하고 같은 계산을 오늘까지 반복한다.",
      narration: "가중평균 16을 직전 단계로 할인한다.",
      mentions: ["가중평균 16", "가중평균 16"],
    },
  ],
};

const sourceRows = [["만기 지급", "두 경로"], ["상승과 하락", "지급액 복제"], ["주식과 현금", "복제 비용"]] as const;

export const PUT_SOURCE: ShortExplainerSpec = {
  id: "fn-put-source",
  tag: "근거",
  question: "주식과 현금으로 복제하면?",
  scenes: [
    {
      label: "만기 지급",
      title: "만기 지급 · 두 경로",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(sourceRows, 0),
      takeaway: "만기 지급을 두 경로로 나눠 기록한다.",
      narration: "옵션의 만기 지급을 주식과 현금으로 복제하는 방법을 앞의 사례에 적용한다.",
      mentions: ["주식과 현금", "만기 지급"],
    },
    {
      label: "상승과 하락",
      title: "상승과 하락 · 지급액 복제",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(sourceRows, 1),
      takeaway: "상승과 하락 양쪽에서 같은 지급이 나오도록 맞춘다.",
      narration: "만기 지급을 두 경로로 나눠 기록한다.",
      mentions: ["상승과 하락", "상승과 하락"],
    },
    {
      label: "주식과 현금",
      title: "주식과 현금 · 복제 비용",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(sourceRows, 2),
      takeaway: "MIT 사례처럼 **주식과 현금**으로 같은 지급을 만들 수 있으면 그 비용으로 옵션 가격을 구한다.",
      narration: "상승과 하락 양쪽에서 같은 지급이 나오도록 맞춘다.",
      mentions: ["상승과 하락", "주식과 현금"],
    },
  ],
};

const comparRows = [["주식 옵션", "행사 조건"], ["만기만 가능", "블랙숄즈 가정"], ["중간에도 가능", "이항모형"]] as const;

export const PUT_COMPAR: ShortExplainerSpec = {
  id: "fn-put-compar",
  tag: "모형",
  question: "언제 행사할 수 있을까?",
  scenes: [
    {
      label: "주식 옵션",
      title: "주식 옵션 · 행사 조건",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(comparRows, 0),
      takeaway: "주식 옵션의 행사 조건을 확인한다.",
      narration: "만기에만 행사할 수 있는지, 도중에도 행사할 수 있는지에 따라 가격을 구하는 방법이 달라진다.",
      mentions: ["주식 옵션", "행사 조건"],
    },
    {
      label: "만기만 가능",
      title: "만기만 가능 · 블랙숄즈 가정",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(comparRows, 1),
      takeaway: "블랙숄즈 가정을 만족하는 유럽형 옵션에는 공식을 쓸 수 있다.",
      narration: "주식 옵션의 행사 조건을 확인한다.",
      mentions: ["블랙숄즈 가정", "주식 옵션"],
    },
    {
      label: "중간에도 가능",
      title: "중간에도 가능 · 이항모형",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(comparRows, 2),
      takeaway: "OIC는 조기행사할 수 있는 미국형 주식 옵션에 **이항모형**을 주로 쓴다고 설명한다.",
      narration: "블랙숄즈 가정을 만족하는 유럽형 옵션에는 공식을 쓸 수 있다.",
      mentions: ["블랙숄즈 가정", "주식 옵션"],
    },
  ],
};

const limitsRows = [["옵션 가격", "검증 방법"], ["수치 오차", "단계 수 변경"], ["모형 오차", "가정 재검토"]] as const;

export const PUT_LIMITS: ShortExplainerSpec = {
  id: "fn-put-limits",
  tag: "오차",
  question: "값이 안정되면 충분할까?",
  scenes: [
    {
      label: "옵션 가격",
      title: "옵션 가격 · 검증 방법",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(limitsRows, 0),
      takeaway: "옵션 가격을 다른 방법으로 계산해 비교한다.",
      narration: "계산 단계를 늘려 줄이는 오차와 시장을 단순화해서 생기는 오차를 구분한다.",
      mentions: ["옵션 가격"],
    },
    {
      label: "수치 오차",
      title: "수치 오차 · 단계 수 변경",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(limitsRows, 1),
      takeaway: "수치 오차는 단계를 늘리며 결과가 수렴하는지 살핀다.",
      narration: "옵션 가격을 다른 방법으로 계산해 비교한다.",
      mentions: ["옵션 가격", "수치 오차"],
    },
    {
      label: "모형 오차",
      title: "모형 오차 · 가정 재검토",
      subtitle: "1.2 · 조기 행사",
      diagram: reveal(limitsRows, 2),
      takeaway: "단계를 늘려도 **모형 오차**는 남을 수 있다. 배당 일정과 변동성, 행사 규칙을 다시 확인한다.",
      narration: "수치 오차는 단계를 늘리며 결과가 수렴하는지 살핀다.",
      mentions: ["수치 오차", "모형 오차"],
    },
  ],
};
