// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "부도와 손실", "담보 차감"], origin: { x: 222, y: 99 } },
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
  id: "fn-otc",
  tag: "담보 차감",
  question: "총액 16이 왜 2가 될까?",
  scenes: [
    {
      label: "합계",
      title: "네 건을 합쳐도 될까?",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: compare("A의 장부", "백만 달러 단위", "받을 돈 9", "+5와 +4", "줄 돈 7", "−2와 −5"),
      takeaway: "받을 돈 9와 줄 돈 7을 상계할 수 있으면 **A의 장부**에 남는 순수취액은 2다.",
      narration: "장외거래에서는 같은 상대와 맺은 계약이 여러 개일 때 서로 주고받을 금액을 먼저 살핀다.",
      mentions: ["받을 돈 9", "A의 장부"],
    },
    {
      label: "문서",
      title: "무엇을 어디에 적을까?",
      subtitle: "5.2 · 담보 차감",
      diagram: compare("기본계약", "공통 의무", "확인서", "금리와 만기", "담보부속서", "이체 조건"),
      takeaway: "**기본계약**은 종료와 상계 등 공통 규칙을 담는다. 거래별 조건과 담보 조건은 따로 확인한다.",
      narration: "모든 거래에 공통으로 적용할 규칙과 개별 금리나 만기를 적은 문서는 다르다.",
      mentions: ["기본계약"],
    },
    {
      label: "담보",
      title: "상계한 뒤 얼마가 남을까?",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: compare("순노출 2", "백만 달러 단위", "현금담보 1.5", "바로 사용 가능", "차감 뒤", "잔여노출 0.5"),
      takeaway: "순노출 2에서 **현금담보 1.5**를 빼면 0.5다. 상계를 집행하고 담보를 바로 쓸 수 있다는 전제다.",
      narration: "금액 단위는 백만 달러다. 부도 직전 네 거래를 한꺼번에 정산할 수 있다고 가정한다.",
      mentions: ["현금담보 1.5", "순노출 2"],
    },
    {
      label: "종료",
      title: "거래를 바로 끝낼까?",
      subtitle: "5.2 · 담보 차감",
      diagram: compare("의무 위반", "통지 확인", "유예와 정지", "종료 가능일", "종료가치", "같은 통화로 환산"),
      takeaway: "**의무 위반** 때는 통지와 유예기간, 규제상 정지를 확인한다. 종료가치를 같은 통화로 바꾼 뒤 상계한다.",
      narration: "계약을 실제로 이행하려면 어느 시점에 무엇을 확인해야 할까?",
      mentions: ["의무 위반", "종료가치"],
    },
    {
      label: "시점",
      title: "내일도 노출이 같을까?",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: compare("현재 순가치 0", "뒤이은 변화", "이미 난 손익", "변동증거금", "정리 중 변화", "개시증거금"),
      takeaway: "**현재 순가치 0**이 내일까지 이어진다는 보장은 없다. 개시증거금은 정리 중 변화에 대비한 담보다.",
      narration: "담보를 주고받은 뒤에도 금리나 환율이 달라질 수 있다.",
      mentions: ["현재 순가치 0", "정리 중 변화"],
    },
    {
      label: "조정",
      title: "무엇을 어디에서 뺄까?",
      subtitle: "5.2 · 담보 차감",
      diagram: compare("상계 뒤 노출", "CSA와 CVA", "CSA 담보", "노출에서 차감", "CVA", "가치에서 차감"),
      takeaway: "**CSA 담보**를 노출에서 뺀다. 상대가 부도날 위험은 CVA를 통해 파생상품의 가치에 반영한다.",
      narration: "계약에 따라 지급액을 합치고 담보로 노출을 줄인 뒤 남은 신용위험을 가격에 반영한다.",
      mentions: ["CSA 담보", "CVA"],
    },
    {
      label: "근사",
      title: "예상손실은 얼마일까?",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: compare("미래 노출 10", "할인 전", "부도확률 2%", "10×0.02", "손실률 60%", "결과 0.12"),
      takeaway: "미래 노출 10에 부도확률 2%와 손실률 60%를 곱하면 **할인 전** 예상손실은 0.12다.",
      narration: "실제 CVA에는 여러 미래 시점, 담보와 상계, 상대가 약해질 때 노출이 커지는 상황도 넣는다.",
      mentions: ["미래 노출 10", "부도확률 2%"],
    },
    {
      label: "법률",
      title: "상계를 못 한다면?",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: compare("ISDA 기본계약", "집행 가능성", "상계 가능", "순액 2 수취", "상계 불가", "7 먼저 지급"),
      takeaway: "**상계 불가**라면 A가 7을 먼저 내고 받을 9는 파산 절차에서 기다릴 수 있다.",
      narration: "평소에 결제할 돈을 합치는 일과 부도로 거래를 끝내면서 상계하는 일은 언제 다를까?",
      mentions: ["상계 불가"],
    },
    {
      label: "신용",
      title: "부도 전에도 가치가 변할까?",
      subtitle: "5.2 · 담보 차감",
      diagram: compare("바젤 기준", "CVA 위험", "신용스프레드", "부도위험 변화", "금리와 환율", "노출 변화"),
      takeaway: "**CVA 위험**은 신용스프레드와 금리, 환율 등 노출을 움직이는 시장 가격의 변화에서도 생긴다.",
      narration: "상대가 부도나지 않아도 신용이 나빠지면 계약 가치가 달라질 수 있다.",
      mentions: ["CVA 위험", "신용스프레드"],
    },
    {
      label: "검토",
      title: "문서만 갖추면 충분할까?",
      subtitle: "5.2 · 담보 차감",
      diagram: compare("실제 위험", "상계집합별 확인", "법률 의견", "관할과 갱신일", "담보 이체", "결제 실패 여부"),
      takeaway: "**법률 의견**이 어느 관할에 언제 작성됐는지 확인한다. 담보 이체가 늦거나 통지를 놓치면 위험이 커진다.",
      narration: "담보를 제때 받지 못하거나 거래를 잘못 기록하면 어떤 문제가 생길까?",
      mentions: ["법률 의견", "담보 이체"],
    },
  ],
};
