// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "이자와 장부", "헤지 지정"], origin: { x: 222, y: 99 } },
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
  id: "fn-acc",
  tag: "헤지 지정",
  question: "차입금 중 얼마를 헤지할까?",
  scenes: [
    {
      label: "차입",
      title: "금리가 오르면 더 낼 돈은?",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: compare("변동금리 차입", "100억 원", "금리 3%→4%", "비용 1억 원 증가", "스왑 80억 원", "8천만 원 상쇄"),
      takeaway: "**스왑 80억 원**에서 받는 변동 이자가 늘어 회사의 연간 순부담은 약 2천만 원 증가한다.",
      narration: "차입 이자와 스왑 수입이 서로 상쇄되더라도 재무제표에 손익을 표시하는 방식은 다를 수 있다.",
      mentions: ["스왑 80억 원"],
    },
    {
      label: "지정",
      title: "두 계약을 어떻게 연결할까?",
      subtitle: "3.2 · 헤지 지정",
      diagram: compare("차입 이자", "기준금리 위험", "헤지대상", "변동 이자 일부", "헤지수단", "금리스왑"),
      takeaway: "**헤지대상**과 수단의 수량, 위험관리 목적과 평가 방법을 함께 문서화한다.",
      narration: "차입 계약과 스왑 계약을 헤지회계로 연결하려면 대상과 수단을 정해야 한다.",
      mentions: ["헤지대상"],
    },
    {
      label: "비중",
      title: "어떤 두 금액을 비교할까?",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: compare("차입 100억 원", "그중 80% 지정", "헤지대상", "차입 80억 원분", "헤지수단", "스왑 80억 원"),
      takeaway: "차입금의 80%에 해당하는 위험을 줄인다. **헤지대상**과 수단으로 지정한 수량은 일대일이다.",
      narration: "금리 상승으로 바뀌는 이자와 전체 차입금 중 헤지하는 비중을 계산한다.",
      mentions: ["헤지대상"],
    },
    {
      label: "기록",
      title: "보고일에는 무엇을 볼까?",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: compare("향후 1년", "금리 위험 축소", "회계 문서", "대상과 수단", "효과 평가", "상쇄 차이"),
      takeaway: "**효과 평가**에서는 두 계약의 경제적 관계와 신용위험의 영향, 지정 수량의 비율을 살핀다.",
      narration: "회사가 실제로 관리하는 위험과 계약 수량이 회계 문서에 어떻게 반영되는지 확인한다.",
      mentions: ["회계 문서", "효과 평가"],
    },
    {
      label: "조기상환",
      title: "차입 잔액이 절반이 되면?",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: compare("남은 차입", "50억 원", "기존 스왑", "잔액의 160%", "목표 비중 80%", "40억 원"),
      takeaway: "**기존 스왑**의 금액이 더 크다. 상환한 부분의 중단과 남은 관계의 재조정 요건을 따로 본다.",
      narration: "차입금이 줄어도 스왑은 그대로라면 처음 정한 80%를 초과할 수 있다.",
      mentions: ["기존 스왑"],
    },
    {
      label: "조건",
      title: "비율을 바꾸면 모두 재조정일까?",
      subtitle: "3.2 · 헤지 지정",
      diagram: compare("위험관리 목적", "유지 여부", "헤지비율", "요건 미충족", "재조정", "요건 다시 충족"),
      takeaway: "**재조정**은 목적이 유지될 때 효과 요건에 맞도록 기존 관계의 지정 수량을 조정하는 절차다.",
      narration: "헤지회계를 시작할 때와 유지하거나 바꿀 때 필요한 판단을 나눈다.",
      mentions: ["재조정"],
    },
    {
      label: "대조",
      title: "지정만 바꾸면 수입도 줄까?",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: compare("스왑 80억 원", "계약은 그대로", "지정 40억 원", "관계 안", "남은 40억 원", "관계 밖"),
      takeaway: "**스왑 80억 원**을 그대로 두면 일부만 지정해도 계약 전체에서 현금이 오간다.",
      narration: "처음에 기록한 수량과 조기상환 뒤 남은 금액을 대조한다.",
      mentions: ["스왑 80억 원"],
    },
    {
      label: "공식 지정",
      title: "사후에 지정해도 될까?",
      subtitle: "3.2 · 헤지 지정",
      diagram: compare("헤지 시작", "공식 지정", "문서화", "대상과 위험", "평가 방법", "시작일에 기록"),
      takeaway: "**헤지 시작** 시점에 문서를 갖춘다. 거래 결과가 나온 뒤 소급해 지정할 수 없다.",
      narration: "거래 결과를 본 뒤 처음부터 지정한 것처럼 처리할 수 없는 이유를 살핀다.",
      mentions: ["헤지 시작"],
    },
    {
      label: "변경",
      title: "목적이 바뀌면 어떻게 할까?",
      subtitle: "3.2 · 헤지 지정",
      diagram: compare("기존 관계", "목적 확인", "목적 유지", "효과 요건 점검", "목적 변경", "기존 관계 중단"),
      takeaway: "**목적 변경**으로 기존 관계를 중단할 때는 누적액의 후속 처리와 새 지정을 구분한다.",
      narration: "위험관리 목적이 그대로여도 왜 지정 수량을 바꾸는지가 중요하다.",
      mentions: ["기존 관계", "목적 변경"],
    },
    {
      label: "한계",
      title: "회계 처리로 무엇이 남을까?",
      subtitle: "3.2 · 헤지 지정",
      diagram: compare("헤지회계", "손익 표시", "현금 부담", "담보 납부", "거래 상대", "부도 위험"),
      takeaway: "**헤지회계**를 적용해도 기준금리 차이와 조기상환에 따른 현금흐름 위험은 남는다.",
      narration: "재무제표에 손익을 표시하는 시점과 실제로 현금이 오가는 시점을 구분한다.",
      mentions: ["헤지회계"],
    },
  ],
};
