// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "부도와 손실", "꼬리 손실"], origin: { x: 66, y: 99 } },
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
  id: "fn-tail",
  tag: "꼬리 손실",
  question: "손실 4가 최대일까?",
  scenes: [
    {
      label: "표본",
      title: "큰 손실은 몇 건일까?",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: compare("하루 손실", "열 가지 상황", "작은 여덟 건", "0부터 4까지", "큰 두 건", "6과 10"),
      takeaway: "열 가지 상황의 확률이 같을 때 손실이 4를 넘는 경우는 **6과 10** 두 건이다.",
      narration: "하루 손실을 작은 순서로 적으면 손실이 어느 선을 넘는지, 그 뒤에는 얼마나 커지는지 볼 수 있다.",
      mentions: ["열 가지 상황", "하루 손실"],
    },
    {
      label: "평가",
      title: "얼마나 정확히 맞을까?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("시장 충격", "재평가", "작은 변화", "기울기로 근사", "옵션 급변", "가격 재계산"),
      takeaway: "**작은 변화**에 맞춘 민감도가 큰 시장 충격 뒤에도 그대로라는 보장은 없다.",
      narration: "시장 자료의 시점과 보유기간, 거래를 정리하는 데 걸리는 시간도 확인한다.",
      mentions: ["시장 충격", "작은 변화"],
    },
    {
      label: "문턱",
      title: "4와 8은 어떻게 다를까?",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: compare("설명용 80%", "표본 열 건", "VaR", "여덟째 4", "ES", "평균 8"),
      takeaway: "**VaR**는 여덟째 값인 4다. 큰 두 손실 6과 10을 평균한 ES는 8이다.",
      narration: "이 표본의 분위수 규칙을 썼다. 같은 값이 경계에 몰려 있으면 계산 방법에 따라 결과가 달라진다.",
      mentions: ["VaR", "ES"],
    },
    {
      label: "충격",
      title: "18도 표본에 넣을까?",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: compare("과거 표본", "최대 10", "금리와 주가", "동시에 충격", "별도 평가", "손실 18"),
      takeaway: "**손실 18**은 과거 표본과 분리한 스트레스 결과다. 발생확률을 알려 주지는 않는다.",
      narration: "환율 급등과 매수호가 축소도 함께 가정한 시나리오다.",
      mentions: ["과거 표본", "손실 18"],
    },
    {
      label: "비교",
      title: "어떤 질문에 답할까?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("손익 분석", "움직임의 크기", "그릭스", "작은 변동", "스트레스 시험", "지정한 충격"),
      takeaway: "**그릭스**는 작은 변동을, 스트레스 시험은 지정한 충격을 다룬다. VaR와 ES는 분포를 요약한다.",
      narration: "시장 가격이 조금 움직일 때와 여러 요인이 동시에 크게 움직일 때는 위험을 보는 방법도 달라진다.",
      mentions: ["스트레스 시험", "지정한 충격"],
    },
    {
      label: "범위",
      title: "무엇을 놓칠 수 있을까?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("위험 측정", "분포 가정", "VaR와 ES", "분포의 요약", "모형 위험", "입력과 가정"),
      takeaway: "**모형 위험**은 가격과 분포, 상관관계에 대한 가정이나 자료와 구현이 틀려 생긴다.",
      narration: "손실의 경계와 큰 손실의 평균, 별도로 지정한 사건의 손실을 구분한다.",
      mentions: ["모형 위험"],
    },
    {
      label: "사후",
      title: "모형이 반복해서 빗나가면?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("위험 보고서", "다음 날 손익", "반복 예외", "모형 검토", "한도 초과", "대응 결정"),
      takeaway: "**반복 예외**는 놓친 위험이 있는지 살필 단서다. 자본이나 현금 한도를 넘으면 실제 대응도 정해야 한다.",
      narration: "위기 때도 거래가 가능한지, 여러 부서가 같은 포지션을 중복해 계산하지 않았는지도 확인한다.",
      mentions: ["반복 예외"],
    },
    {
      label: "제도",
      title: "어느 신뢰수준을 쓸까?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("ES 기준", "쓰임새", "설명용 표본", "80%", "바젤 내부모형", "단측 97.5%"),
      takeaway: "**바젤 내부모형**은 단측 97.5%로 ES를 매일 계산한다. 위험요인별 유동성 기간도 반영한다.",
      narration: "손으로 계산한 80% 사례와 은행 시장위험 기준을 구분하자.",
      mentions: ["단측 97.5%", "바젤 내부모형"],
    },
    {
      label: "검증",
      title: "누가 결과를 검토할까?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("스트레스 시험", "가정 검토", "과거 위기", "현재 취약점 확인", "가상 시나리오", "일관성 확인"),
      takeaway: "**가상 시나리오**라면 충격을 왜 함께 넣었는지 설명해야 한다. 경영진은 결과와 대응을 기록한다.",
      narration: "누가 가정을 검토하고 그 결과로 어떤 결정을 내리는지 확인한다.",
      mentions: ["가상 시나리오"],
    },
    {
      label: "한계",
      title: "VaR가 낮으면 안전할까?",
      subtitle: "5.3 · 꼬리 손실",
      diagram: compare("손실 추정", "자료와 유동성", "평온한 표본", "급락 과소평가", "매수호가 소멸", "청산 지연"),
      takeaway: "**평온한 표본**에서는 위기 손실을 작게 볼 수 있다. 호가가 사라지면 모형 가격으로 팔지 못할 수 있다.",
      narration: "자료를 모은 기간과 상관관계, 유동성 가정이나 모형을 바꾸면 결과도 달라질 수 있다.",
      mentions: ["평온한 표본"],
    },
  ],
};
