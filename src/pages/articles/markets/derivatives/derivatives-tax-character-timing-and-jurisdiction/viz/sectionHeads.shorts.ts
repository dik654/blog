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

const overviRows = [["한 과세기간", "두 계약"], ["거래 이익", "12"], ["거래 손실", "5"]] as const;

export const TAX_OVERVI: ShortExplainerSpec = {
  id: "fn-tax-overvi",
  tag: "세전",
  question: "세전 순손익은 얼마일까?",
  scenes: [
    {
      label: "한 과세기간",
      title: "한 과세기간 · 두 계약",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "한 과세기간에 두 계약에서 손익이 발생했다.",
      narration: "한 해 동안 이익 12와 손실 5가 났을 때 두 나라 제도에서 각각 무엇을 확인해야 할까?",
      mentions: ["한 과세기간", "두 계약"],
    },
    {
      label: "거래 이익",
      title: "거래 이익 · 12",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "거래 이익과 손실이 각각 어느 계약에서 났는지 기록한다.",
      narration: "한 과세기간에 두 계약에서 손익이 발생했다.",
      mentions: ["한 과세기간", "거래 이익"],
    },
    {
      label: "거래 손실",
      title: "거래 손실 · 5",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**거래 이익**에서 손실을 빼면 7이다. 과세소득을 구할 때도 두 계약을 합칠 수 있는지는 따로 본다.",
      narration: "거래 이익과 손실이 각각 어느 계약에서 났는지 기록한다.",
      mentions: ["거래 이익", "거래 이익"],
    },
  ],
};

const blackRows = [["납세자", "거주지와 유형"], ["계약 분류", "소득의 성격"], ["인식 시점", "통산 가능 범위"]] as const;

export const TAX_BLACK: ShortExplainerSpec = {
  id: "fn-tax-black",
  tag: "순서",
  question: "세율보다 먼저 볼 것은?",
  scenes: [
    {
      label: "납세자",
      title: "납세자 · 거주지와 유형",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(blackRows, 0),
      takeaway: "납세자가 개인인지 법인인지 확인한다.",
      narration: "어떤 거래가 과세대상인지 정한 뒤에야 세율을 적용할 수 있다.",
      mentions: ["납세자"],
    },
    {
      label: "계약 분류",
      title: "계약 분류 · 소득의 성격",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(blackRows, 1),
      takeaway: "계약 분류에 따라 어떤 종류의 소득인지 살핀다.",
      narration: "납세자가 개인인지 법인인지 확인한다.",
      mentions: ["계약 분류", "계약 분류"],
    },
    {
      label: "인식 시점",
      title: "인식 시점 · 통산 가능 범위",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(blackRows, 2),
      takeaway: "**인식 시점**이 다르면 두 계약의 이익과 손실이 서로 다른 해에 반영될 수 있다.",
      narration: "계약 분류에 따라 어떤 종류의 소득인지 살핀다.",
      mentions: ["계약 분류", "인식 시점"],
    },
  ],
};

const caseRows = [["과세 범위", "같은 기간"], ["이익 12", "손실 5 차감"], ["세전 순손익", "7"]] as const;

export const TAX_CASE: ShortExplainerSpec = {
  id: "fn-tax-case",
  tag: "통산",
  question: "두 거래를 합칠 수 있다면?",
  scenes: [
    {
      label: "과세 범위",
      title: "과세 범위 · 같은 기간",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "과세 범위 안에서 두 계약의 통산을 허용한다고 가정한다.",
      narration: "단순히 이익에서 손실을 뺀 금액과 세금을 매길 소득을 구분한다.",
      mentions: ["과세 범위"],
    },
    {
      label: "이익 12",
      title: "이익 12 · 손실 5 차감",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "이익 12에서 같은 기간의 손실을 뺀다.",
      narration: "과세 범위 안에서 두 계약의 통산을 허용한다고 가정한다.",
      mentions: ["과세 범위", "같은 기간"],
    },
    {
      label: "세전 순손익",
      title: "세전 순손익 · 7",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**세전 순손익**과 최종 세액은 다르다. 적용할 공제와 세율을 확인해야 한다.",
      narration: "이익 12에서 같은 기간의 손실을 뺀다.",
      mentions: ["세전 순손익", "세전 순손익"],
    },
  ],
};

const picturRows = [["거래 내역", "수수료와 정산"], ["연말 보유", "시가평가 확인"], ["외화계약", "환율 근거"]] as const;

export const TAX_PICTUR: ShortExplainerSpec = {
  id: "fn-tax-pictur",
  tag: "신고",
  question: "계좌 손익을 그대로 적을까?",
  scenes: [
    {
      label: "거래 내역",
      title: "거래 내역 · 수수료와 정산",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(picturRows, 0),
      takeaway: "거래 내역에서 수수료와 정산 손익을 대조한다.",
      narration: "중개회사의 연간 거래 내역에 나온 금액이 곧바로 과세소득이 되지는 않는다.",
      mentions: ["수수료와 정산", "거래 내역"],
    },
    {
      label: "연말 보유",
      title: "연말 보유 · 시가평가 확인",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(picturRows, 1),
      takeaway: "연말 보유 계약에도 당해 연도 소득이 생길 수 있다.",
      narration: "거래 내역에서 수수료와 정산 손익을 대조한다.",
      mentions: ["수수료와 정산", "거래 내역"],
    },
    {
      label: "외화계약",
      title: "외화계약 · 환율 근거",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(picturRows, 2),
      takeaway: "**거래 내역**에 세법상 분류와 환산 기준을 표시한 뒤 신고액을 계산한다.",
      narration: "연말 보유 계약에도 당해 연도 소득이 생길 수 있다.",
      mentions: ["거래 내역", "연말 보유"],
    },
  ],
};

const namesRows = [["소득 성격", "자본이득 등"], ["인식 시점", "실현과 평가"], ["과세 관할", "거주지와 원천"]] as const;

export const TAX_NAMES: ShortExplainerSpec = {
  id: "fn-tax-names",
  tag: "구분",
  question: "세금은 무엇에 달렸을까?",
  scenes: [
    {
      label: "소득 성격",
      title: "소득 성격 · 자본이득 등",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(namesRows, 0),
      takeaway: "소득 성격에 따라 과세 범주를 확인한다.",
      narration: "세금을 계산하려면 손익의 종류와 귀속 시기, 국가별 과세 근거를 확인한다.",
      mentions: ["소득 성격"],
    },
    {
      label: "인식 시점",
      title: "인식 시점 · 실현과 평가",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(namesRows, 1),
      takeaway: "인식 시점을 알아야 어느 해의 소득인지 가릴 수 있다.",
      narration: "소득 성격에 따라 과세 범주를 확인한다.",
      mentions: ["소득 성격", "인식 시점"],
    },
    {
      label: "과세 관할",
      title: "과세 관할 · 거주지와 원천",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(namesRows, 2),
      takeaway: "**과세 관할**은 거주지 외에 소득의 원천과 조세조약의 영향도 받는다.",
      narration: "인식 시점을 알아야 어느 해의 소득인지 가릴 수 있다.",
      mentions: ["인식 시점", "과세 관할"],
    },
  ],
};

const mechanRows = [["거래 전", "계좌 명의"], ["보유 중", "정산과 비용"], ["신고 때", "환율과 분류"]] as const;

export const TAX_MECHAN: ShortExplainerSpec = {
  id: "fn-tax-mechan",
  tag: "자료",
  question: "어떤 증빙을 보관할까?",
  scenes: [
    {
      label: "거래 전",
      title: "거래 전 · 계좌 명의",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(mechanRows, 0),
      takeaway: "거래 전에는 계좌 명의와 납세자 거주지를 확인한다.",
      narration: "계약을 맺기 전부터 신고할 때까지 단계별로 어떤 정보를 남길지 살핀다.",
      mentions: ["계좌 명의", "거래 전"],
    },
    {
      label: "보유 중",
      title: "보유 중 · 정산과 비용",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(mechanRows, 1),
      takeaway: "보유 중에는 프리미엄과 행사, 양도 내역도 기록한다.",
      narration: "거래 전에는 계좌 명의와 납세자 거주지를 확인한다.",
      mentions: ["계좌 명의", "거래 전"],
    },
    {
      label: "신고 때",
      title: "신고 때 · 환율과 분류",
      subtitle: "3.3 · 손익 시점",
      diagram: reveal(mechanRows, 2),
      takeaway: "**신고 때**는 계약 식별자별로 증빙과 신고서의 금액을 연결해 둔다.",
      narration: "보유 중에는 프리미엄과 행사, 양도 내역도 기록한다.",
      mentions: ["보유 중", "신고 때"],
    },
  ],
};

const limitsRows = [["순이익 7", "거래연도"], ["통산 범위", "차감 가능 손실"], ["개인과 법인", "적용 규정"]] as const;

export const TAX_LIMITS: ShortExplainerSpec = {
  id: "fn-tax-limits",
  tag: "한계",
  question: "같은 순이익이면 세액도 같을까?",
  scenes: [
    {
      label: "순이익 7",
      title: "순이익 7 · 거래연도",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "순이익 7이 어느 거래에서 언제 나왔는지 본다.",
      narration: "계약마다 달라지는 조건과 해당 연도에 적용되는 규칙을 다시 확인한다.",
      mentions: ["순이익 7"],
    },
    {
      label: "통산 범위",
      title: "통산 범위 · 차감 가능 손실",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "통산 범위에 따라 과세소득에서 뺄 수 있는 손실이 달라진다.",
      narration: "순이익 7이 어느 거래에서 언제 나왔는지 본다.",
      mentions: ["순이익 7", "통산 범위"],
    },
    {
      label: "개인과 법인",
      title: "개인과 법인 · 적용 규정",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**순이익 7**만으로 세액을 정할 수 없다. 해당 연도의 법령과 계약 조건을 함께 살핀다.",
      narration: "통산 범위에 따라 과세소득에서 뺄 수 있는 손실이 달라진다.",
      mentions: ["순이익 7", "통산 범위"],
    },
  ],
};
