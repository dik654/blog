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

const blackRows = [["비청산 거래", "관할과 대상"], ["계산 방법", "요율표·모형"], ["적격 담보", "분리 보관"]] as const;

export const SIMM_BLACK: ShortExplainerSpec = {
  id: "fn-simm-black",
  tag: "범위",
  question: "무엇을 먼저 정할까?",
  scenes: [
    {
      label: "비청산 거래",
      title: "비청산 거래 · 관할과 대상",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(blackRows, 0),
      takeaway: "비청산 거래의 두 당사자와 관할을 확인한다.",
      narration: "적용 대상과 계산법, 담보 보관 방식과 모형 검증 절차를 살핀다.",
      mentions: ["비청산 거래"],
    },
    {
      label: "계산 방법",
      title: "계산 방법 · 요율표·모형",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(blackRows, 1),
      takeaway: "계산 방법에는 표준 요율표와 승인된 모형이 있다.",
      narration: "비청산 거래의 두 당사자와 관할을 확인한다.",
      mentions: ["비청산 거래", "계산 방법"],
    },
    {
      label: "적격 담보",
      title: "적격 담보 · 분리 보관",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(blackRows, 2),
      takeaway: "**비청산 거래**에 적용할 규칙을 정한 뒤 금액과 보관 방식을 확인한다.",
      narration: "계산 방법에는 표준 요율표와 승인된 모형이 있다.",
      mentions: ["비청산 거래", "계산 방법"],
    },
  ],
};

const needRows = [["같은 모형", "입력 자료"], ["거래 누락", "대상 차이"], ["환율 차이", "환산액 차이"]] as const;

export const SIMM_NEED: ShortExplainerSpec = {
  id: "fn-simm-need",
  tag: "대조",
  question: "왜 계산이 다를까?",
  scenes: [
    {
      label: "같은 모형",
      title: "같은 모형 · 입력 자료",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(needRows, 0),
      takeaway: "같은 모형을 쓴 두 회사가 각자 금액을 계산한다.",
      narration: "업계가 계산법을 공유해도 입력 자료는 회사가 직접 대조해야 한다.",
      mentions: ["같은 모형", "입력 자료"],
    },
    {
      label: "거래 누락",
      title: "거래 누락 · 대상 차이",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(needRows, 1),
      takeaway: "거래 누락이 있으면 계산 대상부터 다르다.",
      narration: "같은 모형을 쓴 두 회사가 각자 금액을 계산한다.",
      mentions: ["같은 모형", "거래 누락"],
    },
    {
      label: "환율 차이",
      title: "환율 차이 · 환산액 차이",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(needRows, 2),
      takeaway: "**같은 모형**을 써도 거래 목록이나 환율이 다르면 금액이 달라진다.",
      narration: "거래 누락이 있으면 계산 대상부터 다르다.",
      mentions: ["같은 모형", "거래 누락"],
    },
  ],
};

const namesRows = [["잠재 노출", "추가 손실"], ["양방향 담보", "상대방 부도"], ["SIMM 관리", "검증과 승인"]] as const;

export const SIMM_NAMES: ShortExplainerSpec = {
  id: "fn-simm-names",
  tag: "통제",
  question: "무엇을 계속 점검할까?",
  scenes: [
    {
      label: "잠재 노출",
      title: "잠재 노출 · 추가 손실",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(namesRows, 0),
      takeaway: "잠재 노출은 계약을 대체할 때까지 더 생길 수 있는 손실이다.",
      narration: "담보로 줄이려는 위험과 두 회사가 맡을 일을 나눠 본다.",
      mentions: ["잠재 노출"],
    },
    {
      label: "양방향 담보",
      title: "양방향 담보 · 상대방 부도",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(namesRows, 1),
      takeaway: "양방향 담보는 각 회사가 상대방 부도에 대비해 받는 담보다.",
      narration: "잠재 노출은 계약을 대체할 때까지 더 생길 수 있는 손실이다.",
      mentions: ["양방향 담보", "상대방 부도"],
    },
    {
      label: "SIMM 관리",
      title: "SIMM 관리 · 검증과 승인",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(namesRows, 2),
      takeaway: "**SIMM 관리**에는 모형 검증과 변경 승인도 포함된다.",
      narration: "양방향 담보는 각 회사가 상대방 부도에 대비해 받는 담보다.",
      mentions: ["SIMM 관리", "SIMM 관리"],
    },
  ],
};

const sourceRows = [["매일 VM 교환", "잠재 노출"], ["측정 기간", "10일"], ["한쪽 꼬리", "99%"]] as const;

export const SIMM_SOURCE: ShortExplainerSpec = {
  id: "fn-simm-source",
  tag: "기준",
  question: "어느 기간의 손실을 볼까?",
  scenes: [
    {
      label: "매일 VM 교환",
      title: "매일 VM 교환 · 잠재 노출",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(sourceRows, 0),
      takeaway: "매일 VM 교환을 해도 앞으로 생길 수 있는 손실이 남는다.",
      narration: "국제 기준이 정한 측정 조건과 교육용 예시의 차이를 살핀다.",
      mentions: ["매일 VM 교환"],
    },
    {
      label: "측정 기간",
      title: "측정 기간 · 10일",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(sourceRows, 1),
      takeaway: "측정 기간은 10일이다. 시장이 크게 흔들린 때의 자료도 반영한다.",
      narration: "매일 VM 교환을 해도 앞으로 생길 수 있는 손실이 남는다.",
      mentions: ["매일 VM 교환", "측정 기간"],
    },
    {
      label: "한쪽 꼬리",
      title: "한쪽 꼬리 · 99%",
      subtitle: "5.1 · 개시증거금",
      diagram: reveal(sourceRows, 2),
      takeaway: "**매일 VM 교환**을 전제로 10일간의 불리한 변화를 한쪽 99% 수준에서 본다.",
      narration: "측정 기간은 10일이다. 시장이 크게 흔들린 때의 자료도 반영한다.",
      mentions: ["매일 VM 교환", "측정 기간"],
    },
  ],
};

const limitsRows = [["담보 8", "분리 보관"], ["상대방 부도", "무담보액 감소"], ["평상시", "가용 자금 감소"]] as const;

export const SIMM_LIMITS: ShortExplainerSpec = {
  id: "fn-simm-limits",
  tag: "유동성",
  question: "담보로 맡긴 8은 쓸 수 있을까?",
  scenes: [
    {
      label: "담보 8",
      title: "담보 8 · 분리 보관",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "담보 8을 현금이나 우량채권으로 맡긴다고 하자.",
      narration: "신용 위험을 줄이려는 담보가 현금 조달에 어떤 부담을 주는지 확인한다.",
      mentions: ["담보 8"],
    },
    {
      label: "상대방 부도",
      title: "상대방 부도 · 무담보액 감소",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "상대방 부도 때 담보가 있으면 보전받지 못하는 노출이 줄어든다.",
      narration: "담보 8을 현금이나 우량채권으로 맡긴다고 하자.",
      mentions: ["상대방 부도", "상대방 부도"],
    },
    {
      label: "평상시",
      title: "평상시 · 가용 자금 감소",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**담보 8**을 맡기면 신용 위험은 줄지만 평소 쓸 자금도 줄어든다.",
      narration: "상대방 부도 때 담보가 있으면 보전받지 못하는 노출이 줄어든다.",
      mentions: ["상대방 부도", "상대방 부도"],
    },
  ],
};
