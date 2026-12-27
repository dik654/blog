// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "지급과 헤지", "판매 점검"], origin: { x: 66, y: 173 } },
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
  id: "fn-sale",
  tag: "판매 점검",
  question: "얼마까지 팔아야 할까?",
  scenes: [
    {
      label: "권유",
      title: "기업은 무엇을 걱정할까?",
      subtitle: "3.4 · 판매 점검 (가정)",
      diagram: compare("수출기업", "월 1억 달러", "환율 하락", "원화 매출 감소", "환율 상승", "매도 의무 확대"),
      takeaway: "**월 1억 달러**를 받는 기업이 환율 하락에 대비하려다 환율 상승 때 더 팔아야 하는 계약을 제안받았다.",
      narration: "수출기업이 달러를 받을 때 환율이 떨어질까 걱정한다. 은행이 제안한 계약은 어떤 위험을 덜고 또 어떤 위험을 만들까?",
      mentions: ["월 1억 달러", "환율 하락"],
    },
    {
      label: "절차",
      title: "서명 전에 무엇을 볼까?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("고객 정보", "목적과 여력", "위험과 비용", "대안 비교", "고객의 말", "이해 여부 확인"),
      takeaway: "고객 정보로 목적과 여력을 살핀다. **위험과 비용**을 대안과 비교해 설명하고 고객이 이해했는지 확인한다.",
      narration: "고객 정보와 계약 조건을 확인한 뒤 어떤 내용을 설명하고 기록해야 할까?",
      mentions: ["목적과 여력", "위험과 비용"],
    },
    {
      label: "초과",
      title: "얼마가 모자랄까?",
      subtitle: "3.4 · 판매 점검 (가정)",
      diagram: compare("월 1억 달러", "매도 2억 달러", "부족분", "1억 달러", "달러당 200원", "차액 200억 원"),
      takeaway: "**부족분** 1억 달러를 달러당 200원 비싸게 사서 넘기면 이 부분의 단순 차액은 200억 원이다.",
      narration: "환율 상승 때 매도 의무가 늘어난다는 가정이다. 관측일과 배수, 상한, 중도 종료가격에 따라 달라진다.",
      mentions: ["달러당 200원", "1억 달러"],
    },
    {
      label: "분류",
      title: "먼저 계약을 권했을까?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("일반금융소비자", "권유 여부", "권유 있음", "적합성", "권유 없음", "적정성 검토"),
      takeaway: "**일반금융소비자**에게 권할 때는 적합성을 따진다. 권유 없이 계약할 때도 일부 상품은 적정성을 살핀다.",
      narration: "한국 법령이 정한 대상 상품이라면 적정하지 않다고 판단할 때 그 사실을 알리고 고객에게 확인받는다.",
      mentions: ["일반금융소비자", "적합성"],
    },
    {
      label: "여력",
      title: "계약 금액이 같다면?",
      subtitle: "3.4 · 판매 점검 (가정)",
      diagram: compare("의무 2억 달러", "월 수출대금", "10억 달러", "확정 수출", "1억 달러", "취소 가능"),
      takeaway: "**10억 달러**를 확실히 받는 기업과 1억 달러 주문이 취소될 수 있는 기업의 부담은 다르다.",
      narration: "원하는 수익이 크다고 손실을 감당할 여력까지 크다는 뜻은 아니다. 기존 헤지와 계약의 방향도 살핀다.",
      mentions: ["10억 달러", "1억 달러"],
    },
    {
      label: "설명",
      title: "무슨 기록을 남길까?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("위험 설명", "이해 여부", "손실 조건", "금액과 대안", "상담 기록", "질문과 답변"),
      takeaway: "**손실 조건**과 규모, 비용과 대안을 설명하고 어떤 문답을 거쳤는지 기록한다.",
      narration: "계약을 권하는 사람은 고객이 손실을 볼 조건을 어떻게 설명했고 고객은 이를 어떻게 이해했을까?",
      mentions: ["손실 조건"],
    },
    {
      label: "재검토",
      title: "주문이 취소된다면?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("매출 예상", "입금일 확인", "취소 가능성", "노출 재계산", "노출 감소", "계약 재검토"),
      takeaway: "**노출 감소**로 기존 매도 의무가 과해질 수 있다. 설명과 승인, 주문 기록을 남기고 계약 규모를 다시 본다.",
      narration: "고객이 왜 2억 달러를 팔아야 할지 설명하지 못하면 다시 설명하거나 권유를 멈춘다.",
      mentions: ["노출 감소"],
    },
    {
      label: "제도",
      title: "법에서 확인할 것은?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("한국 법령", "2026년 1월", "제17조", "적합성 원칙", "제19조", "설명의무"),
      takeaway: "**제17조**는 부적합한 계약 권유를 막는다. 제19조는 중요한 내용을 이해할 수 있게 설명하도록 한다.",
      narration: "대상 고객과 상품, 판매 경로, 시행령과 거래 당시의 개정 내용을 확인해야 한다.",
      mentions: ["제17조", "제19조"],
    },
    {
      label: "교육",
      title: "무슨 과목을 함께 배울까?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("자문인력 과정", "교육 내용", "상품 지식", "장내와 장외", "권유 실무", "윤리와 분쟁"),
      takeaway: "**권유 실무**와 직무윤리, 법규와 분쟁조정도 함께 배운다. 자격이 개별 계약의 적합성을 보증하지는 않는다.",
      narration: "파생상품을 설명하는 실무자가 어떤 교육을 받는지 금융투자교육원의 과정표에서 살펴본다.",
      mentions: ["권유 실무"],
    },
    {
      label: "판단",
      title: "거래 결과만 보면 될까?",
      subtitle: "3.4 · 판매 점검",
      diagram: compare("상담 당시", "기록 검토", "수익 발생", "설명 확인", "손실 발생", "위반 여부 검토"),
      takeaway: "수익이 나도 숨긴 위험이 있을 수 있다. **손실 발생**만으로 판매자의 위반을 단정할 수도 없다.",
      narration: "수익이나 손실을 나중에 알게 됐더라도 당시 상담 내용은 그때의 자료로 따져야 한다.",
      mentions: ["손실 발생"],
    },
  ],
};
