import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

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

const deskRows = [["은행 창구", "받을 돈"], ["예금", "은행이 갚음"], ["펀드", "운용 결과"]] as const;

export const CLAIM_DESK: ShortExplainerSpec = {
  id: "fn-claim-desk",
  tag: "창구",
  question: "같은 은행이면 같을까?",
  scenes: [
    {
      label: "은행 창구",
      title: "다음 해 받을 돈",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(deskRows, 0),
      takeaway: "같은 은행 창구에서 두 계약을 맺었다. 각각 받을 돈이 어디에서 나올까?",
      narration: "예금 계약을 맺은 은행은 원리금을 갚을 의무가 있다.",
      mentions: ["은행 창구", "받을 돈"],
    },
    {
      label: "예금",
      title: "예금이 남긴 의무",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(deskRows, 1),
      takeaway: "예금은 은행이 고객에게 원리금을 갚아야 한다.",
      narration: "같은 은행 창구에서 두 계약을 맺었다. 각각 받을 돈이 어디에서 나올까?",
      mentions: ["은행 창구", "받을 돈"],
    },
    {
      label: "펀드",
      title: "펀드의 지급 재원",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(deskRows, 2),
      takeaway: "펀드 지분의 가치는 운용 결과에 따라 오르거나 내린다.",
      narration: "같은 은행 창구에서 가입해도 펀드로 받을 돈은 운용 결과에 따라 달라진다.",
      mentions: ["은행 창구", "운용 결과"],
    },
  ],
};

const issuerRows = [["증권 한 건", "누구의 의무?"], ["판매사", "상품 소개"], ["발행자", "약정액 지급"]] as const;

export const CLAIM_ISSUER: ShortExplainerSpec = {
  id: "fn-product-issuer",
  tag: "지급자",
  question: "증권 대금은 누가 갚을까?",
  scenes: [
    {
      label: "증권 한 건",
      title: "계약 상대방",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(issuerRows, 0),
      takeaway: "증권 한 건에서 판매사와 발행자가 맡은 역할을 찾는다.",
      narration: "판매사에 수수료를 내더라도 약정액 지급 의무가 누구에게 있는지 별도로 확인한다.",
      mentions: ["증권 한 건", "판매사"],
    },
    {
      label: "판매사",
      title: "상품을 소개한다",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(issuerRows, 1),
      takeaway: "판매사는 계약을 소개하고 수수료를 받을 수 있다.",
      narration: "증권 한 건에서 판매사와 발행자가 맡은 역할을 찾는다.",
      mentions: ["증권 한 건", "판매사"],
    },
    {
      label: "발행자",
      title: "약속한 돈을 갚는다",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(issuerRows, 2),
      takeaway: "발행자가 약정액 지급 의무를 지는 계약이라면 그 회사가 돈을 갚을 능력을 살펴야 한다.",
      narration: "증권을 소개한 판매사와 돈을 갚을 발행자가 다를 수 있다.",
      mentions: ["약정액 지급", "판매사"],
    },
  ],
};

const exitRows = [["계약서", "지급 시점"], ["만기", "약정 조건"], ["중도 해지", "해지액과 비용"]] as const;

export const CLAIM_EXIT: ShortExplainerSpec = {
  id: "fn-claim-exit",
  tag: "시점",
  question: "먼저 끝내면 얼마일까?",
  scenes: [
    {
      label: "계약서",
      title: "날짜를 고른다",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(exitRows, 0),
      takeaway: "계약서에서 지급 시점과 그때의 지급 조건을 짝짓는다.",
      narration: "만기까지 기다려야 적용되는 약정 조건이 있을 수 있다.",
      mentions: ["지급 시점", "계약서"],
    },
    {
      label: "만기",
      title: "만기일에 받는 돈",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(exitRows, 1),
      takeaway: "만기에 약정 조건을 충족하면 계산식에 따라 얼마를 받는지 확인한다.",
      narration: "계약서에서 지급 시점과 그때의 지급 조건을 짝짓는다.",
      mentions: ["지급 시점", "약정 조건"],
    },
    {
      label: "중도 해지",
      title: "그 전에 받는 돈",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(exitRows, 2),
      takeaway: "중도 해지 때는 해지액과 비용에 따라 손에 쥘 돈이 달라진다.",
      narration: "계약서에서 중도 해지 때 받을 금액과 비용을 따로 찾는다.",
      mentions: ["해지액과 비용", "중도 해지"],
    },
  ],
};

const timeRows = [["필요한 돈", "시기"], ["다음 달 생활비", "제때 인출"], ["사고 비용", "위험 분담"]] as const;

export const CLAIM_TIME: ShortExplainerSpec = {
  id: "fn-claim-time",
  tag: "시기",
  question: "필요할 때 꺼낼 수 있을까?",
  scenes: [
    {
      label: "필요한 돈",
      title: "지출을 두 갈래로",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(timeRows, 0),
      takeaway: "필요한 돈의 액수와 쓸 시기를 떠올려 보자.",
      narration: "여럿이 위험을 나눠 부담하는 계약에는 사고로 인정할 조건이 붙는다.",
      mentions: ["필요한 돈", "시기"],
    },
    {
      label: "다음 달 생활비",
      title: "예정된 지출",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(timeRows, 1),
      takeaway: "다음 달 생활비는 지출일에 맞춰 인출할 수 있어야 한다.",
      narration: "필요한 돈의 액수와 쓸 시기를 떠올려 보자.",
      mentions: ["다음 달 생활비", "다음 달 생활비"],
    },
    {
      label: "사고 비용",
      title: "우연한 사고",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(timeRows, 2),
      takeaway: "사고 비용은 시기를 정하기 어려워 위험 분담 계약이 쓰인다.",
      narration: "다음 달 생활비는 제때 인출할 수 있어야 한다. 사고 비용은 발생 시점부터 불확실하다.",
      mentions: ["다음 달 생활비", "다음 달 생활비"],
    },
  ],
};

const pensionRows = [["퇴직연금", "급여의 기준"], ["확정급여", "급여 산식"], ["확정기여", "적립·운용 결과"]] as const;

export const CLAIM_PENSION: ShortExplainerSpec = {
  id: "fn-claim-pension",
  tag: "연금",
  question: "연금은 어떻게 정할까?",
  scenes: [
    {
      label: "퇴직연금",
      title: "퇴직할 때 받을 돈",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(pensionRows, 0),
      takeaway: "퇴직연금에서 약속하는 것이 무엇인지 찾는다.",
      narration: "연금 계좌 안에 어떤 상품을 담았는지도 구별한다.",
      mentions: ["퇴직연금"],
    },
    {
      label: "확정급여",
      title: "산식을 약속한다",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(pensionRows, 1),
      takeaway: "확정급여에서는 같은 운용 손실만큼 급여가 자동으로 줄지 않는다.",
      narration: "급여 산식과 별개로 적립이 부족하지 않은지 살핀다.",
      mentions: ["급여 산식", "확정급여"],
    },
    {
      label: "확정기여",
      title: "운용 성과를 반영한다",
      subtitle: "4.1 · 지급 방향",
      diagram: reveal(pensionRows, 2),
      takeaway: "확정기여에서는 적립한 돈을 운용한 결과가 급여에 반영된다.",
      narration: "확정급여는 급여 산식을 약속하고 확정기여는 적립액과 운용 결과에 따라 급여가 달라진다.",
      mentions: ["급여 산식", "확정급여"],
    },
  ],
};

const termRows = [["원금 지급 약속", "발행자 신용"], ["만기 이행", "1000만 원"], ["중도상환 예시", "960만 원"]] as const;

export const CLAIM_TERM: ShortExplainerSpec = {
  id: "fn-claim-term",
  tag: "조건",
  question: "원금을 반드시 받을까?",
  scenes: [
    {
      label: "원금 지급 약속",
      title: "두 조건을 분리한다",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: reveal(termRows, 0),
      takeaway: "원금 지급 약속에는 정해진 시점과 발행자 신용이라는 조건이 붙는다.",
      narration: "중도상환액은 가정이다. 발행자에게 지급할 능력이 있는지도 살펴야 한다.",
      mentions: ["원금 지급 약속", "발행자 신용"],
    },
    {
      label: "만기 이행",
      title: "만기에 이행한 경우",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: reveal(termRows, 1),
      takeaway: "발행자가 만기에 약속대로 갚으면 1000만 원을 받는다.",
      narration: "원금 지급 약속에는 정해진 시점과 발행자 신용이라는 조건이 붙는다.",
      mentions: ["원금 지급 약속", "1000만 원"],
    },
    {
      label: "중도상환 예시",
      title: "만기 전에 나간 경우",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: reveal(termRows, 2),
      takeaway: "중도상환액이 960만 원이라면 원금보다 40만 원 적다.",
      narration: "만기에 1000만 원을 약속한 증권이라도 중도상환 때 960만 원으로 평가될 수 있다.",
      mentions: ["1000만 원", "960만 원"],
    },
  ],
};

const flowRows = [["수익과 손실", "보유 자산"], ["리츠 임대료 100", "지출 뒤 25"], ["MMF 1000만 원", "손실 뒤 995만 원"]] as const;

export const CLAIM_FLOW: ShortExplainerSpec = {
  id: "fn-claim-flow",
  tag: "재원",
  question: "상품의 수익은 어디서 올까?",
  scenes: [
    {
      label: "수익과 손실",
      title: "재원을 확인한다",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: reveal(flowRows, 0),
      takeaway: "수익과 손실을 계산하려면 보유 자산에서 생긴 돈과 빠져나간 돈을 찾는다.",
      narration: "리츠에서 현금 25가 남는 계산과 펀드 지분이 995만 원으로 줄어드는 예는 별개다.",
      mentions: ["수익과 손실", "보유 자산"],
    },
    {
      label: "리츠 임대료 100",
      title: "임대료에서 지출을 뺀다",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: reveal(flowRows, 1),
      takeaway: "리츠 임대료 100에서 운영비 30과 이자 20, 수선 지출 25를 빼면 25가 남는다.",
      narration: "실제 배당 기준이나 세무상 이익과는 다를 수 있다.",
      mentions: ["리츠 임대료 100", "리츠 임대료 100"],
    },
    {
      label: "MMF 1000만 원",
      title: "펀드에서 손실이 났다면",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: reveal(flowRows, 2),
      takeaway: "MMF 1000만 원이 995만 원으로 줄면 5만 원을 잃는다.",
      narration: "단기 자산을 담아도 은행 예금처럼 보호되지 않는다.",
      mentions: ["MMF 1000만 원", "MMF 1000만 원"],
    },
  ],
};
