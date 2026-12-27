// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "계약별 지급", "커버드콜"], origin: { x: 66, y: 99 } },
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
  id: "fn-cover",
  tag: "커버드콜",
  question: "분배금이 곧 이익일까?",
  scenes: [
    {
      label: "합산",
      title: "한 좌에서 현금 12를 받았다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("처음 NAV 100", "재투자 안 함", "남은 자산 88", "분배금 12", "합계 100", "총수익률 0%"),
      takeaway: "처음 NAV 100에서 88로 내리고 **분배금 12**를 받았다면 합계 100이다. 번 돈은 없다.",
      narration: "받은 돈을 다시 투자하지 않은 단순 계산이다.",
      mentions: ["처음 NAV 100", "분배금 12"],
    },
    {
      label: "약속",
      title: "선택권을 판 사람이 지는 의무",
      subtitle: "1.3 · 커버드콜",
      diagram: compare("주식을 보유", "주가 변화", "약정가 초과", "초과분을 넘김", "주가 하락", "보유자가 부담"),
      takeaway: "주식을 보유한 사람은 먼저 돈을 받고 **약정가 초과**분을 넘긴다. 주가가 내리면 손실을 입는다.",
      narration: "상대는 시장에서 더 싸게 살 수 있다면 권리를 쓰지 않을 수 있다.",
      mentions: ["주식을 보유", "약정가 초과"],
    },
    {
      label: "현금",
      title: "100주에서 300달러를 받아도",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("1만 달러 투자", "주가 90달러", "주식 9000달러", "현금 300달러", "총 9300달러", "700달러 손실"),
      takeaway: "주가가 **90달러**일 때 주식과 현금을 합쳐도 9300달러다. 처음보다 700달러 적다.",
      narration: "주당 100달러로 산 주식 100주에 콜을 팔아 주당 3달러를 받았다고 가정한다.",
      mentions: ["달러", "주가"],
    },
    {
      label: "장부",
      title: "주가가 120달러로 올랐다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("주당 손익", "주식과 콜", "주식 +20달러", "콜 −12달러", "주당 +8달러", "총 800달러"),
      takeaway: "행사가 105달러에서 콜 손익은 3−15=−12달러다. 주식과 합치면 **주당 +8달러**다.",
      narration: "100주에서 번 돈은 800달러다. 세금과 배당, 거래비용, 이자는 뺐다.",
      mentions: ["주당 +8달러"],
    },
    {
      label: "사용",
      title: "주가가 제자리라면",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("주가 100달러", "먼저 받은 돈", "현금 보유", "300달러 남음", "전액 생활비 지출", "계좌에 남지 않음"),
      takeaway: "주가가 100달러일 때 받은 돈을 전부 생활비로 쓰면 계좌에 **300달러**가 남지 않는다.",
      narration: "현금을 받았다는 사실만으로 원금이 보호되지는 않는다.",
      mentions: ["주가", "100달러"],
    },
    {
      label: "인도",
      title: "커버드콜이 보장하는 범위",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("주식 100주", "100주분 콜 매도", "인도 의무", "주식으로 이행", "주가 급락", "매도자가 감수"),
      takeaway: "**주식 100주**를 갖고 있으면 주식을 넘길 수 있다. 하지만 주가 급락에 따른 손실까지 막지는 못한다.",
      narration: "기업 행사로 조정한 옵션이나 지수 옵션은 계약 명세가 다를 수 있다.",
      mentions: ["주식 100주", "주가 급락"],
    },
    {
      label: "손익",
      title: "주가가 오를 때 이익은 어디까지일까?",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("매수가 100달러", "프리미엄 3달러", "주가 103달러", "600달러 이익", "주가 120달러", "800달러 이익"),
      takeaway: "주가가 **120달러**이면 105달러에 주식을 넘기므로 100주에서 800달러만 남는다.",
      narration: "주가가 90달러로 내리면 700달러를 잃고 97달러라면 본전이다.",
      mentions: ["주가", "주가"],
    },
    {
      label: "상한",
      title: "주당 최대 이익을 구한다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("행사가 105달러", "매수가 100달러", "주식 이익 5달러", "프리미엄 3달러", "주당 8달러", "100주 800달러"),
      takeaway: "주식을 넘길 때 번 5달러에 **프리미엄 3달러**를 더한 8달러가 주당 최대 이익이다.",
      narration: "같은 주식에 수량을 맞춰 만기까지 보유하는 가정이다. 조기 배정되면 기대한 배당을 못 받을 수도 있다.",
      mentions: ["프리미엄 3달러"],
    },
    {
      label: "비율",
      title: "200주 중 절반만 콜을 팔았다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("주가 120달러", "주당 손익", "매도 비율 100%", "8달러", "매도 비율 50%", "14달러"),
      takeaway: "**매도 비율 50%**이면 전체 주식 기준으로 주당 20−7.5+1.5=14달러가 남는다.",
      narration: "실제 펀드는 콜의 행사 기준과 만기, 결제 방식, 분배 재원이 다를 수 있다.",
      mentions: ["매도 비율 50%", "14달러"],
    },
    {
      label: "환율",
      title: "남은 현금과 원화 성과를 따로 본다",
      subtitle: "1.3 · 커버드콜 (가정)",
      diagram: compare("두 가지 예", "비용과 환율", "분배금 300달러", "비용 후 250달러", "달러 수익률 8%", "원화 −2.8%"),
      takeaway: "**분배금 300달러**에서 세금 45달러와 거래비용 5달러를 뺀다. 적용한 세금은 가정이다.",
      narration: "별도 예에서 달러당 원화가 10% 내리면 1.08×0.90−1을 계산해 비용 전 원화 수익률을 구한다.",
      mentions: ["분배금 300달러"],
    },
  ],
};
