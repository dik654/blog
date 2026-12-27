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

const blackRows = [["무작위 수", "월별 주가"], ["평균에서 100 차감", "음수면 0"], ["경로별 지급", "평균 후 할인"]] as const;

export const MC_BLACK: ShortExplainerSpec = {
  id: "fn-mc-black",
  tag: "경로",
  question: "가격을 어떤 순서로 구할까?",
  scenes: [
    {
      label: "무작위 수",
      title: "무작위 수 · 월별 주가",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "무작위 수를 월별 주가 변화로 바꾼다.",
      narration: "주가가 움직일 수 있는 여러 경로에서 같은 계약의 지급액을 계산한다.",
      mentions: ["무작위 수", "월별 주가"],
    },
    {
      label: "평균에서 100 차감",
      title: "평균에서 100 차감 · 음수면 0",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "음수면 0으로 두는 조건을 빠뜨리지 않는다.",
      narration: "무작위 수를 월별 주가 변화로 바꾼다.",
      mentions: ["무작위 수", "월별 주가"],
    },
    {
      label: "경로별 지급",
      title: "경로별 지급 · 평균 후 할인",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "**경로별 지급**을 구한 다음 전체 평균을 현재로 할인한다.",
      narration: "음수면 0으로 두는 조건을 빠뜨리지 않는다.",
      mentions: ["경로별 지급", "경로별 지급"],
    },
  ],
};

const namesRows = [["몬테카를로 평가", "분산 줄이기"], ["대칭표본", "반대 부호 짝"], ["통제변수", "기댓값과 비교"]] as const;

export const MC_NAMES: ShortExplainerSpec = {
  id: "fn-mc-names",
  tag: "분산",
  question: "다른 경로를 꼭 만들까?",
  scenes: [
    {
      label: "몬테카를로 평가",
      title: "몬테카를로 평가 · 분산 줄이기",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(namesRows, 0),
      takeaway: "몬테카를로 평가에서는 평균의 불확실성을 줄이는 방법이 있다.",
      narration: "부호를 바꾼 경로를 만들 때와 기댓값이 알려진 변수를 쓸 때 각각 무엇을 비교할까?",
      mentions: ["몬테카를로 평가"],
    },
    {
      label: "대칭표본",
      title: "대칭표본 · 반대 부호 짝",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(namesRows, 1),
      takeaway: "대칭표본은 난수의 부호를 바꾼 짝도 함께 계산한다.",
      narration: "몬테카를로 평가에서는 평균의 불확실성을 줄이는 방법이 있다.",
      mentions: ["몬테카를로 평가", "대칭표본"],
    },
    {
      label: "통제변수",
      title: "통제변수 · 기댓값과 비교",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(namesRows, 2),
      takeaway: "**통제변수**는 같은 경로에서 구한 보조 변수의 평균과 이미 아는 기댓값의 차이를 쓴다.",
      narration: "대칭표본은 난수의 부호를 바꾼 짝도 함께 계산한다.",
      mentions: ["대칭표본", "통제변수"],
    },
  ],
};

const mechanRows = [["난수 시작값", "경로 재현"], ["쌍별 평균", "2.5와 5"], ["추정값 3.75", "오차 약 1.25"]] as const;

export const MC_MECHAN: ShortExplainerSpec = {
  id: "fn-mc-mechan",
  tag: "검산",
  question: "같은 결과를 다시 얻을까?",
  scenes: [
    {
      label: "난수 시작값",
      title: "난수 시작값 · 경로 재현",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "난수 시작값과 시간 격자, 경로 수를 기록한다.",
      narration: "같은 경로를 다시 만들 수 있게 기록한 뒤 쌍별 평균의 오차를 구한다.",
      mentions: ["난수 시작값", "쌍별 평균"],
    },
    {
      label: "쌍별 평균",
      title: "쌍별 평균 · 2.5와 5",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "2.5와 5를 평균해 3.75를 얻는다.",
      narration: "난수 시작값과 시간 격자, 경로 수를 기록한다.",
      mentions: ["난수 시작값", "2.5와 5"],
    },
    {
      label: "추정값 3.75",
      title: "추정값 3.75 · 오차 약 1.25",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**쌍별 평균**을 써서 표준오차를 구한 뒤 경로 수를 늘리며 수렴을 확인한다.",
      narration: "2.5와 5를 평균해 3.75를 얻는다.",
      mentions: ["2.5와 5", "쌍별 평균"],
    },
  ],
};

const sourceRows = [["같은 네 지급", "표본 단위"], ["독립 가정", "약 2.39"], ["쌍별 계산", "약 1.25"]] as const;

export const MC_SOURCE: ShortExplainerSpec = {
  id: "fn-mc-source",
  tag: "비교",
  question: "표준오차를 어떻게 읽을까?",
  scenes: [
    {
      label: "같은 네 지급",
      title: "같은 네 지급 · 표본 단위",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "표본 단위에 따라 표준오차가 달라진다.",
      narration: "계산 결과가 얼마나 안정되는지는 짝이나 통제변수와의 상관에 달려 있다.",
      mentions: ["표본 단위"],
    },
    {
      label: "독립 가정",
      title: "독립 가정 · 약 2.39",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "독립 가정으로 구한 2.39는 비교용이다.",
      narration: "표본 단위에 따라 표준오차가 달라진다.",
      mentions: ["표본 단위", "독립 가정"],
    },
    {
      label: "쌍별 계산",
      title: "쌍별 계산 · 약 1.25",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**쌍별 계산**이 실제 대칭표본에 맞는다. 작은 표본에서 보인 감소율을 보장할 수는 없다.",
      narration: "독립 가정으로 구한 2.39는 비교용이다.",
      mentions: ["독립 가정", "쌍별 계산"],
    },
  ],
};

const comparRows = [["은행 내부모형", "가정 검증"], ["변동성 자료", "품질 확인"], ["시장 급변", "스트레스 시험"]] as const;

export const MC_COMPAR: ShortExplainerSpec = {
  id: "fn-mc-compar",
  tag: "검증",
  question: "표본 밖의 위험은 없을까?",
  scenes: [
    {
      label: "은행 내부모형",
      title: "은행 내부모형 · 가정 검증",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(comparRows, 0),
      takeaway: "은행 내부모형에서 가격 경로를 만든 가정을 확인한다.",
      narration: "자료와 모형이 잘못되면 계산을 반복해도 결과는 한쪽으로 치우칠 수 있다.",
      mentions: ["은행 내부모형"],
    },
    {
      label: "변동성 자료",
      title: "변동성 자료 · 품질 확인",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(comparRows, 1),
      takeaway: "변동성 자료의 범위와 품질을 따로 점검한다.",
      narration: "은행 내부모형에서 가격 경로를 만든 가정을 확인한다.",
      mentions: ["은행 내부모형", "변동성 자료"],
    },
    {
      label: "시장 급변",
      title: "시장 급변 · 스트레스 시험",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(comparRows, 2),
      takeaway: "**스트레스 시험**으로 급변할 때의 손익을 확인한다. 대칭표본을 썼다는 사실만으로 충분하지 않다.",
      narration: "변동성 자료의 범위와 품질을 따로 점검한다.",
      mentions: ["스트레스 시험", "변동성 자료"],
    },
  ],
};

const limitsRows = [["좁은 신뢰구간", "표본오차"], ["잘못된 모형", "편향 유지"], ["드문 손실", "별도 표본 필요"]] as const;

export const MC_LIMITS: ShortExplainerSpec = {
  id: "fn-mc-limits",
  tag: "한계",
  question: "백만 경로면 충분할까?",
  scenes: [
    {
      label: "좁은 신뢰구간",
      title: "좁은 신뢰구간 · 표본오차",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(limitsRows, 0),
      takeaway: "좁은 신뢰구간은 주어진 모형에서 얻은 결과다.",
      narration: "경로를 더 만들 때 줄일 수 있는 오차와 별도로 검증할 가정을 짚어 보자.",
      mentions: ["좁은 신뢰구간"],
    },
    {
      label: "잘못된 모형",
      title: "잘못된 모형 · 편향 유지",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(limitsRows, 1),
      takeaway: "잘못된 모형으로는 변동성과 상관, 가격 점프를 놓칠 수 있다.",
      narration: "좁은 신뢰구간은 주어진 모형에서 얻은 결과다.",
      mentions: ["좁은 신뢰구간", "잘못된 모형"],
    },
    {
      label: "드문 손실",
      title: "드문 손실 · 별도 표본 필요",
      subtitle: "3.2 · 경로 평균",
      diagram: reveal(limitsRows, 2),
      takeaway: "**잘못된 모형**에서 경로를 많이 만들면 같은 오차가 남을 수 있다. 계약 구현도 따로 확인한다.",
      narration: "잘못된 모형으로는 변동성과 상관, 가격 점프를 놓칠 수 있다.",
      mentions: ["잘못된 모형", "잘못된 모형"],
    },
  ],
};
