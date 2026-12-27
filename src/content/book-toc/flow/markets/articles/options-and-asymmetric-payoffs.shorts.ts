// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "계약별 지급", "콜옵션"], origin: { x: 222, y: 99 } },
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
  id: "fn-call",
  tag: "콜옵션",
  question: "행사하면 꼭 이익이 날까?",
  scenes: [
    {
      label: "거래",
      title: "약속한 값보다 주가가 내렸다",
      subtitle: "1.2 · 콜옵션",
      diagram: compare("주식 매수", "주가 하락", "선도 매수", "약속대로 매수", "콜 매수", "포기 가능"),
      takeaway: "선도 매수자는 약속대로 거래한다. **콜 매수**자는 불리한 가격에 사지 않아도 된다.",
      narration: "선택할 수 있는 권리에는 값을 지불해야 한다.",
      mentions: ["선도 매수", "콜 매수"],
    },
    {
      label: "의무",
      title: "먼저 내는 돈의 대가",
      subtitle: "1.2 · 콜옵션",
      diagram: compare("콜 한 단위", "행사할 때", "매수자", "행사 여부 결정", "매도자", "약속대로 이행"),
      takeaway: "**매수자**가 행사 여부를 정하면 매도자는 그 선택에 따라야 한다.",
      narration: "매수자는 처음에 권리의 값을 내고 매도자는 그 돈을 받는다.",
      mentions: ["매수자", "매도자"],
    },
    {
      label: "본전",
      title: "100에 살 권리에 8을 냈다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("구입비 8", "만기 순손익", "주가 108", "본전", "주가 120", "순이익 12"),
      takeaway: "**주가 108**에서는 구입비 8을 회수한다. 주가 120이면 20을 얻어 12가 남는다.",
      narration: "금액은 한 단위를 기준으로 했다. 거래비용과 이자, 세금은 뺐다.",
      mentions: ["주가 108", "주가 120"],
    },
    {
      label: "단위",
      title: "한 단위와 한 계약의 차이",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("계약 수량", "행사 가치", "한 주", "20", "100주", "2000"),
      takeaway: "한 주에서 20이 생기면 **100주** 계약의 행사 가치는 2000이다.",
      narration: "지수옵션에는 포인트를 돈으로 바꾸는 별도 승수가 있다.",
      mentions: ["행사 가치", "100주"],
    },
    {
      label: "기간",
      title: "주가가 90인 날의 선택권",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("행사가 100", "남은 시간", "만기 전", "120도 가능", "만기 주가 90", "행사 가치 0"),
      takeaway: "만기 전에는 주가가 오를 수 있지만 **만기 주가 90**이라면 더 기다릴 수 없다.",
      narration: "주가가 크게 오르면 처음에 8을 받은 매도자가 그보다 훨씬 큰 차액을 감당할 수도 있다.",
      mentions: ["만기 주가 90", "만기 전"],
    },
    {
      label: "콜과 풋",
      title: "같은 100에 사거나 팔 권리",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("주가 90", "행사가 100", "콜 매수", "사지 않는다", "풋 매수", "100에 판다"),
      takeaway: "**주가 90**이면 100에 살 권리는 쓰지 않아도 된다. 100에 팔 권리의 가치는 10이다.",
      narration: "만기에 행사할 수 있다고 두었다. 두 권리의 구입비는 아직 빼지 않았다.",
      mentions: ["주가 90"],
    },
    {
      label: "손익",
      title: "주가 120에서 나뉘는 손익",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("행사 가치 20", "프리미엄 8", "콜 매수자", "20−8=12", "콜 매도자", "8−20=−12"),
      takeaway: "**프리미엄 8**을 반영하면 매수자는 12를 벌고 매도자는 12를 잃는다.",
      narration: "주식이나 다른 계약에서 생기는 손익은 별도다.",
      mentions: ["프리미엄 8"],
    },
    {
      label: "선택",
      title: "강제로 사지 않아도 되는 이유",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("콜 매수자", "행사가 100", "주가 90", "포기하고 −8", "주가 120", "행사하고 +12"),
      takeaway: "**콜 매수자**는 행사하지 않을 수 있어 권리에 낸 8까지만 잃는다.",
      narration: "행사 뒤에 보유하는 주식이나 대출에서 생기는 손실까지 이 한도가 막아 주지는 않는다.",
      mentions: ["콜 매수자"],
    },
    {
      label: "시장",
      title: "한 계약의 순손익으로 바꾼다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("20−8=12", "적용할 단위", "미국 100주", "1200달러", "KRX 25만 원", "300만 원"),
      takeaway: "미국 100주 계약은 **1200달러**다. KOSPI 200 옵션은 점당 25만 원을 곱한 **300만 원**이다.",
      narration: "미국의 조정 계약은 단위가 다를 수 있다. 가정한 한국 지수옵션은 만기에 현금으로 결제한다.",
      mentions: ["미국 100주", "1200달러"],
    },
    {
      label: "반복",
      title: "작은 이익과 큰 손실을 더한다",
      subtitle: "1.2 · 콜옵션 (가정)",
      diagram: compare("콜 매도", "누적 손익", "8씩 10번", "이익 80", "한 번 −92", "합계 −12"),
      takeaway: "열 번의 **이익 80**을 한 번의 손실 92가 넘는다. 누적 손익은 −12다.",
      narration: "손익의 크기와 발생할 확률을 함께 따져야 한다.",
      mentions: ["누적 손익", "이익 80"],
    },
  ],
};
