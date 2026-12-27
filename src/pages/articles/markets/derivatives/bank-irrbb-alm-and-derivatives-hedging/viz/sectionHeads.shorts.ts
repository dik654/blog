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

const overviRows = [["고정 대출 100", "받는 이자 5"], ["예금 80·연 2%", "지급 1.6"], ["예금 80·연 3%", "지급 2.4"]] as const;

export const ALM_OVERVI: ShortExplainerSpec = {
  id: "fn-alm-overvi",
  tag: "예금",
  question: "예금금리만 오르면?",
  scenes: [
    {
      label: "고정 대출 100",
      title: "고정 대출 100 · 받는 이자 5",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "고정 대출 100에서 연 5의 이자를 받는다.",
      narration: "고정금리 대출과 금리가 바뀌는 예금을 함께 보유한 은행을 예로 든다.",
      mentions: ["고정 대출 100"],
    },
    {
      label: "예금 80·연 2%",
      title: "예금 80·연 2% · 지급 1.6",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "예금 80·연 2%라면 은행은 이자 1.6을 낸다.",
      narration: "고정 대출 100에서 연 5의 이자를 받는다.",
      mentions: ["예금 80·연 2%", "예금 80·연 2%"],
    },
    {
      label: "예금 80·연 3%",
      title: "예금 80·연 3% · 지급 2.4",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**받는 이자 5**는 그대로인데 연간 지급액이 늘어 이자 차액은 0.8 줄어든다.",
      narration: "예금 80·연 2%라면 은행은 이자 1.6을 낸다.",
      mentions: ["예금 80·연 2%", "예금 80·연 2%"],
    },
  ],
};

const needRows = [["ALCO", "자산과 부채"], ["대출과 예금", "만기 선택"], ["스왑", "위험 조정"]] as const;

export const ALM_NEED: ShortExplainerSpec = {
  id: "fn-alm-need",
  tag: "위원회",
  question: "은행 전체에는 어떤 영향일까?",
  scenes: [
    {
      label: "ALCO",
      title: "ALCO · 자산과 부채",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(needRows, 0),
      takeaway: "ALCO는 은행의 자산과 부채를 함께 본다.",
      narration: "개별 거래의 수익과 은행 전체의 자산과 부채에 미치는 영향을 함께 본다.",
      mentions: ["자산과 부채", "ALCO"],
    },
    {
      label: "대출과 예금",
      title: "대출과 예금 · 만기 선택",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(needRows, 1),
      takeaway: "대출과 예금의 만기를 조정하면 금리 위험도 달라진다.",
      narration: "ALCO는 은행의 자산과 부채를 함께 본다.",
      mentions: ["자산과 부채", "대출과 예금"],
    },
    {
      label: "스왑",
      title: "스왑 · 위험 조정",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(needRows, 2),
      takeaway: "**ALCO**는 은행의 자본과 유동성 한도, 거래 비용을 함께 고려해 조달과 헤지 방법을 결정한다.",
      narration: "대출과 예금의 만기를 조정하면 금리 위험도 달라진다.",
      mentions: ["대출과 예금", "대출과 예금"],
    },
  ],
};

const namesRows = [["금리 변경일", "갭 위험"], ["기준금리 차이", "베이시스 위험"], ["조기상환", "옵션 위험"]] as const;

export const ALM_NAMES: ShortExplainerSpec = {
  id: "fn-alm-names",
  tag: "진단",
  question: "위험은 어디에서 생길까?",
  scenes: [
    {
      label: "금리 변경일",
      title: "금리 변경일 · 갭 위험",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(namesRows, 0),
      takeaway: "금리 변경일이 어긋나면 갭 위험이 생긴다.",
      narration: "은행의 금리 위험을 재는 지표와 그 위험을 일으키는 요인을 구분한다.",
      mentions: ["금리 변경일", "갭 위험"],
    },
    {
      label: "기준금리 차이",
      title: "기준금리 차이 · 베이시스 위험",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(namesRows, 1),
      takeaway: "기준금리 차이로 실제 이자비용과 헤지 수입이 다르게 움직인다.",
      narration: "금리 변경일이 어긋나면 갭 위험이 생긴다.",
      mentions: ["기준금리 차이", "기준금리 차이"],
    },
    {
      label: "조기상환",
      title: "조기상환 · 옵션 위험",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(namesRows, 2),
      takeaway: "**옵션 위험**을 재려면 고객이 언제 상환하거나 해지할지도 가정해야 한다.",
      narration: "기준금리 차이로 실제 이자비용과 헤지 수입이 다르게 움직인다.",
      mentions: ["기준금리 차이", "기준금리 차이"],
    },
  ],
};

const mechanRows = [["변동금리 수취", "명목 80"], ["예상 상쇄액", "연 0.8"], ["예금 이탈", "규모 재검토"]] as const;

export const ALM_MECHAN: ShortExplainerSpec = {
  id: "fn-alm-mechan",
  tag: "점검",
  question: "거래 뒤에 무엇을 볼까?",
  scenes: [
    {
      label: "변동금리 수취",
      title: "변동금리 수취 · 명목 80",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "변동금리 수취 스왑을 선택했다고 가정한다.",
      narration: "금리 위험을 측정하고 한도를 확인한 뒤 헤지 거래의 결과를 점검한다.",
      mentions: ["변동금리 수취"],
    },
    {
      label: "예상 상쇄액",
      title: "예상 상쇄액 · 연 0.8",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "예상 상쇄액은 두 금리가 같은 폭으로 오를 때의 값이다.",
      narration: "변동금리 수취 스왑을 선택했다고 가정한다.",
      mentions: ["변동금리 수취", "예상 상쇄액"],
    },
    {
      label: "예금 이탈",
      title: "예금 이탈 · 규모 재검토",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**예상 상쇄액**이 실제 장부와 일치하는지 확인하고 예금과 스왑의 금액을 다시 맞춘다.",
      narration: "예상 상쇄액은 두 금리가 같은 폭으로 오를 때의 값이다.",
      mentions: ["예상 상쇄액", "예상 상쇄액"],
    },
  ],
};

const comparRows = [["금리 상품", "관리 대상"], ["고객 재무설계", "고객의 목표"], ["은행 ALM", "은행의 자산·부채"]] as const;

export const ALM_COMPAR: ShortExplainerSpec = {
  id: "fn-alm-compar",
  tag: "주체",
  question: "누구의 자산을 보는가?",
  scenes: [
    {
      label: "금리 상품",
      title: "금리 상품 · 관리 대상",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(comparRows, 0),
      takeaway: "금리 상품을 누가 어떤 목적으로 보유하는지 살핀다.",
      narration: "같은 금융상품도 고객의 재산을 관리할 때와 은행 장부를 살필 때 따질 내용이 다르다.",
      mentions: ["금리 상품"],
    },
    {
      label: "고객 재무설계",
      title: "고객 재무설계 · 고객의 목표",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(comparRows, 1),
      takeaway: "고객 재무설계는 고객의 재산과 목표에서 출발한다.",
      narration: "금리 상품을 누가 어떤 목적으로 보유하는지 살핀다.",
      mentions: ["고객 재무설계", "고객 재무설계"],
    },
    {
      label: "은행 ALM",
      title: "은행 ALM · 은행의 자산·부채",
      subtitle: "3.1 · 은행 이자",
      diagram: reveal(comparRows, 2),
      takeaway: "**은행 ALM**에서 헤지를 승인해도 고객에게 적합한 상품인지는 따로 판단해야 한다.",
      narration: "고객 재무설계는 고객의 재산과 목표에서 출발한다.",
      mentions: ["고객 재무설계", "고객 재무설계"],
    },
  ],
};
