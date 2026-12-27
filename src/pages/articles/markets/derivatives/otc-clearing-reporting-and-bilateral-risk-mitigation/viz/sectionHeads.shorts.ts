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

const overviRows = [["장외 계약", "100건"], ["청산 의무", "60건"], ["비청산", "40건"]] as const;

export const REP_OVERVI: ShortExplainerSpec = {
  id: "fn-rep-overvi",
  tag: "대상",
  question: "은행이 계약을 100건 맺으면?",
  scenes: [
    {
      label: "장외 계약",
      title: "장외 계약 · 100건",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "장외 계약을 맺은 은행이 상품과 거래 상대를 확인한다.",
      narration: "모든 파생상품이 거래소에서 거래되거나 중앙청산소를 거치지는 않는다.",
      mentions: ["장외 계약"],
    },
    {
      label: "청산 의무",
      title: "청산 의무 · 60건",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "청산 의무에 해당하는 계약을 먼저 센다.",
      narration: "장외 계약을 맺은 은행이 상품과 거래 상대를 확인한다.",
      mentions: ["장외 계약", "청산 의무"],
    },
    {
      label: "비청산",
      title: "비청산 · 40건",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**장외 계약**을 상품과 거래 상대에 따라 분류한다. 이 사례에선 청산 의무가 있는 계약이 60건이다.",
      narration: "청산 의무에 해당하는 계약을 먼저 센다.",
      mentions: ["장외 계약", "청산 의무"],
    },
  ],
};

const blackRows = [["계약 조건", "적용 기준"], ["의무청산", "청산소 이용"], ["비청산", "담보와 평가"]] as const;

export const REP_BLACK: ShortExplainerSpec = {
  id: "fn-rep-black",
  tag: "의무",
  question: "청산하지 않으면 무엇이 남을까?",
  scenes: [
    {
      label: "계약 조건",
      title: "계약 조건 · 적용 기준",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(blackRows, 0),
      takeaway: "계약 조건을 보고 예외에 해당하는지도 확인한다.",
      narration: "장외계약에 어떤 의무가 적용되는지 보려면 세 가지를 나눠야 한다.",
      mentions: ["계약 조건"],
    },
    {
      label: "의무청산",
      title: "의무청산 · 청산소 이용",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(blackRows, 1),
      takeaway: "의무청산 대상이면 청산회원으로 참여하거나 회원을 통해 청산소를 이용한다.",
      narration: "계약 조건을 보고 예외에 해당하는지도 확인한다.",
      mentions: ["계약 조건", "의무청산"],
    },
    {
      label: "비청산",
      title: "비청산 · 담보와 평가",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(blackRows, 2),
      takeaway: "**비청산** 계약에도 담보와 분쟁 처리, 거래보고 의무가 적용될 수 있다.",
      narration: "의무청산 대상이면 청산회원으로 참여하거나 회원을 통해 청산소를 이용한다.",
      mentions: ["의무청산", "의무청산"],
    },
  ],
};

const needRows = [["수출기업", "환위험 관리"], ["위험회피 목적", "예외 요건 확인"], ["그룹 내부 거래", "통지 여부 확인"]] as const;

export const REP_NEED: ShortExplainerSpec = {
  id: "fn-rep-need",
  tag: "예외",
  question: "수출기업이 환위험을 줄인다면?",
  scenes: [
    {
      label: "수출기업",
      title: "수출기업 · 환위험 관리",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(needRows, 0),
      takeaway: "수출기업이 환율 변동 위험을 줄이기 위해 계약을 맺었다.",
      narration: "기업이 위험을 줄일 목적으로 맺은 거래라도 적용 규정을 따로 확인한다.",
      mentions: ["수출기업"],
    },
    {
      label: "위험회피 목적",
      title: "위험회피 목적 · 예외 요건 확인",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(needRows, 1),
      takeaway: "위험회피 목적만으로 규정상 예외가 인정되는지 알 수 없다.",
      narration: "수출기업이 환율 변동 위험을 줄이기 위해 계약을 맺었다.",
      mentions: ["위험회피 목적", "위험회피 목적"],
    },
    {
      label: "그룹 내부 거래",
      title: "그룹 내부 거래 · 통지 여부 확인",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(needRows, 2),
      takeaway: "**위험회피 목적**이 있어도 청산 기준과 보고 책임을 각각 살펴야 한다.",
      narration: "위험회피 목적만으로 규정상 예외가 인정되는지 알 수 없다.",
      mentions: ["위험회피 목적", "위험회피 목적"],
    },
  ],
};

const namesRows = [["장외 거래", "의무 확인"], ["청산소 이용", "계약 상대 변경"], ["거래보고", "거래 내역 전달"]] as const;

export const REP_NAMES: ShortExplainerSpec = {
  id: "fn-rep-names",
  tag: "절차",
  question: "청산과 보고는 무엇이 다를까?",
  scenes: [
    {
      label: "장외 거래",
      title: "장외 거래 · 의무 확인",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(namesRows, 0),
      takeaway: "장외 거래에 어떤 의무가 적용되는지 판단한다.",
      narration: "계약 상대를 바꾸는 일과 정보를 보내는 일, 담보를 주고받는 일을 구분한다.",
      mentions: ["장외 거래"],
    },
    {
      label: "청산소 이용",
      title: "청산소 이용 · 계약 상대 변경",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(namesRows, 1),
      takeaway: "청산소 이용으로 원래 계약 상대가 바뀐다.",
      narration: "장외 거래에 어떤 의무가 적용되는지 판단한다.",
      mentions: ["청산소 이용", "청산소 이용"],
    },
    {
      label: "거래보고",
      title: "거래보고 · 거래 내역 전달",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(namesRows, 2),
      takeaway: "**거래보고**를 했어도 담보를 주고받거나 분쟁을 처리할 의무가 남을 수 있다.",
      narration: "청산소 이용으로 원래 계약 상대가 바뀐다.",
      mentions: ["청산소 이용", "청산소 이용"],
    },
  ],
};

const mechanRows = [["계약 100건", "식별자 확인"], ["청산 60건", "증거금 계정"], ["비청산 40건", "양쪽의 담보"]] as const;

export const REP_MECHAN: ShortExplainerSpec = {
  id: "fn-rep-mechan",
  tag: "기록",
  question: "어떤 자료를 대조할까?",
  scenes: [
    {
      label: "계약 100건",
      title: "계약 100건 · 식별자 확인",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "계약 100건을 각각 고유한 식별자로 추적한다.",
      narration: "법무와 운영, 위험관리 담당자가 같은 계약을 기준으로 기록을 대조한다.",
      mentions: ["계약 100건"],
    },
    {
      label: "청산 60건",
      title: "청산 60건 · 증거금 계정",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "청산 60건은 청산 내역과 증거금 계정을 대조한다.",
      narration: "계약 100건을 각각 고유한 식별자로 추적한다.",
      mentions: ["계약 100건", "청산 60건"],
    },
    {
      label: "비청산 40건",
      title: "비청산 40건 · 양쪽의 담보",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**계약 100건**을 빠짐없이 기록하고 보고 누락과 담보 불일치를 매일 찾는다.",
      narration: "청산 60건은 청산 내역과 증거금 계정을 대조한다.",
      mentions: ["계약 100건", "청산 60건"],
    },
  ],
};

const sourceRows = [["보고 대상", "EMIR 적용"], ["체결과 변경", "다음 영업일까지"], ["계약 종료", "다음 영업일까지"]] as const;

export const REP_SOURCE: ShortExplainerSpec = {
  id: "fn-rep-source",
  tag: "기한",
  question: "EU에서 언제까지 보고할까?",
  scenes: [
    {
      label: "보고 대상",
      title: "보고 대상 · EMIR 적용",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(sourceRows, 0),
      takeaway: "보고 대상 계약인지부터 확인한다.",
      narration: "EU에서는 청산하지 않은 계약에도 위험을 줄일 절차와 보고 의무가 남을 수 있다.",
      mentions: ["보고 대상"],
    },
    {
      label: "체결과 변경",
      title: "체결과 변경 · 다음 영업일까지",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(sourceRows, 1),
      takeaway: "체결과 변경 시점마다 보고 기한을 계산한다.",
      narration: "보고 대상 계약인지부터 확인한다.",
      mentions: ["체결과 변경", "체결과 변경"],
    },
    {
      label: "계약 종료",
      title: "계약 종료 · 다음 영업일까지",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(sourceRows, 2),
      takeaway: "**계약 종료**도 보고해야 한다. 예외에 해당하는 계약과 보고 주체를 먼저 확인한다.",
      narration: "체결과 변경 시점마다 보고 기한을 계산한다.",
      mentions: ["체결과 변경", "체결과 변경"],
    },
  ],
};

const comparRows = [["EU 기준", "60건"], ["미국 기준", "상품별 재분류"], ["최종사용자", "예외 확인"]] as const;

export const REP_COMPAR: ShortExplainerSpec = {
  id: "fn-rep-compar",
  tag: "관할",
  question: "미국에서도 60건일까?",
  scenes: [
    {
      label: "EU 기준",
      title: "EU 기준 · 60건",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(comparRows, 0),
      takeaway: "EU 기준을 적용해 청산 대상 60건을 골랐다.",
      narration: "두 시장에서 의무를 정하는 원리는 비슷하지만 실제 적용 범위는 다르다.",
      mentions: ["EU 기준", "60건"],
    },
    {
      label: "미국 기준",
      title: "미국 기준 · 상품별 재분류",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(comparRows, 1),
      takeaway: "미국 기준에서는 같은 계약도 다르게 분류될 수 있다.",
      narration: "EU 기준을 적용해 청산 대상 60건을 골랐다.",
      mentions: ["EU 기준", "미국 기준"],
    },
    {
      label: "최종사용자",
      title: "최종사용자 · 예외 확인",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: reveal(comparRows, 2),
      takeaway: "**미국 기준**에서는 금리와 신용스왑의 종류, 거래 상대와 시행일을 다시 확인한다.",
      narration: "미국 기준에서는 같은 계약도 다르게 분류될 수 있다.",
      mentions: ["미국 기준", "미국 기준"],
    },
  ],
};

const limitsRows = [["거래 정보", "저장소 보관"], ["지급 책임", "저장소 보증 없음"], ["청산소", "회원 부도 위험"]] as const;

export const REP_LIMITS: ShortExplainerSpec = {
  id: "fn-rep-limits",
  tag: "위험",
  question: "어디에 어떤 위험이 남을까?",
  scenes: [
    {
      label: "거래 정보",
      title: "거래 정보 · 저장소 보관",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(limitsRows, 0),
      takeaway: "거래 정보를 모으면 시장의 연결 관계를 볼 수 있다.",
      narration: "청산소와 저장소가 각각 어떤 위험을 줄이는지, 어디에 새로 위험이 생기는지 살핀다.",
      mentions: ["거래 정보", "청산소"],
    },
    {
      label: "지급 책임",
      title: "지급 책임 · 저장소 보증 없음",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(limitsRows, 1),
      takeaway: "지급 책임은 보고서를 받는 곳으로 넘어가지 않는다.",
      narration: "거래 정보를 모으면 시장의 연결 관계를 볼 수 있다.",
      mentions: ["거래 정보", "지급 책임"],
    },
    {
      label: "청산소",
      title: "청산소 · 회원 부도 위험",
      subtitle: "2.1 · 청산과 보고",
      diagram: reveal(limitsRows, 2),
      takeaway: "**청산소**에는 위험이 모인다. 회원의 부도와 유동성 부족, 손실 분담에 대비해야 한다.",
      narration: "지급 책임은 보고서를 받는 곳으로 넘어가지 않는다.",
      mentions: ["지급 책임", "지급 책임"],
    },
  ],
};
