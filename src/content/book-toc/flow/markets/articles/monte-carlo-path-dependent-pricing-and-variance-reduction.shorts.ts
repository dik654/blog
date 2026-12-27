// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "경로와 격자", "경로 평균"], origin: { x: 222, y: 99 } },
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
  id: "fn-mc",
  tag: "경로 평균",
  question: "마지막 주가만 쓰면 될까?",
  scenes: [
    {
      label: "평균",
      title: "네 달 동안 얼마를 받을까?",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: compare("월말 네 가격", "평균 105", "행사가 100", "지급 5", "마지막 112", "차이 12"),
      takeaway: "**평균 105**로 계산하면 지급액은 5다. 마지막 가격만 썼을 때 나오는 12와 다르다.",
      narration: "만기 가격이 같아도 그전에 주가가 어떻게 움직였는지에 따라 지급액이 달라진다.",
      mentions: ["평균 105"],
    },
    {
      label: "경로",
      title: "가격을 어떤 순서로 구할까?",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: compare("무작위 수", "월별 주가", "평균에서 100 차감", "음수면 0", "경로별 지급", "평균 후 할인"),
      takeaway: "**경로별 지급**을 구한 다음 전체 평균을 현재로 할인한다.",
      narration: "주가가 움직일 수 있는 여러 경로에서 같은 계약의 지급액을 계산한다.",
      mentions: ["경로별 지급"],
    },
    {
      label: "짝짓기",
      title: "무엇을 한 표본으로 볼까?",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: compare("네 경로", "대칭 두 쌍", "5와 0", "평균 2.5", "10과 0", "평균 5"),
      takeaway: "**대칭 두 쌍**의 평균은 3.75다. 쌍별 평균을 독립 표본으로 본 표준오차는 약 1.25다.",
      narration: "무작위 수의 부호를 뒤집어 만든 경로를 원래 경로와 짝짓는다. 할인율은 영으로 가정한다.",
      mentions: ["대칭 두 쌍"],
    },
    {
      label: "오차",
      title: "독립 경로를 늘리면?",
      subtitle: "3.2 · 경로 평균",
      diagram: compare("경로 수", "표준오차", "네 배", "절반", "백 배", "십분의 일"),
      takeaway: "독립 표본의 **표준오차**는 대체로 경로 수의 제곱근에 반비례한다.",
      narration: "같은 계산 시간에 표준오차를 얼마나 줄일 수 있는지 비교해 보자.",
      mentions: ["경로 수", "표준오차"],
    },
    {
      label: "기록",
      title: "경로에서 무엇을 기록할까?",
      subtitle: "3.2 · 경로 평균",
      diagram: compare("중간 주가", "계약 조건", "장벽 옵션", "장벽 통과 여부", "미국형 옵션", "보유 가치 추정"),
      takeaway: "**미국형 옵션**의 보유 가치는 같은 시점의 여러 경로에서 이후 지급을 할인해 추정한다.",
      narration: "지금까지 관측한 가격에서 어떤 정보를 남겨야 하는지는 계약마다 다르다.",
      mentions: ["미국형 옵션"],
    },
    {
      label: "분산",
      title: "다른 경로를 꼭 만들까?",
      subtitle: "3.2 · 경로 평균",
      diagram: compare("몬테카를로 평가", "분산 줄이기", "대칭표본", "반대 부호 짝", "통제변수", "기댓값과 비교"),
      takeaway: "**통제변수**는 같은 경로에서 구한 보조 변수의 평균과 이미 아는 기댓값의 차이를 쓴다.",
      narration: "부호를 바꾼 경로를 만들 때와 기댓값이 알려진 변수를 쓸 때 각각 무엇을 비교할까?",
      mentions: ["통제변수"],
    },
    {
      label: "검산",
      title: "같은 결과를 다시 얻을까?",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: compare("난수 시작값", "경로 재현", "쌍별 평균", "2.5와 5", "추정값 3.75", "오차 약 1.25"),
      takeaway: "**쌍별 평균**을 써서 표준오차를 구한 뒤 경로 수를 늘리며 수렴을 확인한다.",
      narration: "같은 경로를 다시 만들 수 있게 기록한 뒤 쌍별 평균의 오차를 구한다.",
      mentions: ["쌍별 평균"],
    },
    {
      label: "비교",
      title: "표준오차를 어떻게 읽을까?",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: compare("같은 네 지급", "표본 단위", "독립 가정", "약 2.39", "쌍별 계산", "약 1.25"),
      takeaway: "**쌍별 계산**이 실제 대칭표본에 맞는다. 작은 표본에서 보인 감소율을 보장할 수는 없다.",
      narration: "계산 결과가 얼마나 안정되는지는 짝이나 통제변수와의 상관에 달려 있다.",
      mentions: ["쌍별 계산"],
    },
    {
      label: "검증",
      title: "표본 밖의 위험은 없을까?",
      subtitle: "3.2 · 경로 평균",
      diagram: compare("은행 내부모형", "가정 검증", "변동성 자료", "품질 확인", "시장 급변", "스트레스 시험"),
      takeaway: "**스트레스 시험**으로 급변할 때의 손익을 확인한다. 대칭표본을 썼다는 사실만으로 충분하지 않다.",
      narration: "자료와 모형이 잘못되면 계산을 반복해도 결과는 한쪽으로 치우칠 수 있다.",
      mentions: ["스트레스 시험"],
    },
    {
      label: "한계",
      title: "백만 경로면 충분할까?",
      subtitle: "3.2 · 경로 평균",
      diagram: compare("좁은 신뢰구간", "표본오차", "잘못된 모형", "편향 유지", "드문 손실", "별도 표본 필요"),
      takeaway: "**잘못된 모형**에서 경로를 많이 만들면 같은 오차가 남을 수 있다. 계약 구현도 따로 확인한다.",
      narration: "경로를 더 만들 때 줄일 수 있는 오차와 별도로 검증할 가정을 짚어 보자.",
      mentions: ["잘못된 모형"],
    },
  ],
};
