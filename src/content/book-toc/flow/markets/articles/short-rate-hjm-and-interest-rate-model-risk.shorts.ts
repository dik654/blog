// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "모형의 가정", "금리 모형"], origin: { x: 222, y: 99 } },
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
  id: "fn-hjm",
  tag: "금리 모형",
  question: "만기별 금리는 함께 움직일까?",
  scenes: [
    {
      label: "하루",
      title: "평균 쪽으로 얼마나 움직일까?",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: compare("현재 3%", "장기 평균 4%", "하루 평균 변화", "약 0.2bp", "하루 표준편차", "약 6.3bp"),
      takeaway: "**하루 표준편차**는 평균을 향해 움직이는 폭의 30배가 넘는다. 금리가 내릴 수도 있다.",
      narration: "금리가 장기 평균을 향해 움직이는 속도와 하루 동안 무작위로 변하는 폭을 비교해 보자.",
      mentions: ["하루 표준편차"],
    },
    {
      label: "시점",
      title: "어떤 금리를 관측할까?",
      subtitle: "4.2 · 금리 모형",
      diagram: compare("현재 시점", "지급 만기", "단기금리", "순간 금리 한 점", "선도금리", "미래 각 구간"),
      takeaway: "**선도금리**는 오늘의 가격으로 구한 미래 구간의 금리다. 각 만기의 할인채 가격과 일치해야 한다.",
      narration: "금리곡선을 읽을 때는 관측 시점과 돈을 주고받을 만기를 구분한다.",
      mentions: ["선도금리"],
    },
    {
      label: "계산",
      title: "연 2bp는 어떻게 나올까?",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: compare("상수 변동성", "1%", "2년간 적분", "2%", "1%와 2%의 곱", "연 2bp"),
      takeaway: "모든 만기의 변동성이 같은 단일 요인 모형이다. **연 2bp**는 무차익 조건이 정한 평균 변화율이다.",
      narration: "선도금리를 움직이는 무작위 요인이 하나이고 모든 만기에서 연 변동성이 1%라고 가정한다.",
      mentions: ["연 2bp", "1%"],
    },
    {
      label: "비교",
      title: "곡선이 따로 움직일 수 있을까?",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: compare("오늘 곡선", "기준점 3%", "단기금리 모형", "한 점으로 설명", "선도금리 곡선", "만기별 움직임"),
      takeaway: "**선도금리 곡선**을 직접 움직이려면 만기별 변동성과 상관 구조를 정해야 한다.",
      narration: "같은 금리 옵션을 평가해도 모형에 따라 따로 추적해야 할 금리의 수가 달라진다.",
      mentions: ["선도금리 곡선"],
    },
    {
      label: "선택권",
      title: "왜 여러 만기가 필요할까?",
      subtitle: "4.2 · 금리 모형",
      diagram: compare("미래 스왑", "시작할 권리", "여러 금리", "함께 변동", "스왑션", "지급액 변화"),
      takeaway: "**스왑션**의 지급액은 미래 스왑의 가치에 달려 있다. 여러 만기의 금리가 함께 움직이는 방식이 중요하다.",
      narration: "오늘의 할인곡선만으로는 금리가 달라질 때 캡과 스왑션의 지급액이 어떻게 바뀔지 알기 어렵다.",
      mentions: ["미래 스왑", "스왑션"],
    },
    {
      label: "모형",
      title: "각 모형은 무엇을 정할까?",
      subtitle: "4.2 · 금리 모형",
      diagram: compare("금리 경로", "상태 선택", "바시첵", "단기금리", "HJM", "선도금리 곡선"),
      takeaway: "**HJM**에서는 선도금리 곡선의 변동성이 평균 변화율을 정한다. 변수와 보정 자료의 선택도 위험을 바꾼다.",
      narration: "어떤 금리를 모형의 상태로 선택할지, 어떤 자료로 모형을 보정할지 살펴본다.",
      mentions: ["선도금리 곡선", "HJM"],
    },
    {
      label: "보정",
      title: "같은 계약을 두 번 평가하면?",
      subtitle: "4.2 · 금리 모형",
      diagram: compare("스왑션", "두 모형", "시장가격", "만기별 오차", "다음 날", "헤지 손익"),
      takeaway: "**두 모형**의 가격과 민감도를 비교하고 다음 날 헤지 손익을 확인해 준비금이나 한도에 반영한다.",
      narration: "같은 스왑션을 두 가지 방법으로 평가하고 다음 날의 헤지 손익과 비교한다.",
      mentions: ["헤지 손익", "두 모형"],
    },
    {
      label: "적분",
      title: "연간 값을 하루로 바꾸면?",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: compare("2년 앞 금리", "연 2bp", "하루 평균", "약 0.008bp", "표준편차", "약 6.3bp"),
      takeaway: "**하루 평균**이 작아도 채권과 옵션 가격을 일관되게 정하는 조건이다.",
      narration: "위험중립 평가에서는 선도금리의 변동성을 정하면 평균 변화율도 따라 정해진다.",
      mentions: ["하루 평균"],
    },
    {
      label: "검증",
      title: "거래가 드문 만기라면?",
      subtitle: "4.2 · 금리 모형",
      diagram: compare("시장 자료", "빈 구간", "대용 가격", "차이 검토", "극단 상황", "별도 검증"),
      takeaway: "**대용 가격**은 실제 거래와 다른 위험을 담을 수 있다. 장기 거래나 외가격 옵션에서 차이를 살핀다.",
      narration: "거래가 드물어 다른 금리를 대신 쓰면 어떤 위험이 남을까?",
      mentions: ["대용 가격"],
    },
    {
      label: "한계",
      title: "오늘 가격이 맞으면 충분할까?",
      subtitle: "4.2 · 금리 모형",
      diagram: compare("오늘 곡선", "같은 가격", "정규 모형", "음수 허용", "양수만 허용", "저금리 제약"),
      takeaway: "**같은 가격**을 재현해도 금리의 분포와 상관 가정이 다르면 미래 경로는 달라진다.",
      narration: "금리의 분포, 만기 간 상관과 자료의 범위를 바꿔 보며 각 모형이 놓치는 조건을 살핀다.",
      mentions: ["같은 가격"],
    },
  ],
};
