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

const overviRows = [["개인 청구", "2만4천 달러"], ["별도 지정 계약", "보존할 장부"], ["회사 거래 묶음", "GST 신고액"]] as const;

export const SGREC_OVERVI: ShortExplainerSpec = {
  id: "fn-sgrec-overvi",
  tag: "민원",
  question: "각각 무엇을 기록할까?",
  scenes: [
    {
      label: "개인 청구",
      title: "개인 청구 · 2만4천 달러",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "개인 청구는 판매 설명에 문제가 있었다는 민원으로 가정한다.",
      narration: "싱가포르 금융회사 한 곳에서 고객 민원, 별도 계약의 보존 의무, 세무 신고를 각각 살펴본다.",
      mentions: ["개인 청구"],
    },
    {
      label: "별도 지정 계약",
      title: "별도 지정 계약 · 보존할 장부",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "별도 지정 계약의 장부를 얼마 동안 남길지는 규정을 확인한다.",
      narration: "개인 청구는 판매 설명에 문제가 있었다는 민원으로 가정한다.",
      mentions: ["별도 지정 계약", "별도 지정 계약"],
    },
    {
      label: "회사 거래 묶음",
      title: "회사 거래 묶음 · GST 신고액",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "개인 청구와 회사 거래 묶음의 신고액은 따로 계산한다.",
      narration: "별도 지정 계약의 장부를 얼마 동안 남길지는 규정을 확인한다.",
      mentions: ["별도 지정 계약", "회사 거래 묶음"],
    },
  ],
};

const blackRows = [["주문과 확인서", "체결 내용"], ["민원과 답변", "외부 신청 기한"], ["실현손익", "면세 공급가액"]] as const;

export const SGREC_BLACK: ShortExplainerSpec = {
  id: "fn-sgrec-black",
  tag: "주문",
  question: "무엇을 근거로 삼을까?",
  scenes: [
    {
      label: "주문과 확인서",
      title: "주문과 확인서 · 체결 내용",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(blackRows, 0),
      takeaway: "주문과 확인서로 어떤 조건에 거래했는지 확인한다.",
      narration: "한 회사에서 여러 거래를 처리할 때 어떤 자료를 남기는지 구분한다.",
      mentions: ["주문과 확인서"],
    },
    {
      label: "민원과 답변",
      title: "민원과 답변 · 외부 신청 기한",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(blackRows, 1),
      takeaway: "민원과 답변 기록에서 최종 답변을 받은 날을 찾는다.",
      narration: "주문과 확인서로 어떤 조건에 거래했는지 확인한다.",
      mentions: ["주문과 확인서", "민원과 답변"],
    },
    {
      label: "실현손익",
      title: "실현손익 · 면세 공급가액",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(blackRows, 2),
      takeaway: "민원과 답변은 분쟁조정에, 실현손익은 회사의 세무 신고에 쓴다.",
      narration: "민원과 답변 기록에서 최종 답변을 받은 날을 찾는다.",
      mentions: ["민원과 답변", "민원과 답변"],
    },
  ],
};

const needRows = [["대금 지급", "증거 보존"], ["분쟁 진행", "파기 보류"], ["보류 해제", "근거 재확인"]] as const;

export const SGREC_NEED: ShortExplainerSpec = {
  id: "fn-sgrec-need",
  tag: "파기",
  question: "정산하면 지워도 될까?",
  scenes: [
    {
      label: "대금 지급",
      title: "대금 지급 · 증거 보존",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(needRows, 0),
      takeaway: "대금 지급 뒤에도 고객이 설명 자료를 요구할 수 있다.",
      narration: "대금 정산일과 관련 자료를 마지막으로 써야 할 날은 다를 수 있다.",
      mentions: ["대금 지급"],
    },
    {
      label: "분쟁 진행",
      title: "분쟁 진행 · 파기 보류",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(needRows, 1),
      takeaway: "분쟁 진행 중인 계약은 파기일을 다시 따져야 한다.",
      narration: "대금 지급 뒤에도 고객이 설명 자료를 요구할 수 있다.",
      mentions: ["대금 지급", "분쟁 진행"],
    },
    {
      label: "보류 해제",
      title: "보류 해제 · 근거 재확인",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(needRows, 2),
      takeaway: "분쟁 진행 중에는 파기 보류가 필요한지 확인한다.",
      narration: "분쟁 진행 중인 계약은 파기일을 다시 따져야 한다.",
      mentions: ["분쟁 진행", "파기 보류"],
    },
  ],
};

const namesRows = [["보존기간", "최소한의 기간"], ["신청 기간", "외부 구제"], ["면세 공급", "신고할 금액"]] as const;

export const SGREC_NAMES: ShortExplainerSpec = {
  id: "fn-sgrec-names",
  tag: "구분",
  question: "기간과 금액을 어떻게 나눌까?",
  scenes: [
    {
      label: "보존기간",
      title: "보존기간 · 최소한의 기간",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(namesRows, 0),
      takeaway: "보존기간은 회사가 자료를 남겨야 하는 최소한의 기간이다.",
      narration: "민원과 보존은 기한을 따지고 세무 신고는 공급 성격과 금액을 따진다.",
      mentions: ["최소한의 기간", "보존기간"],
    },
    {
      label: "신청 기간",
      title: "신청 기간 · 외부 구제",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(namesRows, 1),
      takeaway: "신청 기간은 고객이 외부 구제를 요청할 수 있는 기간이다.",
      narration: "보존기간은 회사가 자료를 남겨야 하는 최소한의 기간이다.",
      mentions: ["최소한의 기간", "신청 기간"],
    },
    {
      label: "면세 공급",
      title: "면세 공급 · 신고할 금액",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(namesRows, 2),
      takeaway: "면세 공급도 회사는 신고할 금액을 장부에 남긴다.",
      narration: "신청 기간은 고객이 외부 구제를 요청할 수 있는 기간이다.",
      mentions: ["신고할 금액", "신청 기간"],
    },
  ],
};

const mechanRows = [["고객 청구", "2만4천 달러"], ["스왑 순실현이익", "3만 달러"], ["GST 장부", "3만 달러"]] as const;

export const SGREC_MECHAN: ShortExplainerSpec = {
  id: "fn-sgrec-mechan",
  tag: "금액",
  question: "두 금액을 합칠까?",
  scenes: [
    {
      label: "고객 청구",
      title: "고객 청구 · 2만4천 달러",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "고객 청구는 손실과 판매 설명 자료로 뒷받침한다.",
      narration: "고객이 제출할 자료와 회사가 보존하거나 신고할 자료를 나눠 본다.",
      mentions: ["고객 청구"],
    },
    {
      label: "스왑 순실현이익",
      title: "스왑 순실현이익 · 3만 달러",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "이 3만 달러는 실물 인도가 없는 스왑에서 생긴 순실현이익으로 가정했다.",
      narration: "고객 청구는 손실과 판매 설명 자료로 뒷받침한다.",
      mentions: ["고객 청구", "3만 달러"],
    },
    {
      label: "GST 장부",
      title: "GST 장부 · 3만 달러",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "고객 청구와 별도로 스왑 순실현이익 3만 달러를 GST 장부에 기록한다.",
      narration: "이 3만 달러는 실물 인도가 없는 스왑에서 생긴 순실현이익으로 가정했다.",
      mentions: ["스왑 순실현이익", "스왑 순실현이익"],
    },
  ],
};

const sourceRows = [["별도 지정 계약", "면제 여부 확인"], ["2026년 1월 말", "계약 종료"], ["2031년 1월 말", "최소 보존일"]] as const;

export const SGREC_SOURCE: ShortExplainerSpec = {
  id: "fn-sgrec-source",
  tag: "보존",
  question: "언제까지 보관할까?",
  scenes: [
    {
      label: "별도 지정 계약",
      title: "별도 지정 계약 · 면제 여부 확인",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "별도 지정 계약과 양 당사자가 규정의 적용을 받는다고 가정한다.",
      narration: "사례에서 보존 기준일이 2031년인 이유를 법령과 대조한다.",
      mentions: ["별도 지정 계약"],
    },
    {
      label: "2026년 1월 말",
      title: "2026년 1월 말 · 계약 종료",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "이 계약은 2026년 1월 말에 끝났다.",
      narration: "별도 지정 계약과 양 당사자가 규정의 적용을 받는다고 가정한다.",
      mentions: ["2026년 1월 말", "2026년 1월 말"],
    },
    {
      label: "2031년 1월 말",
      title: "2031년 1월 말 · 최소 보존일",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "2031년 1월 말이 지나도 법적 보류가 남았는지 살핀다.",
      narration: "이 계약은 2026년 1월 말에 끝났다.",
      mentions: ["2026년 1월 말", "2031년 1월 말"],
    },
  ],
};

const comparRows = [["최종 답변 수령", "6개월 안 신청"], ["심판 한도", "원칙상 15만"], ["GST 신고", "종류별 손익"]] as const;

export const SGREC_COMPAR: ShortExplainerSpec = {
  id: "fn-sgrec-compar",
  tag: "규정 차이",
  question: "고객과 회사가 보는 기준은?",
  scenes: [
    {
      label: "최종 답변 수령",
      title: "최종 답변 수령 · 6개월 안 신청",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(comparRows, 0),
      takeaway: "최종 답변 수령 뒤 원칙적으로 6개월 안에 FIDReC에 신청한다.",
      narration: "고객의 구제 신청과 회사의 세무 신고는 대상과 판단 기준이 다르다.",
      mentions: ["최종 답변 수령"],
    },
    {
      label: "심판 한도",
      title: "심판 한도 · 원칙상 15만",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(comparRows, 1),
      takeaway: "개인 고객의 심판 한도는 원칙상 청구당 15만 싱가포르달러다.",
      narration: "최종 답변 수령 뒤 원칙적으로 6개월 안에 FIDReC에 신청한다.",
      mentions: ["최종 답변 수령", "심판 한도"],
    },
    {
      label: "GST 신고",
      title: "GST 신고 · 종류별 손익",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(comparRows, 2),
      takeaway: "심판 한도와 GST 신고액은 서로 다른 기준으로 정한다.",
      narration: "개인 고객의 심판 한도는 원칙상 청구당 15만 싱가포르달러다.",
      mentions: ["GST 신고", "GST 신고"],
    },
  ],
};

const limitsRows = [["고객의 지위", "신청 자격"], ["계약과 당사자", "규정 적용 여부"], ["공급의 성격", "세목별 판단"]] as const;

export const SGREC_LIMITS: ShortExplainerSpec = {
  id: "fn-sgrec-limits",
  tag: "적용 범위",
  question: "어떤 예외를 살필까?",
  scenes: [
    {
      label: "고객의 지위",
      title: "고객의 지위 · 신청 자격",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(limitsRows, 0),
      takeaway: "고객의 지위와 민원 사유를 알아야 신청 자격을 확인할 수 있다.",
      narration: "회사와 고객의 지위, 상품과 계약 조건에 따라 적용 범위가 달라진다.",
      mentions: ["고객의 지위", "신청 자격"],
    },
    {
      label: "계약과 당사자",
      title: "계약과 당사자 · 규정 적용 여부",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(limitsRows, 1),
      takeaway: "계약과 당사자에 따라 기록 보존 의무가 달라진다.",
      narration: "고객의 지위와 민원 사유를 알아야 신청 자격을 확인할 수 있다.",
      mentions: ["계약과 당사자", "계약과 당사자"],
    },
    {
      label: "공급의 성격",
      title: "공급의 성격 · 세목별 판단",
      subtitle: "6.4 · 거래 기록",
      diagram: reveal(limitsRows, 2),
      takeaway: "계약과 당사자를 확인하고 법인소득세는 GST와 별도로 검토한다.",
      narration: "계약과 당사자에 따라 기록 보존 의무가 달라진다.",
      mentions: ["계약과 당사자", "계약과 당사자"],
    },
  ],
};
