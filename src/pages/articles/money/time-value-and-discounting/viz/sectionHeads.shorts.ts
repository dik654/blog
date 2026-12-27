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

const rateRows = [["10년 뒤", "1억 원"], ["할인율 3%", "약 7,441만 원"], ["할인율 8%", "약 4,632만 원"]] as const;

export const TIME_RATE: ShortExplainerSpec = {
  id: "fn-time-rate",
  tag: "할인율",
  question: "할인율을 바꾸면 얼마일까?",
  scenes: [
    {
      label: "10년 뒤",
      title: "날짜와 금액을 고정한다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: reveal(rateRows, 0),
      takeaway: "10년 뒤 받을 1억 원은 그대로 두고 비교 대상의 수익률만 바꾼다.",
      narration: "미래 금액이 같아도 현재가치는 할인율에 따라 다르다.",
      mentions: ["10년 뒤", "1억 원"],
    },
    {
      label: "할인율 3%",
      title: "낮은 할인율로 계산한다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: reveal(rateRows, 1),
      takeaway: "할인율 3%일 때 현재가치는 약 7,441만 원이다.",
      narration: "10년 동안 해마다 같은 비율을 쓴다는 가정이다.",
      mentions: ["약 7,441만 원", "할인율 3%"],
    },
    {
      label: "할인율 8%",
      title: "더 높은 할인율로 계산한다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: reveal(rateRows, 2),
      takeaway: "할인율 8%라면 오늘 값은 약 4,632만 원으로 작아진다.",
      narration: "할인율을 바꾸면 같은 1억 원의 현재가치가 1.6배나 달라진다.",
      mentions: ["약 4,632만 원", "할인율 8%"],
    },
  ],
};
