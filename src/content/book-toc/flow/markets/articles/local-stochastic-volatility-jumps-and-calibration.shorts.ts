// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "모형의 가정", "모형 보정"], origin: { x: 222, y: 25 } },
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
  id: "fn-vol",
  tag: "모형 보정",
  question: "변동성을 하나로 정하면?",
  scenes: [
    {
      label: "표면",
      title: "어느 가격만 맞을까?",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: compare("고정 20%", "중앙만 일치", "90 풋", "30%", "110 콜", "24%"),
      takeaway: "**고정 20%**로는 같은 만기의 행사가 100만 맞고 양쪽 끝의 가격은 어긋난다.",
      narration: "모든 옵션의 변동성이 20%라고 가정하고 시장가격에서 구한 변동성과 비교한다.",
      mentions: ["고정 20%"],
    },
    {
      label: "변화",
      title: "변동성은 언제 달라질까?",
      subtitle: "4.1 · 모형 보정",
      diagram: compare("주가와 시간", "변동성", "시장 상황 변화", "변동성 자체 변화", "실적 발표", "가격 점프"),
      takeaway: "**실적 발표** 때 주가가 한순간에 뛸 수 있다. 변동성이 변하는 경우와 구분한다.",
      narration: "주가의 현재 위치를 아는 것만으로는 설명하기 어려운 변화도 있다.",
      mentions: ["실적 발표", "변동성"],
    },
    {
      label: "오차",
      title: "양쪽 오차를 더하면 얼마일까?",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: compare("20% 기준", "중앙 오차 0", "90 풋", "10%포인트", "110 콜", "4%포인트"),
      takeaway: "**90 풋**과 110 콜의 내재변동성 오차를 절댓값으로 더하면 14%포인트다. 가격 오차와 다르다.",
      narration: "행사가 90·100·110에서 내재변동성 차이를 각각 구한 뒤 절댓값을 더한다.",
      mentions: ["110 콜", "4%포인트"],
    },
    {
      label: "경로",
      title: "같은 난수를 쓴다면?",
      subtitle: "4.1 · 모형 보정",
      diagram: compare("지역변동성", "주가와 시점", "확률변동성", "별도 경로", "점프확산", "갑작스러운 이동"),
      takeaway: "**확률변동성**은 변동성 자체도 무작위로 움직인다. 점프확산에는 갑작스러운 가격 이동이 들어간다.",
      narration: "같은 무작위 수를 써도 변동성과 점프를 처리하는 방식에 따라 주가 경로는 달라진다.",
      mentions: ["확률변동성", "점프확산"],
    },
    {
      label: "헤지",
      title: "오늘 가격이 모두 맞으면?",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: compare("오늘 호가", "보정 오차 0", "내일 표면 변화", "헤지 손익", "시작값 변경", "보정 안정성"),
      takeaway: "**오늘 호가**가 모두 맞아도 내일의 헤지 손익이 모형과 다를 수 있다.",
      narration: "오늘 가격의 오차가 0일 때도 확인해야 할 위험이 있다.",
      mentions: ["오늘 호가", "헤지 손익"],
    },
    {
      label: "역산",
      title: "풋 가격으로 무엇을 구할까?",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: compare("별도 예시", "모두 20%", "만기 기울기", "약 3.889", "지역변동성", "약 19.97%"),
      takeaway: "**지역변동성**을 검산할 때는 앞의 서로 다른 세 값 대신 변동성 20%로 계산한 풋 가격을 쓴다.",
      narration: "지금부터는 행사가마다 변동성이 달랐던 앞의 사례와 별개로 일정한 변동성에서 풋 가격을 만들어 계산을 검산한다.",
      mentions: ["지역변동성"],
    },
    {
      label: "보정",
      title: "큰 하락까지 설명할까?",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: compare("기준 호가", "가중 오차", "다른 시작값", "매개변수 비교", "하루 −10%", "헤지 손익 확인"),
      takeaway: "**하루 −10%**는 하루 표준편차 1.26%의 약 7.9배에 해당하는 설명용 충격이다.",
      narration: "오늘 호가를 얼마나 잘 맞췄는지와 급변할 때 어떤 손익이 생기는지를 따로 검사한다.",
      mentions: ["하루 −10%"],
    },
    {
      label: "관측",
      title: "같은 변동성일까?",
      subtitle: "4.1 · 모형 보정",
      diagram: compare("수익률 자료", "과거 변동성", "옵션 호가", "내재변동성", "비교 조건", "기간과 연율"),
      takeaway: "**내재변동성**에는 위험프리미엄도 들어간다. 과거 수익률과 비교할 때 같은 기간과 연율 기준을 쓴다.",
      narration: "관측 수익률로 구한 변동성과 옵션 가격에 반영된 내재변동성을 비교한다.",
      mentions: ["기간과 연율", "내재변동성"],
    },
    {
      label: "검증",
      title: "은행은 무엇을 확인할까?",
      subtitle: "4.1 · 모형 보정",
      diagram: compare("시장위험 모형", "위험요인", "옵션 장부", "비선형성", "재보정", "시장과 대조"),
      takeaway: "**옵션 장부**의 비선형성과 상관 위험을 확인한다. 호가에 맞춰 모형도 다시 보정한다.",
      narration: "옵션 가격을 보정할 때의 가정과 은행에서 위험을 측정할 때의 기준을 구별한다.",
      mentions: ["옵션 장부", "비선형성"],
    },
    {
      label: "한계",
      title: "매개변수는 하나로 정해질까?",
      subtitle: "4.1 · 모형 보정",
      diagram: compare("비슷한 가격", "여러 조합", "드문 호가", "불안정한 추정", "모형 비교", "가격과 헤지"),
      takeaway: "**여러 조합**에서 비슷한 가격이 나오면 안정성과 스트레스 손익도 비교한다.",
      narration: "가격의 오차와 헤지 성과, 추정의 안정성, 계산비용을 함께 살핀다.",
      mentions: ["비슷한 가격", "여러 조합"],
    },
  ],
};
