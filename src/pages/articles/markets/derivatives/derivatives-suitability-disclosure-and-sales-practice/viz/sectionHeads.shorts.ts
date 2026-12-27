import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../../components/viz/short-explainer-types.ts";

// 위에서부터 한 줄씩 조건에 따른 결과를 연다. 앞줄은 비교할 수 있도록 남겨 둔다.
type Pair = readonly [before: string, after: string];

function reveal(rows: readonly [Pair, Pair, Pair], active: number): ShortDiagram {
  const labels = ["거래 한 건", "조건", "비교"];
  return {
    nodes: rows.flatMap(([before, after], i) => [
      { id: "from" + i, x: C[0], y: R[i], label: labels[i], role: before, tone: i === active ? "accent" as const : "base" as const },
      { id: "to" + i, x: C[1], y: R[i], label: i === 0 ? "확인할 것" : "결과", role: i > active ? "?" : after, tone: i > active ? "muted" as const : "store" as const },
    ]),
    edges: rows.slice(0, active + 1).map((_, i) => ({ from: "from" + i, to: "to" + i, dashed: i < active })),
    pulses: [{ from: "from" + active, to: "to" + active, kind: "request" }],
    highlight: ["from" + active, "to" + active],
  };
}

const overviRows = [["수출기업", "월 1억 달러"], ["환율 하락", "원화 매출 감소"], ["환율 상승", "매도 의무 확대"]] as const;

export const SALE_OVERVI: ShortExplainerSpec = {
  id: "fn-sale-overvi",
  tag: "권유",
  question: "기업은 무엇을 걱정할까?",
  scenes: [
    {
      label: "수출기업",
      title: "수출기업 · 월 1억 달러",
      subtitle: "3.4 · 판매 점검 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "수출기업은 월 1억 달러를 원화로 바꿀 계획이다.",
      narration: "수출기업이 달러를 받을 때 환율이 떨어질까 걱정한다. 은행이 제안한 계약은 어떤 위험을 덜고 또 어떤 위험을 만들까?",
      mentions: ["월 1억 달러", "수출기업"],
    },
    {
      label: "환율 하락",
      title: "환율 하락 · 원화 매출 감소",
      subtitle: "3.4 · 판매 점검 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "환율 하락으로 같은 달러를 팔아도 적은 원화를 받는다.",
      narration: "수출기업은 월 1억 달러를 원화로 바꿀 계획이다.",
      mentions: ["월 1억 달러", "환율 하락"],
    },
    {
      label: "환율 상승",
      title: "환율 상승 · 매도 의무 확대",
      subtitle: "3.4 · 판매 점검 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**월 1억 달러**를 받는 기업이 환율 하락에 대비하려다 환율 상승 때 더 팔아야 하는 계약을 제안받았다.",
      narration: "환율 하락으로 같은 달러를 팔아도 적은 원화를 받는다.",
      mentions: ["월 1억 달러", "환율 하락"],
    },
  ],
};

const blackRows = [["고객 정보", "목적과 여력"], ["위험과 비용", "대안 비교"], ["고객의 말", "이해 여부 확인"]] as const;

export const SALE_BLACK: ShortExplainerSpec = {
  id: "fn-sale-black",
  tag: "절차",
  question: "서명 전에 무엇을 볼까?",
  scenes: [
    {
      label: "고객 정보",
      title: "고객 정보 · 목적과 여력",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(blackRows, 0),
      takeaway: "고객 정보에는 거래 목적과 재산, 경험이 포함된다.",
      narration: "고객 정보와 계약 조건을 확인한 뒤 어떤 내용을 설명하고 기록해야 할까?",
      mentions: ["고객 정보"],
    },
    {
      label: "위험과 비용",
      title: "위험과 비용 · 대안 비교",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(blackRows, 1),
      takeaway: "위험과 비용을 계산할 때 환율에 따라 누가 얼마를 내는지 따진다.",
      narration: "고객 정보에는 거래 목적과 재산, 경험이 포함된다.",
      mentions: ["위험과 비용", "위험과 비용"],
    },
    {
      label: "고객의 말",
      title: "고객의 말 · 이해 여부 확인",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(blackRows, 2),
      takeaway: "고객 정보로 목적과 여력을 살핀다. **위험과 비용**을 대안과 비교해 설명하고 고객이 이해했는지 확인한다.",
      narration: "위험과 비용을 계산할 때 환율에 따라 누가 얼마를 내는지 따진다.",
      mentions: ["목적과 여력", "위험과 비용"],
    },
  ],
};

const namesRows = [["위험 설명", "이해 여부"], ["손실 조건", "금액과 대안"], ["상담 기록", "질문과 답변"]] as const;

export const SALE_NAMES: ShortExplainerSpec = {
  id: "fn-sale-names",
  tag: "설명",
  question: "무슨 기록을 남길까?",
  scenes: [
    {
      label: "위험 설명",
      title: "위험 설명 · 이해 여부",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(namesRows, 0),
      takeaway: "위험 설명 뒤에는 고객이 어떤 내용을 이해했는지 살핀다.",
      narration: "계약을 권하는 사람은 고객이 손실을 볼 조건을 어떻게 설명했고 고객은 이를 어떻게 이해했을까?",
      mentions: ["위험 설명"],
    },
    {
      label: "손실 조건",
      title: "손실 조건 · 금액과 대안",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(namesRows, 1),
      takeaway: "손실 조건을 바꿔 가며 고객이 낼 금액을 비교한다.",
      narration: "위험 설명 뒤에는 고객이 어떤 내용을 이해했는지 살핀다.",
      mentions: ["위험 설명", "손실 조건"],
    },
    {
      label: "상담 기록",
      title: "상담 기록 · 질문과 답변",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(namesRows, 2),
      takeaway: "**손실 조건**과 규모, 비용과 대안을 설명하고 어떤 문답을 거쳤는지 기록한다.",
      narration: "손실 조건을 바꿔 가며 고객이 낼 금액을 비교한다.",
      mentions: ["손실 조건", "손실 조건"],
    },
  ],
};

const sourceRows = [["한국 법령", "2026년 1월"], ["제17조", "적합성 원칙"], ["제19조", "설명의무"]] as const;

export const SALE_SOURCE: ShortExplainerSpec = {
  id: "fn-sale-source",
  tag: "제도",
  question: "법에서 확인할 것은?",
  scenes: [
    {
      label: "한국 법령",
      title: "한국 법령 · 2026년 1월",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(sourceRows, 0),
      takeaway: "2026년 1월 2일 시행 한국 법령을 기준으로 살핀다.",
      narration: "대상 고객과 상품, 판매 경로, 시행령과 거래 당시의 개정 내용을 확인해야 한다.",
      mentions: ["2026년 1월", "한국 법령"],
    },
    {
      label: "제17조",
      title: "제17조 · 적합성 원칙",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(sourceRows, 1),
      takeaway: "제17조가 적용되는 권유에서는 일반금융소비자의 목적과 재산, 경험 등을 확인한다.",
      narration: "2026년 1월 2일 시행 한국 법령을 기준으로 살핀다.",
      mentions: ["2026년 1월", "한국 법령"],
    },
    {
      label: "제19조",
      title: "제19조 · 설명의무",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(sourceRows, 2),
      takeaway: "**제17조**는 부적합한 계약 권유를 막는다. 제19조는 중요한 내용을 이해할 수 있게 설명하도록 한다.",
      narration: "제17조가 적용되는 권유에서는 일반금융소비자의 목적과 재산, 경험 등을 확인한다.",
      mentions: ["제17조", "제19조"],
    },
  ],
};

const comparRows = [["자문인력 과정", "교육 내용"], ["상품 지식", "장내와 장외"], ["권유 실무", "윤리와 분쟁"]] as const;

export const SALE_COMPAR: ShortExplainerSpec = {
  id: "fn-sale-compar",
  tag: "교육",
  question: "무슨 과목을 함께 배울까?",
  scenes: [
    {
      label: "자문인력 과정",
      title: "자문인력 과정 · 교육 내용",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(comparRows, 0),
      takeaway: "자문인력 과정의 교육 내용을 확인한다.",
      narration: "파생상품을 설명하는 실무자가 어떤 교육을 받는지 금융투자교육원의 과정표에서 살펴본다.",
      mentions: ["자문인력 과정", "교육 내용"],
    },
    {
      label: "상품 지식",
      title: "상품 지식 · 장내와 장외",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(comparRows, 1),
      takeaway: "상품 지식에는 장내와 장외 파생상품이 모두 들어간다.",
      narration: "자문인력 과정의 교육 내용을 확인한다.",
      mentions: ["자문인력 과정", "장내와 장외"],
    },
    {
      label: "권유 실무",
      title: "권유 실무 · 윤리와 분쟁",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(comparRows, 2),
      takeaway: "**권유 실무**와 직무윤리, 법규와 분쟁조정도 함께 배운다. 자격이 개별 계약의 적합성을 보증하지는 않는다.",
      narration: "상품 지식에는 장내와 장외 파생상품이 모두 들어간다.",
      mentions: ["장내와 장외", "상품 지식"],
    },
  ],
};

const limitsRows = [["상담 당시", "기록 검토"], ["수익 발생", "설명 확인"], ["손실 발생", "위반 여부 검토"]] as const;

export const SALE_LIMITS: ShortExplainerSpec = {
  id: "fn-sale-limits",
  tag: "판단",
  question: "거래 결과만 보면 될까?",
  scenes: [
    {
      label: "상담 당시",
      title: "상담 당시 · 기록 검토",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(limitsRows, 0),
      takeaway: "상담 당시 고객 정보와 설명, 대안과 이해 여부를 살핀다.",
      narration: "수익이나 손실을 나중에 알게 됐더라도 당시 상담 내용은 그때의 자료로 따져야 한다.",
      mentions: ["상담 당시"],
    },
    {
      label: "수익 발생",
      title: "수익 발생 · 설명 확인",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(limitsRows, 1),
      takeaway: "수익 발생 뒤에도 당시 위험을 빠짐없이 알렸는지 검토한다.",
      narration: "상담 당시 고객 정보와 설명, 대안과 이해 여부를 살핀다.",
      mentions: ["상담 당시", "수익 발생"],
    },
    {
      label: "손실 발생",
      title: "손실 발생 · 위반 여부 검토",
      subtitle: "3.4 · 판매 점검",
      diagram: reveal(limitsRows, 2),
      takeaway: "수익이 나도 숨긴 위험이 있을 수 있다. **손실 발생**만으로 판매자의 위반을 단정할 수도 없다.",
      narration: "수익 발생 뒤에도 당시 위험을 빠짐없이 알렸는지 검토한다.",
      mentions: ["수익 발생", "손실 발생"],
    },
  ],
};
