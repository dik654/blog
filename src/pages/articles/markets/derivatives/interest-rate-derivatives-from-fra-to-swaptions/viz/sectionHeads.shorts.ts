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

const overviRows = [["석 달 뒤 대출", "10억 원"], ["계약금리 4%", "미리 결정"], ["실제금리 6%", "차액 수취"]] as const;

export const FRA_OVERVI: ShortExplainerSpec = {
  id: "fn-fra-overvi",
  tag: "대출",
  question: "오늘 정할 금리는?",
  scenes: [
    {
      label: "석 달 뒤 대출",
      title: "석 달 뒤 대출 · 10억 원",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "석 달 뒤 대출을 받아 그다음 석 달 동안 10억 원을 쓸 계획이다.",
      narration: "다음 분기부터 이자를 낼 회사가 지금 금리를 정한다면 이자는 언제 얼마씩 달라질까?",
      mentions: ["석 달 뒤 대출", "10억 원"],
    },
    {
      label: "계약금리 4%",
      title: "계약금리 4% · 미리 결정",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "회사는 계약금리 4%를 고정으로 내고 변동금리를 받기로 했다.",
      narration: "석 달 뒤 대출을 받아 그다음 석 달 동안 10억 원을 쓸 계획이다.",
      mentions: ["석 달 뒤 대출", "계약금리 4%"],
    },
    {
      label: "실제금리 6%",
      title: "실제금리 6% · 차액 수취",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "회사가 **석 달 뒤 대출**을 받는다. 계약금리 4%보다 실제금리 6%가 높으면 차액을 받는다.",
      narration: "회사는 계약금리 4%를 고정으로 내고 변동금리를 받기로 했다.",
      mentions: ["석 달 뒤 대출", "계약금리 4%"],
    },
  ],
};

const blackRows = [["금리 상승", "고정 4%"], ["변동 수취", "차액 받음"], ["변동 지급", "차액 냄"]] as const;

export const FRA_BLACK: ShortExplainerSpec = {
  id: "fn-fra-black",
  tag: "방향",
  question: "누가 받을까?",
  scenes: [
    {
      label: "금리 상승",
      title: "금리 상승 · 고정 4%",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "금리 상승으로 실제금리가 고정 4%를 넘었다고 하자.",
      narration: "금리 차이를 금액으로 바꾸려면 어느 원금에 언제부터 언제까지 이율을 적용할지 정해야 한다.",
      mentions: ["금리 상승", "고정 4%"],
    },
    {
      label: "변동 수취",
      title: "변동 수취 · 차액 받음",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "변동 수취 쪽은 높은 이율로 받고 낮은 이율로 낸다.",
      narration: "금리 상승으로 실제금리가 고정 4%를 넘었다고 하자.",
      mentions: ["금리 상승", "고정 4%"],
    },
    {
      label: "변동 지급",
      title: "변동 지급 · 차액 냄",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "금리 상승으로 기준금리가 **고정 4%**를 넘으면 변동 수취 쪽이 차액을 받는다.",
      narration: "변동 수취 쪽은 높은 이율로 받고 낮은 이율로 낸다.",
      mentions: ["금리 상승", "고정 4%"],
    },
  ],
};

const needRows = [["기존 대출", "별도 계약"], ["같은 기준", "상쇄 가능"], ["다른 기준", "베이시스 위험"]] as const;

export const FRA_NEED: ShortExplainerSpec = {
  id: "fn-fra-need",
  tag: "잔여",
  question: "대출과 기준이 다르다면?",
  scenes: [
    {
      label: "기존 대출",
      title: "기존 대출 · 별도 계약",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(needRows, 0),
      takeaway: "기존 대출을 유지하고 별도 계약으로 이자 부담을 바꿀 수 있다.",
      narration: "이미 돈을 빌린 기업과 은행이 대출과 별도로 금리 계약을 맺는 데는 이유가 있다.",
      mentions: ["기존 대출", "별도 계약"],
    },
    {
      label: "같은 기준",
      title: "같은 기준 · 상쇄 가능",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(needRows, 1),
      takeaway: "같은 기준을 쓰더라도 상환 일정과 금리 재설정일이 맞아야 한다.",
      narration: "기존 대출을 유지하고 별도 계약으로 이자 부담을 바꿀 수 있다.",
      mentions: ["기존 대출", "별도 계약"],
    },
    {
      label: "다른 기준",
      title: "다른 기준 · 베이시스 위험",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(needRows, 2),
      takeaway: "**기존 대출**과 헤지 계약의 기준금리가 다르면 베이시스 위험이 남는다.",
      narration: "같은 기준을 쓰더라도 상환 일정과 금리 재설정일이 맞아야 한다.",
      mentions: ["베이시스 위험", "기존 대출"],
    },
  ],
};

const namesRows = [["금리 옵션", "지급 조건"], ["캡", "상한 초과"], ["플로어", "하한 미만"]] as const;

export const FRA_NAMES: ShortExplainerSpec = {
  id: "fn-fra-names",
  tag: "보호",
  question: "어느 선을 넘을 때 받을까?",
  scenes: [
    {
      label: "금리 옵션",
      title: "금리 옵션 · 지급 조건",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(namesRows, 0),
      takeaway: "금리 옵션을 사면 프리미엄을 먼저 낸다.",
      narration: "미래 한 기간의 금리부터 여러 기간의 지급과 행사 여부를 정하는 권리까지 비교한다.",
      mentions: ["금리 옵션"],
    },
    {
      label: "캡",
      title: "캡 · 상한 초과",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(namesRows, 1),
      takeaway: "캡은 기준금리가 상한을 넘어야 돈을 준다.",
      narration: "금리 옵션을 사면 프리미엄을 먼저 낸다.",
      mentions: ["금리 옵션", "캡"],
    },
    {
      label: "플로어",
      title: "플로어 · 하한 미만",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(namesRows, 2),
      takeaway: "금리가 상한을 넘으면 캡에서, 하한보다 낮아지면 **플로어**에서 돈을 받는다.",
      narration: "캡은 기준금리가 상한을 넘어야 돈을 준다.",
      mentions: ["플로어", "플로어"],
    },
  ],
};

const mechanRows = [["2년간 분기별", "차입 계획"], ["고정 의무", "금리스왑"], ["나중에 선택", "스왑션"]] as const;

export const FRA_MECHAN: ShortExplainerSpec = {
  id: "fn-fra-mechan",
  tag: "선택",
  question: "차입이 아직 미정이라면?",
  scenes: [
    {
      label: "2년간 분기별",
      title: "2년간 분기별 · 차입 계획",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "2년간 분기별 이자를 고정한다고 가정한다.",
      narration: "같은 선도금리계약을 이어 가는 방법과 금리 상한을 두는 방법은 어떤 차이가 있을까?",
      mentions: ["2년간 분기별"],
    },
    {
      label: "고정 의무",
      title: "고정 의무 · 금리스왑",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "금리스왑을 체결하면 불리한 분기에도 약속을 지켜야 한다.",
      narration: "2년간 분기별 이자를 고정한다고 가정한다.",
      mentions: ["2년간 분기별", "금리스왑"],
    },
    {
      label: "나중에 선택",
      title: "나중에 선택 · 스왑션",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**금리스왑**으로 지급액을 바꾸거나 스왑션으로 나중에 스왑을 시작할 권리를 살 수 있다.",
      narration: "금리스왑을 체결하면 불리한 분기에도 약속을 지켜야 한다.",
      mentions: ["금리스왑", "스왑션"],
    },
  ],
};

const comparRows = [["SOFR 선물", "만기 연결"], ["한 계약", "한 기간 OIS"], ["연속 계약", "긴 스왑 헤지"]] as const;

export const FRA_COMPAR: ShortExplainerSpec = {
  id: "fn-fra-compar",
  tag: "거래소",
  question: "긴 스왑을 어떻게 흉내 낼까?",
  scenes: [
    {
      label: "SOFR 선물",
      title: "SOFR 선물 · 만기 연결",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(comparRows, 0),
      takeaway: "SOFR 선물의 만기를 연결해 보자.",
      narration: "거래소 선물과 옵션을 묶으면 어떤 점에서 장외계약을 체결할 때와 효과가 비슷해질까?",
      mentions: ["SOFR 선물"],
    },
    {
      label: "한 계약",
      title: "한 계약 · 한 기간 OIS",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(comparRows, 1),
      takeaway: "한 계약으로 한 기간 OIS와 비슷한 금리 노출을 만들 수 있다.",
      narration: "SOFR 선물의 만기를 연결해 보자.",
      mentions: ["한 기간 OIS", "SOFR 선물"],
    },
    {
      label: "연속 계약",
      title: "연속 계약 · 긴 스왑 헤지",
      subtitle: "3.3 · 금리 고정",
      diagram: reveal(comparRows, 2),
      takeaway: "CME는 **SOFR 선물**을 이어 긴 스왑을 헤지하는 예를 든다. 일일정산과 증거금은 따로 살핀다.",
      narration: "한 계약으로 한 기간 OIS와 비슷한 금리 노출을 만들 수 있다.",
      mentions: ["한 기간 OIS", "SOFR 선물"],
    },
  ],
};

const limitsRows = [["명목 10억 원", "이자 계산 기준"], ["금리 변동", "듀레이션 영향"], ["기준 차이", "베이시스 위험"]] as const;

export const FRA_LIMITS: ShortExplainerSpec = {
  id: "fn-fra-limits",
  tag: "위험",
  question: "10억 원이 최대손실일까?",
  scenes: [
    {
      label: "명목 10억 원",
      title: "명목 10억 원 · 이자 계산 기준",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "명목 10억 원은 이자 계산 기준이다.",
      narration: "금리가 바뀔 때 계약의 가치가 얼마나 달라지는지 보려면 명목금액 외에 무엇이 더 필요할까?",
      mentions: ["명목 10억 원", "이자 계산 기준"],
    },
    {
      label: "금리 변동",
      title: "금리 변동 · 듀레이션 영향",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "금리 변동에 따른 손익은 지급 시점과 듀레이션, 곡선 모양에 달렸다.",
      narration: "명목 10억 원은 이자 계산 기준이다.",
      mentions: ["명목 10억 원", "이자 계산 기준"],
    },
    {
      label: "기준 차이",
      title: "기준 차이 · 베이시스 위험",
      subtitle: "3.3 · 금리 고정 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**명목 10억 원**만으로 현재가치나 최대손실을 알 수 없다. 담보와 지급 일정도 봐야 한다.",
      narration: "금리 변동에 따른 손익은 지급 시점과 듀레이션, 곡선 모양에 달렸다.",
      mentions: ["명목 10억 원", "금리 변동"],
    },
  ],
};
