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

const overviRows = [["첫 선물 주문", "시장 확인"], ["한국 사례", "교육과 예탁금"], ["싱가포르 사례", "지식과 경험"]] as const;

export const CAR_OVERVI: ShortExplainerSpec = {
  id: "fn-car-overvi",
  tag: "첫 주문",
  question: "같은 개인이 주문한다면?",
  scenes: [
    {
      label: "첫 선물 주문",
      title: "첫 선물 주문 · 시장 확인",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(overviRows, 0),
      takeaway: "첫 선물 주문을 내려는 개인이 거래할 시장을 확인한다.",
      narration: "같은 투자자가 파생상품을 처음 주문해도 국가와 상품에 따라 심사 조건은 다르다.",
      mentions: ["첫 선물 주문"],
    },
    {
      label: "한국 사례",
      title: "한국 사례 · 교육과 예탁금",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(overviRows, 1),
      takeaway: "한국 사례에서는 사전교육과 모의거래, 기본예탁금을 함께 본다.",
      narration: "첫 선물 주문을 내려는 개인이 거래할 시장을 확인한다.",
      mentions: ["첫 선물 주문", "한국 사례"],
    },
    {
      label: "싱가포르 사례",
      title: "싱가포르 사례 · 지식과 경험",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(overviRows, 2),
      takeaway: "**첫 선물 주문**에 필요한 교육과 경험은 시장과 상품에 따라 달라진다.",
      narration: "한국 사례에서는 사전교육과 모의거래, 기본예탁금을 함께 본다.",
      mentions: ["첫 선물 주문", "한국 사례"],
    },
  ],
};

const blackRows = [["고객 유형", "적용 규칙"], ["상품 이해", "경험과 평가"], ["주문 범위", "예탁금 확인"]] as const;

export const CAR_BLACK: ShortExplainerSpec = {
  id: "fn-car-black",
  tag: "고객",
  question: "누가 무엇을 주문할까?",
  scenes: [
    {
      label: "고객 유형",
      title: "고객 유형 · 적용 규칙",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(blackRows, 0),
      takeaway: "고객 유형에 따라 적용 규칙을 정한다.",
      narration: "계좌를 여는 과정에서 금융회사는 서로 다른 판단을 내린다.",
      mentions: ["고객 유형", "적용 규칙"],
    },
    {
      label: "상품 이해",
      title: "상품 이해 · 경험과 평가",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(blackRows, 1),
      takeaway: "상품 이해에 필요한 지식과 경험은 교육과 평가 등으로 살핀다.",
      narration: "고객 유형에 따라 적용 규칙을 정한다.",
      mentions: ["고객 유형", "적용 규칙"],
    },
    {
      label: "주문 범위",
      title: "주문 범위 · 예탁금 확인",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(blackRows, 2),
      takeaway: "**주문 범위**를 확인하고 상품을 권유받았다면 적합성도 따로 판단한다.",
      narration: "상품 이해에 필요한 지식과 경험은 교육과 평가 등으로 살핀다.",
      mentions: ["상품 이해", "주문 범위"],
    },
  ],
};

const caseRows = [["한국 사전교육", "1시간 이상"], ["모의거래", "3시간 이상"], ["싱가포르 CAR", "3년간 6회"]] as const;

export const CAR_CASE: ShortExplainerSpec = {
  id: "fn-car-case",
  tag: "교육",
  question: "숫자의 단위가 같을까?",
  scenes: [
    {
      label: "한국 사전교육",
      title: "한국 사전교육 · 1시간 이상",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(caseRows, 0),
      takeaway: "한국 사전교육은 신규 일반개인에 대한 거래소 안내 기준이다.",
      narration: "교육 시간과 거래 횟수는 서로 다른 요건을 확인하는 기준이다.",
      mentions: ["한국 사전교육"],
    },
    {
      label: "모의거래",
      title: "모의거래 · 3시간 이상",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(caseRows, 1),
      takeaway: "모의거래 시간도 확인한다. 회원사와 투자자 유형에 따라 달라질 수 있다.",
      narration: "한국 사전교육은 신규 일반개인에 대한 거래소 안내 기준이다.",
      mentions: ["한국 사전교육", "모의거래"],
    },
    {
      label: "싱가포르 CAR",
      title: "싱가포르 CAR · 3년간 6회",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(caseRows, 2),
      takeaway: "**싱가포르 CAR**에서 상장 복잡상품 거래 경험을 입증하는 한 가지 기준은 최근 3년간 6회 이상이다.",
      narration: "모의거래 시간도 확인한다. 회원사와 투자자 유형에 따라 달라질 수 있다.",
      mentions: ["싱가포르 CAR", "싱가포르 CAR"],
    },
  ],
};

const needRows = [["해외 계좌", "법인 확인"], ["계약 법인", "등록 여부"], ["분쟁 처리", "담당 기관"]] as const;

export const CAR_NEED: ShortExplainerSpec = {
  id: "fn-car-need",
  tag: "해외",
  question: "국내 경험을 그대로 쓸까?",
  scenes: [
    {
      label: "해외 계좌",
      title: "해외 계좌 · 법인 확인",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(needRows, 0),
      takeaway: "해외 계좌의 계약 당사자부터 확인한다.",
      narration: "한국에서 허용된 주문이라도 해외에서는 현지의 규칙을 확인해야 한다.",
      mentions: ["해외 계좌"],
    },
    {
      label: "계약 법인",
      title: "계약 법인 · 등록 여부",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(needRows, 1),
      takeaway: "계약 법인이 어느 곳에 등록했는지 살핀다.",
      narration: "해외 계좌의 계약 당사자부터 확인한다.",
      mentions: ["해외 계좌", "계약 법인"],
    },
    {
      label: "분쟁 처리",
      title: "분쟁 처리 · 담당 기관",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(needRows, 2),
      takeaway: "**해외 계좌**를 열 때 앱의 표시 언어만으로 등록 여부와 고객 자산 보관지를 알 수 없다.",
      narration: "계약 법인이 어느 곳에 등록했는지 살핀다.",
      mentions: ["해외 계좌", "계약 법인"],
    },
  ],
};

const namesRows = [["위험한 계약", "손실 구조"], ["지식 심사", "이해 여부"], ["적합성 판단", "목적과 재산"]] as const;

export const CAR_NAMES: ShortExplainerSpec = {
  id: "fn-car-names",
  tag: "적합성",
  question: "상품을 이해하면 충분할까?",
  scenes: [
    {
      label: "위험한 계약",
      title: "위험한 계약 · 손실 구조",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(namesRows, 0),
      takeaway: "위험한 계약에서 어떤 경우에 손실을 보는지 확인한다.",
      narration: "거래할 수 있는 상품이 고객의 투자 목적에도 맞는지는 따로 살핀다.",
      mentions: ["위험한 계약"],
    },
    {
      label: "지식 심사",
      title: "지식 심사 · 이해 여부",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(namesRows, 1),
      takeaway: "지식 심사를 통과해도 손실을 감당할 수 있는지는 따로 살핀다.",
      narration: "위험한 계약에서 어떤 경우에 손실을 보는지 확인한다.",
      mentions: ["위험한 계약", "지식 심사"],
    },
    {
      label: "적합성 판단",
      title: "적합성 판단 · 목적과 재산",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(namesRows, 2),
      takeaway: "**적합성 판단**에서는 손실이 생활비에 미칠 영향도 따져 본다.",
      narration: "지식 심사를 통과해도 손실을 감당할 수 있는지는 따로 살핀다.",
      mentions: ["적합성 판단", "적합성 판단"],
    },
  ],
};

const mechanRows = [["거래 계좌", "계약 상대"], ["계좌 조건", "고객과 상품"], ["손실 설명", "추가증거금"]] as const;

export const CAR_MECHAN: ShortExplainerSpec = {
  id: "fn-car-mechan",
  tag: "기록",
  question: "주문 전에 어떤 기록을 볼까?",
  scenes: [
    {
      label: "거래 계좌",
      title: "거래 계좌 · 계약 상대",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(mechanRows, 0),
      takeaway: "거래 계좌를 개설하는 법인의 등록 여부를 확인한다.",
      narration: "첫 주문에 필요한 조건과 문제가 생겼을 때 찾아볼 기록을 구분한다.",
      mentions: ["거래 계좌"],
    },
    {
      label: "계좌 조건",
      title: "계좌 조건 · 고객과 상품",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(mechanRows, 1),
      takeaway: "계좌 조건을 살필 때 고객 유형과 권유 여부를 함께 본다.",
      narration: "거래 계좌를 개설하는 법인의 등록 여부를 확인한다.",
      mentions: ["거래 계좌", "계좌 조건"],
    },
    {
      label: "손실 설명",
      title: "손실 설명 · 추가증거금",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(mechanRows, 2),
      takeaway: "**손실 설명**과 고객 자금 보관, 주문 취소와 민원 절차도 기록해 둔다.",
      narration: "계좌 조건을 살필 때 고객 유형과 권유 여부를 함께 본다.",
      mentions: ["계좌 조건", "손실 설명"],
    },
  ],
};

const sourceRows = [["1단계 요건", "옵션 매수"], ["미결제약정", "10거래일 이상"], ["2단계 예탁금", "2,000만 원"]] as const;

export const CAR_SOURCE: ShortExplainerSpec = {
  id: "fn-car-source",
  tag: "요건",
  question: "전체 옵션을 거래하려면?",
  scenes: [
    {
      label: "1단계 요건",
      title: "1단계 요건 · 옵션 매수",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(sourceRows, 0),
      takeaway: "1단계 요건을 충족하면 옵션을 매수할 수 있다.",
      narration: "거래소 안내에서 어떤 투자자와 상품에 적용하는 기준인지 확인한다.",
      mentions: ["1단계 요건"],
    },
    {
      label: "미결제약정",
      title: "미결제약정 · 10거래일 이상",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(sourceRows, 1),
      takeaway: "미결제약정을 보유한 경험은 최초 계좌 개설 뒤부터 센다.",
      narration: "1단계 요건을 충족하면 옵션을 매수할 수 있다.",
      mentions: ["1단계 요건", "미결제약정"],
    },
    {
      label: "2단계 예탁금",
      title: "2단계 예탁금 · 2,000만 원",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(sourceRows, 2),
      takeaway: "**2단계 예탁금**과 미결제약정 보유 경험이 있어야 전체 선물과 옵션으로 범위가 넓어진다.",
      narration: "미결제약정을 보유한 경험은 최초 계좌 개설 뒤부터 센다.",
      mentions: ["2단계 예탁금", "2단계 예탁금"],
    },
  ],
};

const comparRows = [["싱가포르", "상장 여부"], ["상장 CAR", "3년간 1회 이하"], ["비상장 CKA", "1년간 유효"]] as const;

export const CAR_COMPAR: ShortExplainerSpec = {
  id: "fn-car-compar",
  tag: "기간",
  question: "언제 다시 심사할까?",
  scenes: [
    {
      label: "싱가포르",
      title: "싱가포르 · 상장 여부",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(comparRows, 0),
      takeaway: "싱가포르의 심사 절차는 상품의 상장 여부에 따라 달라진다.",
      narration: "싱가포르는 상품을 이해할 지식이나 경험이 있는지 여러 방법으로 확인한다.",
      mentions: ["상장 여부", "싱가포르"],
    },
    {
      label: "상장 CAR",
      title: "상장 CAR · 3년간 1회 이하",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(comparRows, 1),
      takeaway: "상장 CAR의 유효기간은 상장 복잡상품 거래 횟수에 따라 달라진다.",
      narration: "싱가포르의 심사 절차는 상품의 상장 여부에 따라 달라진다.",
      mentions: ["상장 CAR", "상장 CAR"],
    },
    {
      label: "비상장 CKA",
      title: "비상장 CKA · 1년간 유효",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(comparRows, 2),
      takeaway: "**상장 CAR**은 해당 거래가 3년간 한 번 이하이면 3년 뒤 재심사가 필요하다.",
      narration: "상장 CAR의 유효기간은 상장 복잡상품 거래 횟수에 따라 달라진다.",
      mentions: ["상장 CAR", "상장 CAR"],
    },
  ],
};

const limitsRows = [["주문 자격", "기준 충족"], ["교육 이수", "손실 가능"], ["기본예탁금", "최대 손실 별도"]] as const;

export const CAR_LIMITS: ShortExplainerSpec = {
  id: "fn-car-limits",
  tag: "한계",
  question: "무엇을 보장하지 않을까?",
  scenes: [
    {
      label: "주문 자격",
      title: "주문 자격 · 기준 충족",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(limitsRows, 0),
      takeaway: "주문 자격을 얻어도 가격과 유동성 위험은 남는다.",
      narration: "주문 자격을 갖춰도 가격 변동과 유동성 부족, 중개업체에 따른 위험은 남는다.",
      mentions: ["주문 자격"],
    },
    {
      label: "교육 이수",
      title: "교육 이수 · 손실 가능",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(limitsRows, 1),
      takeaway: "교육 이수가 미래의 손실을 감당할 능력까지 증명하지는 않는다.",
      narration: "주문 자격을 얻어도 가격과 유동성 위험은 남는다.",
      mentions: ["주문 자격", "교육 이수"],
    },
    {
      label: "기본예탁금",
      title: "기본예탁금 · 최대 손실 별도",
      subtitle: "1.1 · 주문 자격",
      diagram: reveal(limitsRows, 2),
      takeaway: "**기본예탁금**이 최대 손실을 제한하거나 원금을 지켜 주지는 않는다.",
      narration: "교육 이수가 미래의 손실을 감당할 능력까지 증명하지는 않는다.",
      mentions: ["교육 이수", "기본예탁금"],
    },
  ],
};
