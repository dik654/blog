// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "주문과 예치금", "고객 자금"], origin: { x: 66, y: 173 } },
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
  id: "fn-fcm",
  tag: "고객 자금",
  question: "맡긴 100은 어디로 갈까?",
  scenes: [
    {
      label: "계약",
      title: "스왑은 누가 감독할까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("기업의 거래", "기준자산 확인", "금리스왑", "CFTC", "단일 회사 신용", "SEC"),
      takeaway: "**금리스왑**과 특정 회사의 증권에 기초한 신용스왑은 관할 기관이 다르다.",
      narration: "미국의 파생상품 감독기관을 찾으려면 계약이 어떤 자산을 기준으로 하는지부터 살핀다.",
      mentions: ["금리스왑"],
    },
    {
      label: "역할",
      title: "누가 무엇을 확인할까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("상품 관할", "계약 분류", "딜러", "거래 자격", "중개회사", "고객자금 구분"),
      takeaway: "**딜러**의 영업행위와 선물중개회사의 자금 보관에 적용되는 규칙을 구분한다.",
      narration: "하나의 거래라도 상품 관할과 딜러의 의무, 고객자금 보관 규칙을 각각 확인해야 한다.",
      mentions: ["상품 관할", "중개회사"],
    },
    {
      label: "보관",
      title: "증거금 외의 돈은 누구 몫일까?",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: compare("고객 입금", "100", "필요 증거금", "20", "남은 돈", "80"),
      takeaway: "**남은 돈**도 고객자금이다. 선물중개회사가 자체 운영자금으로 쓸 수 없다.",
      narration: "작은 선물 계좌를 예로 들어 분리 보관의 의미를 살핀다.",
      mentions: ["남은 돈"],
    },
    {
      label: "관할",
      title: "어떤 기록을 요청할까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("계약 분류", "상대방 확인", "장내 선물", "분리 자금 공시", "일반 스왑", "거래 자격"),
      takeaway: "**일반 스왑**의 거래 자격과 선물 계좌의 보관 기록은 서로 다른 절차로 확인한다.",
      narration: "상품마다 어디에 문의하고 어떤 기록을 요청해야 할지 알아본다.",
      mentions: ["일반 스왑", "거래 자격"],
    },
    {
      label: "법인",
      title: "앱이 같으면 법인도 같을까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("금융그룹", "같은 앱", "선물 계좌", "선물중개회사", "금리스왑", "스왑딜러"),
      takeaway: "**같은 앱**에서 거래해도 계약 법인이 다르면 파산 절차가 달라질 수 있다.",
      narration: "계약서에 적힌 법인의 이름과 그 법인이 어떤 자격으로 등록했는지 확인한다.",
      mentions: ["같은 앱"],
    },
    {
      label: "보호",
      title: "등록이 손실을 막아 줄까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("담당 기관", "등록 확인", "판매 과정", "설명 의무", "선물 계좌", "분리 보관"),
      takeaway: "**분리 보관**은 고객의 재산을 회사 자산과 구분한다. 투자 손실은 여전히 고객 몫이다.",
      narration: "상품과 판매 과정, 자산 보관에 적용되는 제도를 구분한다.",
      mentions: ["판매 과정", "분리 보관"],
    },
    {
      label: "추적",
      title: "선물 계좌에는 얼마가 남을까?",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: compare("선물 계좌", "입금 100", "증거금", "20", "여유 자금", "80"),
      takeaway: "**선물 계좌**에서는 증거금과 거래 손익을 추적하고 두 스왑의 확인서는 따로 대조한다.",
      narration: "계약을 분류하면 확인할 문서와 보관 계정, 분쟁 절차가 달라진다.",
      mentions: ["선물 계좌", "증거금"],
    },
    {
      label: "근거",
      title: "안내와 규칙은 어떻게 다를까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("SEC 안내", "관할 분류", "딜러 규칙", "위험과 공시", "일일 평가가격", "청산 여부 확인"),
      takeaway: "**딜러 규칙**을 확인해야 일일 평가가격을 누구에게 언제 제공하는지 알 수 있다.",
      narration: "일반 스왑과 증권기반스왑에는 서로 다른 규칙이 적용된다.",
      mentions: ["일일 평가가격", "딜러 규칙"],
    },
    {
      label: "분리",
      title: "선물중개회사가 파산하면?",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: compare("고객자금", "100", "분리 계정", "상계 제한", "자금 부족", "전액 반환 불확실"),
      takeaway: "**분리 계정**에 고객자금을 기록해도 파산 때 부족분이 있으면 전액이 즉시 돌아오지 않을 수 있다.",
      narration: "판매할 때 어떤 설명을 들었는지와 별도로 자금 보관 규칙의 범위를 확인한다.",
      mentions: ["분리 계정", "고객자금"],
    },
    {
      label: "손실",
      title: "분리 보관으로 무엇을 막을까?",
      subtitle: "1.4 · 고객 자금",
      diagram: compare("고객 현금", "분리 보관", "회사 자금 전용", "위험 감소", "시장 손실", "고객 부담"),
      takeaway: "**시장 손실**은 감독기관 등록과 분리 보관으로 없앨 수 없다.",
      narration: "등록과 분리 보관, 정보 공시가 줄이는 위험은 서로 다르다.",
      mentions: ["분리 보관", "시장 손실"],
    },
  ],
};
