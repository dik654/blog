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

const blackRows = [["현재 시점", "지급 만기"], ["단기금리", "순간 금리 한 점"], ["선도금리", "미래 각 구간"]] as const;

export const HJM_BLACK: ShortExplainerSpec = {
  id: "fn-hjm-black",
  tag: "시점",
  question: "어떤 금리를 관측할까?",
  scenes: [
    {
      label: "현재 시점",
      title: "현재 시점 · 지급 만기",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(blackRows, 0),
      takeaway: "현재 시점에서 남은 지급 기간을 본다.",
      narration: "금리곡선을 읽을 때는 관측 시점과 돈을 주고받을 만기를 구분한다.",
      mentions: ["현재 시점"],
    },
    {
      label: "단기금리",
      title: "단기금리 · 순간 금리 한 점",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(blackRows, 1),
      takeaway: "단기금리는 지금부터 아주 짧은 시간에 적용할 금리다.",
      narration: "현재 시점에서 남은 지급 기간을 본다.",
      mentions: ["현재 시점", "단기금리"],
    },
    {
      label: "선도금리",
      title: "선도금리 · 미래 각 구간",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(blackRows, 2),
      takeaway: "**선도금리**는 오늘의 가격으로 구한 미래 구간의 금리다. 각 만기의 할인채 가격과 일치해야 한다.",
      narration: "단기금리는 지금부터 아주 짧은 시간에 적용할 금리다.",
      mentions: ["단기금리", "선도금리"],
    },
  ],
};

const needRows = [["미래 스왑", "시작할 권리"], ["여러 금리", "함께 변동"], ["스왑션", "지급액 변화"]] as const;

export const HJM_NEED: ShortExplainerSpec = {
  id: "fn-hjm-need",
  tag: "선택권",
  question: "왜 여러 만기가 필요할까?",
  scenes: [
    {
      label: "미래 스왑",
      title: "미래 스왑 · 시작할 권리",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(needRows, 0),
      takeaway: "미래 스왑을 시작할 권리의 가치를 구한다.",
      narration: "오늘의 할인곡선만으로는 금리가 달라질 때 캡과 스왑션의 지급액이 어떻게 바뀔지 알기 어렵다.",
      mentions: ["시작할 권리", "미래 스왑"],
    },
    {
      label: "여러 금리",
      title: "여러 금리 · 함께 변동",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(needRows, 1),
      takeaway: "여러 금리가 함께 움직이는 방식에 따라 스왑 가치가 달라진다.",
      narration: "미래 스왑을 시작할 권리의 가치를 구한다.",
      mentions: ["시작할 권리", "미래 스왑"],
    },
    {
      label: "스왑션",
      title: "스왑션 · 지급액 변화",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(needRows, 2),
      takeaway: "**스왑션**의 지급액은 미래 스왑의 가치에 달려 있다. 여러 만기의 금리가 함께 움직이는 방식이 중요하다.",
      narration: "여러 금리가 함께 움직이는 방식에 따라 스왑 가치가 달라진다.",
      mentions: ["미래 스왑", "여러 금리"],
    },
  ],
};

const namesRows = [["금리 경로", "상태 선택"], ["바시첵", "단기금리"], ["HJM", "선도금리 곡선"]] as const;

export const HJM_NAMES: ShortExplainerSpec = {
  id: "fn-hjm-names",
  tag: "모형",
  question: "각 모형은 무엇을 정할까?",
  scenes: [
    {
      label: "금리 경로",
      title: "금리 경로 · 상태 선택",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(namesRows, 0),
      takeaway: "금리 경로를 어떤 상태로 나타낼지 정한다.",
      narration: "어떤 금리를 모형의 상태로 선택할지, 어떤 자료로 모형을 보정할지 살펴본다.",
      mentions: ["금리 경로"],
    },
    {
      label: "바시첵",
      title: "바시첵 · 단기금리",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(namesRows, 1),
      takeaway: "바시첵 모형의 단기금리는 장기 평균을 향해 움직인다.",
      narration: "금리 경로를 어떤 상태로 나타낼지 정한다.",
      mentions: ["금리 경로", "단기금리"],
    },
    {
      label: "HJM",
      title: "HJM · 선도금리 곡선",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(namesRows, 2),
      takeaway: "**HJM**에서는 선도금리 곡선의 변동성이 평균 변화율을 정한다. 변수와 보정 자료의 선택도 위험을 바꾼다.",
      narration: "바시첵 모형의 단기금리는 장기 평균을 향해 움직인다.",
      mentions: ["선도금리 곡선", "단기금리"],
    },
  ],
};

const mechanRows = [["스왑션", "두 모형"], ["시장가격", "만기별 오차"], ["다음 날", "헤지 손익"]] as const;

export const HJM_MECHAN: ShortExplainerSpec = {
  id: "fn-hjm-mechan",
  tag: "보정",
  question: "같은 계약을 두 번 평가하면?",
  scenes: [
    {
      label: "스왑션",
      title: "스왑션 · 두 모형",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(mechanRows, 0),
      takeaway: "스왑션을 같은 조건으로 두 번 평가한다.",
      narration: "같은 스왑션을 두 가지 방법으로 평가하고 다음 날의 헤지 손익과 비교한다.",
      mentions: ["다음 날", "스왑션"],
    },
    {
      label: "시장가격",
      title: "시장가격 · 만기별 오차",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(mechanRows, 1),
      takeaway: "시장가격과 얼마나 맞는지 만기와 행사가별로 확인한다.",
      narration: "스왑션을 같은 조건으로 두 번 평가한다.",
      mentions: ["시장가격", "시장가격"],
    },
    {
      label: "다음 날",
      title: "다음 날 · 헤지 손익",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(mechanRows, 2),
      takeaway: "**두 모형**의 가격과 민감도를 비교하고 다음 날 헤지 손익을 확인해 준비금이나 한도에 반영한다.",
      narration: "시장가격과 얼마나 맞는지 만기와 행사가별로 확인한다.",
      mentions: ["헤지 손익", "두 모형"],
    },
  ],
};

const sourceRows = [["2년 앞 금리", "연 2bp"], ["하루 평균", "약 0.008bp"], ["표준편차", "약 6.3bp"]] as const;

export const HJM_SOURCE: ShortExplainerSpec = {
  id: "fn-hjm-source",
  tag: "적분",
  question: "연간 값을 하루로 바꾸면?",
  scenes: [
    {
      label: "2년 앞 금리",
      title: "2년 앞 금리 · 연 2bp",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "2년 앞 금리는 만기가 2년 뒤인 순간 선도금리다.",
      narration: "위험중립 평가에서는 선도금리의 변동성을 정하면 평균 변화율도 따라 정해진다.",
      mentions: ["2년 앞 금리"],
    },
    {
      label: "하루 평균",
      title: "하루 평균 · 약 0.008bp",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "하루 평균은 연 2bp를 252로 나눠 어림한다.",
      narration: "2년 앞 금리는 만기가 2년 뒤인 순간 선도금리다.",
      mentions: ["2년 앞 금리", "연 2bp"],
    },
    {
      label: "표준편차",
      title: "표준편차 · 약 6.3bp",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**하루 평균**이 작아도 채권과 옵션 가격을 일관되게 정하는 조건이다.",
      narration: "하루 평균은 연 2bp를 252로 나눠 어림한다.",
      mentions: ["연 2bp", "하루 평균"],
    },
  ],
};

const comparRows = [["시장 자료", "빈 구간"], ["대용 가격", "차이 검토"], ["극단 상황", "별도 검증"]] as const;

export const HJM_COMPAR: ShortExplainerSpec = {
  id: "fn-hjm-compar",
  tag: "검증",
  question: "거래가 드문 만기라면?",
  scenes: [
    {
      label: "시장 자료",
      title: "시장 자료 · 빈 구간",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(comparRows, 0),
      takeaway: "시장 자료가 충분한 만기를 확인한다.",
      narration: "거래가 드물어 다른 금리를 대신 쓰면 어떤 위험이 남을까?",
      mentions: ["시장 자료"],
    },
    {
      label: "대용 가격",
      title: "대용 가격 · 차이 검토",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(comparRows, 1),
      takeaway: "대용 가격을 쓰면 실제 계약과의 차이도 검토해야 한다.",
      narration: "시장 자료가 충분한 만기를 확인한다.",
      mentions: ["시장 자료", "대용 가격"],
    },
    {
      label: "극단 상황",
      title: "극단 상황 · 별도 검증",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(comparRows, 2),
      takeaway: "**대용 가격**은 실제 거래와 다른 위험을 담을 수 있다. 장기 거래나 외가격 옵션에서 차이를 살핀다.",
      narration: "대용 가격을 쓰면 실제 계약과의 차이도 검토해야 한다.",
      mentions: ["대용 가격", "대용 가격"],
    },
  ],
};

const limitsRows = [["오늘 곡선", "같은 가격"], ["정규 모형", "음수 허용"], ["양수만 허용", "저금리 제약"]] as const;

export const HJM_LIMITS: ShortExplainerSpec = {
  id: "fn-hjm-limits",
  tag: "한계",
  question: "오늘 가격이 맞으면 충분할까?",
  scenes: [
    {
      label: "오늘 곡선",
      title: "오늘 곡선 · 같은 가격",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(limitsRows, 0),
      takeaway: "오늘 곡선을 같은 값으로 맞춘 두 모형을 비교한다.",
      narration: "금리의 분포, 만기 간 상관과 자료의 범위를 바꿔 보며 각 모형이 놓치는 조건을 살핀다.",
      mentions: ["오늘 곡선"],
    },
    {
      label: "정규 모형",
      title: "정규 모형 · 음수 허용",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(limitsRows, 1),
      takeaway: "정규 모형은 금리가 영보다 낮아질 수 있다.",
      narration: "오늘 곡선을 같은 값으로 맞춘 두 모형을 비교한다.",
      mentions: ["오늘 곡선", "정규 모형"],
    },
    {
      label: "양수만 허용",
      title: "양수만 허용 · 저금리 제약",
      subtitle: "4.2 · 금리 모형",
      diagram: reveal(limitsRows, 2),
      takeaway: "**같은 가격**을 재현해도 금리의 분포와 상관 가정이 다르면 미래 경로는 달라진다.",
      narration: "정규 모형은 금리가 영보다 낮아질 수 있다.",
      mentions: ["같은 가격", "정규 모형"],
    },
  ],
};
