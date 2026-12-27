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

const todayRows = [["가격 하락", "자기 몫 감소"], ["상환 요구", "오늘 낼 돈"], ["현금 부족", "매각 가능성"]] as const;

export const COLLAT_TODAY: ShortExplainerSpec = {
  id: "fn-collat-today",
  tag: "현금",
  question: "만기 전에 팔게 되는 이유는?",
  scenes: [
    {
      label: "가격 하락",
      title: "가격이 먼저 내린다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(todayRows, 0),
      takeaway: "가격 하락으로 자산에서 빚을 뺀 자기 몫이 줄어든다.",
      narration: "가격 하락으로 담보 가치가 줄면 계약 조건도 다시 확인한다.",
      mentions: ["가격 하락"],
    },
    {
      label: "상환 요구",
      title: "계약상 기한을 확인한다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(todayRows, 1),
      takeaway: "상환 요구가 오면 매각 손익과 별도로 오늘 낼 돈을 따진다.",
      narration: "가격 하락으로 자산에서 빚을 뺀 자기 몫이 줄어든다.",
      mentions: ["오늘 낼 돈", "가격 하락"],
    },
    {
      label: "현금 부족",
      title: "기다릴 수 있을까?",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(todayRows, 2),
      takeaway: "현금 부족 때문에 투자자가 회복 전 자산을 팔아야 할 수 있다.",
      narration: "현금 부족 때문에 가격이 회복되기 전에 팔아야 할 수 있다.",
      mentions: ["현금 부족", "현금 부족"],
    },
  ],
};

const dailyRows = [["투자자", "자산과 빚"], ["대출자", "처분할 가치"], ["한도 초과", "추가 납입"]] as const;

export const COLLAT_DAILY: ShortExplainerSpec = {
  id: "fn-collat-daily",
  tag: "비교",
  question: "가격을 매일 확인하는 이유는?",
  scenes: [
    {
      label: "투자자",
      title: "자기 돈에 빚을 더한다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(dailyRows, 0),
      takeaway: "투자자는 자기 돈과 빌린 돈을 합쳐 자산을 산다.",
      narration: "투자자가 빚을 내서 산 자산을 대출자는 담보로 본다.",
      mentions: ["투자자", "대출자"],
    },
    {
      label: "대출자",
      title: "담보를 평가한다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(dailyRows, 1),
      takeaway: "대출자는 자산을 팔아 회수할 수 있는 금액을 따진다.",
      narration: "투자자는 자기 돈과 빌린 돈을 합쳐 자산을 산다.",
      mentions: ["투자자", "대출자"],
    },
    {
      label: "한도 초과",
      title: "한도와 빚을 비교한다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(dailyRows, 2),
      takeaway: "한도 초과 때 현금이나 담보를 더 내야 할 수 있다.",
      narration: "대출자는 처분할 가치를 따져 한도 초과분을 확인한다.",
      mentions: ["처분할 가치", "한도 초과"],
    },
  ],
};

const limitRows = [["자산 90억", "한도 80%"], ["허용액 72억", "빚 80억"], ["초과액", "8억 원"]] as const;

export const COLLAT_LIMIT: ShortExplainerSpec = {
  id: "fn-collat-limit",
  tag: "한도",
  question: "대출 한도를 어떻게 계산할까?",
  scenes: [
    {
      label: "자산 90억",
      title: "인정 비율을 곱한다",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: reveal(limitRows, 0),
      takeaway: "자산 90억 원에 80%를 곱한다.",
      narration: "자산 90억 원에서 빚을 빼는 계산과 한도 80%를 적용하는 계산을 구분한다.",
      mentions: ["자산 90억", "한도 80%"],
    },
    {
      label: "허용액 72억",
      title: "대출 잔액과 견준다",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: reveal(limitRows, 1),
      takeaway: "빚 80억 원은 허용액 72억 원을 넘는다.",
      narration: "자산 90억 원에 80%를 곱한다.",
      mentions: ["허용액 72억", "허용액 72억"],
    },
    {
      label: "초과액",
      title: "차액을 구한다",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: reveal(limitRows, 2),
      takeaway: "8억 원을 갚으면 나머지 빚이 한도와 같아진다.",
      narration: "빚 80억 원에서 허용액 72억 원을 빼면 8억 원을 더 갚아야 한다.",
      mentions: ["허용액 72억", "허용액 72억"],
    },
  ],
};

const termsRows = [["레버리지", "손익 확대"], ["담보 여력", "기준까지 여유"], ["마진콜", "추가 납입 요구"]] as const;

export const COLLAT_TERMS: ShortExplainerSpec = {
  id: "fn-collat-terms",
  tag: "용어",
  question: "세 용어는 어디에 쓰일까?",
  scenes: [
    {
      label: "레버리지",
      title: "손익 변동을 본다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(termsRows, 0),
      takeaway: "빚으로 더 큰 자산을 보유하는 것이 레버리지다.",
      narration: "레버리지는 자기 몫의 손익을 키운다. 담보 여력은 추가 납입 시점에 영향을 준다.",
      mentions: ["담보 여력", "레버리지"],
    },
    {
      label: "담보 여력",
      title: "계약 조건을 살핀다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(termsRows, 1),
      takeaway: "담보 여력은 인정받은 가치에서 필요한 담보액을 뺀 값이다.",
      narration: "빚으로 더 큰 자산을 보유하는 것이 레버리지다.",
      mentions: ["담보 여력", "담보 여력"],
    },
    {
      label: "마진콜",
      title: "추가 납입을 요청한다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(termsRows, 2),
      takeaway: "돈이나 담보를 더 넣으라는 요구가 마진콜이다.",
      narration: "담보 여력이 부족해 돈이나 자산을 더 내라는 요구가 마진콜이다.",
      mentions: ["담보 여력", "담보 여력"],
    },
  ],
};

const usRows = [["미국 신용계좌", "유지 기준 미달"], ["증권사 권한", "사전 연락 없이"], ["담보 처분", "가격 회복 전"]] as const;

export const COLLAT_US: ShortExplainerSpec = {
  id: "fn-collat-us",
  tag: "미국 공시",
  question: "미국 공시는 무엇을 알릴까?",
  scenes: [
    {
      label: "미국 신용계좌",
      title: "적용 대상을 살핀다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(usRows, 0),
      takeaway: "미국 신용계좌의 유지 기준 미달을 가정한다.",
      narration: "미국 신용계좌의 공시를 확인한다. 앞서 계산한 대출 한도는 설명용 가정이다.",
      mentions: ["유지 기준 미달", "미국 신용계좌"],
    },
    {
      label: "증권사 권한",
      title: "처분 권한을 확인한다",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(usRows, 1),
      takeaway: "증권사가 사전 연락 없이 고객의 자산을 팔 수 있다.",
      narration: "미국 신용계좌의 유지 기준 미달을 가정한다.",
      mentions: ["유지 기준 미달", "사전 연락 없이"],
    },
    {
      label: "담보 처분",
      title: "가격 회복을 기다릴 수 있을까?",
      subtitle: "7.3 · 담보 부족",
      diagram: reveal(usRows, 2),
      takeaway: "계약에서 정한 담보 처분이 가격 회복 전에 이뤄질 수 있다.",
      narration: "미국 신용계좌에서는 증권사가 사전 연락 없이 처분할 수 있다.",
      mentions: ["사전 연락 없이", "미국 신용계좌"],
    },
  ],
};
