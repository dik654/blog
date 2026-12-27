// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "할인과 검증", "할인계수"], origin: { x: 222, y: 25 } },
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
  id: "fn-yield",
  tag: "할인계수",
  question: "다음 할인계수는 얼마일까?",
  scenes: [
    {
      label: "가격",
      title: "미래 100은 오늘 얼마일까?",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: compare("1년 무이표채", "오늘 96", "만기 금액", "100", "96÷100", "0.96"),
      takeaway: "**0.96**은 1년 뒤에 받을 1의 현재가치다.",
      narration: "스왑의 이자는 매년 지급한다. 먼저 금리를 예상하고 지급액을 할인할 때 같은 곡선을 쓴다고 가정하자.",
      mentions: ["0.96"],
    },
    {
      label: "구분",
      title: "어떤 곡선을 쓸까?",
      subtitle: "2.1 · 할인계수",
      diagram: compare("변동금리 지급", "기준금리", "예상 곡선", "미래 금액", "할인 곡선", "현재가치"),
      takeaway: "**예상 곡선**으로 지급액을 정하고 할인 곡선으로 현재가치를 구한다.",
      narration: "내년에 얼마를 받을지 알아야 그 금액을 오늘의 가치로 환산할 수 있다.",
      mentions: ["예상 곡선", "할인 곡선"],
    },
    {
      label: "계산",
      title: "마지막 지급의 가치는 얼마일까?",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: compare("현재가치 100", "첫 지급 차감", "5×0.96", "4.8", "95.2÷105", "약 0.9067"),
      takeaway: "**95.2÷105**로 두 번째 할인계수를 구한다. 양쪽 만기 금액에 계산할 때만 원금을 더했다.",
      narration: "1년 뒤 지급액의 현재가치를 먼저 빼면 마지막 지급액이 오늘 얼마인지 알 수 있다.",
      mentions: ["95.2÷105"],
    },
    {
      label: "검산",
      title: "처음 가격이 다시 나올까?",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: compare("시점별 지급", "각각 할인", "1년 뒤 5", "오늘 4.8", "2년 뒤 105", "오늘 약 95.2"),
      takeaway: "**오늘 4.8**에 약 95.2를 더하면 100이 된다. 맞지 않으면 일수 계산과 지급 주기를 살핀다.",
      narration: "미래 지급액을 시점별로 할인해 더한 뒤 입력 가격과 비교한다.",
      mentions: ["오늘 4.8"],
    },
    {
      label: "차이",
      title: "두 금리가 왜 다를까?",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: compare("달러 스왑", "현금 담보", "익일 담보 이자", "할인 곡선", "3개월 기준금리", "예상 곡선"),
      takeaway: "**3개월 기준금리**와 익일금리의 차이는 은행 신용과 기간별 자금 수요, 유동성의 영향을 받는다.",
      narration: "LIBOR에서 새로운 기준금리로 옮겨 가면서 담보 이자와 변동금리 지급에 쓰는 기준도 살펴야 한다.",
      mentions: ["3개월 기준금리"],
    },
    {
      label: "민감도",
      title: "곡선이 기울면 어떻게 될까?",
      subtitle: "2.1 · 할인계수",
      diagram: compare("금리곡선", "짧은 만기부터", "부트스트랩", "할인계수 계산", "핵심만기 변동", "민감도 측정"),
      takeaway: "**핵심만기 변동**을 따로 살피면 전체 금리를 함께 움직일 때 놓친 위험이 드러난다.",
      narration: "짧은 만기부터 계수를 구한 뒤 곡선의 어느 부분이 움직일 때 가치가 달라지는지 확인한다.",
      mentions: ["짧은 만기부터", "핵심만기 변동"],
    },
    {
      label: "검증",
      title: "손익 합계가 0이면 안전할까?",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: compare("금리 상승", "0.01%p", "2년만 상승", "60 손실", "10년도 상승", "60 이익 추가"),
      takeaway: "**2년만 상승**할 때는 60을 잃는다. 두 만기의 손익이 상쇄되는 경우와 다르다.",
      narration: "금리 충격 외의 조건은 같고 두 손익은 설명용 단위다.",
      mentions: ["2년만 상승"],
    },
    {
      label: "제도",
      title: "CME는 무엇을 제공할까?",
      subtitle: "2.1 · 할인계수",
      diagram: compare("SOFR OIS", "만기별 자료", "할인계수", "지급액 할인", "무이표금리", "연속복리"),
      takeaway: "**무이표금리**는 연속복리 ACT/365.25 기준이다. 선도금리는 두 할인계수로 구한다.",
      narration: "같은 곡선을 두 용도에 쓰는 실제 사례를 확인해 보자.",
      mentions: ["무이표금리", "할인계수"],
    },
    {
      label: "전환",
      title: "계약의 기준금리를 바꾸면?",
      subtitle: "2.1 · 할인계수",
      diagram: compare("LIBOR 전환", "기존 계약", "대체금리", "스프레드 조정", "담보 조건", "할인 기준 확인"),
      takeaway: "**대체금리**만 바꾸면 현금흐름이 달라질 수 있다. 계약상 조정과 담보 조건을 함께 본다.",
      narration: "익일금리에 기초한 기간 금리와 은행이 장기간 돈을 조달할 때 내는 금리의 차이를 살핀다.",
      mentions: ["담보 조건", "대체금리"],
    },
    {
      label: "한계",
      title: "호가가 없는 곳은 어떻게 할까?",
      subtitle: "2.1 · 할인계수",
      diagram: compare("장기 만기", "호가 부족", "관측점 사이", "보간", "관측 범위 밖", "외삽"),
      takeaway: "**호가 부족**으로 보간이나 외삽에 의존하면 사용한 방법에 따라 가격이 달라질 수 있다.",
      narration: "관측한 가격과 보간이나 외삽으로 채운 값을 구분한다.",
      mentions: ["호가 부족", "보간"],
    },
  ],
};
