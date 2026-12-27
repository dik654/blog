// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "손익 추적", "하루 손익"], origin: { x: 222, y: 25 } },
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
  id: "fn-pnl",
  tag: "하루 손익",
  question: "비용을 빼면 얼마가 남을까?",
  scenes: [
    {
      label: "총계",
      title: "이익은 어디서 생겼을까?",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: compare("종목과 지수", "변동성 변화", "베가 손익", "1만 3천 달러", "추가 손익", "합계 0달러"),
      takeaway: "베가 손익 외에 가격 움직임과 시간, 비용의 합은 이 사례에서만 우연히 상쇄된다.",
      narration: "개별 종목 옵션과 지수 옵션에서 난 이익과 손실을 하루 단위로 합쳐 보자.",
      mentions: ["베가 손익"],
    },
    {
      label: "원인",
      title: "네 항목을 어떻게 나눌까?",
      subtitle: "5.1 · 하루 손익",
      diagram: compare("평가손익", "요인 구분", "변동성과 주가", "시간가치 변화", "주문 집행", "거래비용"),
      takeaway: "거래비용은 평가손익과 분리해 적는다.",
      narration: "같은 날 생긴 손익을 네 가지 원인으로 나눠 기록한다.",
      mentions: ["평가손익", "거래비용"],
    },
    {
      label: "계산",
      title: "비용을 빼기 전후 차이는?",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: compare("베가 손익", "+1만 3천", "움직임과 시간", "+3천", "거래비용", "−3천"),
      takeaway: "평가이익 1만 6천 달러에서 거래비용을 빼면 1만 3천 달러다.",
      narration: "변동성에 따른 손익과 마지막 합계가 우연히 같아지는 과정을 계산해 보자.",
      mentions: ["거래비용"],
    },
    {
      label: "계약",
      title: "어느 쪽이 이익을 냈을까?",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: compare("A와 B 매수", "+1만 8천", "지수 매도", "−5천", "베가 손익", "+1만 3천"),
      takeaway: "종목과 지수 옵션의 베가 손익을 합하면 1만 3천 달러다.",
      narration: "어느 계약에서 이익이 났고 주문을 내면서 얼마나 비용이 들었을까?",
      mentions: ["베가 손익"],
    },
    {
      label: "민감도",
      title: "한 계약씩이면 위험도 같을까?",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: compare("변동성 상승", "1%포인트", "A 옵션", "4천 달러", "B 옵션", "8천 달러"),
      takeaway: "변동성 상승 폭이 같아도 B 옵션의 민감도가 더 크다.",
      narration: "계약 수만 맞추면 변동성이 바뀔 때 어느 쪽의 가격이 더 크게 움직일지 알기 어렵다.",
      mentions: ["변동성 상승", "B 옵션"],
    },
    {
      label: "조정",
      title: "주가가 움직인 영향은?",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: compare("실제 움직임", "델타 조정", "곡률과 조정", "+7천 달러", "집행비용", "따로 기록"),
      takeaway: "델타 조정으로 생긴 손익과 주문 집행비용을 구분한다.",
      narration: "시장에 대한 예상이 달라진 효과와 주가가 실제로 움직인 효과를 구별한다.",
      mentions: ["델타 조정", "집행비용"],
    },
    {
      label: "비용",
      title: "체결 원장에서 찾을 값은?",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: compare("평가이익", "1만 6천 달러", "체결가 차이", "−2천 달러", "수수료", "−1천 달러"),
      takeaway: "평가이익에서 두 비용을 빼면 1만 3천 달러다.",
      narration: "장부의 총액에서 출발해 각 종목의 민감도와 실제로 지급한 비용까지 확인한다.",
      mentions: ["평가이익"],
    },
    {
      label: "기준",
      title: "DSPX는 무슨 차이를 잴까?",
      subtitle: "5.1 · 하루 손익",
      diagram: compare("30일 기준", "예상분산", "종목 가중평균", "지수 분산 차감", "분산 차이", "제곱근"),
      takeaway: "DSPX는 30일 기준으로 예상분산을 비교한다.",
      narration: "시카고옵션거래소(Cboe)가 디스퍼전 지수를 계산할 때 어떤 자료를 쓰는지 살핀다.",
      mentions: ["30일 기준", "예상분산"],
    },
    {
      label: "지표",
      title: "지표가 올라가도 손실이 날까?",
      subtitle: "5.1 · 하루 손익",
      diagram: compare("시장 지표", "분산 차이", "거래 장부", "계약 수량", "헤지 주문", "거래비용"),
      takeaway: "시장 지표에는 개별 거래의 수량이나 비용이 들어 있지 않다.",
      narration: "시장 지표에 담긴 정보와 거래 장부에서 따로 확인할 항목을 비교한다.",
      mentions: ["시장 지표", "거래 장부"],
    },
    {
      label: "오차",
      title: "하루 계산이 잘 맞는다면?",
      subtitle: "5.1 · 하루 손익",
      diagram: compare("작은 잔차", "당일 대조", "큰 가격 변화", "추정 오차", "호가 공백", "헤지 위험"),
      takeaway: "작은 잔차는 위기에 거래할 수 있다는 보장이 아니다.",
      narration: "하루 손익을 검산한 뒤에도 시장이 크게 움직일 때 생길 오차가 남는다.",
      mentions: ["작은 잔차"],
    },
  ],
};
