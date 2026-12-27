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

const timeRows = [["대출 상환금", "돈이 오는 때"], ["은행", "지금 매각 대금"], ["투자자", "나중에 상환금"]] as const;

export const LOSS_TIME: ShortExplainerSpec = {
  id: "fn-loss-time",
  tag: "시점",
  question: "언제 돈을 손에 쥘까?",
  scenes: [
    {
      label: "대출 상환금",
      title: "언제 들어올 돈일까?",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(timeRows, 0),
      takeaway: "대출 상환금은 은행에 오랜 기간 조금씩 들어온다.",
      narration: "투자자가 돈을 받으려면 은행에서 돈을 빌린 사람이 실제로 갚아야 한다.",
      mentions: ["대출 상환금", "투자자"],
    },
    {
      label: "은행",
      title: "은행은 돈을 먼저 받는다",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(timeRows, 1),
      takeaway: "은행은 미래에 들어올 상환금을 받을 권리를 팔아 당장 쓸 돈을 마련한다.",
      narration: "대출 상환금은 은행에 오랜 기간 조금씩 들어온다.",
      mentions: ["대출 상환금", "은행"],
    },
    {
      label: "투자자",
      title: "투자자는 상환을 기다린다",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(timeRows, 2),
      takeaway: "투자자는 앞으로 여러 사람이 갚을 돈에서 자기 몫을 받는다.",
      narration: "은행은 대출을 팔아 지금 매각 대금을 받고 투자자는 대출이 상환될 때 돈을 받는다.",
      mentions: ["지금 매각 대금", "투자자"],
    },
  ],
};

const leftRows = [["8억 원 손실", "남은 원금"], ["앞의 70억·20억", "그대로 유지"], ["마지막 10억 원", "2억 원"]] as const;

export const LOSS_LEFT: ShortExplainerSpec = {
  id: "fn-loss-left",
  tag: "원금",
  question: "누구 몫이 2억 원일까?",
  scenes: [
    {
      label: "8억 원 손실",
      title: "손실을 한 번만 센다",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: reveal(leftRows, 0),
      takeaway: "8억 원 손실이 생겼다. 남은 원금을 순서대로 계산해 보자.",
      narration: "이자와 수수료, 지급 시점은 생략하고 최종 원금만 본다.",
      mentions: ["8억 원 손실", "남은 원금"],
    },
    {
      label: "앞의 70억·20억",
      title: "앞의 두 몫",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: reveal(leftRows, 1),
      takeaway: "앞의 70억·20억 원은 모두 회수할 수 있다.",
      narration: "두 몫을 합한 90억 원을 지급하고 나면 얼마가 남을까?",
      mentions: ["앞의 70억·20억", "앞의 70억·20억"],
    },
    {
      label: "마지막 10억 원",
      title: "마지막 몫",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: reveal(leftRows, 2),
      takeaway: "마지막 10억 원에서 8억 원을 빼면 2억 원이다.",
      narration: "마지막 10억 원에서 8억 원 손실을 떠안아 2억 원만 남는다.",
      mentions: ["마지막 10억 원", "마지막 10억 원"],
    },
  ],
};

const riskRows = [["투자자", "기대 수익"], ["먼저 받는 쪽", "낮아도 수용 가능"], ["먼저 잃는 쪽", "더 높은 수익 요구"]] as const;

export const LOSS_RISK: ShortExplainerSpec = {
  id: "fn-loss-risk",
  tag: "대가",
  question: "왜 늦게 받기로 할까?",
  scenes: [
    {
      label: "투자자",
      title: "가져가는 위험이 다르다",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(riskRows, 0),
      takeaway: "투자자마다 받아들일 수 있는 위험이나 기대 수익이 다르다.",
      narration: "대출을 내준 쪽도 위험을 일부 지는지에 따라 심사할 유인이 달라진다.",
      mentions: ["기대 수익", "투자자"],
    },
    {
      label: "먼저 받는 쪽",
      title: "먼저 지급받는다",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(riskRows, 1),
      takeaway: "먼저 받는 쪽은 손실을 나중에 떠안기 때문에 낮은 수익도 감수할 수 있다.",
      narration: "투자자마다 받아들일 수 있는 위험이나 기대 수익이 다르다.",
      mentions: ["먼저 받는 쪽", "먼저 받는 쪽"],
    },
    {
      label: "먼저 잃는 쪽",
      title: "먼저 손실을 본다",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(riskRows, 2),
      takeaway: "먼저 잃는 쪽은 높은 수익을 요구해도 실제로는 원금을 잃을 수 있다.",
      narration: "먼저 잃는 쪽은 손실을 감수하는 대가로 더 높은 기대 수익을 요구한다.",
      mentions: ["먼저 잃는 쪽", "먼저 잃는 쪽"],
    },
  ],
};

const tierRows = [["트랜치", "먼저 오는 순위"], ["지급할 돈", "선순위부터"], ["부족한 원금", "후순위부터"]] as const;

export const LOSS_TIER: ShortExplainerSpec = {
  id: "fn-loss-tier",
  tag: "순위",
  question: "누구 몫부터 계산할까?",
  scenes: [
    {
      label: "트랜치",
      title: "순위별로 몫을 나눈다",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(tierRows, 0),
      takeaway: "지급 순서와 손실 순서에 따라 나눈 몫이 트랜치다.",
      narration: "계약에서 현금을 나눌 순서를 정한 것을 워터폴이라고 부른다.",
      mentions: ["트랜치"],
    },
    {
      label: "지급할 돈",
      title: "돈이 들어올 때",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(tierRows, 1),
      takeaway: "계약의 지급 순서대로 선순위부터 돈을 받는다.",
      narration: "지급 순서와 손실 순서에 따라 나눈 몫이 트랜치다.",
      mentions: ["선순위부터", "트랜치"],
    },
    {
      label: "부족한 원금",
      title: "돈이 부족할 때",
      subtitle: "4.3 · 손실 순서",
      diagram: reveal(tierRows, 2),
      takeaway: "이 예에서는 부족한 원금을 후순위부터 차례로 부담한다.",
      narration: "같은 트랜치라도 지급은 선순위부터, 원금 손실은 후순위부터 돌아간다.",
      mentions: ["부족한 원금", "부족한 원금"],
    },
  ],
};

const totalRows = [["35억 원 손실", "순위별 손실"], ["후순위·중순위", "10억·20억 원"], ["선순위", "5억 원"]] as const;

export const LOSS_TOTAL: ShortExplainerSpec = {
  id: "fn-loss-total",
  tag: "합계",
  question: "총손실도 줄어들까?",
  scenes: [
    {
      label: "35억 원 손실",
      title: "예시와 출처를 구별한다",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: reveal(totalRows, 0),
      takeaway: "IMF가 설명한 세 순위에 35억 원 손실을 가정한다.",
      narration: "IMF의 설명에 가정한 금액을 넣었다. 보증이나 초과 담보가 있다면 부담 주체를 더 살핀다.",
      mentions: ["35억 원 손실"],
    },
    {
      label: "후순위·중순위",
      title: "앞서 감당한 금액",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: reveal(totalRows, 1),
      takeaway: "후순위·중순위가 각각 10억 원과 20억 원을 잃으면 합계 30억 원이다.",
      narration: "IMF가 설명한 세 순위에 35억 원 손실을 가정한다.",
      mentions: ["35억 원 손실", "후순위·중순위"],
    },
    {
      label: "선순위",
      title: "남은 손실을 더한다",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: reveal(totalRows, 2),
      takeaway: "선순위 5억 원까지 더하면 전체 손실은 35억 원으로 똑같다.",
      narration: "뒤의 두 순위가 30억 원을 잃고 선순위도 5억 원을 잃는다. 전체 손실은 35억 원이다.",
      mentions: ["5억 원", "선순위"],
    },
  ],
};
