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

const commonRows = [["각 30%", "평균 상관 0.3"], ["종목 20개", "약 17.4%"], ["더 늘리면", "약 16.4%"]] as const;

export const RISKMIX_COMMON: ShortExplainerSpec = {
  id: "fn-riskmix-common",
  tag: "시장 위험",
  question: "종목을 늘려도 무엇이 남을까?",
  scenes: [
    {
      label: "각 30%",
      title: "같은 비중으로 담는다",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: reveal(commonRows, 0),
      takeaway: "종목의 변동성은 각 30%, 평균 상관은 0.3이라고 가정한다.",
      narration: "각 30%인 사례에서 표준편차는 평균 공분산의 제곱근에 가까워진다. CAPM은 시장 위험에 보상을 매긴다.",
      mentions: ["각 30%"],
    },
    {
      label: "종목 20개",
      title: "스무 종목의 표준편차",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: reveal(commonRows, 1),
      takeaway: "종목 20개에서는 표준편차가 약 17.4%다.",
      narration: "종목의 변동성은 각 30%, 평균 상관은 0.3이라고 가정한다.",
      mentions: ["약 17.4%", "종목 20개"],
    },
    {
      label: "더 늘리면",
      title: "계속 늘려 본다",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: reveal(commonRows, 2),
      takeaway: "더 늘리면 표준편차가 약 16.4%에 가까워진다.",
      narration: "평균 상관 0.3이 유지되면 종목을 더 늘려도 시장 공통의 변동이 남는다.",
      mentions: ["평균 상관 0.3", "약 16.4%"],
    },
  ],
};

const crisisRows = [["같은 20개", "각 30%"], ["상관 0.3", "약 17%"], ["상관 0.8", "약 27%"]] as const;

export const RISKMIX_CRISIS: ShortExplainerSpec = {
  id: "fn-riskmix-crisis",
  tag: "위기",
  question: "상관이 오르면 어떻게 될까?",
  scenes: [
    {
      label: "같은 20개",
      title: "종목은 그대로 둔다",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: reveal(crisisRows, 0),
      takeaway: "각 30%의 표준편차를 가진 같은 20개를 같은 비중으로 담는다.",
      narration: "평소 상관으로 계산한 손실 한도만 믿으면 위험을 놓칠 수 있다. 상관이 오르는 상황을 따로 계산한다.",
      mentions: ["같은 20개", "각 30%"],
    },
    {
      label: "상관 0.3",
      title: "평소의 상관을 쓴다",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: reveal(crisisRows, 1),
      takeaway: "상관 0.3에서 표준편차는 약 17%다.",
      narration: "각 30%의 표준편차를 가진 같은 20개를 같은 비중으로 담는다.",
      mentions: ["같은 20개", "상관 0.3"],
    },
    {
      label: "상관 0.8",
      title: "위기로 상관이 올랐다",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: reveal(crisisRows, 2),
      takeaway: "상관 0.8에서는 표준편차가 약 27%다.",
      narration: "상관 0.8에서는 변동성이 평소의 1.5배를 넘는다.",
      mentions: ["상관 0.8", "상관 0.8"],
    },
  ],
};
