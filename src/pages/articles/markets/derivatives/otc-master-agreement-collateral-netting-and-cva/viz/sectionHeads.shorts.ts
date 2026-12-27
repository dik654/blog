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

const overviRows = [["A의 장부", "백만 달러 단위"], ["받을 돈 9", "+5와 +4"], ["줄 돈 7", "−2와 −5"]] as const;

export const OTC_OVERVI: ShortExplainerSpec = {
  id: "fn-otc-overvi",
  tag: "합계",
  question: "네 건을 합쳐도 될까?",
  scenes: [
    {
      label: "A의 장부",
      title: "A의 장부 · 백만 달러 단위",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "A의 장부에서 같은 상대와 거래한 네 건을 놓고 본다.",
      narration: "장외거래에서는 같은 상대와 맺은 계약이 여러 개일 때 서로 주고받을 금액을 먼저 살핀다.",
      mentions: ["A의 장부"],
    },
    {
      label: "받을 돈 9",
      title: "받을 돈 9 · +5와 +4",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "받을 돈 9는 양의 가치 두 건을 더한 값이다.",
      narration: "A의 장부에서 같은 상대와 거래한 네 건을 놓고 본다.",
      mentions: ["받을 돈 9", "받을 돈 9"],
    },
    {
      label: "줄 돈 7",
      title: "줄 돈 7 · −2와 −5",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "받을 돈 9와 줄 돈 7을 상계할 수 있으면 **A의 장부**에 남는 순수취액은 2다.",
      narration: "받을 돈 9는 양의 가치 두 건을 더한 값이다.",
      mentions: ["받을 돈 9", "받을 돈 9"],
    },
  ],
};

const blackRows = [["기본계약", "공통 의무"], ["확인서", "금리와 만기"], ["담보부속서", "이체 조건"]] as const;

export const OTC_BLACK: ShortExplainerSpec = {
  id: "fn-otc-black",
  tag: "문서",
  question: "무엇을 어디에 적을까?",
  scenes: [
    {
      label: "기본계약",
      title: "기본계약 · 공통 의무",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(blackRows, 0),
      takeaway: "기본계약에는 두 당사자의 공통 의무가 적혀 있다.",
      narration: "모든 거래에 공통으로 적용할 규칙과 개별 금리나 만기를 적은 문서는 다르다.",
      mentions: ["공통 의무", "기본계약"],
    },
    {
      label: "확인서",
      title: "확인서 · 금리와 만기",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(blackRows, 1),
      takeaway: "확인서에 거래마다 다른 금리와 만기, 명목금액을 적는다.",
      narration: "기본계약에는 두 당사자의 공통 의무가 적혀 있다.",
      mentions: ["금리와 만기", "공통 의무"],
    },
    {
      label: "담보부속서",
      title: "담보부속서 · 이체 조건",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(blackRows, 2),
      takeaway: "**기본계약**은 종료와 상계 등 공통 규칙을 담는다. 거래별 조건과 담보 조건은 따로 확인한다.",
      narration: "확인서에 거래마다 다른 금리와 만기, 명목금액을 적는다.",
      mentions: ["금리와 만기", "기본계약"],
    },
  ],
};

const picturRows = [["의무 위반", "통지 확인"], ["유예와 정지", "종료 가능일"], ["종료가치", "같은 통화로 환산"]] as const;

export const OTC_PICTUR: ShortExplainerSpec = {
  id: "fn-otc-pictur",
  tag: "종료",
  question: "거래를 바로 끝낼까?",
  scenes: [
    {
      label: "의무 위반",
      title: "의무 위반 · 통지 확인",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(picturRows, 0),
      takeaway: "의무 위반이 있었다고 즉시 모든 계약이 끝나지는 않는다.",
      narration: "계약을 실제로 이행하려면 어느 시점에 무엇을 확인해야 할까?",
      mentions: ["의무 위반"],
    },
    {
      label: "유예와 정지",
      title: "유예와 정지 · 종료 가능일",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(picturRows, 1),
      takeaway: "유예와 정지 조건에 따라 종료 가능일이 달라진다.",
      narration: "의무 위반이 있었다고 즉시 모든 계약이 끝나지는 않는다.",
      mentions: ["유예와 정지", "종료 가능일"],
    },
    {
      label: "종료가치",
      title: "종료가치 · 같은 통화로 환산",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(picturRows, 2),
      takeaway: "**의무 위반** 때는 통지와 유예기간, 규제상 정지를 확인한다. 종료가치를 같은 통화로 바꾼 뒤 상계한다.",
      narration: "유예와 정지 조건에 따라 종료 가능일이 달라진다.",
      mentions: ["유예와 정지", "종료 가능일"],
    },
  ],
};

const namesRows = [["상계 뒤 노출", "CSA와 CVA"], ["CSA 담보", "노출에서 차감"], ["CVA", "가치에서 차감"]] as const;

export const OTC_NAMES: ShortExplainerSpec = {
  id: "fn-otc-names",
  tag: "조정",
  question: "무엇을 어디에서 뺄까?",
  scenes: [
    {
      label: "상계 뒤 노출",
      title: "상계 뒤 노출 · CSA와 CVA",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(namesRows, 0),
      takeaway: "상계 뒤 노출은 이미 받을 돈과 낼 돈을 한 번 합친 금액이다.",
      narration: "계약에 따라 지급액을 합치고 담보로 노출을 줄인 뒤 남은 신용위험을 가격에 반영한다.",
      mentions: ["상계 뒤 노출"],
    },
    {
      label: "CSA 담보",
      title: "CSA 담보 · 노출에서 차감",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(namesRows, 1),
      takeaway: "CSA 담보를 실제로 넘겨받으면 신용위험에 노출된 금액이 줄어든다.",
      narration: "상계 뒤 노출은 이미 받을 돈과 낼 돈을 한 번 합친 금액이다.",
      mentions: ["상계 뒤 노출", "CSA 담보"],
    },
    {
      label: "CVA",
      title: "CVA · 가치에서 차감",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(namesRows, 2),
      takeaway: "**CSA 담보**를 노출에서 뺀다. 상대가 부도날 위험은 CVA를 통해 파생상품의 가치에 반영한다.",
      narration: "CSA 담보를 실제로 넘겨받으면 신용위험에 노출된 금액이 줄어든다.",
      mentions: ["CSA 담보", "CSA 담보"],
    },
  ],
};

const mechanRows = [["미래 노출 10", "할인 전"], ["부도확률 2%", "10×0.02"], ["손실률 60%", "결과 0.12"]] as const;

export const OTC_MECHAN: ShortExplainerSpec = {
  id: "fn-otc-mechan",
  tag: "근사",
  question: "예상손실은 얼마일까?",
  scenes: [
    {
      label: "미래 노출 10",
      title: "미래 노출 10 · 할인 전",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "여기서는 미래 노출 10을 따로 가정한다.",
      narration: "실제 CVA에는 여러 미래 시점, 담보와 상계, 상대가 약해질 때 노출이 커지는 상황도 넣는다.",
      mentions: ["미래 노출 10"],
    },
    {
      label: "부도확률 2%",
      title: "부도확률 2% · 10×0.02",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "부도확률 2%를 반영한 금액에 손실률도 적용해야 한다.",
      narration: "여기서는 미래 노출 10을 따로 가정한다.",
      mentions: ["미래 노출 10", "부도확률 2%"],
    },
    {
      label: "손실률 60%",
      title: "손실률 60% · 결과 0.12",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "미래 노출 10에 부도확률 2%와 손실률 60%를 곱하면 **할인 전** 예상손실은 0.12다.",
      narration: "부도확률 2%를 반영한 금액에 손실률도 적용해야 한다.",
      mentions: ["미래 노출 10", "부도확률 2%"],
    },
  ],
};

const sourceRows = [["ISDA 기본계약", "집행 가능성"], ["상계 가능", "순액 2 수취"], ["상계 불가", "7 먼저 지급"]] as const;

export const OTC_SOURCE: ShortExplainerSpec = {
  id: "fn-otc-source",
  tag: "법률",
  question: "상계를 못 한다면?",
  scenes: [
    {
      label: "ISDA 기본계약",
      title: "ISDA 기본계약 · 집행 가능성",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "ISDA 기본계약의 종료 규정을 어느 법인과 상품에 적용하는지 살핀다.",
      narration: "평소에 결제할 돈을 합치는 일과 부도로 거래를 끝내면서 상계하는 일은 언제 다를까?",
      mentions: ["ISDA 기본계약"],
    },
    {
      label: "상계 가능",
      title: "상계 가능 · 순액 2 수취",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "총액 16을 상계할 수 있으면 A가 순액 2를 받는다.",
      narration: "ISDA 기본계약의 종료 규정을 어느 법인과 상품에 적용하는지 살핀다.",
      mentions: ["ISDA 기본계약"],
    },
    {
      label: "상계 불가",
      title: "상계 불가 · 7 먼저 지급",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**상계 불가**라면 A가 7을 먼저 내고 받을 9는 파산 절차에서 기다릴 수 있다.",
      narration: "총액 16을 상계할 수 있으면 A가 순액 2를 받는다.",
      mentions: ["상계 불가", "상계 불가"],
    },
  ],
};

const comparRows = [["바젤 기준", "CVA 위험"], ["신용스프레드", "부도위험 변화"], ["금리와 환율", "노출 변화"]] as const;

export const OTC_COMPAR: ShortExplainerSpec = {
  id: "fn-otc-compar",
  tag: "신용",
  question: "부도 전에도 가치가 변할까?",
  scenes: [
    {
      label: "바젤 기준",
      title: "바젤 기준 · CVA 위험",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(comparRows, 0),
      takeaway: "바젤 기준의 CVA 위험을 회계상 조정액과 구별한다.",
      narration: "상대가 부도나지 않아도 신용이 나빠지면 계약 가치가 달라질 수 있다.",
      mentions: ["CVA 위험", "바젤 기준"],
    },
    {
      label: "신용스프레드",
      title: "신용스프레드 · 부도위험 변화",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(comparRows, 1),
      takeaway: "거래 상대의 신용스프레드가 바뀌면 부도가 나기 전에도 가격이 바뀔 수 있다.",
      narration: "바젤 기준의 CVA 위험을 회계상 조정액과 구별한다.",
      mentions: ["CVA 위험", "신용스프레드"],
    },
    {
      label: "금리와 환율",
      title: "금리와 환율 · 노출 변화",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(comparRows, 2),
      takeaway: "**CVA 위험**은 신용스프레드와 금리, 환율 등 노출을 움직이는 시장 가격의 변화에서도 생긴다.",
      narration: "거래 상대의 신용스프레드가 바뀌면 부도가 나기 전에도 가격이 바뀔 수 있다.",
      mentions: ["CVA 위험", "신용스프레드"],
    },
  ],
};

const limitsRows = [["실제 위험", "상계집합별 확인"], ["법률 의견", "관할과 갱신일"], ["담보 이체", "결제 실패 여부"]] as const;

export const OTC_LIMITS: ShortExplainerSpec = {
  id: "fn-otc-limits",
  tag: "검토",
  question: "문서만 갖추면 충분할까?",
  scenes: [
    {
      label: "실제 위험",
      title: "실제 위험 · 상계집합별 확인",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(limitsRows, 0),
      takeaway: "실제 위험을 확인하려면 상계집합별로 거래를 모아야 한다.",
      narration: "담보를 제때 받지 못하거나 거래를 잘못 기록하면 어떤 문제가 생길까?",
      mentions: ["실제 위험"],
    },
    {
      label: "법률 의견",
      title: "법률 의견 · 관할과 갱신일",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(limitsRows, 1),
      takeaway: "법률 의견은 적용 범위와 갱신일을 함께 읽는다.",
      narration: "실제 위험을 확인하려면 상계집합별로 거래를 모아야 한다.",
      mentions: ["실제 위험", "법률 의견"],
    },
    {
      label: "담보 이체",
      title: "담보 이체 · 결제 실패 여부",
      subtitle: "5.2 · 담보 차감",
      diagram: reveal(limitsRows, 2),
      takeaway: "**법률 의견**이 어느 관할에 언제 작성됐는지 확인한다. 담보 이체가 늦거나 통지를 놓치면 위험이 커진다.",
      narration: "법률 의견은 적용 범위와 갱신일을 함께 읽는다.",
      mentions: ["법률 의견", "담보 이체"],
    },
  ],
};
