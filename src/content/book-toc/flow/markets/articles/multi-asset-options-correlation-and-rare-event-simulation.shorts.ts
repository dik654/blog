// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "위험과 주문", "다중 자산"], origin: { x: 222, y: 25 } },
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
  id: "fn-rare",
  tag: "다중 자산",
  question: "둘로 나누면 위험이 얼마나 줄까?",
  scenes: [
    {
      label: "두 자산",
      title: "같은 비중으로 담으면?",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: compare("각각 20%", "절반씩 투자", "상관 0", "약 14.14%", "상관 1", "20% 유지"),
      takeaway: "연 변동성이 **각각 20%**여도 두 수익률의 상관에 따라 결과가 달라진다.",
      narration: "연 변동성이 각각 20%인 두 자산을 같은 비중으로 담는다.",
      mentions: ["각각 20%"],
    },
    {
      label: "지급 조건",
      title: "무엇을 기준으로 지급할까?",
      subtitle: "1.1 · 다중 자산",
      diagram: compare("두 자산", "지급 조건", "평균 사용", "바스켓", "최솟값 사용", "낮은 성과"),
      takeaway: "**두 자산**의 분포가 같아도 평균과 최솟값 중 무엇을 쓰는지에 따라 지급액이 다르다.",
      narration: "두 자산의 결합분포와 지급 조건을 정한 뒤 표본 오차까지 확인해야 한다.",
      mentions: ["지급 조건", "두 자산"],
    },
    {
      label: "분산",
      title: "어떤 항이 변할까?",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: compare("상관계수", "분산 계산", "상관 0", "분산 0.02", "상관 1", "분산 0.04"),
      takeaway: "**분산 0.02**의 제곱근은 약 14.14%이고 분산 0.04의 제곱근은 20%다.",
      narration: "두 자산이 함께 움직이는 몫이 분산에 얼마만큼 들어가는지 계산한다.",
      mentions: ["분산 0.02", "분산 0.04"],
    },
    {
      label: "충격",
      title: "난수를 어떻게 연결할까?",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: compare("독립 난수", "상관 0.8", "첫째 충격", "첫째 난수", "둘째 충격", "두 난수 결합"),
      takeaway: "**둘째 충격**에 첫째 난수의 0.8배가 들어가 두 자산의 움직임이 연결된다.",
      narration: "상관행렬을 이용해 두 자산이 받을 충격을 한 쌍씩 만든다.",
      mentions: ["첫째 난수", "둘째 충격"],
    },
    {
      label: "적중",
      title: "열 번이면 충분할까?",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: compare("경로 10만 개", "손실 10번", "추정 확률", "0.01%", "상대표준오차", "약 31.6%"),
      takeaway: "**손실 10번**으로 추정한 확률의 표준오차는 약 0.00316%포인트다.",
      narration: "사건이 드물게 발생하면 전체 경로 수와 함께 실제 발생 횟수를 살핀다.",
      mentions: ["손실 10번"],
    },
    {
      label: "가중치",
      title: "손실이 잦아진 이유는?",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: compare("표본 분포", "의도적 변경", "적중률 50%", "가중치 적용", "원래 확률", "0.01%"),
      takeaway: "**적중률 50%**에 적중한 경로의 평균 가중치 0.0002를 곱하면 0.01%다.",
      narration: "자산이 평소와 위기에 함께 움직이는 정도를 구분하고 드문 경로를 뽑는 방법을 살핀다.",
      mentions: ["적중률 50%", "0.01%"],
    },
    {
      label: "검증",
      title: "다른 계산과 일치할까?",
      subtitle: "1.1 · 다중 자산",
      diagram: compare("희귀 지급", "추정값 비교", "일반 표본", "발생 횟수", "가중 표본", "독립 검증"),
      takeaway: "**희귀 지급**을 추정할 때는 발생 횟수와 표준오차를 기록하고 다른 계산과 맞춘다.",
      narration: "개별 자산의 시장 자료부터 시작해 상관 가정과 표본 오차를 확인한다.",
      mentions: ["희귀 지급", "발생 횟수"],
    },
    {
      label: "강의",
      title: "오차가 줄었는지 어떻게 알까?",
      subtitle: "1.1 · 다중 자산",
      diagram: compare("대조변수", "지급액과 상관", "상관이 약함", "개선도 작음", "기법 적용 뒤", "표준오차 비교"),
      takeaway: "**대조변수**를 쓴 뒤 표준오차가 얼마나 줄었는지 측정한다.",
      narration: "표본을 뽑는 방법을 바꾼 뒤에는 오차가 실제로 줄었는지 확인한다.",
      mentions: ["대조변수"],
    },
    {
      label: "분포",
      title: "표본 분포를 잘못 고르면?",
      subtitle: "1.1 · 다중 자산",
      diagram: compare("가중치", "경로별 차이", "일부만 큼", "추정값 불안", "시작값 변경", "재현 확인"),
      takeaway: "일부 경로의 **가중치**가 너무 크면 표본 분포를 바꿔도 오차가 커질 수 있다.",
      narration: "표본을 뽑는 분포를 바꾸면 원래 기대값을 구하기 위해 각 경로의 가중치도 바꿔야 한다.",
      mentions: ["가중치"],
    },
    {
      label: "위기",
      title: "작은 오차면 안심할까?",
      subtitle: "1.1 · 다중 자산",
      diagram: compare("가격 추정", "오차의 원인", "표본 부족", "표준오차", "동반 하락 누락", "모형 오차"),
      takeaway: "**표준오차**가 작아져도 모형이 위기 때의 동반 하락을 놓칠 수 있다.",
      narration: "표본을 늘려도 모형의 가정이 틀리면 가격 추정에 오차가 남는다.",
      mentions: ["가격 추정", "표준오차"],
    },
  ],
};
