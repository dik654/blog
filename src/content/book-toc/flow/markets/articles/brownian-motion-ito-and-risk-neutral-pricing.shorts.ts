// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "경로와 격자", "제곱항"], origin: { x: 222, y: 25 } },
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
  id: "fn-ito",
  tag: "제곱항",
  question: "제곱한 변화가 왜 남을까?",
  scenes: [
    {
      label: "하루",
      title: "연간 수치를 하루로 바꾸면?",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: compare("주가 100", "연 20%", "252거래일", "하루 1.26%", "한 표준편차", "약 ±1.26"),
      takeaway: "평균 이동을 잠시 빼면 **주가 100**에서 한 표준편차 위는 101.26, 아래는 98.74다.",
      narration: "연간 변동성을 하루 단위로 바꾸고 한 표준편차만큼 움직였을 때의 주가를 구해 보자.",
      mentions: ["주가 100", "한 표준편차"],
    },
    {
      label: "분할",
      title: "하루를 넷으로 나누면?",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: compare("시간 4분의 1", "평균 4분의 1", "표준편차", "절반인 0.63", "네 구간 분산 합", "약 1.59"),
      takeaway: "시간이 줄면 **표준편차**는 시간의 제곱근에 비례해 줄어든다. 네 구간의 분산을 더하면 하루 분산이다.",
      narration: "같은 하루를 더 짧은 구간으로 나눌수록 평균에 비해 무작위 변화의 비중이 커진다.",
      mentions: ["표준편차"],
    },
    {
      label: "제곱",
      title: "주가가 내리면 차이도 바뀔까?",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: compare("주가 100", "제곱 함수", "1.26 상승", "차이 1.59", "1.26 하락", "같은 차이"),
      takeaway: "**제곱 함수**에서 직선으로 어림한 변화량을 빼면 어느 방향으로 움직여도 약 1.59가 남는다.",
      narration: "100에서 ±1.26 움직일 때 제곱 함수의 값과 기울기로 계산한 값을 비교한다.",
      mentions: ["제곱 함수"],
    },
    {
      label: "평균",
      title: "내일 주가 예측일까?",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: compare("평균 수익률", "계산 목적", "실제 전망", "실적과 위험", "위험중립 평가", "무위험금리 5%"),
      takeaway: "**위험중립 평가**에서 하루 뒤 평균은 약 100.0198이다. 무차익 가격을 구하기 위한 값이다.",
      narration: "가격을 예측할 때와 무차익 가격을 구할 때는 같은 변동성을 쓰더라도 평균을 다르게 둘 수 있다.",
      mentions: ["위험중립 평가"],
    },
    {
      label: "경로",
      title: "시간을 더 잘게 나눈다면?",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: compare("1초와 0.1초", "방향 변화", "0.01초", "기울기 불안정", "구간 변화", "평균과 분산"),
      takeaway: "**구간 변화**의 평균과 분산으로 경로를 설명한다. 보통 방식으로 순간 기울기를 구하기 어렵다.",
      narration: "짧은 구간의 변화를 제곱해 더한 값이 사라지지 않는 이유를 살핀다.",
      mentions: ["평균과 분산", "구간 변화"],
    },
    {
      label: "보정",
      title: "어떤 값이 계산에 남을까?",
      subtitle: "3.1 · 제곱항",
      diagram: compare("브라운 운동", "구간 분산", "제곱합의 극한", "이차변동", "곡률 반영", "이토 보정"),
      takeaway: "**이차변동** 때문에 함수의 이차미분이 들어간 보정항이 생긴다.",
      narration: "무작위 경로의 성질과 그 경로에 함수를 적용하는 방법, 가격을 구할 때 쓰는 확률을 구분한다.",
      mentions: ["이차변동"],
    },
    {
      label: "복제",
      title: "주식으로 무엇을 상쇄할까?",
      subtitle: "3.1 · 제곱항",
      diagram: compare("옵션과 주식", "기울기 맞춤", "무작위 변화", "상쇄", "남은 수익률", "무위험금리"),
      takeaway: "**옵션과 주식**으로 무작위 변화를 상쇄하고 나면 실제 기대수익률은 가격식에서 빠진다.",
      narration: "1.26과 1.59가 각각 주가 변화에 따른 직선 근사와 곡률 보정에 어떻게 들어가는지 보자.",
      mentions: ["옵션과 주식", "무작위 변화"],
    },
    {
      label: "분산",
      title: "강의의 식에 대입하면?",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: compare("하루 길이", "1÷252년", "연간 변동폭 20", "하루 약 1.26", "하루 분산", "약 1.59"),
      takeaway: "**하루 분산**은 금액 기준으로 20의 제곱을 252로 나눈 값이다.",
      narration: "표준편차를 제곱하면 구간의 길이에 비례하는 분산이 나온다.",
      mentions: ["하루 분산"],
    },
    {
      label: "평가",
      title: "두 방법이 왜 일치할까?",
      subtitle: "3.1 · 제곱항",
      diagram: compare("무차익 가격", "복제 가능", "주식과 현금", "복제 비용", "위험중립 확률", "할인한 평균"),
      takeaway: "복제가 가능한 모형에서 **복제 비용**은 위험중립 확률로 구한 만기 지급의 할인 평균과 같다.",
      narration: "거래로 무작위 변화를 상쇄하면 가격식에서 실제 기대수익률이 빠진다.",
      mentions: ["위험중립 확률", "복제 비용"],
    },
    {
      label: "한계",
      title: "주가가 한 번에 뛴다면?",
      subtitle: "3.1 · 제곱항",
      diagram: compare("거래 제약", "헤지 오차", "가격 점프", "즉시 조정 곤란", "매수·매도 차이", "거래비용"),
      takeaway: "**가격 점프**와 거래비용, 자금 한도가 있으면 무작위 변화를 완전히 상쇄하기 어렵다.",
      narration: "현실에서 주식을 얼마나 자주 사고팔 수 있는지에 따라 헤지 오차가 달라진다.",
      mentions: ["헤지 오차", "가격 점프"],
    },
  ],
};
