// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "지급과 헤지", "옵션 민감도"], origin: { x: 222, y: 99 } },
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
  id: "fn-greek",
  tag: "옵션 민감도",
  question: "왜 1.45만큼 오를까?",
  scenes: [
    {
      label: "하루",
      title: "주가가 그대로라면?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("주가 100", "옵션 가격", "하루 경과", "만기 접근", "예상 등락 변화", "변동성 효과"),
      takeaway: "**주가 100**이 그대로여도 만기까지 남은 시간과 내재변동성은 달라질 수 있다.",
      narration: "주가가 그대로인 날에도 옵션 가격이 움직인다면 무엇부터 살펴야 할까?",
      mentions: ["주가 100", "옵션 가격"],
    },
    {
      label: "민감도",
      title: "무엇이 바뀌었을까?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("옵션 가격 5", "요인별 변화", "주가 상승", "델타와 감마", "시간 경과", "세타"),
      takeaway: "주가 상승의 영향은 **델타와 감마**로, 시간 경과의 영향은 세타로 나눠 본다.",
      narration: "베가는 내재변동성에, 로는 금리에 대한 민감도다.",
      mentions: ["델타와 감마", "주가 상승"],
    },
    {
      label: "근사",
      title: "하루 변화는 얼마일까?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("주가 +2", "변동성 +5%p", "델타와 감마", "1+0.08", "베가와 세타", "0.45−0.08"),
      takeaway: "델타와 감마의 효과에 베가와 세타의 효과를 더하면 약 **+1.45**다.",
      narration: "옵션 한 단위의 가격 5에 더하는 값이다. 베가는 내재변동성 1%포인트당 0.09로 가정했다.",
      mentions: ["델타와 감마", "베가와 세타"],
    },
    {
      label: "헤지",
      title: "반 주로 계속 맞을까?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("콜 한 단위", "매도", "처음 델타", "−0.50", "주식 반 주", "+0.50"),
      takeaway: "처음에는 주식 반 주로 델타를 맞춘다. **콜 한 단위**의 델타가 커지면 반 주로 부족하다.",
      narration: "처음 델타가 0.50인 콜을 판 사람이 주식을 샀다. 주가가 오르면 어떤 문제가 생길까?",
      mentions: ["콜 한 단위", "주식 반 주"],
    },
    {
      label: "담보",
      title: "만기 표에서 빠진 것은?",
      subtitle: "3.2 · 옵션 민감도",
      diagram: compare("옵션 매도", "현금 필요액", "만기 손익표", "최종 지급", "만기 전", "증거금 납부"),
      takeaway: "**만기 손익표**로는 중간에 낼 증거금을 감당할 수 있는지 알기 어렵다.",
      narration: "만기 때 받을 돈이 같더라도 만기 전까지 마련해야 할 돈은 달라질 수 있다.",
      mentions: ["만기 손익표", "만기 전"],
    },
    {
      label: "입력",
      title: "변동성을 어디서 구할까?",
      subtitle: "3.2 · 옵션 민감도",
      diagram: compare("변동성", "자료 출처", "옵션 가격", "내재변동성", "과거 수익률", "실현변동성"),
      takeaway: "현재 **옵션 가격**으로 내재변동성을 구한다. 실현변동성은 과거 수익률에서 계산한다.",
      narration: "민감도를 구하는 데 쓰는 입력값과 헤지를 할 때 필요한 거래를 나눠 보자.",
      mentions: ["과거 수익률", "옵션 가격"],
    },
    {
      label: "조정",
      title: "몇 주를 더 맞출까?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("주가 +2", "감마 0.04", "콜 델타", "0.50→0.58", "헤지 수량", "0.08주 추가"),
      takeaway: "**감마 0.04**에 주가 변화 2를 곱하면 콜 델타 증가분은 약 0.08이다. 그만큼 주식을 더 산다.",
      narration: "델타가 0.50인 콜을 판 뒤 주가가 오르면 주식을 얼마나 더 사야 하는지 계산한다.",
      mentions: ["감마 0.04", "콜 델타"],
    },
    {
      label: "단위",
      title: "베가 0.09는 무슨 뜻일까?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("베가 0.09", "단위 확인", "1%포인트 상승", "약 +0.09", "5%포인트 상승", "약 +0.45"),
      takeaway: "**베가 0.09**가 1%포인트 기준이면 5%포인트 상승의 효과는 약 +0.45다.",
      narration: "자료에서 민감도마다 어느 값이 얼마나 변한다고 보는지 확인해 보자.",
      mentions: ["5%포인트 상승", "베가 0.09"],
    },
    {
      label: "의무",
      title: "얼마까지 잃을 수 있을까?",
      subtitle: "3.2 · 옵션 민감도",
      diagram: compare("상장 옵션", "OCC 공시", "매수자", "대금 전액 가능", "일부 매도자", "대금 초과 가능"),
      takeaway: "매수자는 낸 프리미엄 전부를 잃을 수 있다. **일부 매도자**는 받은 금액을 훨씬 넘게 잃을 수 있다.",
      narration: "민감도만으로 알기 어려운 손실 규모와 행사 조건은 계약에 달렸다.",
      mentions: ["일부 매도자", "매수자"],
    },
    {
      label: "한계",
      title: "왜 실제 값과 다를까?",
      subtitle: "3.2 · 옵션 민감도 (가정)",
      diagram: compare("근사 +1.45", "작은 변화", "큰 변동", "민감도 변화", "동시 변화", "교차 효과"),
      takeaway: "**근사 +1.45**는 출발점의 수치를 쓴다. 주가와 변동성이 함께 움직일 때 교차 효과가 생긴다.",
      narration: "실제 손익과 비교하려면 평가 시각, 입력값, 단위와 모형을 남긴다. 유동성과 담보도 별도로 살핀다.",
      mentions: ["근사 +1.45", "교차 효과"],
    },
  ],
};
