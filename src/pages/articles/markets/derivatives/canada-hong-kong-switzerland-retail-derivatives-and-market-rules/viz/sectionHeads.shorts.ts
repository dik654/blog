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

const overviRows = [["예치금 20", "5배 노출"], ["시장 노출", "100"], ["12% 하락", "손실 12"]] as const;

export const LAW_OVERVI: ShortExplainerSpec = {
  id: "fn-law-overvi",
  tag: "노출",
  question: "예치금이 얼마나 줄어들까?",
  scenes: [
    {
      label: "예치금 20",
      title: "예치금 20 · 5배 노출",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "예치금 20의 다섯 배만큼 가격 변동에 노출된다고 하자.",
      narration: "손실을 10까지 감당할 수 있다고 밝힌 고객에게 시장 노출이 100인 거래를 제안했다고 하자.",
      mentions: ["예치금 20", "시장 노출"],
    },
    {
      label: "시장 노출",
      title: "시장 노출 · 100",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "시장 노출 100에 하락률을 곱해 단순 손실을 구한다.",
      narration: "예치금 20의 다섯 배만큼 가격 변동에 노출된다고 하자.",
      mentions: ["예치금 20", "시장 노출"],
    },
    {
      label: "12% 하락",
      title: "12% 하락 · 손실 12",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**예치금 20**으로 100에 노출되면 단순 손실 12가 한도 10을 넘는다.",
      narration: "시장 노출 100에 하락률을 곱해 단순 손실을 구한다.",
      mentions: ["예치금 20", "시장 노출"],
    },
  ],
};

const blackRows = [["거래 조건", "관할 확인"], ["고객 분류", "일반과 전문"], ["서비스 종류", "권유와 실행"]] as const;

export const LAW_BLACK: ShortExplainerSpec = {
  id: "fn-law-black",
  tag: "구분",
  question: "어떤 정보를 먼저 모을까?",
  scenes: [
    {
      label: "거래 조건",
      title: "거래 조건 · 관할 확인",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(blackRows, 0),
      takeaway: "거래 조건을 확인할 때는 어느 법인과 계약했는지도 본다.",
      narration: "고객에게 제공하는 서비스와 상품의 종류부터 확인한다.",
      mentions: ["거래 조건"],
    },
    {
      label: "고객 분류",
      title: "고객 분류 · 일반과 전문",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(blackRows, 1),
      takeaway: "고객 분류에 따라 적용되는 보호 의무가 달라질 수 있다.",
      narration: "거래 조건을 확인할 때는 어느 법인과 계약했는지도 본다.",
      mentions: ["거래 조건", "고객 분류"],
    },
    {
      label: "서비스 종류",
      title: "서비스 종류 · 권유와 실행",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(blackRows, 2),
      takeaway: "**거래 조건**에 따라 고객과 서비스, 상품에 관한 규칙을 살핀다.",
      narration: "고객 분류에 따라 적용되는 보호 의무가 달라질 수 있다.",
      mentions: ["거래 조건", "고객 분류"],
    },
  ],
};

const caseRows = [["노출 100", "12% 하락"], ["단순 손실", "12"], ["고객 한도 10", "2 초과"]] as const;

export const LAW_CASE: ShortExplainerSpec = {
  id: "fn-law-case",
  tag: "초과액",
  question: "한도를 얼마나 넘을까?",
  scenes: [
    {
      label: "노출 100",
      title: "노출 100 · 12% 하락",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "노출 100에 가격 하락률을 곱한다.",
      narration: "레버리지 거래에서 생길 수 있는 손실을 고객이 밝힌 한도와 같은 단위로 비교한다.",
      mentions: ["노출 100"],
    },
    {
      label: "단순 손실",
      title: "단순 손실 · 12",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "단순 손실에는 환율과 수수료, 강제청산 효과를 넣지 않았다.",
      narration: "노출 100에 가격 하락률을 곱한다.",
      mentions: ["노출 100", "단순 손실"],
    },
    {
      label: "고객 한도 10",
      title: "고객 한도 10 · 2 초과",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**단순 손실** 12에서 고객 한도 10을 빼면 초과액은 2다.",
      narration: "단순 손실에는 환율과 수수료, 강제청산 효과를 넣지 않았다.",
      mentions: ["고객 한도 10", "고객 한도 10"],
    },
  ],
};

const needRows = [["보유 자산", "분류 요건"], ["상품 지식", "구조 이해"], ["손실 감당력", "추가 납입"]] as const;

export const LAW_NEED: ShortExplainerSpec = {
  id: "fn-law-need",
  tag: "지식",
  question: "자산이 많으면 잘 알까?",
  scenes: [
    {
      label: "보유 자산",
      title: "보유 자산 · 분류 요건",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(needRows, 0),
      takeaway: "보유 자산은 법률상 고객 분류에 쓰일 수 있다.",
      narration: "법에서 정한 자산 기준과 특정 상품을 이해하는 능력은 별개다.",
      mentions: ["보유 자산"],
    },
    {
      label: "상품 지식",
      title: "상품 지식 · 구조 이해",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(needRows, 1),
      takeaway: "상품 지식은 특정 파생상품의 구조를 이해하는지로 따로 본다.",
      narration: "보유 자산은 법률상 고객 분류에 쓰일 수 있다.",
      mentions: ["보유 자산", "상품 지식"],
    },
    {
      label: "손실 감당력",
      title: "손실 감당력 · 추가 납입",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(needRows, 2),
      takeaway: "**보유 자산**만으로는 상품 지식과 손실 감당력을 알 수 없다.",
      narration: "상품 지식은 특정 파생상품의 구조를 이해하는지로 따로 본다.",
      mentions: ["손실 감당력", "손실 감당력"],
    },
  ],
};

const namesRows = [["스위스 자문", "대상 범위"], ["개별 거래", "지식과 경험"], ["포트폴리오", "재무·목표도"]] as const;

export const LAW_NAMES: ShortExplainerSpec = {
  id: "fn-law-names",
  tag: "검사",
  question: "누구에게 무엇을 물을까?",
  scenes: [
    {
      label: "스위스 자문",
      title: "스위스 자문 · 대상 범위",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(namesRows, 0),
      takeaway: "스위스 자문에서 어느 범위의 거래를 고려하는지 확인한다.",
      narration: "각 제도가 어떤 정보를 바탕으로 판단하는지 살핀다.",
      mentions: ["스위스 자문"],
    },
    {
      label: "개별 거래",
      title: "개별 거래 · 지식과 경험",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(namesRows, 1),
      takeaway: "개별 거래 자문에서는 지식과 경험으로 적정성을 판단한다.",
      narration: "스위스 자문에서 어느 범위의 거래를 고려하는지 확인한다.",
      mentions: ["스위스 자문", "지식과 경험"],
    },
    {
      label: "포트폴리오",
      title: "포트폴리오 · 재무·목표도",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(namesRows, 2),
      takeaway: "**스위스 자문**이 포트폴리오 전체를 고려하면 재무상황과 목표도 확인한다.",
      narration: "개별 거래 자문에서는 지식과 경험으로 적정성을 판단한다.",
      mentions: ["스위스 자문", "지식과 경험"],
    },
  ],
};

const mechanRows = [["손실 12", "한도 10"], ["거래 전", "판단 근거"], ["거래 뒤", "평가와 민원"]] as const;

export const LAW_MECHAN: ShortExplainerSpec = {
  id: "fn-law-mechan",
  tag: "기록",
  question: "어떤 근거를 남길까?",
  scenes: [
    {
      label: "손실 12",
      title: "손실 12 · 한도 10",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "손실 12를 한도와 대조한 결과를 남긴다.",
      narration: "국경을 넘는 거래라면 먼저 어느 관할의 규칙을 적용할지 판단한다.",
      mentions: ["손실 12"],
    },
    {
      label: "거래 전",
      title: "거래 전 · 판단 근거",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "거래 전에는 고객 분류와 서비스 종류도 기록한다.",
      narration: "손실 12를 한도와 대조한 결과를 남긴다.",
      mentions: ["손실 12", "거래 전"],
    },
    {
      label: "거래 뒤",
      title: "거래 뒤 · 평가와 민원",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**거래 전** 판단 근거와 거래 뒤 결과를 관할별 보존 의무에 맞춰 기록한다.",
      narration: "거래 전에는 고객 분류와 서비스 종류도 기록한다.",
      mentions: ["판단 근거", "거래 전"],
    },
  ],
};

const sourceRows = [["NI 93-101", "당사자 지위"], ["비적격", "추가 보호"], ["일부 적격", "포기 여부"]] as const;

export const LAW_SOURCE: ShortExplainerSpec = {
  id: "fn-law-source",
  tag: "규정",
  question: "캐나다의 추가 보호 대상은?",
  scenes: [
    {
      label: "NI 93-101",
      title: "NI 93-101 · 당사자 지위",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(sourceRows, 0),
      takeaway: "NI 93-101의 적용 범위와 당사자 지위를 확인한다.",
      narration: "캐나다 장외파생상품 영업행위 기준 중 당사자에 따라 달라지는 의무를 살핀다.",
      mentions: ["NI 93-101", "당사자 지위"],
    },
    {
      label: "비적격",
      title: "비적격 · 추가 보호",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(sourceRows, 1),
      takeaway: "비적격 당사자에게는 거래 적합성 등을 확인하는 추가 보호가 적용된다.",
      narration: "NI 93-101의 적용 범위와 당사자 지위를 확인한다.",
      mentions: ["NI 93-101", "당사자 지위"],
    },
    {
      label: "일부 적격",
      title: "일부 적격 · 포기 여부",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(sourceRows, 2),
      takeaway: "**일부 적격** 당사자도 보호를 포기하지 않았다면 추가 의무가 적용된다.",
      narration: "비적격 당사자에게는 거래 적합성 등을 확인하는 추가 보호가 적용된다.",
      mentions: ["추가 보호", "일부 적격"],
    },
  ],
};

const comparRows = [["홍콩 선물", "거래소·권유"], ["복잡상품", "지식 확인"], ["단순 실행", "사전 고지"]] as const;

export const LAW_COMPAR: ShortExplainerSpec = {
  id: "fn-law-compar",
  tag: "조건",
  question: "홍콩과 스위스는 어떻게 다를까?",
  scenes: [
    {
      label: "홍콩 선물",
      title: "홍콩 선물 · 거래소·권유",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(comparRows, 0),
      takeaway: "홍콩 선물은 거래소와 권유 여부도 살핀다.",
      narration: "복잡상품에 관한 규정과 서비스별 검사 의무는 적용 조건이 다르다.",
      mentions: ["홍콩 선물", "복잡상품"],
    },
    {
      label: "복잡상품",
      title: "복잡상품 · 지식 확인",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(comparRows, 1),
      takeaway: "복잡상품에 해당하면 어떤 요건이 적용되는지 확인한다.",
      narration: "홍콩 선물은 거래소와 권유 여부도 살핀다.",
      mentions: ["홍콩 선물", "복잡상품"],
    },
    {
      label: "단순 실행",
      title: "단순 실행 · 사전 고지",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(comparRows, 2),
      takeaway: "스위스에서 주문의 **단순 실행**이나 전달만 맡는다면 검사 생략을 미리 알린다.",
      narration: "복잡상품에 해당하면 어떤 요건이 적용되는지 확인한다.",
      mentions: ["단순 실행", "단순 실행"],
    },
  ],
};

const limitsRows = [["거래 시점", "현행 규칙"], ["회사 정보", "면허와 법인"], ["거래 장소", "관할과 예외"]] as const;

export const LAW_LIMITS: ShortExplainerSpec = {
  id: "fn-law-limits",
  tag: "한계",
  question: "비교표로 결론을 낼 수 있을까?",
  scenes: [
    {
      label: "거래 시점",
      title: "거래 시점 · 현행 규칙",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(limitsRows, 0),
      takeaway: "거래 시점에 시행 중인 규정과 유예 기간을 살핀다.",
      narration: "고객의 거주지와 회사의 면허, 실제 서비스를 제공한 장소도 확인해야 한다.",
      mentions: ["거래 시점"],
    },
    {
      label: "회사 정보",
      title: "회사 정보 · 면허와 법인",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(limitsRows, 1),
      takeaway: "회사 정보에서 면허와 계약 법인을 확인한다.",
      narration: "거래 시점에 시행 중인 규정과 유예 기간을 살핀다.",
      mentions: ["거래 시점", "회사 정보"],
    },
    {
      label: "거래 장소",
      title: "거래 장소 · 관할과 예외",
      subtitle: "1.2 · 손실 한도",
      diagram: reveal(limitsRows, 2),
      takeaway: "**거래 시점**의 규칙과 적용 예외를 확인하기 전에는 허용 여부를 단정할 수 없다.",
      narration: "회사 정보에서 면허와 계약 법인을 확인한다.",
      mentions: ["거래 시점", "회사 정보"],
    },
  ],
};
