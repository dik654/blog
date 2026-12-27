// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "경로와 격자", "격자 계산"], origin: { x: 66, y: 99 } },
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
  id: "fn-grid",
  tag: "격자 계산",
  question: "만기에서 한 칸 전은 얼마일까?",
  scenes: [
    {
      label: "지급",
      title: "세 주가에서 얼마를 받을까?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("콜 행사가 100", "만기 지급", "주가 90과 100", "모두 0", "주가 110", "10"),
      takeaway: "**주가 110**에서만 행사가를 넘으므로 세 지급액은 0·0·10이다.",
      narration: "만기에 받을 금액을 알면 그보다 한 단계 앞선 가격을 어떻게 구할까?",
      mentions: ["주가 110", "10"],
    },
    {
      label: "곡률",
      title: "가운데가 얼마나 휘었을까?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("지급액 세 개", "이웃과 비교", "양쪽 평균", "5", "가운데 지급", "0"),
      takeaway: "**양쪽 평균**보다 가운데가 5만큼 낮다. 이 차이와 주가 간격으로 곡률을 어림한다.",
      narration: "이웃한 주가에서 옵션 가치가 얼마나 달라지는지 보고 시간과 금리도 반영한다.",
      mentions: ["양쪽 평균", "5"],
    },
    {
      label: "계산",
      title: "시간을 한 칸 거슬러 가면?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("곡률 0.1", "연 변동성 20%", "연 단위 변화량", "20", "0.01년 전", "0.2"),
      takeaway: "금리가 0이면 여기서 구한 20에 시간 간격을 곱해 **0.01년 전**의 값 0.2를 얻는다.",
      narration: "연 변동성 20%, 금리 0, 주가 간격 10으로 가정한다.",
      mentions: ["연 변동성 20%", "0.01년 전"],
    },
    {
      label: "반복",
      title: "한 칸의 값은 어디로 갈까?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("만기 지급", "0·0·10", "주가 100", "0.2", "한 번 더 계산", "0.392"),
      takeaway: "**주가 100**에서 얻은 0.2는 다음 계산에서 양옆 주가의 값에도 영향을 준다.",
      narration: "만기에 가장 가까운 시점부터 거꾸로 계산해 격자를 채운다.",
      mentions: ["주가 100", "0.2"],
    },
    {
      label: "조건",
      title: "배당이 있다면 어떻게 할까?",
      subtitle: "3.3 · 격자 계산",
      diagram: compare("격자", "계약 조건", "배당일", "해당 시점 반영", "장벽", "경계 조건"),
      takeaway: "**격자**의 시점과 경계에 계약 조건을 넣을 수 있다. 상태 변수가 늘면 계산량도 커진다.",
      narration: "시간과 주가에 따라 달라지는 조건을 격자에 직접 넣을 수 있다.",
      mentions: ["계약 조건", "격자"],
    },
    {
      label: "안정",
      title: "가운데 가중치는 양수일까?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("주가 100", "간격 10", "시간 0.01년", "양쪽 각 0.02", "가운데 가중치", "0.96"),
      takeaway: "**가운데 가중치**는 1에서 양쪽 가중치를 뺀 값이다. 이 예에서 허용하는 시간 상한은 0.25년이다.",
      narration: "매번 이웃한 세 값을 섞을 때 작은 오차가 계속 커지지 않으려면 어떤 조건이 필요할까?",
      mentions: ["가운데 가중치"],
    },
    {
      label: "수렴",
      title: "간격을 절반으로 줄이면?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("처음 값 0.2", "같은 시점 비교", "주가 간격", "10에서 5", "시간 간격", "0.01→0.005"),
      takeaway: "**시간 간격**을 줄일 때는 같은 시점의 가격을 비교해야 한다. 음수와 톱니 모양도 살핀다.",
      narration: "만기까지 남은 시간을 고정하고 격자를 바꿔서 다시 계산한다.",
      mentions: ["시간 간격"],
    },
    {
      label: "방정식",
      title: "곡률에 어떤 계수를 곱할까?",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: compare("주가 100", "변동성 20%", "곡률 계수", "200", "곡률 0.1", "곱은 20"),
      takeaway: "**곡률 계수**는 주가 제곱과 변동성 제곱을 곱해 둘로 나눈 값이다. 20에 0.01년을 곱하면 0.2다.",
      narration: "시간 간격과 곡률을 반영해 첫 계산의 0.2를 확인한다.",
      mentions: ["곡률 계수"],
    },
    {
      label: "검증",
      title: "같은 방정식인데 값이 다르면?",
      subtitle: "3.3 · 격자 계산",
      diagram: compare("은행 내부모형", "독립 검증", "경계와 보간", "구현 대조", "단순 옵션", "공식과 대조"),
      takeaway: "**독립 검증**에서는 경계와 시간 간격, 보간을 바꿔 보며 가격과 민감도를 비교한다.",
      narration: "방정식이 같아도 구현에 따라 가격과 민감도가 달라질 수 있다.",
      mentions: ["독립 검증"],
    },
    {
      label: "한계",
      title: "격자가 촘촘하면 충분할까?",
      subtitle: "3.3 · 격자 계산",
      diagram: compare("가격 오차", "원인 구별", "수치 오차", "격자 조정", "모형 오차", "시장 가정 검토"),
      takeaway: "**수치 오차**를 줄인 뒤에도 가격 점프와 변동성, 유동성 가정이 시장과 맞는지 확인한다.",
      narration: "격자의 수치 오차와 변동성, 가격 점프, 유동성에 관한 가정의 오차를 구분한다.",
      mentions: ["수치 오차"],
    },
  ],
};
