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

const overviRows = [["현금 100", "30배"], ["노출 3,000", "손실 30"], ["남은 자금", "70"]] as const;

export const CFD_OVERVI: ShortExplainerSpec = {
  id: "fn-cfd-overvi",
  tag: "노출",
  question: "환율이 1% 하락하면?",
  scenes: [
    {
      label: "현금 100",
      title: "현금 100 · 30배",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "현금 100을 넣고 주요 통화쌍의 환율 상승에 노출됐다고 가정한다.",
      narration: "기초자산 가격이 조금만 움직여도 계좌 자금은 크게 줄 수 있다.",
      mentions: ["현금 100"],
    },
    {
      label: "노출 3,000",
      title: "노출 3,000 · 손실 30",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "노출 3,000에 하락률 1%를 곱하면 손실은 30이다.",
      narration: "현금 100을 넣고 주요 통화쌍의 환율 상승에 노출됐다고 가정한다.",
      mentions: ["노출 3,000", "노출 3,000"],
    },
    {
      label: "남은 자금",
      title: "남은 자금 · 70",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**노출 3,000**인 매수 계약에서 환율이 1% 내리면 비용을 빼기 전 자금은 70이다.",
      narration: "노출 3,000에 하락률 1%를 곱하면 손실은 30이다.",
      mentions: ["노출 3,000", "노출 3,000"],
    },
  ],
};

const blackRows = [["거래 전", "적정성 심사"], ["거래 중", "강제 청산"], ["청산 뒤", "잔액 보호"]] as const;

export const CFD_BLACK: ShortExplainerSpec = {
  id: "fn-cfd-black",
  tag: "시점",
  question: "언제 어떤 보호를 받을까?",
  scenes: [
    {
      label: "거래 전",
      title: "거래 전 · 적정성 심사",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(blackRows, 0),
      takeaway: "거래 전에는 상품 이해도와 위험 경고를 확인한다.",
      narration: "소매 고객을 보호하는 장치마다 작동하는 시점과 대상이 다르다.",
      mentions: ["거래 전"],
    },
    {
      label: "거래 중",
      title: "거래 중 · 강제 청산",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(blackRows, 1),
      takeaway: "거래 중에는 계좌 전체의 자금과 필요 증거금을 비교한다.",
      narration: "거래 전에는 상품 이해도와 위험 경고를 확인한다.",
      mentions: ["거래 전", "거래 중"],
    },
    {
      label: "청산 뒤",
      title: "청산 뒤 · 잔액 보호",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(blackRows, 2),
      takeaway: "**잔액 보호**는 손실이 해당 계좌 자금을 넘어 빚으로 남는 범위를 제한한다.",
      narration: "거래 중에는 계좌 전체의 자금과 필요 증거금을 비교한다.",
      mentions: ["잔액 보호", "거래 중"],
    },
  ],
};

const caseRows = [["필요 증거금", "100"], ["청산 기준", "50%인 50"], ["자금 70", "기준선 위"]] as const;

export const CFD_CASE: ShortExplainerSpec = {
  id: "fn-cfd-case",
  tag: "기준선",
  question: "자금 70이면 청산할까?",
  scenes: [
    {
      label: "필요 증거금",
      title: "필요 증거금 · 100",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(caseRows, 0),
      takeaway: "필요 증거금은 처음과 똑같이 100으로 가정한다.",
      narration: "매수 포지션이 하나인 계좌를 가정해 손실과 강제 청산 기준을 계산한다.",
      mentions: ["필요 증거금", "청산 기준"],
    },
    {
      label: "청산 기준",
      title: "청산 기준 · 50%인 50",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(caseRows, 1),
      takeaway: "청산 기준은 필요 증거금의 절반이다.",
      narration: "필요 증거금은 처음과 똑같이 100으로 가정한다.",
      mentions: ["필요 증거금", "청산 기준"],
    },
    {
      label: "자금 70",
      title: "자금 70 · 기준선 위",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(caseRows, 2),
      takeaway: "**자금 70**은 이 사례에서 청산선보다 20 많다. 다른 거래와 비용이 있으면 결과가 달라진다.",
      narration: "청산 기준은 필요 증거금의 절반이다.",
      mentions: ["필요 증거금", "청산 기준"],
    },
  ],
};

const needRows = [["영구선물", "계약 확인"], ["지급 구조", "가격차와 배율"], ["적용 여부", "국가별 조치"]] as const;

export const CFD_NEED: ShortExplainerSpec = {
  id: "fn-cfd-need",
  tag: "영구선물",
  question: "만기가 없으면 CFD일까?",
  scenes: [
    {
      label: "영구선물",
      title: "영구선물 · 계약 확인",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(needRows, 0),
      takeaway: "영구선물이라는 이름만으로는 적용 규칙을 알 수 없다.",
      narration: "규제 대상인지 확인하려면 상품명과 함께 계약 내용을 읽어야 한다.",
      mentions: ["영구선물"],
    },
    {
      label: "지급 구조",
      title: "지급 구조 · 가격차와 배율",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(needRows, 1),
      takeaway: "지급 구조와 담보, 청산 조건과 계약 상대를 확인한다.",
      narration: "영구선물이라는 이름만으로는 적용 규칙을 알 수 없다.",
      mentions: ["지급 구조", "지급 구조"],
    },
    {
      label: "적용 여부",
      title: "적용 여부 · 국가별 조치",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(needRows, 2),
      takeaway: "**영구선물**도 레버리지를 적용한 가격 차이를 지급한다면 CFD 정의에 해당할 수 있다.",
      narration: "지급 구조와 담보, 청산 조건과 계약 상대를 확인한다.",
      mentions: ["지급 구조", "지급 구조"],
    },
  ],
};

const namesRows = [["소매 고객", "지식과 경험"], ["판매 조건", "레버리지 한도"], ["계좌 자금", "손실 한도"]] as const;

export const CFD_NAMES: ShortExplainerSpec = {
  id: "fn-cfd-names",
  tag: "대상",
  question: "누구를 보호하는 장치일까?",
  scenes: [
    {
      label: "소매 고객",
      title: "소매 고객 · 지식과 경험",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(namesRows, 0),
      takeaway: "소매 고객이 상품의 위험을 이해할 지식과 경험이 있는지 살핀다.",
      narration: "고객의 상품 이해도와 판매 조건, 손실에 따른 채무를 나눠 본다.",
      mentions: ["지식과 경험", "소매 고객"],
    },
    {
      label: "판매 조건",
      title: "판매 조건 · 레버리지 한도",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(namesRows, 1),
      takeaway: "판매 조건에는 기초자산에 따라 다른 레버리지 한도가 포함된다.",
      narration: "소매 고객이 상품의 위험을 이해할 지식과 경험이 있는지 살핀다.",
      mentions: ["레버리지 한도", "지식과 경험"],
    },
    {
      label: "계좌 자금",
      title: "계좌 자금 · 손실 한도",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(namesRows, 2),
      takeaway: "**소매 고객**의 상품 이해도와 거래 조건, 잔액에 따른 보호를 구분한다.",
      narration: "판매 조건에는 기초자산에 따라 다른 레버리지 한도가 포함된다.",
      mentions: ["레버리지 한도", "소매 고객"],
    },
  ],
};

const mechanRows = [["주문 전", "위험 경고"], ["환율 1% 하락", "손실 30"], ["청산 단계", "체결 가격"]] as const;

export const CFD_MECHAN: ShortExplainerSpec = {
  id: "fn-cfd-mechan",
  tag: "기록",
  question: "어떤 기록이 증거가 될까?",
  scenes: [
    {
      label: "주문 전",
      title: "주문 전 · 위험 경고",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "주문 전에는 위험 경고와 질문에 대한 답을 남긴다.",
      narration: "한 계좌에 여러 보호 장치가 어떤 순서로 적용되는지 살핀다.",
      mentions: ["위험 경고", "주문 전"],
    },
    {
      label: "환율 1% 하락",
      title: "환율 1% 하락 · 손실 30",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "환율 1% 하락으로 생긴 손실 30과 거래 비용을 따로 계산한다.",
      narration: "주문 전에는 위험 경고와 질문에 대한 답을 남긴다.",
      mentions: ["환율 1% 하락", "환율 1% 하락"],
    },
    {
      label: "청산 단계",
      title: "청산 단계 · 체결 가격",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**청산 단계**에서는 계좌 자금이 줄어든 과정과 실제 체결 가격을 기록한다.",
      narration: "환율 1% 하락으로 생긴 손실 30과 거래 비용을 따로 계산한다.",
      mentions: ["환율 1% 하락", "환율 1% 하락"],
    },
  ],
};

const sourceRows = [["영구계약", "법적 정의"], ["CFD에 해당", "보호 규칙"], ["비권유 거래", "적정성 심사"]] as const;

export const CFD_SOURCE: ShortExplainerSpec = {
  id: "fn-cfd-source",
  tag: "제도",
  question: "EU의 안내는 어디까지일까?",
  scenes: [
    {
      label: "영구계약",
      title: "영구계약 · 법적 정의",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(sourceRows, 0),
      takeaway: "영구계약이 어느 나라의 어떤 규정을 적용받는지 살핀다.",
      narration: "이름이 다른 상품에도 기존 CFD 보호 규칙이 적용될 수 있는 범위를 확인한다.",
      mentions: ["영구계약"],
    },
    {
      label: "CFD에 해당",
      title: "CFD에 해당 · 보호 규칙",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(sourceRows, 1),
      takeaway: "CFD에 해당하면 강제 청산과 잔액 보호, 판매 유인 금지 등을 확인한다.",
      narration: "영구계약이 어느 나라의 어떤 규정을 적용받는지 살핀다.",
      mentions: ["CFD에 해당", "CFD에 해당"],
    },
    {
      label: "비권유 거래",
      title: "비권유 거래 · 적정성 심사",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(sourceRows, 2),
      takeaway: "**비권유 거래**에서도 복잡한 상품은 고객이 위험을 이해할 수 있는지 확인한다.",
      narration: "CFD에 해당하면 강제 청산과 잔액 보호, 판매 유인 금지 등을 확인한다.",
      mentions: ["CFD에 해당", "CFD에 해당"],
    },
  ],
};

const comparRows = [["영국 소매 CFD", "기초자산 확인"], ["배율 상한", "30배∼2배"], ["청산선", "필요액의 50%"]] as const;

export const CFD_COMPAR: ShortExplainerSpec = {
  id: "fn-cfd-compar",
  tag: "규정",
  question: "영국에서 30배는 항상 될까?",
  scenes: [
    {
      label: "영국 소매 CFD",
      title: "영국 소매 CFD · 기초자산 확인",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(comparRows, 0),
      takeaway: "영국 소매 CFD의 기초자산별 한도를 확인한다.",
      narration: "EU에서 시작한 보호 장치가 영국에서 어떻게 작동하는지 본다.",
      mentions: ["영국 소매 CFD"],
    },
    {
      label: "배율 상한",
      title: "배율 상한 · 30배∼2배",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(comparRows, 1),
      takeaway: "배율 상한은 모든 상품에 동일하지 않다.",
      narration: "영국 소매 CFD의 기초자산별 한도를 확인한다.",
      mentions: ["영국 소매 CFD", "배율 상한"],
    },
    {
      label: "청산선",
      title: "청산선 · 필요액의 50%",
      subtitle: "1.2 · 계좌 손실",
      diagram: reveal(comparRows, 2),
      takeaway: "**청산선** 아래로 순자산이 떨어지면 시장 상황이 허용하는 즉시 포지션을 정리해야 한다.",
      narration: "배율 상한은 모든 상품에 동일하지 않다.",
      mentions: ["배율 상한", "배율 상한"],
    },
  ],
};

const limitsRows = [["처음 넣은 돈", "100"], ["잔액 보호", "계좌 빚 제한"], ["남은 자금", "0일 수도 있음"]] as const;

export const CFD_LIMITS: ShortExplainerSpec = {
  id: "fn-cfd-limits",
  tag: "손실",
  question: "원금도 보호될까?",
  scenes: [
    {
      label: "처음 넣은 돈",
      title: "처음 넣은 돈 · 100",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "처음 넣은 돈은 손실이 나면 줄어든다.",
      narration: "계좌의 돈이 0에 가까워지는 것과 손실이 빚으로 남는 것을 구분한다.",
      mentions: ["처음 넣은 돈"],
    },
    {
      label: "잔액 보호",
      title: "잔액 보호 · 계좌 빚 제한",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "잔액 보호는 해당 CFD 계좌 자금을 넘는 손실을 제한한다.",
      narration: "처음 넣은 돈은 손실이 나면 줄어든다.",
      mentions: ["처음 넣은 돈", "잔액 보호"],
    },
    {
      label: "남은 자금",
      title: "남은 자금 · 0일 수도 있음",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**잔액 보호**가 있어도 원금을 전부 잃을 수 있다. 거래 비용도 고려해야 한다.",
      narration: "잔액 보호는 해당 CFD 계좌 자금을 넘는 손실을 제한한다.",
      mentions: ["잔액 보호", "잔액 보호"],
    },
  ],
};
