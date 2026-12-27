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

const priceRows = [["3·3·103만 원", "오늘의 값"], ["할인율 3%", "100만 원"], ["할인율 5%", "약 94만 6천 원"]] as const;

export const BOND_PRICE: ShortExplainerSpec = {
  id: "fn-bond-price",
  tag: "할인",
  question: "3년 뒤 103만 원의 값은?",
  scenes: [
    {
      label: "3·3·103만 원",
      title: "연도마다 받을 돈을 적는다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: reveal(priceRows, 0),
      takeaway: "3·3·103만 원은 각각 다른 날짜에 들어온다.",
      narration: "마지막에는 이자와 원금을 함께 받는다.",
      mentions: ["3·3·103만 원"],
    },
    {
      label: "할인율 3%",
      title: "표면금리와 같은 비율로 할인한다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: reveal(priceRows, 1),
      takeaway: "할인율 3%를 쓰면 세 금액의 현재가치 합이 액면 100만 원과 같다.",
      narration: "3·3·103만 원은 각각 다른 날짜에 들어온다. / 마지막에는 이자와 원금을 함께 받는다.",
      mentions: ["3·3·103만 원", "할인율 3%"],
    },
    {
      label: "할인율 5%",
      title: "더 높은 비율로 할인한다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: reveal(priceRows, 2),
      takeaway: "할인율 5%로 계산하면 천 원 단위 반올림 값은 약 94만 6천 원이다.",
      narration: "할인율 5%에서는 세 금액의 오늘 값이 합계 약 94만 6천 원이다.",
      mentions: ["약 94만 6천 원", "할인율 5%"],
    },
  ],
};

const nextRows = [["청구권", "받을 돈"], ["채권", "이자와 원금"], ["주식", "채권자 몫 뺀 잔액"]] as const;

export const BOND_NEXT: ShortExplainerSpec = {
  id: "fn-bond-next",
  tag: "주식",
  question: "주식도 이자를 약속할까?",
  scenes: [
    {
      label: "청구권",
      title: "받을 돈이 정해졌는지 본다",
      subtitle: "3.1 · 채권 가격",
      diagram: reveal(nextRows, 0),
      takeaway: "청구권을 평가하려면 받을 돈과 그 날짜부터 살핀다.",
      narration: "채권도 발행자가 갚지 못할 위험은 따로 살펴야 한다. 주식에는 표면금리도 만기도 없으니 무엇을 할인할까?",
      mentions: ["받을 돈", "청구권"],
    },
    {
      label: "채권",
      title: "채권에서 지급 약속을 찾는다",
      subtitle: "3.1 · 채권 가격",
      diagram: reveal(nextRows, 1),
      takeaway: "채권은 이자와 원금을 정한 날짜에 주기로 한다.",
      narration: "실제로 갚지 못할 위험은 신용 스프레드와 관련이 있다.",
      mentions: ["이자와 원금", "채권"],
    },
    {
      label: "주식",
      title: "주주는 어떤 돈을 받을까?",
      subtitle: "3.1 · 채권 가격",
      diagram: reveal(nextRows, 2),
      takeaway: "주식은 채권자의 몫을 지급한 뒤 남은 금액에 대한 권리다.",
      narration: "주식을 할인하려면 먼저 받을 돈부터 추정해야 한다.",
      mentions: ["받을 돈", "채권"],
    },
  ],
};
