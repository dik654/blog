// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "보유와 정산", "보유 비용"], origin: { x: 222, y: 25 } },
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
  id: "fn-carry",
  tag: "보유 비용",
  question: "선물 108은 왜 비쌀까?",
  scenes: [
    {
      label: "비용",
      title: "현물 100에 무엇을 더할까?",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("현물 100", "선물 108", "이자 5", "비용 증가", "배당 2", "비용 감소"),
      takeaway: "현물 100에 이자 5를 더하고 배당 2를 빼면 **103**이 든다.",
      narration: "선물 108을 보고 1년 뒤에 지수가 8% 오른다는 전망부터 떠올리면 이 차이를 놓친다.",
      mentions: ["현물 100", "선물 108"],
    },
    {
      label: "시점",
      title: "오늘 주식 묶음을 마련한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("주식 매수", "돈이 오갈 때", "오늘 100", "차입해 지급", "1년 뒤 105", "원리금 상환"),
      takeaway: "오늘 100을 빌리면 **1년 뒤 105**를 갚는다. 그사이 배당 2를 받는다.",
      narration: "선물 매수자는 처음에 주식 대금을 전부 치르지 않아도 증거금과 일일정산에 쓸 돈이 필요하다.",
      mentions: ["1년 뒤 105", "오늘 100"],
    },
    {
      label: "차액",
      title: "108에 팔기로 하고 배당을 받는다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("매도 108", "원리금 105", "매도 대금", "3 남음", "배당 2 추가", "총 5 남음"),
      takeaway: "매도 대금에서 원리금 105를 갚고 배당 2를 더하면 **5**가 남는다.",
      narration: "연 5% 단리로 자금을 빌리며 배당은 확정됐다. 세금과 비용, 계약 불이행 위험은 없다고 두자.",
      mentions: ["원리금 105", "매도 대금"],
    },
    {
      label: "만기",
      title: "만기 주가를 두 가지로 바꾼다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("현물과 선물", "손익 합계", "만기에 80", "차액 5", "만기에 130", "차액 5"),
      takeaway: "매도 가격을 108로 정했으니 만기에 80이든 130이든 두 거래를 합치면 **차액 5**가 남는다.",
      narration: "선물만 들고 있었다면 그 손익은 만기 가격에 따라 달라진다.",
      mentions: ["만기에 80", "차액 5"],
    },
    {
      label: "주문",
      title: "같은 결과를 얻는 비용이 다르다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("같은 만기 지급", "복제비용 103", "현물 매수", "오를 압력", "선물 매도", "내릴 압력"),
      takeaway: "선물이 비쌀 때 현물 매수와 선물 매도가 늘면 두 가격의 **차이가 줄어든다**.",
      narration: "약속이 이행되고 실제로 거래할 수 있어야 한다. 돈을 빌리고 빌려줄 때 조건도 비슷해야 한다.",
      mentions: ["현물 매수", "선물 매도"],
    },
    {
      label: "기준",
      title: "같은 108에서 두 값을 빼 본다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("선물 108", "무엇을 뺄까?", "현물 100", "베이시스 8", "공정가치 103", "초과분 5"),
      takeaway: "여기서 **베이시스 8**은 선물에서 현물을 뺀 값이다. 공정가치와의 차이는 5다.",
      narration: "주식 보유에 든 순비용 3이 두 기준의 차이다. 베이시스의 부호는 정의에 따라 바뀐다.",
      mentions: ["베이시스 8"],
    },
    {
      label: "결제",
      title: "남은 보유 기간이 짧아진다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("만기 결제", "인도 조건", "같은 자산", "차이 0에 접근", "품질이 다름", "가격 조정 필요"),
      takeaway: "만기에 **같은 자산**을 주고받고 정상적으로 결제하면 두 가격은 가까워진다.",
      narration: "인도 장소와 시점도 맞아야 한다. 만기 전에는 거래비용 때문에 호가가 벌어져도 주문이 나오지 않을 수 있다.",
      mentions: ["같은 자산"],
    },
    {
      label: "공식",
      title: "CME 식에 360일을 넣는다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("공정가치 103", "호가와 비교", "호가 108", "5 높음", "호가 99", "4 낮음"),
      takeaway: "1년을 360일로 세면 **공정가치 103**은 100에 이자 5를 더하고 배당 2를 뺀 값이다.",
      narration: "호가 99에서 반대 거래가 가능한지는 현물을 빌려 팔 수 있는지, 배당을 얼마 돌려줘야 하는지에 달려 있다.",
      mentions: ["공정가치 103", "호가 99"],
    },
    {
      label: "전망",
      title: "MIT 강의에서 두 질문을 나눈다",
      subtitle: "2.1 · 보유 비용",
      diagram: compare("선물 계약", "비교할 대상", "가격 결정", "같은 지급 비용", "시장 전망", "미래 가격 분포"),
      takeaway: "**가격 결정**에는 지급이 같은 거래를 비교하고, 전망에는 미래 가격 분포를 추정한다.",
      narration: "선도와 선물의 정의를 살펴본 뒤 무차익 가격과 헤지, 옵션으로 이어진다.",
      mentions: ["미래 가격 분포", "가격 결정"],
    },
    {
      label: "한계",
      title: "겉으로 보이는 차액에서 비용을 뺀다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: compare("차액 5", "실제 거래 조건", "차입금리 상승", "이자 증가", "일일정산", "중간 자금 필요"),
      takeaway: "돈을 빌리는 조건과 **일일정산**에 필요한 돈까지 따져야 차액 5가 남을지 알 수 있다.",
      narration: "원자재라면 창고, 운송, 보험, 재고를 당장 쓸 수 있는 이점도 고려한다.",
      mentions: ["차액 5", "일일정산"],
    },
  ],
};
