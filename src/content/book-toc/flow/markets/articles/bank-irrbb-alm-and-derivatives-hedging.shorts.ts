// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "이자와 장부", "은행 이자"], origin: { x: 222, y: 25 } },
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
  id: "fn-alm",
  tag: "은행 이자",
  question: "예금금리가 오르면 얼마나 잃을까?",
  scenes: [
    {
      label: "예금",
      title: "예금금리만 오르면?",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: compare("고정 대출 100", "받는 이자 5", "예금 80·연 2%", "지급 1.6", "예금 80·연 3%", "지급 2.4"),
      takeaway: "**받는 이자 5**는 그대로인데 연간 지급액이 늘어 이자 차액은 0.8 줄어든다.",
      narration: "고정금리 대출과 금리가 바뀌는 예금을 함께 보유한 은행을 예로 든다.",
      mentions: ["받는 이자 5"],
    },
    {
      label: "기간",
      title: "두 수치가 같은 뜻일까?",
      subtitle: "3.1 · 은행 이자",
      diagram: compare("예금금리 상승", "비용 0.8 증가", "NII", "연 0.8 감소", "EVE", "전 기간 재평가"),
      takeaway: "**EVE**는 다음 해 이후에 오갈 돈까지 현재가치로 바꿔야 구할 수 있다.",
      narration: "같은 금리 충격도 전체 현금흐름의 현재가치와 다음 1년의 이자이익에 다르게 작용한다.",
      mentions: ["EVE"],
    },
    {
      label: "스왑",
      title: "예금 비용을 상쇄할 수 있을까?",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: compare("스왑 명목 80", "변동금리 수취", "예금 비용", "0.8 증가", "스왑 수취", "0.8 증가"),
      takeaway: "**스왑 수취** 금리와 예금금리가 같은 폭으로 오르고 지급 조건도 맞아야 비용 증가분을 상쇄한다.",
      narration: "은행이 받을 이자와 고객에게 지급할 이자의 차이를 계산한다.",
      mentions: ["스왑 수취"],
    },
    {
      label: "원인",
      title: "금리는 언제 바뀔까?",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: compare("대출금리", "5년 고정", "예금금리", "3개월마다 변경", "고객 선택", "상환과 해지"),
      takeaway: "**고객 선택**에 따라 대출과 예금의 실제 만기도 달라진다. 기준금리도 따로 비교한다.",
      narration: "대출과 예금의 만기만 비교해서는 은행의 금리 위험을 모두 알 수 없다.",
      mentions: ["고객 선택"],
    },
    {
      label: "위원회",
      title: "은행 전체에는 어떤 영향일까?",
      subtitle: "3.1 · 은행 이자",
      diagram: compare("ALCO", "자산과 부채", "대출과 예금", "만기 선택", "스왑", "위험 조정"),
      takeaway: "**ALCO**는 은행의 자본과 유동성 한도, 거래 비용을 함께 고려해 조달과 헤지 방법을 결정한다.",
      narration: "개별 거래의 수익과 은행 전체의 자산과 부채에 미치는 영향을 함께 본다.",
      mentions: ["자산과 부채", "ALCO"],
    },
    {
      label: "진단",
      title: "위험은 어디에서 생길까?",
      subtitle: "3.1 · 은행 이자",
      diagram: compare("금리 변경일", "갭 위험", "기준금리 차이", "베이시스 위험", "조기상환", "옵션 위험"),
      takeaway: "**옵션 위험**을 재려면 고객이 언제 상환하거나 해지할지도 가정해야 한다.",
      narration: "은행의 금리 위험을 재는 지표와 그 위험을 일으키는 요인을 구분한다.",
      mentions: ["옵션 위험"],
    },
    {
      label: "점검",
      title: "거래 뒤에 무엇을 볼까?",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: compare("변동금리 수취", "명목 80", "예상 상쇄액", "연 0.8", "예금 이탈", "규모 재검토"),
      takeaway: "**예상 상쇄액**이 실제 장부와 일치하는지 확인하고 예금과 스왑의 금액을 다시 맞춘다.",
      narration: "금리 위험을 측정하고 한도를 확인한 뒤 헤지 거래의 결과를 점검한다.",
      mentions: ["예상 상쇄액"],
    },
    {
      label: "감독",
      title: "어느 충격의 감소액을 볼까?",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: compare("금리 충격", "여섯 가지", "최대 EVE 감소", "기준과 비교", "기본자본 100", "15%는 15"),
      takeaway: "**기본자본 100**을 가정한 예다. 여섯 충격에서 EVE가 가장 많이 줄어든 경우를 본다.",
      narration: "사례에서 본 이자이익 감소를 은행계정 금리 위험의 감독 기준에 비춰 본다.",
      mentions: ["기본자본 100"],
    },
    {
      label: "주체",
      title: "누구의 자산을 보는가?",
      subtitle: "3.1 · 은행 이자",
      diagram: compare("금리 상품", "관리 대상", "고객 재무설계", "고객의 목표", "은행 ALM", "은행의 자산·부채"),
      takeaway: "**은행 ALM**에서 헤지를 승인해도 고객에게 적합한 상품인지는 따로 판단해야 한다.",
      narration: "같은 금융상품도 고객의 재산을 관리할 때와 은행 장부를 살필 때 따질 내용이 다르다.",
      mentions: ["은행 ALM"],
    },
    {
      label: "과잉 헤지",
      title: "예금이 60으로 줄어들면?",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: compare("스왑 명목 80", "금리 1%p 상승", "예금 비용", "0.6 증가", "스왑 수취", "0.8 증가"),
      takeaway: "**예금 비용**이 늘어난 금액보다 0.2를 더 받는다. 금리가 내리면 이 차이는 손실로 바뀐다.",
      narration: "단순한 상쇄 계산에서 빠진 예금 이탈과 대출 조기상환 등의 영향을 확인한다.",
      mentions: ["예금 비용"],
    },
  ],
};
