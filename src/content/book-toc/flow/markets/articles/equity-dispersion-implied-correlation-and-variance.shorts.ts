// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "거래의 근거", "내재상관"], origin: { x: 66, y: 99 } },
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
  id: "fn-corr",
  tag: "내재상관",
  question: "같이 움직이면 얼마나 달라질까?",
  scenes: [
    {
      label: "변동성",
      title: "두 종목을 반씩 담으면?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("각각 20%", "같은 비중", "상관 0", "약 14.14%", "상관 0.5", "약 17.32%"),
      takeaway: "같은 비중이라도 종목들이 함께 움직일수록 지수 변동성이 커진다.",
      narration: "각각 변동성이 20%인 종목을 반씩 담아 지수의 변동성이 얼마나 달라지는지 보자.",
      mentions: ["같은 비중"],
    },
    {
      label: "입력",
      title: "각 종목의 몫은 얼마일까?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("비중 0.5", "변동성 0.2", "두 값의 곱", "0.1", "곱의 제곱", "0.01"),
      takeaway: "곱의 제곱은 개별 종목이 단독으로 기여한 분산이다.",
      narration: "종목별 자료로 계산한 지수 분산을 실제 옵션 거래에 쓰려면 어떤 조건을 더 확인해야 할까?",
      mentions: ["곱의 제곱"],
    },
    {
      label: "교차항",
      title: "상관을 높이면 무엇이 늘까?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("상관 0.5", "교차항 0.01", "종목별 기여", "합계 0.02", "지수 분산", "0.03"),
      takeaway: "교차항 0.01을 더한 지수 분산의 제곱근이 약 17.32%다.",
      narration: "두 종목의 변동성을 각각 20%로 고정하고 상관만 바꿔 보자.",
      mentions: ["교차항 0.01", "지수 분산"],
    },
    {
      label: "각도",
      title: "각이 좁아지면 어떻게 될까?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("길이 20%", "상관과 각도", "직각", "약 14.14%", "60도", "약 17.32%"),
      takeaway: "직각에서 60도로 좁아지면 두 종목의 변동이 덜 상쇄된다.",
      narration: "두 종목이 얼마나 비슷하게 움직이는지를 화살표 사이의 각으로 나타낸다.",
      mentions: ["60도", "직각"],
    },
    {
      label: "차이",
      title: "0.01만큼 수익이 날까?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("평균 분산", "0.04", "지수 분산", "0.03", "분산 차이", "0.01"),
      takeaway: "분산 차이가 있어도 비용과 실현 상관에 따라 손실이 날 수 있다.",
      narration: "분산 차이만으로는 실제 거래 손익을 계산할 수 없다. 무엇을 더 고려해야 할까?",
      mentions: ["분산 차이"],
    },
    {
      label: "상관",
      title: "만기가 달라지면?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("상관 표면", "만기와 행사가", "1개월", "등가격", "1년", "하락 구간"),
      takeaway: "상관 표면에서 조건이 다른 두 지점은 서로 다른 값을 가질 수 있다.",
      narration: "지수와 개별 종목 옵션을 비교할 때 쓰는 내재 평균상관과 디스퍼전, 상관 표면을 구분한다.",
      mentions: ["상관 표면"],
    },
    {
      label: "거래",
      title: "상관은 얼마로 추정할까?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("종목별 20%", "지수 17.32%", "비중 절반씩", "상관 약 0.5", "위험 비교", "베가 조정"),
      takeaway: "상관 약 0.5를 추정한 다음 양쪽의 베가도 비교한다.",
      narration: "옵션 가격에서 상관을 추정한 뒤 두 쪽의 계약 수량을 정하고 위험을 관리하는 과정을 살핀다.",
      mentions: ["상관 약 0.5"],
    },
    {
      label: "역산",
      title: "교차항을 무엇으로 나눌까?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("0.03−0.02", "분자 0.01", "상관 제외", "분모 0.02", "분자÷분모", "상관 0.5"),
      takeaway: "분자 0.01을 분모 0.02로 나누면 상관은 0.5다.",
      narration: "시카고옵션거래소(Cboe)가 공개한 식으로 앞의 사례를 검산한다.",
      mentions: ["분자 0.01", "분모 0.02"],
    },
    {
      label: "손익",
      title: "산식에 없는 비용은 무엇일까?",
      subtitle: "3.3 · 내재상관",
      diagram: compare("디스퍼전", "분산 차이", "매매 비용", "호가 간격", "헤지 비용", "조정 빈도"),
      takeaway: "디스퍼전의 분산 차이에는 실제 헤지 비용이 들어 있지 않다.",
      narration: "개별 종목과 지수의 분산 차이가 무엇을 알려 주는지 거래소 설명에 비춰 확인한다.",
      mentions: ["분산 차이", "헤지 비용"],
    },
    {
      label: "위기",
      title: "평균상관이 가리는 것은?",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: compare("평균 0.5", "쌍별 차이", "평소 관계", "서로 다름", "급락할 때", "동반 하락"),
      takeaway: "평균 0.5만으로 급락할 때의 상관을 확정할 수 없다.",
      narration: "평균상관 하나로는 어떤 종목들이 언제 같이 떨어질지 알기 어렵다.",
      mentions: ["평균 0.5", "급락할 때"],
    },
  ],
};
