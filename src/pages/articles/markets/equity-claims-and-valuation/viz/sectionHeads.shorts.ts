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

const capRows = [["회사 40억 원", "빚 60억 원"], ["선순위", "40억 원 회수"], ["보통주", "남는 돈 0"]] as const;

export const SHARE_CAP: ShortExplainerSpec = {
  id: "fn-share-cap",
  tag: "한도",
  question: "주주 몫이 음수가 될까?",
  scenes: [
    {
      label: "회사 40억 원",
      title: "회사 재산보다 빚이 많다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: reveal(capRows, 0),
      takeaway: "회사 40억 원과 빚 60억 원을 비교한다.",
      narration: "선순위가 전부 받을 수 없는 상황이다.",
      mentions: ["회사 40억 원", "빚 60억 원"],
    },
    {
      label: "선순위",
      title: "선순위 몫부터 계산한다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: reveal(capRows, 1),
      takeaway: "선순위는 회사 가치 40억 원까지만 회수한다.",
      narration: "회사 40억 원과 빚 60억 원을 비교한다. / 선순위가 전부 받을 수 없는 상황이다.",
      mentions: ["회사 40억 원", "빚 60억 원"],
    },
    {
      label: "보통주",
      title: "보통주에 남은 금액을 찾는다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: reveal(capRows, 2),
      takeaway: "보통주에 남는 몫은 0이다. 유한책임 때문에 회사 빚을 개인이 추가로 갚지는 않는다.",
      narration: "보통주 주주는 투자액을 잃어도 회사 빚을 개인 재산으로 메우지 않는다.",
      mentions: ["보통주", "보통주"],
    },
  ],
};

const ratioRows = [["주가 배수 30", "현재 이익 기준"], ["배당성향 고정", "수익률 가정"], ["식에서 역산", "성장률 확인"]] as const;

export const SHARE_RATIO: ShortExplainerSpec = {
  id: "fn-share-ratio",
  tag: "배수",
  question: "이익의 몇 배에 거래될까?",
  scenes: [
    {
      label: "주가 배수 30",
      title: "주가와 이익의 시점을 맞춘다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: reveal(ratioRows, 0),
      takeaway: "주가 배수 30은 현재 주가가 기준 연도 주당순이익의 30배라는 뜻이다.",
      narration: "배당성향을 고정하고 이익을 어느 시점에 측정했는지 맞춘다. 비교 대상의 가격 자체가 높으면 그 영향도 따라온다.",
      mentions: ["주가 배수 30"],
    },
    {
      label: "배당성향 고정",
      title: "요구 수익률을 바꿔 본다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: reveal(ratioRows, 1),
      takeaway: "배당성향 고정 조건에서 요구 수익률 후보마다 필요한 성장률을 구한다.",
      narration: "주가 배수 30은 현재 주가가 기준 연도 주당순이익의 30배라는 뜻이다.",
      mentions: ["주가 배수 30", "배당성향 고정"],
    },
    {
      label: "식에서 역산",
      title: "성장이 지속될 수 있는지 살핀다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: reveal(ratioRows, 2),
      takeaway: "식에서 역산한 성장률이 무한히 유지될 수 있는지 따져 본다.",
      narration: "배당성향과 요구 수익률에 따라 가격을 설명하는 성장률이 달라진다.",
      mentions: ["식에서 역산", "식에서 역산"],
    },
  ],
};

const riskRows = [["신주 발행", "이익 고정"], ["주식 수", "증가"], ["한 주의 몫", "감소"]] as const;

export const SHARE_RISK: ShortExplainerSpec = {
  id: "fn-share-risk",
  tag: "위험",
  question: "주식이 더 생기면 어떻게 될까?",
  scenes: [
    {
      label: "신주 발행",
      title: "회사의 이익을 고정한다",
      subtitle: "3.2 · 주주 몫",
      diagram: reveal(riskRows, 0),
      takeaway: "신주 발행 전후에 회사가 번 돈은 같다고 하자.",
      narration: "주식 수가 늘어날 가능성을 반영해 배당을 추정한다. 여러 주식에 나눠도 남는 위험에는 얼마를 요구할까?",
      mentions: ["신주 발행", "주식 수"],
    },
    {
      label: "주식 수",
      title: "같은 돈을 여럿이 나눈다",
      subtitle: "3.2 · 주주 몫",
      diagram: reveal(riskRows, 1),
      takeaway: "주식 수가 늘어나면 같은 이익을 나누는 분모가 커진다.",
      narration: "신주 발행 전후에 회사가 번 돈은 같다고 하자.",
      mentions: ["신주 발행", "주식 수"],
    },
    {
      label: "한 주의 몫",
      title: "한 주에 돌아갈 돈을 따진다",
      subtitle: "3.2 · 주주 몫",
      diagram: reveal(riskRows, 2),
      takeaway: "한 주의 몫이 줄어든다. 할인할 때 쓰는 요구 수익률은 별도 문제다.",
      narration: "한 주의 몫을 계산해도 위험에 대한 보상은 따로 추정해야 한다.",
      mentions: ["한 주의 몫", "한 주의 몫"],
    },
  ],
};
