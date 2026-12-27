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

const overviRows = [["기업의 거래", "기준자산 확인"], ["금리스왑", "CFTC"], ["단일 회사 신용", "SEC"]] as const;

export const FCM_OVERVI: ShortExplainerSpec = {
  id: "fn-fcm-overvi",
  tag: "계약",
  question: "스왑은 누가 감독할까?",
  scenes: [
    {
      label: "기업의 거래",
      title: "기업의 거래 · 기준자산 확인",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(overviRows, 0),
      takeaway: "기업의 거래를 구분하려면 기준자산부터 확인한다.",
      narration: "미국의 파생상품 감독기관을 찾으려면 계약이 어떤 자산을 기준으로 하는지부터 살핀다.",
      mentions: ["기업의 거래"],
    },
    {
      label: "금리스왑",
      title: "금리스왑 · CFTC",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(overviRows, 1),
      takeaway: "금리스왑은 일반적으로 상품선물거래위원회가 감독한다.",
      narration: "기업의 거래를 구분하려면 기준자산부터 확인한다.",
      mentions: ["기업의 거래", "금리스왑"],
    },
    {
      label: "단일 회사 신용",
      title: "단일 회사 신용 · SEC",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(overviRows, 2),
      takeaway: "**금리스왑**과 특정 회사의 증권에 기초한 신용스왑은 관할 기관이 다르다.",
      narration: "금리스왑은 일반적으로 상품선물거래위원회가 감독한다.",
      mentions: ["금리스왑", "금리스왑"],
    },
  ],
};

const blackRows = [["상품 관할", "계약 분류"], ["딜러", "거래 자격"], ["중개회사", "고객자금 구분"]] as const;

export const FCM_BLACK: ShortExplainerSpec = {
  id: "fn-fcm-black",
  tag: "역할",
  question: "누가 무엇을 확인할까?",
  scenes: [
    {
      label: "상품 관할",
      title: "상품 관할 · 계약 분류",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(blackRows, 0),
      takeaway: "상품 관할을 찾으면 어떤 등록이 필요한지 알 수 있다.",
      narration: "하나의 거래라도 상품 관할과 딜러의 의무, 고객자금 보관 규칙을 각각 확인해야 한다.",
      mentions: ["상품 관할", "딜러"],
    },
    {
      label: "딜러",
      title: "딜러 · 거래 자격",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(blackRows, 1),
      takeaway: "딜러가 고객에게 위험과 이해충돌을 설명하는지 살핀다.",
      narration: "상품 관할을 찾으면 어떤 등록이 필요한지 알 수 있다.",
      mentions: ["상품 관할", "딜러"],
    },
    {
      label: "중개회사",
      title: "중개회사 · 고객자금 구분",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(blackRows, 2),
      takeaway: "**딜러**의 영업행위와 선물중개회사의 자금 보관에 적용되는 규칙을 구분한다.",
      narration: "딜러가 고객에게 위험과 이해충돌을 설명하는지 살핀다.",
      mentions: ["중개회사", "중개회사"],
    },
  ],
};

const namesRows = [["담당 기관", "등록 확인"], ["판매 과정", "설명 의무"], ["선물 계좌", "분리 보관"]] as const;

export const FCM_NAMES: ShortExplainerSpec = {
  id: "fn-fcm-names",
  tag: "보호",
  question: "등록이 손실을 막아 줄까?",
  scenes: [
    {
      label: "담당 기관",
      title: "담당 기관 · 등록 확인",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(namesRows, 0),
      takeaway: "담당 기관이 상품에 따라 달라진다.",
      narration: "상품과 판매 과정, 자산 보관에 적용되는 제도를 구분한다.",
      mentions: ["담당 기관", "판매 과정"],
    },
    {
      label: "판매 과정",
      title: "판매 과정 · 설명 의무",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(namesRows, 1),
      takeaway: "판매 과정에서는 거래 상대의 자격과 주요 위험을 확인한다.",
      narration: "담당 기관이 상품에 따라 달라진다.",
      mentions: ["담당 기관", "판매 과정"],
    },
    {
      label: "선물 계좌",
      title: "선물 계좌 · 분리 보관",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(namesRows, 2),
      takeaway: "**분리 보관**은 고객의 재산을 회사 자산과 구분한다. 투자 손실은 여전히 고객 몫이다.",
      narration: "판매 과정에서는 거래 상대의 자격과 주요 위험을 확인한다.",
      mentions: ["판매 과정", "분리 보관"],
    },
  ],
};

const mechanRows = [["선물 계좌", "입금 100"], ["증거금", "20"], ["여유 자금", "80"]] as const;

export const FCM_MECHAN: ShortExplainerSpec = {
  id: "fn-fcm-mechan",
  tag: "추적",
  question: "선물 계좌에는 얼마가 남을까?",
  scenes: [
    {
      label: "선물 계좌",
      title: "선물 계좌 · 입금 100",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "두 스왑 외에 선물 계좌에도 현금을 맡긴 예다.",
      narration: "계약을 분류하면 확인할 문서와 보관 계정, 분쟁 절차가 달라진다.",
      mentions: ["선물 계좌"],
    },
    {
      label: "증거금",
      title: "증거금 · 20",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "증거금을 반영한 뒤 여유 자금도 고객의 돈으로 기록한다.",
      narration: "두 스왑 외에 선물 계좌에도 현금을 맡긴 예다.",
      mentions: ["선물 계좌", "여유 자금"],
    },
    {
      label: "여유 자금",
      title: "여유 자금 · 80",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**선물 계좌**에서는 증거금과 거래 손익을 추적하고 두 스왑의 확인서는 따로 대조한다.",
      narration: "증거금을 반영한 뒤 여유 자금도 고객의 돈으로 기록한다.",
      mentions: ["선물 계좌", "여유 자금"],
    },
  ],
};

const sourceRows = [["SEC 안내", "관할 분류"], ["딜러 규칙", "위험과 공시"], ["일일 평가가격", "청산 여부 확인"]] as const;

export const FCM_SOURCE: ShortExplainerSpec = {
  id: "fn-fcm-source",
  tag: "근거",
  question: "안내와 규칙은 어떻게 다를까?",
  scenes: [
    {
      label: "SEC 안내",
      title: "SEC 안내 · 관할 분류",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(sourceRows, 0),
      takeaway: "SEC 안내는 증권기반스왑이 어느 기관의 관할인지 설명한다.",
      narration: "일반 스왑과 증권기반스왑에는 서로 다른 규칙이 적용된다.",
      mentions: ["SEC 안내"],
    },
    {
      label: "딜러 규칙",
      title: "딜러 규칙 · 위험과 공시",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(sourceRows, 1),
      takeaway: "딜러 규칙에는 거래 상대의 자격 확인과 위험 공시가 포함된다.",
      narration: "SEC 안내는 증권기반스왑이 어느 기관의 관할인지 설명한다.",
      mentions: ["SEC 안내", "딜러 규칙"],
    },
    {
      label: "일일 평가가격",
      title: "일일 평가가격 · 청산 여부 확인",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(sourceRows, 2),
      takeaway: "**딜러 규칙**을 확인해야 일일 평가가격을 누구에게 언제 제공하는지 알 수 있다.",
      narration: "딜러 규칙에는 거래 상대의 자격 확인과 위험 공시가 포함된다.",
      mentions: ["일일 평가가격", "일일 평가가격"],
    },
  ],
};

const comparRows = [["고객자금", "100"], ["분리 계정", "상계 제한"], ["자금 부족", "전액 반환 불확실"]] as const;

export const FCM_COMPAR: ShortExplainerSpec = {
  id: "fn-fcm-compar",
  tag: "분리",
  question: "선물중개회사가 파산하면?",
  scenes: [
    {
      label: "고객자금",
      title: "고객자금 · 100",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: reveal(comparRows, 0),
      takeaway: "고객자금은 회사의 운영자금과 구별해야 한다.",
      narration: "판매할 때 어떤 설명을 들었는지와 별도로 자금 보관 규칙의 범위를 확인한다.",
      mentions: ["고객자금"],
    },
    {
      label: "분리 계정",
      title: "분리 계정 · 상계 제한",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: reveal(comparRows, 1),
      takeaway: "은행과 청산소는 분리 계정의 돈으로 중개회사의 빚을 갚을 수 없다.",
      narration: "고객자금은 회사의 운영자금과 구별해야 한다.",
      mentions: ["분리 계정", "분리 계정"],
    },
    {
      label: "자금 부족",
      title: "자금 부족 · 전액 반환 불확실",
      subtitle: "1.4 · 고객 자금 (가정)",
      diagram: reveal(comparRows, 2),
      takeaway: "**분리 계정**에 고객자금을 기록해도 파산 때 부족분이 있으면 전액이 즉시 돌아오지 않을 수 있다.",
      narration: "은행과 청산소는 분리 계정의 돈으로 중개회사의 빚을 갚을 수 없다.",
      mentions: ["분리 계정", "분리 계정"],
    },
  ],
};

const limitsRows = [["고객 현금", "분리 보관"], ["회사 자금 전용", "위험 감소"], ["시장 손실", "고객 부담"]] as const;

export const FCM_LIMITS: ShortExplainerSpec = {
  id: "fn-fcm-limits",
  tag: "손실",
  question: "분리 보관으로 무엇을 막을까?",
  scenes: [
    {
      label: "고객 현금",
      title: "고객 현금 · 분리 보관",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(limitsRows, 0),
      takeaway: "고객 현금이 어느 계정에 있는지 확인한다.",
      narration: "등록과 분리 보관, 정보 공시가 줄이는 위험은 서로 다르다.",
      mentions: ["고객 현금", "분리 보관"],
    },
    {
      label: "회사 자금 전용",
      title: "회사 자금 전용 · 위험 감소",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(limitsRows, 1),
      takeaway: "회사 자금 전용 위험을 줄이려면 자체 자금과 고객자금을 구분한다.",
      narration: "고객 현금이 어느 계정에 있는지 확인한다.",
      mentions: ["회사 자금 전용", "회사 자금 전용"],
    },
    {
      label: "시장 손실",
      title: "시장 손실 · 고객 부담",
      subtitle: "1.4 · 고객 자금",
      diagram: reveal(limitsRows, 2),
      takeaway: "**시장 손실**은 감독기관 등록과 분리 보관으로 없앨 수 없다.",
      narration: "회사 자금 전용 위험을 줄이려면 자체 자금과 고객자금을 구분한다.",
      mentions: ["회사 자금 전용", "회사 자금 전용"],
    },
  ],
};
