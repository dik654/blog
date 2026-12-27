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

const overviRows = [["콜 행사가 100", "만기 지급"], ["주가 90과 100", "모두 0"], ["주가 110", "10"]] as const;

export const GRID_OVERVI: ShortExplainerSpec = {
  id: "fn-grid-overvi",
  tag: "지급",
  question: "세 주가에서 얼마를 받을까?",
  scenes: [
    {
      label: "콜 행사가 100",
      title: "콜 행사가 100 · 만기 지급",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "콜 행사가 100을 만기 주가에서 뺀다.",
      narration: "만기에 받을 금액을 알면 그보다 한 단계 앞선 가격을 어떻게 구할까?",
      mentions: ["콜 행사가 100"],
    },
    {
      label: "주가 90과 100",
      title: "주가 90과 100 · 모두 0",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "주가 90과 100에서는 양수가 남지 않는다.",
      narration: "콜 행사가 100을 만기 주가에서 뺀다.",
      mentions: ["주가 90과 100", "주가 90과 100"],
    },
    {
      label: "주가 110",
      title: "주가 110 · 10",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**주가 110**에서만 행사가를 넘으므로 세 지급액은 0·0·10이다.",
      narration: "주가 90과 100에서는 양수가 남지 않는다.",
      mentions: ["주가 90과 100", "주가 90과 100"],
    },
  ],
};

const blackRows = [["지급액 세 개", "이웃과 비교"], ["양쪽 평균", "5"], ["가운데 지급", "0"]] as const;

export const GRID_BLACK: ShortExplainerSpec = {
  id: "fn-grid-black",
  tag: "곡률",
  question: "가운데가 얼마나 휘었을까?",
  scenes: [
    {
      label: "지급액 세 개",
      title: "지급액 세 개 · 이웃과 비교",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "지급액 세 개에서 가운데를 고른다.",
      narration: "이웃한 주가에서 옵션 가치가 얼마나 달라지는지 보고 시간과 금리도 반영한다.",
      mentions: ["지급액 세 개"],
    },
    {
      label: "양쪽 평균",
      title: "양쪽 평균 · 5",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "양쪽 평균은 0과 10을 더해 둘로 나눈 값이다.",
      narration: "지급액 세 개에서 가운데를 고른다.",
      mentions: ["지급액 세 개", "양쪽 평균"],
    },
    {
      label: "가운데 지급",
      title: "가운데 지급 · 0",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "**양쪽 평균**보다 가운데가 5만큼 낮다. 이 차이와 주가 간격으로 곡률을 어림한다.",
      narration: "양쪽 평균은 0과 10을 더해 둘로 나눈 값이다.",
      mentions: ["양쪽 평균", "양쪽 평균"],
    },
  ],
};

const needRows = [["격자", "계약 조건"], ["배당일", "해당 시점 반영"], ["장벽", "경계 조건"]] as const;

export const GRID_NEED: ShortExplainerSpec = {
  id: "fn-grid-need",
  tag: "조건",
  question: "배당이 있다면 어떻게 할까?",
  scenes: [
    {
      label: "격자",
      title: "격자 · 계약 조건",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(needRows, 0),
      takeaway: "계약 조건에 따라 확인해야 할 시점과 주가를 정한다.",
      narration: "시간과 주가에 따라 달라지는 조건을 격자에 직접 넣을 수 있다.",
      mentions: ["계약 조건", "격자"],
    },
    {
      label: "배당일",
      title: "배당일 · 해당 시점 반영",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(needRows, 1),
      takeaway: "배당일이 정해져 있다면 해당 시점에 반영한다.",
      narration: "계약 조건에 따라 확인해야 할 시점과 주가를 정한다.",
      mentions: ["계약 조건", "배당일"],
    },
    {
      label: "장벽",
      title: "장벽 · 경계 조건",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(needRows, 2),
      takeaway: "**격자**의 시점과 경계에 계약 조건을 넣을 수 있다. 상태 변수가 늘면 계산량도 커진다.",
      narration: "배당일이 정해져 있다면 해당 시점에 반영한다.",
      mentions: ["계약 조건", "배당일"],
    },
  ],
};

const mechanRows = [["처음 값 0.2", "같은 시점 비교"], ["주가 간격", "10에서 5"], ["시간 간격", "0.01→0.005"]] as const;

export const GRID_MECHAN: ShortExplainerSpec = {
  id: "fn-grid-mechan",
  tag: "수렴",
  question: "간격을 절반으로 줄이면?",
  scenes: [
    {
      label: "처음 값 0.2",
      title: "처음 값 0.2 · 같은 시점 비교",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "처음 값 0.2를 더 촘촘한 격자의 결과와 비교한다.",
      narration: "만기까지 남은 시간을 고정하고 격자를 바꿔서 다시 계산한다.",
      mentions: ["처음 값 0.2"],
    },
    {
      label: "주가 간격",
      title: "주가 간격 · 10에서 5",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "주가 간격을 절반으로 줄이면 시간 간격의 상한도 달라진다.",
      narration: "처음 값 0.2를 더 촘촘한 격자의 결과와 비교한다.",
      mentions: ["처음 값 0.2", "주가 간격"],
    },
    {
      label: "시간 간격",
      title: "시간 간격 · 0.01→0.005",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**시간 간격**을 줄일 때는 같은 시점의 가격을 비교해야 한다. 음수와 톱니 모양도 살핀다.",
      narration: "주가 간격을 절반으로 줄이면 시간 간격의 상한도 달라진다.",
      mentions: ["주가 간격", "시간 간격"],
    },
  ],
};

const sourceRows = [["주가 100", "변동성 20%"], ["곡률 계수", "200"], ["곡률 0.1", "곱은 20"]] as const;

export const GRID_SOURCE: ShortExplainerSpec = {
  id: "fn-grid-source",
  tag: "방정식",
  question: "곡률에 어떤 계수를 곱할까?",
  scenes: [
    {
      label: "주가 100",
      title: "주가 100 · 변동성 20%",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "주가 100과 연 변동성으로 방정식의 계수를 구한다.",
      narration: "시간 간격과 곡률을 반영해 첫 계산의 0.2를 확인한다.",
      mentions: ["주가 100"],
    },
    {
      label: "곡률 계수",
      title: "곡률 계수 · 200",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "곡률 계수 200을 구한 뒤 격자에서 어림한 곡률을 곱한다.",
      narration: "주가 100과 연 변동성으로 방정식의 계수를 구한다.",
      mentions: ["주가 100", "곡률 계수"],
    },
    {
      label: "곡률 0.1",
      title: "곡률 0.1 · 곱은 20",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**곡률 계수**는 주가 제곱과 변동성 제곱을 곱해 둘로 나눈 값이다. 20에 0.01년을 곱하면 0.2다.",
      narration: "곡률 계수 200을 구한 뒤 격자에서 어림한 곡률을 곱한다.",
      mentions: ["곡률 계수", "곡률 계수"],
    },
  ],
};

const comparRows = [["은행 내부모형", "독립 검증"], ["경계와 보간", "구현 대조"], ["단순 옵션", "공식과 대조"]] as const;

export const GRID_COMPAR: ShortExplainerSpec = {
  id: "fn-grid-compar",
  tag: "검증",
  question: "같은 방정식인데 값이 다르면?",
  scenes: [
    {
      label: "은행 내부모형",
      title: "은행 내부모형 · 독립 검증",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(comparRows, 0),
      takeaway: "은행 내부모형을 검증할 때는 별도 계산도 필요하다.",
      narration: "방정식이 같아도 구현에 따라 가격과 민감도가 달라질 수 있다.",
      mentions: ["은행 내부모형"],
    },
    {
      label: "경계와 보간",
      title: "경계와 보간 · 구현 대조",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(comparRows, 1),
      takeaway: "경계와 보간 방식에 따른 차이를 살핀다.",
      narration: "은행 내부모형을 검증할 때는 별도 계산도 필요하다.",
      mentions: ["은행 내부모형", "경계와 보간"],
    },
    {
      label: "단순 옵션",
      title: "단순 옵션 · 공식과 대조",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(comparRows, 2),
      takeaway: "**독립 검증**에서는 경계와 시간 간격, 보간을 바꿔 보며 가격과 민감도를 비교한다.",
      narration: "경계와 보간 방식에 따른 차이를 살핀다.",
      mentions: ["경계와 보간", "경계와 보간"],
    },
  ],
};

const limitsRows = [["가격 오차", "원인 구별"], ["수치 오차", "격자 조정"], ["모형 오차", "시장 가정 검토"]] as const;

export const GRID_LIMITS: ShortExplainerSpec = {
  id: "fn-grid-limits",
  tag: "한계",
  question: "격자가 촘촘하면 충분할까?",
  scenes: [
    {
      label: "가격 오차",
      title: "가격 오차 · 원인 구별",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(limitsRows, 0),
      takeaway: "가격 오차가 어디에서 생겼는지 나눠 본다.",
      narration: "격자의 수치 오차와 변동성, 가격 점프, 유동성에 관한 가정의 오차를 구분한다.",
      mentions: ["가격 오차", "수치 오차"],
    },
    {
      label: "수치 오차",
      title: "수치 오차 · 격자 조정",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(limitsRows, 1),
      takeaway: "수치 오차는 안정 조건을 지키며 격자 간격을 바꿔 점검한다.",
      narration: "가격 오차가 어디에서 생겼는지 나눠 본다.",
      mentions: ["가격 오차", "수치 오차"],
    },
    {
      label: "모형 오차",
      title: "모형 오차 · 시장 가정 검토",
      subtitle: "3.3 · 격자 계산",
      diagram: reveal(limitsRows, 2),
      takeaway: "**수치 오차**를 줄인 뒤에도 가격 점프와 변동성, 유동성 가정이 시장과 맞는지 확인한다.",
      narration: "수치 오차는 안정 조건을 지키며 격자 간격을 바꿔 점검한다.",
      mentions: ["수치 오차", "수치 오차"],
    },
  ],
};
