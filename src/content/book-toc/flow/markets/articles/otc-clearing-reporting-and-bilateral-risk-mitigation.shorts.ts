// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "청산과 상계", "청산과 보고"], origin: { x: 222, y: 25 } },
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
  id: "fn-rep",
  tag: "청산과 보고",
  question: "청산 60건에 보고는 100건?",
  scenes: [
    {
      label: "대상",
      title: "은행이 계약을 100건 맺으면?",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: compare("장외 계약", "100건", "청산 의무", "60건", "비청산", "40건"),
      takeaway: "**장외 계약**을 상품과 거래 상대에 따라 분류한다. 이 사례에선 청산 의무가 있는 계약이 60건이다.",
      narration: "모든 파생상품이 거래소에서 거래되거나 중앙청산소를 거치지는 않는다.",
      mentions: ["장외 계약", "청산 의무"],
    },
    {
      label: "의무",
      title: "청산하지 않으면 무엇이 남을까?",
      subtitle: "2.1 · 청산과 보고",
      diagram: compare("계약 조건", "적용 기준", "의무청산", "청산소 이용", "비청산", "담보와 평가"),
      takeaway: "**비청산** 계약에도 담보와 분쟁 처리, 거래보고 의무가 적용될 수 있다.",
      narration: "장외계약에 어떤 의무가 적용되는지 보려면 세 가지를 나눠야 한다.",
      mentions: ["비청산"],
    },
    {
      label: "비율",
      title: "청산과 보고는 몇 건일까?",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: compare("전체 100건", "보고 대상 100건", "청산 60건", "60%", "비청산 40건", "40%"),
      takeaway: "**보고 대상 100건**은 처음 분류한 계약 수다. 실제로 보내는 보고 메시지 수와 다를 수 있다.",
      narration: "똑같은 계약 묶음에서 청산과 보고의 대상이 각각 몇 건인지 센다.",
      mentions: ["보고 대상 100건"],
    },
    {
      label: "기관",
      title: "거래 정보는 어디로 갈까?",
      subtitle: "2.1 · 청산과 보고",
      diagram: compare("계약 한 건", "두 기관", "청산소", "계약 상대", "거래정보저장소", "보고 자료 수집"),
      takeaway: "**거래정보저장소**에 보고해도 계약을 대신 이행할 책임이 저장소로 넘어가지는 않는다.",
      narration: "위험을 맡는 기관과 정보를 받는 기관을 구분한다.",
      mentions: ["거래정보저장소"],
    },
    {
      label: "예외",
      title: "수출기업이 환위험을 줄인다면?",
      subtitle: "2.1 · 청산과 보고",
      diagram: compare("수출기업", "환위험 관리", "위험회피 목적", "예외 요건 확인", "그룹 내부 거래", "통지 여부 확인"),
      takeaway: "**위험회피 목적**이 있어도 청산 기준과 보고 책임을 각각 살펴야 한다.",
      narration: "기업이 위험을 줄일 목적으로 맺은 거래라도 적용 규정을 따로 확인한다.",
      mentions: ["위험회피 목적"],
    },
    {
      label: "절차",
      title: "청산과 보고는 무엇이 다를까?",
      subtitle: "2.1 · 청산과 보고",
      diagram: compare("장외 거래", "의무 확인", "청산소 이용", "계약 상대 변경", "거래보고", "거래 내역 전달"),
      takeaway: "**거래보고**를 했어도 담보를 주고받거나 분쟁을 처리할 의무가 남을 수 있다.",
      narration: "계약 상대를 바꾸는 일과 정보를 보내는 일, 담보를 주고받는 일을 구분한다.",
      mentions: ["거래보고"],
    },
    {
      label: "기록",
      title: "어떤 자료를 대조할까?",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: compare("계약 100건", "식별자 확인", "청산 60건", "증거금 계정", "비청산 40건", "양쪽의 담보"),
      takeaway: "**계약 100건**을 빠짐없이 기록하고 보고 누락과 담보 불일치를 매일 찾는다.",
      narration: "법무와 운영, 위험관리 담당자가 같은 계약을 기준으로 기록을 대조한다.",
      mentions: ["계약 100건"],
    },
    {
      label: "기한",
      title: "EU에서 언제까지 보고할까?",
      subtitle: "2.1 · 청산과 보고",
      diagram: compare("보고 대상", "EMIR 적용", "체결과 변경", "다음 영업일까지", "계약 종료", "다음 영업일까지"),
      takeaway: "**계약 종료**도 보고해야 한다. 예외에 해당하는 계약과 보고 주체를 먼저 확인한다.",
      narration: "EU에서는 청산하지 않은 계약에도 위험을 줄일 절차와 보고 의무가 남을 수 있다.",
      mentions: ["계약 종료"],
    },
    {
      label: "관할",
      title: "미국에서도 60건일까?",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: compare("EU 기준", "60건", "미국 기준", "상품별 재분류", "최종사용자", "예외 확인"),
      takeaway: "**미국 기준**에서는 금리와 신용스왑의 종류, 거래 상대와 시행일을 다시 확인한다.",
      narration: "두 시장에서 의무를 정하는 원리는 비슷하지만 실제 적용 범위는 다르다.",
      mentions: ["미국 기준"],
    },
    {
      label: "위험",
      title: "어디에 어떤 위험이 남을까?",
      subtitle: "2.1 · 청산과 보고",
      diagram: compare("거래 정보", "저장소 보관", "지급 책임", "저장소 보증 없음", "청산소", "회원 부도 위험"),
      takeaway: "**청산소**에는 위험이 모인다. 회원의 부도와 유동성 부족, 손실 분담에 대비해야 한다.",
      narration: "청산소와 저장소가 각각 어떤 위험을 줄이는지, 어디에 새로 위험이 생기는지 살핀다.",
      mentions: ["청산소"],
    },
  ],
};
