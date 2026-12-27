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

const overviRows = [["파생 이익", "각각 10"], ["미국 개인", "적격 계약"], ["영국 법인", "회계 손익"]] as const;

export const BOOK_OVERVI: ShortExplainerSpec = {
  id: "fn-book-overvi",
  tag: "납세자",
  question: "두 사례에서 무엇이 다를까?",
  scenes: [
    {
      label: "파생 이익",
      title: "파생 이익 · 각각 10",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "파생 이익은 금액이 같도록 가정했다.",
      narration: "세율을 적용하기 전에 납세자가 누구이며 어떤 계약에서 이익을 얻었는지 살핀다.",
      mentions: ["파생 이익"],
    },
    {
      label: "미국 개인",
      title: "미국 개인 · 적격 계약",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "미국 개인 사례에서는 계약이 적용 대상인지부터 살핀다.",
      narration: "파생 이익은 금액이 같도록 가정했다.",
      mentions: ["파생 이익", "미국 개인"],
    },
    {
      label: "영국 법인",
      title: "영국 법인 · 회계 손익",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "미국 개인과 영국 법인은 같은 금액에서도 서로 다른 자료를 확인한다.",
      narration: "미국 개인 사례에서는 계약이 적용 대상인지부터 살핀다.",
      mentions: ["미국 개인", "영국 법인"],
    },
  ],
};

const blackRows = [["계약과 목적", "납세자 구분"], ["연말 보유", "평가 규칙"], ["헤지 거래", "식별 시점"]] as const;

export const BOOK_BLACK: ShortExplainerSpec = {
  id: "fn-book-black",
  tag: "분류",
  question: "무엇을 먼저 확인할까?",
  scenes: [
    {
      label: "계약과 목적",
      title: "계약과 목적 · 납세자 구분",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(blackRows, 0),
      takeaway: "계약과 목적이 다르면 같은 회사에서도 처리가 달라질 수 있다.",
      narration: "연말까지 보유한 계약과 헤지 거래가 두 사례에서 어떤 기록으로 남는지 비교한다.",
      mentions: ["계약과 목적", "헤지 거래"],
    },
    {
      label: "연말 보유",
      title: "연말 보유 · 평가 규칙",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(blackRows, 1),
      takeaway: "연말 보유 계약에 어떤 평가 규칙이 적용되는지 살핀다.",
      narration: "계약과 목적이 다르면 같은 회사에서도 처리가 달라질 수 있다.",
      mentions: ["계약과 목적", "연말 보유"],
    },
    {
      label: "헤지 거래",
      title: "헤지 거래 · 식별 시점",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(blackRows, 2),
      takeaway: "헤지 거래의 식별 시점에 따라 적용할 예외가 달라질 수 있다.",
      narration: "연말 보유 계약에 어떤 평가 규칙이 적용되는지 살핀다.",
      mentions: ["연말 보유", "평가 규칙"],
    },
  ],
};

const caseRows = [["미국 개인", "순이익 10"], ["장기 60%", "이익 6"], ["단기 40%", "이익 4"]] as const;

export const BOOK_CASE: ShortExplainerSpec = {
  id: "fn-book-case",
  tag: "계산",
  question: "이익 10을 나눈다면?",
  scenes: [
    {
      label: "미국 개인",
      title: "미국 개인 · 순이익 10",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "미국 개인에게 적용되는 적격 계약의 예다.",
      narration: "이익은 같지만 장기와 단기로 나누는 경우와 회계 손익을 검토하는 경우로 갈린다.",
      mentions: ["미국 개인"],
    },
    {
      label: "장기 60%",
      title: "장기 60% · 이익 6",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "장기 60%는 세율이 아니라 손익을 분류하는 비율이다.",
      narration: "미국 개인에게 적용되는 적격 계약의 예다.",
      mentions: ["장기 60%", "장기 60%"],
    },
    {
      label: "단기 40%",
      title: "단기 40% · 이익 4",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "적격 계약의 순이익 10을 일반적인 비율로 나눴다.",
      narration: "장기 60%는 세율이 아니라 손익을 분류하는 비율이다.",
      mentions: ["순이익 10", "장기 60%"],
    },
  ],
};

const namesRows = [["위험 상쇄", "경제적 헤지"], ["회계 지정", "회계 기준"], ["세법상 식별", "방식과 시점"]] as const;

export const BOOK_NAMES: ShortExplainerSpec = {
  id: "fn-book-names",
  tag: "헤지",
  question: "회계 지정만으로 충분할까?",
  scenes: [
    {
      label: "위험 상쇄",
      title: "위험 상쇄 · 경제적 헤지",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(namesRows, 0),
      takeaway: "위험 상쇄는 거래의 경제적 효과다.",
      narration: "두 사례에서 확인한 금액과 계약 목적을 어떤 기록으로 남겨야 할까?",
      mentions: ["위험 상쇄"],
    },
    {
      label: "회계 지정",
      title: "회계 지정 · 회계 기준",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(namesRows, 1),
      takeaway: "회계 지정은 회계 기준에 따른 별도 절차다.",
      narration: "위험 상쇄는 거래의 경제적 효과다.",
      mentions: ["위험 상쇄", "회계 지정"],
    },
    {
      label: "세법상 식별",
      title: "세법상 식별 · 방식과 시점",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(namesRows, 2),
      takeaway: "회계 지정과 세법상 식별은 각각의 요건을 따진다.",
      narration: "회계 지정은 회계 기준에 따른 별도 절차다.",
      mentions: ["세법상 식별", "세법상 식별"],
    },
  ],
};

const mechanRows = [["계약 원문", "이익 10"], ["미국 사례", "평가와 식별"], ["영국 사례", "원장과 조정"]] as const;

export const BOOK_MECHAN: ShortExplainerSpec = {
  id: "fn-book-mechan",
  tag: "근거",
  question: "이익 10을 어디까지 추적할까?",
  scenes: [
    {
      label: "계약 원문",
      title: "계약 원문 · 이익 10",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "계약 원문에서 거래 조건을 확인한다.",
      narration: "같은 금액이라도 계산 근거를 되짚어 보면 필요한 자료가 다르다.",
      mentions: ["계약 원문"],
    },
    {
      label: "미국 사례",
      title: "미국 사례 · 평가와 식별",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "미국 사례에서 헤지 예외를 검토하려면 식별 시각도 필요하다.",
      narration: "계약 원문에서 거래 조건을 확인한다.",
      mentions: ["계약 원문", "미국 사례"],
    },
    {
      label: "영국 사례",
      title: "영국 사례 · 원장과 조정",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "계약 원문에 납세자와 목적, 관할, 시점을 연결해 둔다.",
      narration: "미국 사례에서 헤지 예외를 검토하려면 식별 시각도 필요하다.",
      mentions: ["계약 원문", "미국 사례"],
    },
  ],
};

const sourceRows = [["2025년", "Form 6781"], ["적격 계약", "60%·40%"], ["헤지 식별", "예외 확인"]] as const;

export const BOOK_SOURCE: ShortExplainerSpec = {
  id: "fn-book-source",
  tag: "기준",
  question: "미국 양식에는 어떻게 적힐까?",
  scenes: [
    {
      label: "2025년",
      title: "2025년 · Form 6781",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(sourceRows, 0),
      takeaway: "2025년 양식의 설명을 기준으로 살핀다.",
      narration: "미국 사례에서 구한 6과 4가 국세청(IRS) 양식의 어느 칸에 해당하는지 확인한다.",
      mentions: ["2025년"],
    },
    {
      label: "적격 계약",
      title: "적격 계약 · 60%·40%",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(sourceRows, 1),
      takeaway: "적격 계약의 일반 비율은 장기 60%와 단기 40%다.",
      narration: "2025년 양식의 설명을 기준으로 살핀다.",
      mentions: ["2025년", "적격 계약"],
    },
    {
      label: "헤지 식별",
      title: "헤지 식별 · 예외 확인",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(sourceRows, 2),
      takeaway: "Form 6781에서 적격 계약의 일반 규칙과 예외를 구분한다.",
      narration: "적격 계약의 일반 비율은 장기 60%와 단기 40%다.",
      mentions: ["Form 6781", "적격 계약"],
    },
  ],
};

const comparRows = [["영국 법인", "회계이익 10"], ["파생계약 규정", "범위 확인"], ["세법 조정", "금액 별도"]] as const;

export const BOOK_COMPAR: ShortExplainerSpec = {
  id: "fn-book-compar",
  tag: "영국",
  question: "회계이익 10은 세액일까?",
  scenes: [
    {
      label: "영국 법인",
      title: "영국 법인 · 회계이익 10",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(comparRows, 0),
      takeaway: "영국 법인은 파생계약 수익과 비용을 원장에서 확인한다.",
      narration: "영국 국세청(HMRC)의 지침에서 법인의 회계 손익이 세금 계산에 어떻게 쓰이는지 살핀다.",
      mentions: ["영국 법인"],
    },
    {
      label: "파생계약 규정",
      title: "파생계약 규정 · 범위 확인",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(comparRows, 1),
      takeaway: "파생계약 규정이 적용되는 계약인지 판단한다.",
      narration: "영국 법인은 파생계약 수익과 비용을 원장에서 확인한다.",
      mentions: ["파생계약 규정", "파생계약 규정"],
    },
    {
      label: "세법 조정",
      title: "세법 조정 · 금액 별도",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: reveal(comparRows, 2),
      takeaway: "영국 법인의 회계이익 10은 세법상 조정 전 금액이다.",
      narration: "파생계약 규정이 적용되는 계약인지 판단한다.",
      mentions: ["회계이익 10", "파생계약 규정"],
    },
  ],
};

const limitsRows = [["국경 간 거래", "관할 확인"], ["납세자 지위", "조약 적용"], ["거래연도", "양식 확인"]] as const;

export const BOOK_LIMITS: ShortExplainerSpec = {
  id: "fn-book-limits",
  tag: "한계",
  question: "신고 때 더 살필 조건은?",
  scenes: [
    {
      label: "국경 간 거래",
      title: "국경 간 거래 · 관할 확인",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(limitsRows, 0),
      takeaway: "국경 간 거래에서는 거주지와 소득 원천지를 함께 살핀다.",
      narration: "이 비교에는 실제 신고액을 정하는 데 필요한 어떤 정보가 빠져 있을까?",
      mentions: ["국경 간 거래"],
    },
    {
      label: "납세자 지위",
      title: "납세자 지위 · 조약 적용",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(limitsRows, 1),
      takeaway: "납세자 지위에 따라 신고 조건이 달라질 수 있다.",
      narration: "국경 간 거래에서는 거주지와 소득 원천지를 함께 살핀다.",
      mentions: ["국경 간 거래", "납세자 지위"],
    },
    {
      label: "거래연도",
      title: "거래연도 · 양식 확인",
      subtitle: "4.3 · 두 세무 장부",
      diagram: reveal(limitsRows, 2),
      takeaway: "거래연도와 납세자 지위에 맞는 법령과 조약을 확인해야 한다.",
      narration: "납세자 지위에 따라 신고 조건이 달라질 수 있다.",
      mentions: ["납세자 지위", "납세자 지위"],
    },
  ],
};
