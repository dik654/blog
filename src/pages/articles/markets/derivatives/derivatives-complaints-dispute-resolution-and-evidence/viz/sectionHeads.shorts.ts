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

const overviRows = [["자금 100", "손실 30"], ["잔액 70", "필요액 80"], ["부족액 10", "약관 확인"]] as const;

export const CASE_OVERVI: ShortExplainerSpec = {
  id: "fn-case-overvi",
  tag: "손실",
  question: "청산 전에 무슨 일이 있었을까?",
  scenes: [
    {
      label: "자금 100",
      title: "자금 100 · 손실 30",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "자금 100에서 시장 손실 30을 뺀다.",
      narration: "강제청산 분쟁에서는 손실과 함께 그때 적용한 가격, 고객이 받은 설명과 통지 내용을 살핀다.",
      mentions: ["자금 100", "손실 30"],
    },
    {
      label: "잔액 70",
      title: "잔액 70 · 필요액 80",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "잔액 70은 필요액 80에 못 미친다.",
      narration: "자금 100에서 시장 손실 30을 뺀다.",
      mentions: ["자금 100", "필요액 80"],
    },
    {
      label: "부족액 10",
      title: "부족액 10 · 약관 확인",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**부족액 10**은 약관을 살펴볼 이유다. 책임은 별도로 판단한다.",
      narration: "잔액 70은 필요액 80에 못 미친다.",
      mentions: ["필요액 80", "부족액 10"],
    },
  ],
};

const blackRows = [["민원 기록", "고객 주장"], ["판매와 체결", "설명과 호가"], ["증거금 기록", "통지 시각"]] as const;

export const CASE_BLACK: ShortExplainerSpec = {
  id: "fn-case-black",
  tag: "기록",
  question: "어디에 어떤 기록이 남을까?",
  scenes: [
    {
      label: "민원 기록",
      title: "민원 기록 · 고객 주장",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(blackRows, 0),
      takeaway: "민원 기록에는 고객 주장과 회사 답변이 담긴다.",
      narration: "기록마다 확인할 수 있는 사실이 다르다.",
      mentions: ["민원 기록", "고객 주장"],
    },
    {
      label: "판매와 체결",
      title: "판매와 체결 · 설명과 호가",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(blackRows, 1),
      takeaway: "판매와 체결 기록을 보면 위험 설명과 당시 호가를 알 수 있다.",
      narration: "민원 기록에는 고객 주장과 회사 답변이 담긴다.",
      mentions: ["판매와 체결", "판매와 체결"],
    },
    {
      label: "증거금 기록",
      title: "증거금 기록 · 통지 시각",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(blackRows, 2),
      takeaway: "**민원 기록**을 판매·체결·증거금 기록과 대조한다.",
      narration: "판매와 체결 기록을 보면 위험 설명과 당시 호가를 알 수 있다.",
      mentions: ["판매와 체결", "증거금 기록"],
    },
  ],
};

const caseRows = [["자금 70", "필요액 80"], ["잔액 차이", "70−80"], ["계산값 −10", "부족액 10"]] as const;

export const CASE_CASE: ShortExplainerSpec = {
  id: "fn-case-case",
  tag: "차액",
  question: "10이 부족한 이유는?",
  scenes: [
    {
      label: "자금 70",
      title: "자금 70 · 필요액 80",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "자금 70에서 필요한 증거금을 뺀다.",
      narration: "부족액을 계산한 다음에는 약관에 정한 조건과 실제 체결 내역을 비교한다.",
      mentions: ["자금 70"],
    },
    {
      label: "잔액 차이",
      title: "잔액 차이 · 70−80",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "잔액 차이는 70−80으로 계산한다.",
      narration: "자금 70에서 필요한 증거금을 뺀다.",
      mentions: ["자금 70", "잔액 차이"],
    },
    {
      label: "계산값 −10",
      title: "계산값 −10 · 부족액 10",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**계산값 −10**은 부족액이 10이라는 뜻이다.",
      narration: "잔액 차이는 70−80으로 계산한다.",
      mentions: ["계산값 −10", "계산값 −10"],
    },
  ],
};

const needRows = [["분쟁 원인", "구제 방법"], ["가격 오류", "체결 검토"], ["설명 부족", "판매 검토"]] as const;

export const CASE_NEED: ShortExplainerSpec = {
  id: "fn-case-need",
  tag: "원인",
  question: "어느 단계에 문제가 있을까?",
  scenes: [
    {
      label: "분쟁 원인",
      title: "분쟁 원인 · 구제 방법",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(needRows, 0),
      takeaway: "분쟁 원인을 알아야 구제 방법을 찾을 수 있다.",
      narration: "원인에 따라 보상과 재발 방지 조치가 달라진다.",
      mentions: ["분쟁 원인", "구제 방법"],
    },
    {
      label: "가격 오류",
      title: "가격 오류 · 체결 검토",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(needRows, 1),
      takeaway: "가격 오류가 의심되면 체결 내역과 호가를 대조한다.",
      narration: "분쟁 원인을 알아야 구제 방법을 찾을 수 있다.",
      mentions: ["분쟁 원인", "구제 방법"],
    },
    {
      label: "설명 부족",
      title: "설명 부족 · 판매 검토",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(needRows, 2),
      takeaway: "**가격 오류**와 설명 부족은 원인도 필요한 조치도 다르다.",
      narration: "가격 오류가 의심되면 체결 내역과 호가를 대조한다.",
      mentions: ["가격 오류", "설명 부족"],
    },
  ],
};

const namesRows = [["회사 민원", "최종 답변"], ["증거 자료", "원본 보존"], ["외부 구제", "관할과 기한"]] as const;

export const CASE_NAMES: ShortExplainerSpec = {
  id: "fn-case-names",
  tag: "구제",
  question: "어떻게 이의를 제기할까?",
  scenes: [
    {
      label: "회사 민원",
      title: "회사 민원 · 최종 답변",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(namesRows, 0),
      takeaway: "회사 민원에 대한 최종 답변을 살핀다.",
      narration: "사실을 입증하는 자료와 사건을 처리할 기관을 구분한다.",
      mentions: ["회사 민원", "최종 답변"],
    },
    {
      label: "증거 자료",
      title: "증거 자료 · 원본 보존",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(namesRows, 1),
      takeaway: "증거 자료에는 주문과 통지 내역의 원본도 포함된다.",
      narration: "회사 민원에 대한 최종 답변을 살핀다.",
      mentions: ["회사 민원", "최종 답변"],
    },
    {
      label: "외부 구제",
      title: "외부 구제 · 관할과 기한",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(namesRows, 2),
      takeaway: "**외부 구제**에 앞서 계약을 관할하는 기관과 신청 기한을 확인한다.",
      narration: "증거 자료에는 주문과 통지 내역의 원본도 포함된다.",
      mentions: ["증거 자료", "외부 구제"],
    },
  ],
};

const sourceRows = [["영국 민원", "주장별 자료"], ["체결 가격", "거래소 호가"], ["헤지 내역", "회사 거래"]] as const;

export const CASE_SOURCE: ShortExplainerSpec = {
  id: "fn-case-source",
  tag: "영국",
  question: "가격은 어디서 왔을까?",
  scenes: [
    {
      label: "영국 민원",
      title: "영국 민원 · 주장별 자료",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(sourceRows, 0),
      takeaway: "영국 민원에서는 쟁점에 따라 필요한 자료가 다르다.",
      narration: "가격에 관한 다툼이 생기면 호가를 어디서 받았는지까지 확인할 수 있어야 한다.",
      mentions: ["영국 민원"],
    },
    {
      label: "체결 가격",
      title: "체결 가격 · 거래소 호가",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(sourceRows, 1),
      takeaway: "체결 가격을 판단하려고 호가의 출처를 찾는다.",
      narration: "영국 민원에서는 쟁점에 따라 필요한 자료가 다르다.",
      mentions: ["영국 민원", "체결 가격"],
    },
    {
      label: "헤지 내역",
      title: "헤지 내역 · 회사 거래",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(sourceRows, 2),
      takeaway: "**체결 가격**이 쟁점이면 거래소 호가와 회사의 헤지 내역도 살필 수 있다.",
      narration: "체결 가격을 판단하려고 호가의 출처를 찾는다.",
      mentions: ["거래소 호가", "체결 가격"],
    },
  ],
};

const comparRows = [["국내 교육", "분쟁조정"], ["수업 2시간", "절차와 사례"], ["국내 사건", "관할 확인"]] as const;

export const CASE_COMPAR: ShortExplainerSpec = {
  id: "fn-case-compar",
  tag: "교육 과정",
  question: "국내에서 무엇을 배울까?",
  scenes: [
    {
      label: "국내 교육",
      title: "국내 교육 · 분쟁조정",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(comparRows, 0),
      takeaway: "국내 교육에서 분쟁조정은 별도 과목이다.",
      narration: "상품을 설명하는 능력과 고객의 이의를 조사하는 능력은 별개다.",
      mentions: ["국내 교육", "분쟁조정"],
    },
    {
      label: "수업 2시간",
      title: "수업 2시간 · 절차와 사례",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(comparRows, 1),
      takeaway: "해당 과정의 수업 2시간에 조정 절차와 사례를 다룬다.",
      narration: "국내 교육에서 분쟁조정은 별도 과목이다.",
      mentions: ["수업 2시간", "절차와 사례"],
    },
    {
      label: "국내 사건",
      title: "국내 사건 · 관할 확인",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(comparRows, 2),
      takeaway: "**수업 2시간**에 배우는 절차를 실제로 쓰려면 관할을 확인해야 한다.",
      narration: "해당 과정의 수업 2시간에 조정 절차와 사례를 다룬다.",
      mentions: ["수업 2시간", "절차와 사례"],
    },
  ],
};

const limitsRows = [["고객 서명", "설명 기록"], ["시장 손실", "체결 기록"], ["빠진 자료", "판단에 영향"]] as const;

export const CASE_LIMITS: ShortExplainerSpec = {
  id: "fn-case-limits",
  tag: "판단",
  question: "서명하면 책임이 사라질까?",
  scenes: [
    {
      label: "고객 서명",
      title: "고객 서명 · 설명 기록",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(limitsRows, 0),
      takeaway: "고객 서명만으로 어떤 설명을 들었는지 알 수 없다.",
      narration: "관찰한 사실과 판단 근거를 구분하고 빠진 자료도 표시한다.",
      mentions: ["고객 서명", "빠진 자료"],
    },
    {
      label: "시장 손실",
      title: "시장 손실 · 체결 기록",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(limitsRows, 1),
      takeaway: "시장 손실이 발생했다면 체결 기록도 살핀다.",
      narration: "고객 서명만으로 어떤 설명을 들었는지 알 수 없다.",
      mentions: ["고객 서명", "시장 손실"],
    },
    {
      label: "빠진 자료",
      title: "빠진 자료 · 판단에 영향",
      subtitle: "4.3 · 민원 증거",
      diagram: reveal(limitsRows, 2),
      takeaway: "**고객 서명**과 손실 외에도 실제 설명과 체결 과정을 확인한다.",
      narration: "시장 손실이 발생했다면 체결 기록도 살핀다.",
      mentions: ["고객 서명", "시장 손실"],
    },
  ],
};
