// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "모형의 가정", "부도 모형"], origin: { x: 66, y: 99 } },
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
  id: "fn-haz",
  tag: "부도 모형",
  question: "같은 평균에 큰 손실도 같을까?",
  scenes: [
    {
      label: "보호료",
      title: "연 위험강도는 얼마일까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("회사채 100", "회수 40", "손실률", "60%", "1.2% ÷ 60%", "연 2%"),
      takeaway: "연 보호료율을 **손실률**로 나누면 위험강도를 어림할 수 있다.",
      narration: "부도 위험을 따지려면 부도가 날 가능성과 그때 잃을 금액을 구분해야 한다.",
      mentions: ["손실률"],
    },
    {
      label: "지급일",
      title: "누가 누구에게 돈을 낼까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("명목금액 100", "회수 40", "부도 전", "분기당 0.3", "부도 뒤", "보호금 60"),
      takeaway: "**부도 전**에는 매수자가 보호료를 내고 부도가 나면 매도자가 손실을 보전한다.",
      narration: "신용 스프레드를 해석할 때는 생존과 부도, 회수액과 동시 손실을 따로 본다.",
      mentions: ["부도 전"],
    },
    {
      label: "생존",
      title: "연 2%면 부도확률도 같을까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("연 위험강도", "2%", "1년 생존", "98.02%", "1년 부도", "약 1.98%"),
      takeaway: "**1년 부도** 확률은 생존확률을 100%에서 뺀 값이다.",
      narration: "부도 위험강도가 일정하다고 가정하고 생존확률부터 구한다.",
      mentions: ["1년 부도"],
    },
    {
      label: "두 회사",
      title: "120을 잃을 확률은 얼마일까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("개별 부도 10%", "기대손실 12", "서로 독립", "1%", "늘 함께 부도", "10%"),
      takeaway: "두 회사가 **늘 함께 부도**나면 기대손실은 같아도 120을 잃을 확률이 열 배가 된다.",
      narration: "두 회사가 각각 부도날 확률이 10%이고 회수율은 40%라고 가정한다.",
      mentions: ["늘 함께 부도", "10%"],
    },
    {
      label: "만기",
      title: "어느 구간의 강도를 구할까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("1년 계약", "첫 구간 2%", "3년 계약", "1~3년", "5년 계약", "3~5년"),
      takeaway: "**3년 계약**을 평가할 때 첫해의 생존확률은 그대로 쓰고 그다음 구간의 위험강도만 구한다.",
      narration: "1년 계약에서 출발해 여러 만기의 보호료를 비교하고 트랜치별 손실을 살핀다.",
      mentions: ["1년 계약", "3년 계약"],
    },
    {
      label: "개념",
      title: "어떤 위험을 구별할까?",
      subtitle: "4.3 · 부도 모형",
      diagram: compare("위험강도", "부도 시점", "회수율", "손실 비율", "부도상관", "함께 날 손실"),
      takeaway: "**부도상관**이 크면 개별 회사의 부도확률이 같아도 손실이 한꺼번에 몰릴 수 있다.",
      narration: "부도가 날 시점과 손실 비율, 함께 부도날 가능성을 구분한다.",
      mentions: ["손실 비율", "부도상관"],
    },
    {
      label: "결합",
      title: "공통 충격은 무엇을 바꿀까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("개별 손실", "각 6", "기대손실 합계", "12", "동시 손실", "120"),
      takeaway: "**동시 손실**이 생길 확률은 공통 충격에 대한 두 회사의 민감도에 따라 달라진다.",
      narration: "회사별 신용보호 가격을 구한 뒤 여러 회사가 함께 부도나면 얼마나 잃을지 따진다.",
      mentions: ["동시 손실"],
    },
    {
      label: "생존식",
      title: "회수율을 바꾸면 어떻게 될까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("보호료 1.2%", "회수율 확인", "회수율 0%", "강도 1.2%", "회수율 40%", "강도 2%"),
      takeaway: "**회수율 40%**일 때는 손실률이 60%라서 같은 보호료에 대응하는 강도가 더 크다.",
      narration: "부도가 날 때까지 기다리는 시간과 생존확률이 어떻게 이어지는지 강의안에서 확인한다.",
      mentions: ["회수율 40%"],
    },
    {
      label: "구분",
      title: "시장가격은 무엇을 담을까?",
      subtitle: "4.3 · 부도 모형",
      diagram: compare("신용 스프레드", "위험보상 포함", "가격 평가", "위험중립 확률", "실제 부도", "별도 추정"),
      takeaway: "**위험중립 확률**에는 위험을 감수하는 대가가 반영된다. 실제 부도 빈도와 다를 수 있다.",
      narration: "은행이 자본을 산정할 때와 신용가치조정(CVA)을 계산할 때 어떤 확률을 쓰는지 살핀다.",
      mentions: ["위험중립 확률", "실제 부도"],
    },
    {
      label: "한계",
      title: "한 가격에 답은 하나일까?",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: compare("보호료 1.2%", "손실률 비교", "손실률 60%", "연 2%", "손실률 80%", "연 1.5%"),
      takeaway: "**손실률 80%**라면 같은 보호료를 더 낮은 위험강도로 설명할 수 있다.",
      narration: "같은 보호료도 유동성, 위험보상, 회수율과 모형에 따라 다르게 해석할 수 있다.",
      mentions: ["손실률 80%"],
    },
  ],
};
