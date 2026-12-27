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

const overviRows = [["세 거래", "+12·−7·−2"], ["지급할 돈", "합계 9"], ["받을 순액", "3"]] as const;

export const NET_OVERVI: ShortExplainerSpec = {
  id: "fn-net-overvi",
  tag: "순액",
  question: "세 거래를 합치면 얼마일까?",
  scenes: [
    {
      label: "세 거래",
      title: "세 거래 · +12·−7·−2",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "세 거래는 같은 기본계약 아래에 있다고 가정한다.",
      narration: "계약을 종료하면서 한꺼번에 상계하면 받을 금액과 지급할 금액이 어떻게 바뀌는지 살핀다.",
      mentions: ["세 거래"],
    },
    {
      label: "지급할 돈",
      title: "지급할 돈 · 합계 9",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "지급할 돈은 7과 2를 합친 9다.",
      narration: "세 거래는 같은 기본계약 아래에 있다고 가정한다.",
      mentions: ["지급할 돈", "지급할 돈"],
    },
    {
      label: "받을 순액",
      title: "받을 순액 · 3",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**세 거래**를 종료해 일괄상계할 수 있다면 12에서 지급할 돈 9를 뺀다.",
      narration: "지급할 돈은 7과 2를 합친 9다.",
      mentions: ["지급할 돈", "지급할 돈"],
    },
  ],
};

const blackRows = [["상계 묶음", "거래와 담보"], ["계약 당사자", "법인과 지점"], ["파산 절차", "적용 법률"]] as const;

export const NET_BLACK: ShortExplainerSpec = {
  id: "fn-net-black",
  tag: "준거법",
  question: "계약 문구만으로 충분할까?",
  scenes: [
    {
      label: "상계 묶음",
      title: "상계 묶음 · 거래와 담보",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(blackRows, 0),
      takeaway: "상계 묶음에 어떤 거래와 담보가 들어가는지 살핀다.",
      narration: "순액을 실제로 청구하려면 어떤 법적 요건을 갖춰야 하는지 확인한다.",
      mentions: ["거래와 담보", "상계 묶음"],
    },
    {
      label: "계약 당사자",
      title: "계약 당사자 · 법인과 지점",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(blackRows, 1),
      takeaway: "계약 당사자의 설립국과 지점 소재지를 확인한다.",
      narration: "상계 묶음에 어떤 거래와 담보가 들어가는지 살핀다.",
      mentions: ["거래와 담보", "계약 당사자"],
    },
    {
      label: "파산 절차",
      title: "파산 절차 · 적용 법률",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(blackRows, 2),
      takeaway: "**파산 절차**에서 상계할 수 있는지와 계약 종료가 일시적으로 정지되는지를 확인한다.",
      narration: "계약 당사자의 설립국과 지점 소재지를 확인한다.",
      mentions: ["계약 당사자", "계약 당사자"],
    },
  ],
};

const picturRows = [["부도 발생", "종료 가능 확인"], ["같은 시점", "가치 평가"], ["같은 통화", "순액 결제"]] as const;

export const NET_PICTUR: ShortExplainerSpec = {
  id: "fn-net-pictur",
  tag: "종료",
  question: "부도 뒤에는 어떻게 합칠까?",
  scenes: [
    {
      label: "부도 발생",
      title: "부도 발생 · 종료 가능 확인",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(picturRows, 0),
      takeaway: "부도 발생 시점에 계약을 종료할 수 있는지 먼저 확인한다.",
      narration: "계약을 종료하면서 상계하려면 계산에 앞서 계약과 법률이 정한 절차를 따라야 한다.",
      mentions: ["부도 발생"],
    },
    {
      label: "같은 시점",
      title: "같은 시점 · 가치 평가",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(picturRows, 1),
      takeaway: "같은 시점을 기준으로 여러 거래의 가치를 평가한다.",
      narration: "부도 발생 시점에 계약을 종료할 수 있는지 먼저 확인한다.",
      mentions: ["부도 발생", "같은 시점"],
    },
    {
      label: "같은 통화",
      title: "같은 통화 · 순액 결제",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(picturRows, 2),
      takeaway: "**같은 통화**로 환산한 뒤 합친다. 종료 통지와 산정 기준은 약정과 현지법을 따른다.",
      narration: "같은 시점을 기준으로 여러 거래의 가치를 평가한다.",
      mentions: ["같은 시점", "같은 통화"],
    },
  ],
};

const namesRows = [["법률의견", "대상 계약"], ["집행 가능성", "도산법 검토"], ["규제 인정", "감독기관 판단"]] as const;

export const NET_NAMES: ShortExplainerSpec = {
  id: "fn-net-names",
  tag: "구분",
  question: "어떤 문서가 필요할까?",
  scenes: [
    {
      label: "법률의견",
      title: "법률의견 · 대상 계약",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(namesRows, 0),
      takeaway: "법률의견이 어떤 거래를 대상으로 검토했는지 살핀다.",
      narration: "계약을 집행할 권리와 감독기관의 협력은 별개다.",
      mentions: ["법률의견"],
    },
    {
      label: "집행 가능성",
      title: "집행 가능성 · 도산법 검토",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(namesRows, 1),
      takeaway: "집행 가능성은 파산할 때 적용되는 법률에도 달려 있다.",
      narration: "법률의견이 어떤 거래를 대상으로 검토했는지 살핀다.",
      mentions: ["집행 가능성", "집행 가능성"],
    },
    {
      label: "규제 인정",
      title: "규제 인정 · 감독기관 판단",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(namesRows, 2),
      takeaway: "**법률의견**으로 상계가 가능한지 살피고 감독기관이 정한 증거금 요건을 별도로 확인한다.",
      narration: "집행 가능성은 파산할 때 적용되는 법률에도 달려 있다.",
      mentions: ["집행 가능성", "집행 가능성"],
    },
  ],
};

const mechanRows = [["기존 상계", "순액 3"], ["지점 추가", "의견 범위 검토"], ["근거 불충분", "총액 12 점검"]] as const;

export const NET_MECHAN: ShortExplainerSpec = {
  id: "fn-net-mechan",
  tag: "재검토",
  question: "새 지점이 생기면?",
  scenes: [
    {
      label: "기존 상계",
      title: "기존 상계 · 순액 3",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "기존 상계가 유효할 때와 아닐 때의 노출을 함께 기록한다.",
      narration: "거래 금액을 기록할 때 상계의 근거도 함께 보관하고 갱신한다.",
      mentions: ["기존 상계"],
    },
    {
      label: "지점 추가",
      title: "지점 추가 · 의견 범위 검토",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "지점 추가로 적용할 법이 달라지는지 법무팀이 확인한다.",
      narration: "기존 상계가 유효할 때와 아닐 때의 노출을 함께 기록한다.",
      mentions: ["기존 상계", "지점 추가"],
    },
    {
      label: "근거 불충분",
      title: "근거 불충분 · 총액 12 점검",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**지점 추가**로 기존 의견을 쓸 수 없게 되면 총액을 기준으로 담보와 한도를 다시 계산한다.",
      narration: "지점 추가로 적용할 법이 달라지는지 법무팀이 확인한다.",
      mentions: ["지점 추가", "지점 추가"],
    },
  ],
};

const sourceRows = [["여러 거래", "한 순채무"], ["국제 원칙", "제도 설계"], ["실제 집행", "각국의 법"]] as const;

export const NET_SOURCE: ShortExplainerSpec = {
  id: "fn-net-source",
  tag: "국제 원칙",
  question: "국제 원칙만으로 집행할까?",
  scenes: [
    {
      label: "여러 거래",
      title: "여러 거래 · 한 순채무",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(sourceRows, 0),
      takeaway: "여러 거래를 합쳐 하나의 순채무가 남는 과정을 살핀다.",
      narration: "국제 원칙이 설명하는 기능과 각국 법률의 역할을 구분한다.",
      mentions: ["여러 거래", "국제 원칙"],
    },
    {
      label: "국제 원칙",
      title: "국제 원칙 · 제도 설계",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(sourceRows, 1),
      takeaway: "국제 원칙이 해당 국가의 법률을 대신하지는 않는다.",
      narration: "여러 거래를 합쳐 하나의 순채무가 남는 과정을 살핀다.",
      mentions: ["여러 거래", "국제 원칙"],
    },
    {
      label: "실제 집행",
      title: "실제 집행 · 각국의 법",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(sourceRows, 2),
      takeaway: "**국제 원칙**은 여러 거래의 종료와 합산을 설명한다. 실제 집행에는 현지 법률과 계약이 중요하다.",
      narration: "국제 원칙이 해당 국가의 법률을 대신하지는 않는다.",
      mentions: ["여러 거래", "국제 원칙"],
    },
  ],
};

const comparRows = [["본국과 현지", "요건 대조"], ["결과가 유사", "현지 규칙 인정"], ["지점과 자회사", "적용 범위 확인"]] as const;

export const NET_COMPAR: ShortExplainerSpec = {
  id: "fn-net-compar",
  tag: "감독",
  question: "본국은 현지 규칙을 인정할까?",
  scenes: [
    {
      label: "본국과 현지",
      title: "본국과 현지 · 요건 대조",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(comparRows, 0),
      takeaway: "본국과 현지 감독기관이 충돌하는 요건을 확인한다.",
      narration: "한 계약에 여러 나라의 증거금 규칙이 적용될 때 감독기관이 어떻게 협력하는지 살핀다.",
      mentions: ["본국과 현지"],
    },
    {
      label: "결과가 유사",
      title: "결과가 유사 · 현지 규칙 인정",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(comparRows, 1),
      takeaway: "결과가 유사하면 본국이 현지 규칙 준수를 인정할 수 있다.",
      narration: "본국과 현지 감독기관이 충돌하는 요건을 확인한다.",
      mentions: ["본국과 현지", "결과가 유사"],
    },
    {
      label: "지점과 자회사",
      title: "지점과 자회사 · 적용 범위 확인",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(comparRows, 2),
      takeaway: "**현지 규칙 인정** 여부와 담보의 소유권은 서로 다른 문제다.",
      narration: "결과가 유사하면 본국이 현지 규칙 준수를 인정할 수 있다.",
      mentions: ["현지 규칙 인정", "결과가 유사"],
    },
  ],
};

const limitsRows = [["기존 의견", "당사자와 상품"], ["법 개정", "예외 재검토"], ["근거 변경", "담보와 한도"]] as const;

export const NET_LIMITS: ShortExplainerSpec = {
  id: "fn-net-limits",
  tag: "갱신",
  question: "법률의견은 언제 다시 볼까?",
  scenes: [
    {
      label: "기존 의견",
      title: "기존 의견 · 당사자와 상품",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(limitsRows, 0),
      takeaway: "기존 의견에서 검토한 계약 문서의 판본을 확인한다.",
      narration: "법률의견의 전제와 변경 사항을 거래별 위험 기록에 함께 남긴다.",
      mentions: ["기존 의견"],
    },
    {
      label: "법 개정",
      title: "법 개정 · 예외 재검토",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(limitsRows, 1),
      takeaway: "법 개정이 기존 상계의 효력에 미치는 영향을 다시 살핀다.",
      narration: "기존 의견에서 검토한 계약 문서의 판본을 확인한다.",
      mentions: ["기존 의견", "법 개정"],
    },
    {
      label: "근거 변경",
      title: "근거 변경 · 담보와 한도",
      subtitle: "2.2 · 상계의 효력",
      diagram: reveal(limitsRows, 2),
      takeaway: "**법 개정**뿐 아니라 법인과 상품이 달라졌을 때도 법률의견의 적용 범위를 다시 확인한다.",
      narration: "법 개정이 기존 상계의 효력에 미치는 영향을 다시 살핀다.",
      mentions: ["법 개정", "법 개정"],
    },
  ],
};
