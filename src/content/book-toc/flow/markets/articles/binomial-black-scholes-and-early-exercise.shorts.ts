// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "가격과 민감도", "조기 행사"], origin: { x: 222, y: 99 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-put",
  tag: "조기 행사",
  question: "지금 행사할까, 기다릴까?",
  scenes: [
    {
      label: "만기",
      title: "어느 때 풋으로 돈을 받을까?",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: compare("시작 주가 100", "두 번 변동", "만기 144와 96", "지급 0과 4", "만기 64", "지급 36"),
      takeaway: "행사가 100에서 만기 주가를 뺀 값이 양수일 때 그 차이를 받는다. **만기 64**라면 36이다.",
      narration: "오늘 가격에서 두 갈래로 갈라지는 주가 경로를 따라가 보자.",
      mentions: ["만기 64"],
    },
    {
      label: "가중치",
      title: "오를 확률을 알아야 할까?",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: compare("무위험 배수", "1.05", "상승 1.2", "가중치 0.625", "하락 0.8", "가중치 0.375"),
      takeaway: "두 배수의 가중평균은 **1.05**다. 실제 주가가 오를 확률을 추정한 값은 아니다.",
      narration: "주가가 오를 가능성을 직접 예측할 필요는 없다. 두 가지 주가에서 똑같은 지급을 만들려면 얼마가 들까?",
      mentions: ["1.05"],
    },
    {
      label: "행사",
      title: "주가가 80이면 어떻게 될까?",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: compare("주가 80", "행사가 100", "한 기간 보유", "약 15.24", "지금 행사", "20"),
      takeaway: "**주가 80**에서 즉시 받는 20이 한 기간 기다릴 때의 가치 15.24보다 크다.",
      narration: "중간 주가가 80일 때 미국형 풋을 지금 행사할지, 한 기간 더 보유할지 비교한다.",
      mentions: ["주가 80", "지금 행사"],
    },
    {
      label: "비교",
      title: "조기행사권은 얼마일까?",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: compare("같은 만기 지급", "행사 시점", "유럽형 풋", "약 6.29", "미국형 풋", "약 7.99"),
      takeaway: "하락한 가지에서 일찍 행사할 수 있어 **미국형 풋**이 약 1.70 더 비싸다.",
      narration: "만기에 받을 돈은 두 풋이 같다. 도중에 행사할 수 있는 권리가 오늘 가격을 얼마나 바꾸는지 계산해 보자.",
      mentions: ["미국형 풋"],
    },
    {
      label: "수렴",
      title: "단계를 늘리면 어떻게 될까?",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: compare("CRR 나무", "변동성 20%", "2단계", "풋 5.42", "1,000단계", "풋 6.70"),
      takeaway: "**CRR 나무**에서는 변동성으로 배수를 구한다. 1.2와 0.8을 따로 고른 예의 6.29와 구별한다.",
      narration: "두 단계 예제의 배수를 변동성에서 구한 배수로 바꾸고 한 단계의 길이를 줄여 보자.",
      mentions: ["CRR 나무"],
    },
    {
      label: "경계",
      title: "언제 선택이 바뀔까?",
      subtitle: "1.2 · 조기 행사",
      diagram: compare("미국형 풋", "남은 기간", "즉시 가치 우세", "바로 행사", "보유 가치 우세", "기다림"),
      takeaway: "**미국형 풋**을 즉시 행사할 가치와 보유할 가치가 같은 주가와 시간이 조기행사 경계를 이룬다.",
      narration: "각 갈림길에서 어떤 비율로 미래 지급액을 더하고, 언제 행사를 선택할까?",
      mentions: ["미국형 풋"],
    },
    {
      label: "역진",
      title: "직전 단계의 가치는 얼마일까?",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: compare("만기 4와 36", "가중평균", "가중평균 16", "1.05로 할인", "보유 가치", "약 15.24"),
      takeaway: "계산한 **보유 가치**와 행사가치를 비교하고 같은 계산을 오늘까지 반복한다.",
      narration: "먼저 만기 주가별로 받을 돈을 적어야 직전 단계의 가치를 구할 수 있다.",
      mentions: ["보유 가치"],
    },
    {
      label: "근거",
      title: "주식과 현금으로 복제하면?",
      subtitle: "1.2 · 조기 행사",
      diagram: compare("만기 지급", "두 경로", "상승과 하락", "지급액 복제", "주식과 현금", "복제 비용"),
      takeaway: "MIT 사례처럼 **주식과 현금**으로 같은 지급을 만들 수 있으면 그 비용으로 옵션 가격을 구한다.",
      narration: "옵션의 만기 지급을 주식과 현금으로 복제하는 방법을 앞의 사례에 적용한다.",
      mentions: ["주식과 현금", "만기 지급"],
    },
    {
      label: "모형",
      title: "언제 행사할 수 있을까?",
      subtitle: "1.2 · 조기 행사",
      diagram: compare("주식 옵션", "행사 조건", "만기만 가능", "블랙숄즈 가정", "중간에도 가능", "이항모형"),
      takeaway: "OIC는 조기행사할 수 있는 미국형 주식 옵션에 **이항모형**을 주로 쓴다고 설명한다.",
      narration: "만기에만 행사할 수 있는지, 도중에도 행사할 수 있는지에 따라 가격을 구하는 방법이 달라진다.",
      mentions: ["주식 옵션", "이항모형"],
    },
    {
      label: "오차",
      title: "값이 안정되면 충분할까?",
      subtitle: "1.2 · 조기 행사",
      diagram: compare("옵션 가격", "검증 방법", "수치 오차", "단계 수 변경", "모형 오차", "가정 재검토"),
      takeaway: "단계를 늘려도 **모형 오차**는 남을 수 있다. 배당 일정과 변동성, 행사 규칙을 다시 확인한다.",
      narration: "계산 단계를 늘려 줄이는 오차와 시장을 단순화해서 생기는 오차를 구분한다.",
      mentions: ["모형 오차"],
    },
  ],
};
