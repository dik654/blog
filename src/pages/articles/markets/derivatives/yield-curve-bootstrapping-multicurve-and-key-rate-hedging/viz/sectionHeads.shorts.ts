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

const overviRows = [["1년 무이표채", "오늘 96"], ["만기 금액", "100"], ["96÷100", "0.96"]] as const;

export const YIELD_OVERVI: ShortExplainerSpec = {
  id: "fn-yield-overvi",
  tag: "가격",
  question: "미래 100은 오늘 얼마일까?",
  scenes: [
    {
      label: "1년 무이표채",
      title: "1년 무이표채 · 오늘 96",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "1년 무이표채는 중간에 이자를 주지 않는다.",
      narration: "스왑의 이자는 매년 지급한다. 먼저 금리를 예상하고 지급액을 할인할 때 같은 곡선을 쓴다고 가정하자.",
      mentions: ["1년 무이표채"],
    },
    {
      label: "만기 금액",
      title: "만기 금액 · 100",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "만기 금액 100으로 오늘 가격을 나눈다.",
      narration: "1년 무이표채는 중간에 이자를 주지 않는다.",
      mentions: ["1년 무이표채", "만기 금액"],
    },
    {
      label: "96÷100",
      title: "96÷100 · 0.96",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**0.96**은 1년 뒤에 받을 1의 현재가치다.",
      narration: "만기 금액 100으로 오늘 가격을 나눈다.",
      mentions: ["만기 금액", "만기 금액"],
    },
  ],
};

const blackRows = [["변동금리 지급", "기준금리"], ["예상 곡선", "미래 금액"], ["할인 곡선", "현재가치"]] as const;

export const YIELD_BLACK: ShortExplainerSpec = {
  id: "fn-yield-black",
  tag: "구분",
  question: "어떤 곡선을 쓸까?",
  scenes: [
    {
      label: "변동금리 지급",
      title: "변동금리 지급 · 기준금리",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(blackRows, 0),
      takeaway: "기준금리가 달라지면 변동금리 지급액도 달라진다.",
      narration: "내년에 얼마를 받을지 알아야 그 금액을 오늘의 가치로 환산할 수 있다.",
      mentions: ["변동금리 지급", "기준금리"],
    },
    {
      label: "예상 곡선",
      title: "예상 곡선 · 미래 금액",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(blackRows, 1),
      takeaway: "예상 곡선으로 앞으로 적용할 금리를 구한다.",
      narration: "기준금리가 달라지면 변동금리 지급액도 달라진다.",
      mentions: ["변동금리 지급", "예상 곡선"],
    },
    {
      label: "할인 곡선",
      title: "할인 곡선 · 현재가치",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(blackRows, 2),
      takeaway: "**예상 곡선**으로 지급액을 정하고 할인 곡선으로 현재가치를 구한다.",
      narration: "예상 곡선으로 앞으로 적용할 금리를 구한다.",
      mentions: ["예상 곡선", "할인 곡선"],
    },
  ],
};

const picturRows = [["시점별 지급", "각각 할인"], ["1년 뒤 5", "오늘 4.8"], ["2년 뒤 105", "오늘 약 95.2"]] as const;

export const YIELD_PICTUR: ShortExplainerSpec = {
  id: "fn-yield-pictur",
  tag: "검산",
  question: "처음 가격이 다시 나올까?",
  scenes: [
    {
      label: "시점별 지급",
      title: "시점별 지급 · 각각 할인",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "시점별 지급에 해당 만기의 할인계수를 곱한다.",
      narration: "미래 지급액을 시점별로 할인해 더한 뒤 입력 가격과 비교한다.",
      mentions: ["시점별 지급"],
    },
    {
      label: "1년 뒤 5",
      title: "1년 뒤 5 · 오늘 4.8",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "1년 뒤 5에 0.96을 곱하면 4.8이다.",
      narration: "시점별 지급에 해당 만기의 할인계수를 곱한다.",
      mentions: ["시점별 지급", "1년 뒤 5"],
    },
    {
      label: "2년 뒤 105",
      title: "2년 뒤 105 · 오늘 약 95.2",
      subtitle: "2.1 · 할인계수 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "**오늘 4.8**에 약 95.2를 더하면 100이 된다. 맞지 않으면 일수 계산과 지급 주기를 살핀다.",
      narration: "1년 뒤 5에 0.96을 곱하면 4.8이다.",
      mentions: ["1년 뒤 5", "오늘 4.8"],
    },
  ],
};

const namesRows = [["금리곡선", "짧은 만기부터"], ["부트스트랩", "할인계수 계산"], ["핵심만기 변동", "민감도 측정"]] as const;

export const YIELD_NAMES: ShortExplainerSpec = {
  id: "fn-yield-names",
  tag: "민감도",
  question: "곡선이 기울면 어떻게 될까?",
  scenes: [
    {
      label: "금리곡선",
      title: "금리곡선 · 짧은 만기부터",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(namesRows, 0),
      takeaway: "금리곡선을 만들 때 만기별 시장가격을 모은다.",
      narration: "짧은 만기부터 계수를 구한 뒤 곡선의 어느 부분이 움직일 때 가치가 달라지는지 확인한다.",
      mentions: ["짧은 만기부터", "금리곡선"],
    },
    {
      label: "부트스트랩",
      title: "부트스트랩 · 할인계수 계산",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(namesRows, 1),
      takeaway: "부트스트랩은 앞 만기의 계수로 다음 계수를 구하는 방법이다.",
      narration: "금리곡선을 만들 때 만기별 시장가격을 모은다.",
      mentions: ["부트스트랩", "부트스트랩"],
    },
    {
      label: "핵심만기 변동",
      title: "핵심만기 변동 · 민감도 측정",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(namesRows, 2),
      takeaway: "**핵심만기 변동**을 따로 살피면 전체 금리를 함께 움직일 때 놓친 위험이 드러난다.",
      narration: "부트스트랩은 앞 만기의 계수로 다음 계수를 구하는 방법이다.",
      mentions: ["핵심만기 변동", "핵심만기 변동"],
    },
  ],
};

const sourceRows = [["SOFR OIS", "만기별 자료"], ["할인계수", "지급액 할인"], ["무이표금리", "연속복리"]] as const;

export const YIELD_SOURCE: ShortExplainerSpec = {
  id: "fn-yield-source",
  tag: "제도",
  question: "CME는 무엇을 제공할까?",
  scenes: [
    {
      label: "SOFR OIS",
      title: "SOFR OIS · 만기별 자료",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(sourceRows, 0),
      takeaway: "SOFR OIS의 금리 예상과 현금흐름 할인에 쓰는 자료다.",
      narration: "같은 곡선을 두 용도에 쓰는 실제 사례를 확인해 보자.",
      mentions: ["SOFR OIS"],
    },
    {
      label: "할인계수",
      title: "할인계수 · 지급액 할인",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(sourceRows, 1),
      takeaway: "할인계수는 미래 지급액을 오늘 가격으로 바꾼다.",
      narration: "SOFR OIS의 금리 예상과 현금흐름 할인에 쓰는 자료다.",
      mentions: ["SOFR OIS", "할인계수"],
    },
    {
      label: "무이표금리",
      title: "무이표금리 · 연속복리",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(sourceRows, 2),
      takeaway: "**무이표금리**는 연속복리 ACT/365.25 기준이다. 선도금리는 두 할인계수로 구한다.",
      narration: "할인계수는 미래 지급액을 오늘 가격으로 바꾼다.",
      mentions: ["무이표금리", "무이표금리"],
    },
  ],
};

const comparRows = [["LIBOR 전환", "기존 계약"], ["대체금리", "스프레드 조정"], ["담보 조건", "할인 기준 확인"]] as const;

export const YIELD_COMPAR: ShortExplainerSpec = {
  id: "fn-yield-compar",
  tag: "전환",
  question: "계약의 기준금리를 바꾸면?",
  scenes: [
    {
      label: "LIBOR 전환",
      title: "LIBOR 전환 · 기존 계약",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(comparRows, 0),
      takeaway: "기존 계약에서 기준금리 전환 조건을 확인한다.",
      narration: "익일금리에 기초한 기간 금리와 은행이 장기간 돈을 조달할 때 내는 금리의 차이를 살핀다.",
      mentions: ["기존 계약"],
    },
    {
      label: "대체금리",
      title: "대체금리 · 스프레드 조정",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(comparRows, 1),
      takeaway: "대체금리에 붙일 스프레드 조정 조항을 읽는다.",
      narration: "기존 계약에서 기준금리 전환 조건을 확인한다.",
      mentions: ["스프레드 조정", "기존 계약"],
    },
    {
      label: "담보 조건",
      title: "담보 조건 · 할인 기준 확인",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(comparRows, 2),
      takeaway: "**대체금리**만 바꾸면 현금흐름이 달라질 수 있다. 계약상 조정과 담보 조건을 함께 본다.",
      narration: "대체금리에 붙일 스프레드 조정 조항을 읽는다.",
      mentions: ["스프레드 조정", "담보 조건"],
    },
  ],
};

const limitsRows = [["장기 만기", "호가 부족"], ["관측점 사이", "보간"], ["관측 범위 밖", "외삽"]] as const;

export const YIELD_LIMITS: ShortExplainerSpec = {
  id: "fn-yield-limits",
  tag: "한계",
  question: "호가가 없는 곳은 어떻게 할까?",
  scenes: [
    {
      label: "장기 만기",
      title: "장기 만기 · 호가 부족",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(limitsRows, 0),
      takeaway: "장기 만기의 가격 자료가 충분한지 확인한다.",
      narration: "관측한 가격과 보간이나 외삽으로 채운 값을 구분한다.",
      mentions: ["장기 만기"],
    },
    {
      label: "관측점 사이",
      title: "관측점 사이 · 보간",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(limitsRows, 1),
      takeaway: "관측점 사이의 금리를 보간으로 추정한다.",
      narration: "장기 만기의 가격 자료가 충분한지 확인한다.",
      mentions: ["관측점 사이", "관측점 사이"],
    },
    {
      label: "관측 범위 밖",
      title: "관측 범위 밖 · 외삽",
      subtitle: "2.1 · 할인계수",
      diagram: reveal(limitsRows, 2),
      takeaway: "**호가 부족**으로 보간이나 외삽에 의존하면 사용한 방법에 따라 가격이 달라질 수 있다.",
      narration: "관측점 사이의 금리를 보간으로 추정한다.",
      mentions: ["관측점 사이", "관측점 사이"],
    },
  ],
};
