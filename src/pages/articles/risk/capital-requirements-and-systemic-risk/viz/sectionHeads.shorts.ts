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

const spillRows = [["은행의 선택", "대출 확대"], ["미결제 대금", "상대방 손실"], ["예금자 불안", "다른 은행 인출"]] as const;

export const BANKCAP_SPILL: ShortExplainerSpec = {
  id: "fn-bankcap-spill",
  tag: "외부효과",
  question: "은행 밖의 비용은 무엇일까?",
  scenes: [
    {
      label: "은행의 선택",
      title: "은행이 대출을 늘린다",
      subtitle: "7.2 · 손실 흡수",
      diagram: reveal(spillRows, 0),
      takeaway: "은행의 선택에 따라 이익과 위험이 달라진다.",
      narration: "미결제 대금과 급매 외에 예금자 불안으로 인출이 번지는 경로도 있다.",
      mentions: ["은행의 선택", "미결제 대금"],
    },
    {
      label: "미결제 대금",
      title: "결제할 돈이 남았다",
      subtitle: "7.2 · 손실 흡수",
      diagram: reveal(spillRows, 1),
      takeaway: "은행이 부실해지면 미결제 대금을 못 받은 쪽도 손실을 입을 수 있다.",
      narration: "은행의 선택에 따라 이익과 위험이 달라진다.",
      mentions: ["은행의 선택", "미결제 대금"],
    },
    {
      label: "예금자 불안",
      title: "인출이 퍼진다",
      subtitle: "7.2 · 손실 흡수",
      diagram: reveal(spillRows, 2),
      takeaway: "예금자 불안 때문에 비슷해 보이는 다른 은행에도 인출이 몰릴 수 있다.",
      narration: "다른 은행 인출까지 번지면 결정에 참여하지 않은 쪽도 비용을 치른다.",
      mentions: ["다른 은행 인출", "예금자 불안"],
    },
  ],
};

const weightsRows = [["자본 8", "총자산 100"], ["위험가중 50", "비율 16%"], ["위험가중 100", "비율 8%"]] as const;

export const BANKCAP_WEIGHTS: ShortExplainerSpec = {
  id: "fn-bankcap-weights",
  tag: "위험 가중",
  question: "가중치가 분모를 어떻게 바꿀까?",
  scenes: [
    {
      label: "자본 8",
      title: "자본과 자산을 고정한다",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: reveal(weightsRows, 0),
      takeaway: "자본 8과 총자산 100을 유지하고 구성만 바꾼다.",
      narration: "국채와 대출을 반씩 담은 경우와 전부 대출인 경우를 비교한다. 위험 가중치는 예시다.",
      mentions: ["총자산 100", "자본 8"],
    },
    {
      label: "위험가중 50",
      title: "국채와 대출을 반씩 담는다",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: reveal(weightsRows, 1),
      takeaway: "국채 가중치가 0이면 대출만 남아 위험가중 50이 된다. 자본비율은 16%다.",
      narration: "자본 8과 총자산 100을 유지하고 구성만 바꾼다.",
      mentions: ["총자산 100", "위험가중 50"],
    },
    {
      label: "위험가중 100",
      title: "전부 대출로 바꾼다",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: reveal(weightsRows, 2),
      takeaway: "대출 가중치가 100%라면 위험가중 100이 되고 자본비율은 8%다.",
      narration: "자본 8이 같아도 위험가중자산이 두 배면 비율은 절반이다.",
      mentions: ["위험가중 100", "위험가중 100"],
    },
  ],
};

const cashRows = [["대출 회수", "다음 달"], ["예금 인출", "오늘"], ["현금 부족", "급매 위험"]] as const;

export const BANKCAP_CASH: ShortExplainerSpec = {
  id: "fn-bankcap-cash",
  tag: "유동성",
  question: "만기가 어긋나면 어떻게 될까?",
  scenes: [
    {
      label: "대출 회수",
      title: "대출금은 나중에 받는다",
      subtitle: "7.2 · 손실 흡수",
      diagram: reveal(cashRows, 0),
      takeaway: "대출 회수 예정일은 다음 달이라고 가정한다.",
      narration: "급매 위험을 줄이려면 손실을 견딜 자본과 당장 지급할 자산을 따로 확인해야 한다.",
      mentions: ["대출 회수", "다음 달"],
    },
    {
      label: "예금 인출",
      title: "예금주가 더 일찍 찾는다",
      subtitle: "7.2 · 손실 흡수",
      diagram: reveal(cashRows, 1),
      takeaway: "예금 인출은 오늘 해야 하므로 대출 회수까지 기다릴 수 없다.",
      narration: "대출 회수 예정일은 다음 달이라고 가정한다.",
      mentions: ["대출 회수", "예금 인출"],
    },
    {
      label: "현금 부족",
      title: "현금을 구할 방법을 찾는다",
      subtitle: "7.2 · 손실 흡수",
      diagram: reveal(cashRows, 2),
      takeaway: "현금 부족 때 급히 팔 수 있는 자산과 안정적으로 조달한 자금이 필요하다.",
      narration: "예금 인출이 대출 회수보다 앞서면 자본이 충분해도 지급이 막힐 수 있다.",
      mentions: ["대출 회수", "예금 인출"],
    },
  ],
};
