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

const lunchRows = [["점심값 1만 원", "돈의 역할"], ["메뉴판", "원으로 표시"], ["식재료 구매", "받은 돈을 건넴"]] as const;

export const CLAIM_LUNCH: ShortExplainerSpec = {
  id: "fn-claim-lunch",
  tag: "점심값",
  question: "점심값의 역할은 몇 가지일까?",
  scenes: [
    {
      label: "점심값 1만 원",
      title: "점심값을 원으로 적는다",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: reveal(lunchRows, 0),
      takeaway: "점심값 1만 원에서 원은 값을 적는 공통 단위다.",
      narration: "메뉴판에는 원으로 적고 식당은 받은 돈을 재료상에게 건넨다. 나중에 쓰려고 남긴다면 구매력을 저장하는 일도 맡는다.",
      mentions: ["점심값 1만 원", "메뉴판"],
    },
    {
      label: "메뉴판",
      title: "식당은 받은 돈으로 재료를 산다",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: reveal(lunchRows, 1),
      takeaway: "메뉴판에 적은 금액을 재료상에게 건네면 돈은 교환을 잇는다.",
      narration: "점심값 1만 원에서 원은 값을 적는 공통 단위다.",
      mentions: ["점심값 1만 원", "메뉴판"],
    },
    {
      label: "식재료 구매",
      title: "구매력은 얼마나 오래갈까?",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: reveal(lunchRows, 2),
      takeaway: "식재료 구매를 미루면 그동안 물가가 오를 수도 있다.",
      narration: "나중에 쓰려고 남긴 돈은 가치를 저장한다. 물가가 오르면 같은 돈으로 살 수 있는 양은 줄어든다.",
      mentions: ["식재료 구매", "식재료 구매"],
    },
  ],
};

const issuerRows = [["각각 1억 원", "갚을 주체"], ["예금", "예금한 은행"], ["현금", "중앙은행"]] as const;

export const CLAIM_ISSUER: ShortExplainerSpec = {
  id: "fn-claim-issuer",
  tag: "발행자",
  question: "돈을 갚는 쪽은 누구일까?",
  scenes: [
    {
      label: "각각 1억 원",
      title: "두 곳에 같은 금액이 있다",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: reveal(issuerRows, 0),
      takeaway: "예금과 현금이 각각 1억 원이라고 하자.",
      narration: "예금은 해당 은행의 빚이다. 현금은 중앙은행의 채무이고 현금으로 살 수 있는 양도 달라질 수 있다.",
      mentions: ["각각 1억 원", "예금"],
    },
    {
      label: "예금",
      title: "은행이 어려워진다면",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: reveal(issuerRows, 1),
      takeaway: "예금은 예금한 은행의 사정에 따라 돌려받지 못할 수 있다.",
      narration: "예금자는 약속한 금액 중 제도가 보장하는 범위와 한도를 따져야 한다.",
      mentions: ["예금한 은행", "예금"],
    },
    {
      label: "현금",
      title: "현금으로 얼마나 살 수 있을까?",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: reveal(issuerRows, 2),
      takeaway: "중앙은행이 발행한 현금도 물가가 오르면 구매력이 떨어진다.",
      narration: "같은 1억 원이라도 발행자가 달라 위험이 달라진다.",
      mentions: ["중앙은행", "현금"],
    },
  ],
};

const cardRows = [["카드 결제", "돈의 출처"], ["직불카드", "계좌의 예금"], ["신용카드", "나중에 갚을 돈"]] as const;

export const CLAIM_CARD: ShortExplainerSpec = {
  id: "fn-claim-card",
  tag: "카드",
  question: "결제한 돈은 어디서 올까?",
  scenes: [
    {
      label: "카드 결제",
      title: "카드로 값을 치른다",
      subtitle: "1.1 · 예금과 빚",
      diagram: reveal(cardRows, 0),
      takeaway: "카드 결제라는 말만으로는 돈의 출처를 알 수 없다.",
      narration: "직불카드는 계좌의 예금을 쓰고 신용카드는 먼저 쓴 돈을 나중에 갚는다. 오늘의 1원과 1년 뒤 1원은 같은 값일까?",
      mentions: ["카드 결제", "돈의 출처"],
    },
    {
      label: "직불카드",
      title: "계좌에서 돈을 쓴다",
      subtitle: "1.1 · 예금과 빚",
      diagram: reveal(cardRows, 1),
      takeaway: "직불카드로 쓰는 돈은 계좌의 예금이다.",
      narration: "결제 지시는 카드로 전하지만 예금은 은행 장부에 적혀 있다.",
      mentions: ["계좌의 예금", "직불카드"],
    },
    {
      label: "신용카드",
      title: "먼저 쓰고 뒤에 갚는다",
      subtitle: "1.1 · 예금과 빚",
      diagram: reveal(cardRows, 2),
      takeaway: "신용카드로 쓴 돈은 약속한 날에 갚아야 한다.",
      narration: "카드는 결제 수단이다. 대금으로 쓰는 돈과 구분한다.",
      mentions: ["신용카드", "신용카드"],
    },
  ],
};
