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

const overviRows = [["입금 1,000", "돈의 출처"], ["거래 손실", "비용 포함 20"], ["출금 980", "해외 수취인"]] as const;

export const AML_OVERVI: ShortExplainerSpec = {
  id: "fn-aml-overvi",
  tag: "입출금",
  question: "손실만 보면 무엇을 놓칠까?",
  scenes: [
    {
      label: "입금 1,000",
      title: "입금 1,000 · 돈의 출처",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "입금 1,000의 송금인을 확인한다.",
      narration: "서로 상쇄되는 파생상품 거래에서 계좌로 들어온 돈의 출처와 최종 수취인을 추적한다.",
      mentions: ["입금 1,000", "돈의 출처"],
    },
    {
      label: "거래 손실",
      title: "거래 손실 · 비용 포함 20",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "거래 손실에는 수수료도 들어 있다.",
      narration: "입금 1,000의 송금인을 확인한다.",
      mentions: ["입금 1,000", "거래 손실"],
    },
    {
      label: "출금 980",
      title: "출금 980 · 해외 수취인",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**출금 980**을 누가 받았는지는 손익 기록만으로 알 수 없다.",
      narration: "거래 손실에는 수수료도 들어 있다.",
      mentions: ["출금 980", "출금 980"],
    },
  ],
};

const blackRows = [["법인 계좌", "실소유자"], ["사업 내용", "거래 목적"], ["예상 규모", "월 100"]] as const;

export const AML_BLACK: ShortExplainerSpec = {
  id: "fn-aml-black",
  tag: "고객확인",
  question: "처음에 뭘 확인할까?",
  scenes: [
    {
      label: "법인 계좌",
      title: "법인 계좌 · 실소유자",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "법인 계좌의 명의와 실소유자를 모두 살핀다.",
      narration: "고객확인 때 파악한 거래 목적과 예상 규모가 감시의 기준이 된다.",
      mentions: ["법인 계좌", "예상 규모"],
    },
    {
      label: "사업 내용",
      title: "사업 내용 · 거래 목적",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "사업 내용을 알면 거래 목적과 예상 규모를 검토할 수 있다.",
      narration: "법인 계좌의 명의와 실소유자를 모두 살핀다.",
      mentions: ["법인 계좌", "사업 내용"],
    },
    {
      label: "예상 규모",
      title: "예상 규모 · 월 100",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "**법인 계좌**를 지배하는 사람과 사업 내용을 파악한다.",
      narration: "사업 내용을 알면 거래 목적과 예상 규모를 검토할 수 있다.",
      mentions: ["법인 계좌", "사업 내용"],
    },
  ],
};

const caseRows = [["예상 100", "입금 1,000"], ["금액 차이", "900"], ["확인 자료", "재고와 계약"]] as const;

export const AML_CASE: ShortExplainerSpec = {
  id: "fn-aml-case",
  tag: "차이",
  question: "무엇을 조사할까?",
  scenes: [
    {
      label: "예상 100",
      title: "예상 100 · 입금 1,000",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "예상 100은 평소 한 달 거래 규모다.",
      narration: "예상과 실제의 차이는 조사를 시작할 단서다.",
      mentions: ["예상 100"],
    },
    {
      label: "금액 차이",
      title: "금액 차이 · 900",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "금액 차이는 1,000에서 100을 뺀 900이다.",
      narration: "예상 100은 평소 한 달 거래 규모다.",
      mentions: ["예상 100", "금액 차이"],
    },
    {
      label: "확인 자료",
      title: "확인 자료 · 재고와 계약",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**금액 차이** 900의 이유를 확인하려면 실제 재고와 계약도 살핀다.",
      narration: "금액 차이는 1,000에서 100을 뺀 900이다.",
      mentions: ["재고와 계약", "금액 차이"],
    },
  ],
};

const needRows = [["국경 간 거래", "자금 경로"], ["중개회사", "자료 분산"], ["실소유 구조", "확인 수준"]] as const;

export const AML_NEED: ShortExplainerSpec = {
  id: "fn-aml-need",
  tag: "위험",
  question: "확인 범위를 어떻게 정할까?",
  scenes: [
    {
      label: "국경 간 거래",
      title: "국경 간 거래 · 자금 경로",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(needRows, 0),
      takeaway: "국경 간 거래에서는 거래 상대와 관련 국가도 살핀다.",
      narration: "위험이 큰 거래일수록 자금 경로를 더 자세히 확인한다.",
      mentions: ["국경 간 거래", "자금 경로"],
    },
    {
      label: "중개회사",
      title: "중개회사 · 자료 분산",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(needRows, 1),
      takeaway: "여러 중개회사가 관여하면 자료가 흩어진다.",
      narration: "국경 간 거래에서는 거래 상대와 관련 국가도 살핀다.",
      mentions: ["국경 간 거래", "중개회사"],
    },
    {
      label: "실소유 구조",
      title: "실소유 구조 · 확인 수준",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(needRows, 2),
      takeaway: "**국경 간 거래**의 위험 수준에 맞춰 조사 범위를 정한다.",
      narration: "여러 중개회사가 관여하면 자료가 흩어진다.",
      mentions: ["국경 간 거래", "중개회사"],
    },
  ],
};

const namesRows = [["파생상품", "자금 이동"], ["계약 기록", "증거금·손익"], ["은행 기록", "최종 수취인"]] as const;

export const AML_NAMES: ShortExplainerSpec = {
  id: "fn-aml-names",
  tag: "대조",
  question: "계약과 돈이 어떻게 이어질까?",
  scenes: [
    {
      label: "파생상품",
      title: "파생상품 · 자금 이동",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(namesRows, 0),
      takeaway: "파생상품 계약의 명목금액과 실제 자금 이동은 다를 수 있다.",
      narration: "시장위험이 작아도 자금세탁 위험이 남을 수 있다.",
      mentions: ["자금 이동", "파생상품"],
    },
    {
      label: "계약 기록",
      title: "계약 기록 · 증거금·손익",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(namesRows, 1),
      takeaway: "계약 기록에서 증거금과 정산 손익을 확인한다.",
      narration: "파생상품 계약의 명목금액과 실제 자금 이동은 다를 수 있다.",
      mentions: ["자금 이동", "계약 기록"],
    },
    {
      label: "은행 기록",
      title: "은행 기록 · 최종 수취인",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(namesRows, 2),
      takeaway: "**계약 기록**과 은행 기록을 비교해 실제 지급 목적을 확인한다.",
      narration: "계약 기록에서 증거금과 정산 손익을 확인한다.",
      mentions: ["계약 기록", "은행 기록"],
    },
  ],
};

const sourceRows = [["FATF 지침", "증권 부문"], ["선물·옵션", "위험 평가"], ["스왑·선도금리", "지속 감시"]] as const;

export const AML_SOURCE: ShortExplainerSpec = {
  id: "fn-aml-source",
  tag: "지침",
  question: "어느 상품에 적용할까?",
  scenes: [
    {
      label: "FATF 지침",
      title: "FATF 지침 · 증권 부문",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(sourceRows, 0),
      takeaway: "FATF 지침에는 여러 종류의 파생상품이 포함된다.",
      narration: "국제자금세탁방지기구(FATF)는 상품별 위험에 맞춰 고객과 거래를 확인하도록 한다.",
      mentions: ["FATF 지침"],
    },
    {
      label: "선물·옵션",
      title: "선물·옵션 · 위험 평가",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(sourceRows, 1),
      takeaway: "선물·옵션과 스왑·선도 모두 위험 평가와 지속 감시가 필요하다.",
      narration: "FATF 지침에는 여러 종류의 파생상품이 포함된다.",
      mentions: ["FATF 지침", "선물·옵션"],
    },
    {
      label: "스왑·선도금리",
      title: "스왑·선도금리 · 지속 감시",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(sourceRows, 2),
      takeaway: "**FATF 지침**은 파생상품의 위험에 맞춰 고객과 거래를 확인하도록 한다.",
      narration: "선물·옵션과 스왑·선도 모두 위험 평가와 지속 감시가 필요하다.",
      mentions: ["FATF 지침", "선물·옵션"],
    },
  ],
};

const comparRows = [["보고 제도", "판단 기준"], ["STR", "합당한 의심"], ["CTR", "고액 현금"]] as const;

export const AML_COMPAR: ShortExplainerSpec = {
  id: "fn-aml-compar",
  tag: "보고",
  question: "한국에서는 무엇을 보고할까?",
  scenes: [
    {
      label: "보고 제도",
      title: "보고 제도 · 판단 기준",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(comparRows, 0),
      takeaway: "보고 제도마다 적용 기준이 다르다.",
      narration: "파생상품 영업에 필요한 자금세탁방지(AML) 업무를 살펴본다.",
      mentions: ["보고 제도"],
    },
    {
      label: "STR",
      title: "STR · 합당한 의심",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(comparRows, 1),
      takeaway: "STR을 판단할 때는 고객 정보와 거래 목적도 본다.",
      narration: "보고 제도마다 적용 기준이 다르다.",
      mentions: ["보고 제도", "STR"],
    },
    {
      label: "CTR",
      title: "CTR · 고액 현금",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(comparRows, 2),
      takeaway: "**STR**은 자금세탁 등을 의심할 합당한 근거가 있을 때 한다.",
      narration: "STR을 판단할 때는 고객 정보와 거래 목적도 본다.",
      mentions: ["STR", "STR"],
    },
  ],
};

const limitsRows = [["조사 기록", "근거와 책임"], ["정상 헤지", "증빙 보관"], ["의심 근거", "결정자 기록"]] as const;

export const AML_LIMITS: ShortExplainerSpec = {
  id: "fn-aml-limits",
  tag: "기록",
  question: "조사 뒤 무엇을 남길까?",
  scenes: [
    {
      label: "조사 기록",
      title: "조사 기록 · 근거와 책임",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(limitsRows, 0),
      takeaway: "조사 기록은 필요한 사람만 열람할 수 있다.",
      narration: "정상 거래를 잘못 의심하거나 중요한 징후를 놓치지 않으려면 판단 근거를 기록해야 한다.",
      mentions: ["조사 기록"],
    },
    {
      label: "정상 헤지",
      title: "정상 헤지 · 증빙 보관",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(limitsRows, 1),
      takeaway: "정상 헤지로 설명할 수 있다면 그 근거도 남긴다.",
      narration: "조사 기록은 필요한 사람만 열람할 수 있다.",
      mentions: ["조사 기록", "정상 헤지"],
    },
    {
      label: "의심 근거",
      title: "의심 근거 · 결정자 기록",
      subtitle: "4.2 · 자금 경로",
      diagram: reveal(limitsRows, 2),
      takeaway: "**조사 기록**에는 판단의 근거와 결정자를 남기고 접근을 제한한다.",
      narration: "정상 헤지로 설명할 수 있다면 그 근거도 남긴다.",
      mentions: ["조사 기록", "정상 헤지"],
    },
  ],
};
