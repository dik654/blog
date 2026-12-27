// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "상품별 청구권", "ETF와 ETN"], origin: { x: 222, y: 99 } },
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
  id: "fn-fund",
  tag: "ETF와 ETN",
  question: "같은 지수면 같은 권리일까?",
  scenes: [
    {
      label: "주인",
      title: "같은 지수를 따라가는 두 상품",
      subtitle: "4.2 · ETF와 ETN",
      diagram: compare("같은 지수", "내 권리", "ETF", "펀드 지분", "ETN", "돈 받을 권리"),
      takeaway: "따라가는 지수가 같아도 한쪽은 **펀드 지분**을, 다른 쪽은 발행자에게 돈 받을 권리를 갖는다.",
      narration: "발행자가 문을 닫았을 때 누구에게 무엇을 청구할 수 있을지부터 생각해 보자.",
      mentions: ["돈 받을 권리", "펀드 지분"],
    },
    {
      label: "계약",
      title: "투자자가 낸 돈은 어디로 갈까?",
      subtitle: "4.2 · ETF와 ETN",
      diagram: compare("투자자의 돈", "계약 내용", "공동 투자", "자산을 나눠 가짐", "지급 약속", "회사가 갚음"),
      takeaway: "공동 투자라면 재산 중 내 몫이 생긴다. **지급 약속**이라면 회사가 돈을 갚을 의무를 진다.",
      narration: "이 권리를 얼마에 되팔 수 있을지는 시장에서 정해진다.",
      mentions: ["공동 투자", "지급 약속"],
    },
    {
      label: "수익률",
      title: "순자산 1만 원보다 비싸게 샀다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("1만100원 매수", "1만1000원 매도", "자산 가치", "10% 상승", "900원 이익", "약 8.91%"),
      takeaway: "자산 가치는 10% 올랐다. 1만100원에 산 한 좌로 번 900원은 투자액의 **약 8.91%**다.",
      narration: "세금과 분배금을 뺀 가정이다. 처음에 자산 가치보다 100원을 더 냈다.",
      mentions: ["약 8.91%", "자산 가치"],
    },
    {
      label: "가격",
      title: "한 좌에서 가격이 두 개 나오는 이유",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("ETF 한 좌", "가격의 근거", "펀드 장부", "순자산 1만 원", "매매 주문", "체결 1만100원"),
      takeaway: "펀드 장부에서 구한 **순자산 1만 원**과 매매 주문이 만나 정해진 체결가는 100원 차이다.",
      narration: "큰 거래자가 새 지분을 받아 시장에 팔면 두 가격이 가까워질 수 있다.",
      mentions: ["순자산 1만 원", "펀드 장부"],
    },
    {
      label: "보유",
      title: "100개 회사 주식을 누가 관리할까?",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("100개 회사", "관리할 대상", "직접 보유", "종목별 주식", "펀드 투자", "내 지분"),
      takeaway: "여러 사람의 돈을 모으면 100개 회사의 주식을 담고도 시장에서 **내 지분**만 팔 수 있다.",
      narration: "펀드 투자에서는 투자자가 모든 종목을 직접 관리할 필요가 없다.",
      mentions: ["100개 회사", "펀드 투자"],
    },
    {
      label: "구분",
      title: "가격 차이와 성과 차이를 나눈다",
      subtitle: "4.2 · ETF와 ETN",
      diagram: compare("ETF", "두 비교 기준", "체결가와 NAV", "괴리", "펀드와 지수 수익", "추적 차이"),
      takeaway: "ETF 체결가와 좌당 NAV를 비교하면 **괴리**가, 지수와 펀드의 성과를 비교하면 **추적 차이**가 보인다.",
      narration: "NAV는 자산에서 부채를 뺀 순자산가치다. ETN은 발행자가 갚을 채무다.",
      mentions: ["추적 차이", "ETF"],
    },
    {
      label: "거래비용",
      title: "가격 차이 100원이 남을까?",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("100원 차이", "AP의 손익", "비용 60원", "40원 이익", "비용 130원", "30원 손실"),
      takeaway: "AP가 거래를 마칠 수 있어도 **비용 60원**이면 40원이 남고 **비용 130원**이면 30원을 잃는다.",
      narration: "미국식 설정 사례다. 기초시장이 쉬면 AP가 자산을 사지 못할 수도 있다.",
      mentions: ["비용 130원", "비용 60원"],
    },
    {
      label: "지분",
      title: "미국 ETF 안내에 금액을 넣는다",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("순자산 1억 원", "1만 좌로 나눔", "한 좌의 몫", "1만 원", "시장 체결가", "1만100원"),
      takeaway: "순자산 1억 원 중 **한 좌의 몫**은 1만 원이다. 1만100원에 샀다고 그 몫이 더 커지지 않는다.",
      narration: "SEC가 설명한 미국 투자회사법상 해당 ETF를 예로 든다. 다른 상장상품은 법적 구조를 따로 살핀다.",
      mentions: ["순자산 1억 원", "한 좌의 몫"],
    },
    {
      label: "하루 목표",
      title: "지수가 제자리로 돌아올 때",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("지수 100 출발", "하루 2배 목표", "첫날 110", "상품 120", "다음 날 100", "상품 98.18"),
      takeaway: "첫날 상품 가치가 120으로 오르면 **하루 2배 목표**도 그만큼 커진 재산을 기준으로 다시 맞춘다.",
      narration: "둘째 날 지수가 100으로 돌아가도 상품 가치는 98.18에 그친다. 비용과 추적 오차는 뺐다.",
      mentions: ["하루 2배 목표"],
    },
    {
      label: "매도",
      title: "지수가 그대로일 때 바로 팔면",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: compare("1만100원 매수", "곧바로 매도", "상대방 매수 호가", "1만 원", "내 매매 손익", "100원 손실"),
      takeaway: "1만100원에 사서 1만 원에 바로 팔면 지수가 그대로여도 **100원 손실**이다.",
      narration: "펀드 보수와 세금, 환율, 분배금을 어떻게 재투자하는지도 수익에 영향을 준다.",
      mentions: ["100원 손실", "1만 원"],
    },
  ],
};
