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

const overviRows = [["기준 가치 10", "신용과 자금"], ["세 조정 반영", "9.3"], ["증거금 비용 차감", "9.2"]] as const;

export const XVA_OVERVI: ShortExplainerSpec = {
  id: "fn-xva-overvi",
  tag: "가치",
  question: "어떤 금액을 더하고 뺄까?",
  scenes: [
    {
      label: "기준 가치 10",
      title: "기준 가치 10 · 신용과 자금",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "기준 가치 10에 부도와 자금조달 효과를 반영한다.",
      narration: "은행이 받을 금액에서 어떤 조정을 빼고 더하는지 살펴보자.",
      mentions: ["기준 가치 10"],
    },
    {
      label: "세 조정 반영",
      title: "세 조정 반영 · 9.3",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "세 조정 반영 후 가치는 10−0.6+0.2−0.3이다.",
      narration: "기준 가치 10에 부도와 자금조달 효과를 반영한다.",
      mentions: ["기준 가치 10", "세 조정 반영"],
    },
    {
      label: "증거금 비용 차감",
      title: "증거금 비용 차감 · 9.2",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "상대방과 자기 신용, 무담보 자금 비용을 반영한 **9.3**에서 증거금 조달비용 0.1을 뺀다.",
      narration: "세 조정 반영 후 가치는 10−0.6+0.2−0.3이다.",
      mentions: ["세 조정 반영", "세 조정 반영"],
    },
  ],
};

const blackRows = [["신용 조정", "부도 주체"], ["상대방", "받을 돈과 CVA"], ["은행 자신", "줄 돈과 DVA"]] as const;

export const XVA_BLACK: ShortExplainerSpec = {
  id: "fn-xva-black",
  tag: "구분",
  question: "어느 쪽이 부도날까?",
  scenes: [
    {
      label: "신용 조정",
      title: "신용 조정 · 부도 주체",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(blackRows, 0),
      takeaway: "신용 조정에는 어느 쪽이 부도나는지가 중요하다.",
      narration: "파생상품 가치에 반영하는 여러 조정을 묶어서 xVA라고 한다. 각 조정에 쓰는 자료는 무엇일까?",
      mentions: ["신용 조정"],
    },
    {
      label: "상대방",
      title: "상대방 · 받을 돈과 CVA",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(blackRows, 1),
      takeaway: "상대방이 부도나면 받을 돈의 일부를 잃을 수 있다.",
      narration: "신용 조정에는 어느 쪽이 부도나는지가 중요하다.",
      mentions: ["신용 조정", "상대방"],
    },
    {
      label: "은행 자신",
      title: "은행 자신 · 줄 돈과 DVA",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(blackRows, 2),
      takeaway: "**상대방**에게서 받을 돈과 은행이 줄 돈을 구분한다. 자금과 증거금의 조달비용은 따로 살핀다.",
      narration: "상대방이 부도나면 받을 돈의 일부를 잃을 수 있다.",
      mentions: ["상대방", "상대방"],
    },
  ],
};

const caseRows = [["개시증거금", "5"], ["조달 스프레드", "연 2%"], ["1년 비용", "0.1"]] as const;

export const XVA_CASE: ShortExplainerSpec = {
  id: "fn-xva-case",
  tag: "비용",
  question: "증거금을 묶어 두면 얼마일까?",
  scenes: [
    {
      label: "개시증거금",
      title: "개시증거금 · 5",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "개시증거금을 따로 맡긴 동안은 자유롭게 쓸 수 없다.",
      narration: "증거금을 마련할 때 드는 추가 비용을 연 2%로 가정한다.",
      mentions: ["개시증거금"],
    },
    {
      label: "조달 스프레드",
      title: "조달 스프레드 · 연 2%",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "조달 스프레드는 자금을 마련할 때 드는 추가 비용의 비율이다.",
      narration: "개시증거금을 따로 맡긴 동안은 자유롭게 쓸 수 없다.",
      mentions: ["조달 스프레드", "조달 스프레드"],
    },
    {
      label: "1년 비용",
      title: "1년 비용 · 0.1",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**개시증거금** 5를 1년간 묶어 둘 때의 단순 비용은 5×0.02×1=0.1이다.",
      narration: "조달 스프레드는 자금을 마련할 때 드는 추가 비용의 비율이다.",
      mentions: ["조달 스프레드", "조달 스프레드"],
    },
  ],
};

const needRows = [["담보 교환", "시장 급변"], ["변동증거금 수취", "현재 노출 감소"], ["다른 거래의 납부", "현금 수요 증가"]] as const;

export const XVA_NEED: ShortExplainerSpec = {
  id: "fn-xva-need",
  tag: "현금",
  question: "담보를 받으면 안심할까?",
  scenes: [
    {
      label: "담보 교환",
      title: "담보 교환 · 시장 급변",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(needRows, 0),
      takeaway: "담보 교환으로 받아야 할 돈이 줄 수도 있다.",
      narration: "담보를 주고받는 시점과 조달해야 할 금액을 살펴보자.",
      mentions: ["담보 교환"],
    },
    {
      label: "변동증거금 수취",
      title: "변동증거금 수취 · 현재 노출 감소",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(needRows, 1),
      takeaway: "변동증거금 수취로 그 거래에서 노출된 금액이 줄어든다.",
      narration: "담보 교환으로 받아야 할 돈이 줄 수도 있다.",
      mentions: ["변동증거금 수취", "변동증거금 수취"],
    },
    {
      label: "다른 거래의 납부",
      title: "다른 거래의 납부 · 현금 수요 증가",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(needRows, 2),
      takeaway: "**현재 노출 감소**와 현금 수요 증가는 동시에 일어날 수 있다. 담보 통화와 교환 비용도 살핀다.",
      narration: "변동증거금 수취로 그 거래에서 노출된 금액이 줄어든다.",
      mentions: ["변동증거금 수취", "현재 노출 감소"],
    },
  ],
};

const namesRows = [["조달 비용", "자금 용도"], ["거래 자금", "FVA"], ["개시증거금", "MVA"]] as const;

export const XVA_NAMES: ShortExplainerSpec = {
  id: "fn-xva-names",
  tag: "조달",
  question: "비용은 어디서 생겼을까?",
  scenes: [
    {
      label: "조달 비용",
      title: "조달 비용 · 자금 용도",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(namesRows, 0),
      takeaway: "조달 비용을 계산하려면 자금을 어디에 썼는지 알아야 한다.",
      narration: "증거금을 마련하는 비용과 담보로 충당하지 못한 자금의 비용은 어디서 갈릴까?",
      mentions: ["조달 비용"],
    },
    {
      label: "거래 자금",
      title: "거래 자금 · FVA",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(namesRows, 1),
      takeaway: "거래 자금의 조달 비용과 편익이 FVA에 반영된다.",
      narration: "조달 비용을 계산하려면 자금을 어디에 썼는지 알아야 한다.",
      mentions: ["조달 비용", "거래 자금"],
    },
    {
      label: "개시증거금",
      title: "개시증거금 · MVA",
      subtitle: "2.2 · 조달 비용",
      diagram: reveal(namesRows, 2),
      takeaway: "**FVA**와 MVA에 같은 비용이 들어가지 않도록 구분한다. 상대방 노출이 커지는 위험도 따로 본다.",
      narration: "거래 자금의 조달 비용과 편익이 FVA에 반영된다.",
      mentions: ["조달 비용", "거래 자금"],
    },
  ],
};

const comparRows = [["모형상 담보 5", "장부 대조"], ["마진콜", "합의 또는 분쟁"], ["결제 실패", "노출 재검토"]] as const;

export const XVA_COMPAR: ShortExplainerSpec = {
  id: "fn-xva-compar",
  tag: "운영",
  question: "담보가 실제로 들어왔을까?",
  scenes: [
    {
      label: "모형상 담보 5",
      title: "모형상 담보 5 · 장부 대조",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(comparRows, 0),
      takeaway: "모형상 담보 5가 실제 장부에도 있는지 확인한다.",
      narration: "모형에서 받았다고 가정한 담보가 실제로 제때 들어왔는지 확인해 보자.",
      mentions: ["모형상 담보 5"],
    },
    {
      label: "마진콜",
      title: "마진콜 · 합의 또는 분쟁",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(comparRows, 1),
      takeaway: "마진콜 금액에 합의했는지, 분쟁이 남았는지 살핀다.",
      narration: "모형상 담보 5가 실제 장부에도 있는지 확인한다.",
      mentions: ["모형상 담보 5", "마진콜"],
    },
    {
      label: "결제 실패",
      title: "결제 실패 · 노출 재검토",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(comparRows, 2),
      takeaway: "**결제 실패**가 생기면 모형에서 가정한 담보와 실제로 쓸 수 있는 담보가 다를 수 있다.",
      narration: "마진콜 금액에 합의했는지, 분쟁이 남았는지 살핀다.",
      mentions: ["결제 실패", "결제 실패"],
    },
  ],
};

const limitsRows = [["조정 가치 9.2", "계산 조건"], ["DVA와 FVA", "중복 확인"], ["계약과 모형", "버전 확인"]] as const;

export const XVA_LIMITS: ShortExplainerSpec = {
  id: "fn-xva-limits",
  tag: "한계",
  question: "9.2만 기록하면 될까?",
  scenes: [
    {
      label: "조정 가치 9.2",
      title: "조정 가치 9.2 · 계산 조건",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "계산 조건에 따라 같은 조정의 부호도 달라질 수 있다.",
      narration: "기관이 가격을 정하는 목적에 따라 같은 이름의 조정도 부호와 계산법이 달라질 수 있다.",
      mentions: ["계산 조건"],
    },
    {
      label: "DVA와 FVA",
      title: "DVA와 FVA · 중복 확인",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "DVA와 FVA에 신용 효과를 두 번 반영하지 않았는지 확인한다.",
      narration: "계산 조건에 따라 같은 조정의 부호도 달라질 수 있다.",
      mentions: ["DVA와 FVA", "DVA와 FVA"],
    },
    {
      label: "계약과 모형",
      title: "계약과 모형 · 버전 확인",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**조정 가치 9.2**에 쓴 곡선과 민감도, 담보 결제 실패를 기록해야 결과를 검증할 수 있다.",
      narration: "DVA와 FVA에 신용 효과를 두 번 반영하지 않았는지 확인한다.",
      mentions: ["조정 가치 9.2", "DVA와 FVA"],
    },
  ],
};
