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

const overviRows = [["한 달 만기", "주가 100"], ["90 풋", "30%"], ["110 콜", "24%"]] as const;

export const SKEW_OVERVI: ShortExplainerSpec = {
  id: "fn-skew-overvi",
  tag: "호가",
  question: "어느 쪽 변동성이 높을까?",
  scenes: [
    {
      label: "한 달 만기",
      title: "한 달 만기 · 주가 100",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "한 달 만기 옵션을 행사가별로 늘어놓는다.",
      narration: "같은 주식에 대한 한 달 만기 옵션이라도 행사가에 따라 시장가격이 반영한 변동성은 다를 수 있다.",
      mentions: ["한 달 만기"],
    },
    {
      label: "90 풋",
      title: "90 풋 · 30%",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "90 풋의 가격을 모형에 넣어 변동성 30%를 얻었다.",
      narration: "한 달 만기 옵션을 행사가별로 늘어놓는다.",
      mentions: ["한 달 만기", "90 풋"],
    },
    {
      label: "110 콜",
      title: "110 콜 · 24%",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "행사가 100의 변동성은 20%다. **90 풋**과 110 콜 모두 그보다 높다.",
      narration: "90 풋의 가격을 모형에 넣어 변동성 30%를 얻었다.",
      mentions: ["110 콜", "110 콜"],
    },
  ],
};

const blackRows = [["옵션 호가", "입력 고정"], ["변동성 조절", "가격 일치"], ["행사가와 만기", "표면의 한 점"]] as const;

export const SKEW_BLACK: ShortExplainerSpec = {
  id: "fn-skew-black",
  tag: "역산",
  question: "표면 위의 한 점은 무엇일까?",
  scenes: [
    {
      label: "옵션 호가",
      title: "옵션 호가 · 입력 고정",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(blackRows, 0),
      takeaway: "옵션 호가와 비교할 때 금리와 배당 등 다른 입력을 고정한다.",
      narration: "다른 입력은 그대로 두고 변동성만 바꿔 모형 가격을 호가에 맞춘다.",
      mentions: ["옵션 호가"],
    },
    {
      label: "변동성 조절",
      title: "변동성 조절 · 가격 일치",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(blackRows, 1),
      takeaway: "변동성 조절을 반복해 모형 가격을 호가에 맞춘다.",
      narration: "옵션 호가와 비교할 때 금리와 배당 등 다른 입력을 고정한다.",
      mentions: ["변동성 조절", "변동성 조절"],
    },
    {
      label: "행사가와 만기",
      title: "행사가와 만기 · 표면의 한 점",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(blackRows, 2),
      takeaway: "**가격 일치**에 필요한 변동성이 내재변동성이다. 과거 수익률로 잰 값과는 다르다.",
      narration: "변동성 조절을 반복해 모형 가격을 호가에 맞춘다.",
      mentions: ["변동성 조절", "변동성 조절"],
    },
  ],
};

const namesRows = [["중앙 20%", "양쪽 끝 비교"], ["두 끝이 높음", "미소"], ["왼쪽이 더 높음", "하락 쪽 스큐"]] as const;

export const SKEW_NAMES: ShortExplainerSpec = {
  id: "fn-skew-names",
  tag: "모양",
  question: "스큐와 미소가 함께 보일까?",
  scenes: [
    {
      label: "중앙 20%",
      title: "중앙 20% · 양쪽 끝 비교",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: reveal(namesRows, 0),
      takeaway: "중앙 20%를 기준으로 양쪽 끝의 높이를 비교한다.",
      narration: "같은 만기의 곡선에서 양쪽 끝이 얼마나 높은지, 어느 쪽이 더 높은지 비교해 보자.",
      mentions: ["중앙 20%"],
    },
    {
      label: "두 끝이 높음",
      title: "두 끝이 높음 · 미소",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: reveal(namesRows, 1),
      takeaway: "두 끝이 높으면 가운데가 낮은 미소 모양이 된다.",
      narration: "중앙 20%를 기준으로 양쪽 끝의 높이를 비교한다.",
      mentions: ["중앙 20%", "미소"],
    },
    {
      label: "왼쪽이 더 높음",
      title: "왼쪽이 더 높음 · 하락 쪽 스큐",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: reveal(namesRows, 2),
      takeaway: "**미소**와 스큐가 함께 나타날 수 있다. 양쪽 모두 중앙보다 높고 풋 쪽이 콜보다 높은 예다.",
      narration: "두 끝이 높으면 가운데가 낮은 미소 모양이 된다.",
      mentions: ["미소"],
    },
  ],
};

const sourceRows = [["CME 사례", "사용한 호가"], ["위험반전", "두 점 비교"], ["CVOL 스큐", "전체 행사가"]] as const;

export const SKEW_SOURCE: ShortExplainerSpec = {
  id: "fn-skew-source",
  tag: "지표",
  question: "두 점만으로 충분할까?",
  scenes: [
    {
      label: "CME 사례",
      title: "CME 사례 · 사용한 호가",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(sourceRows, 0),
      takeaway: "CME 사례는 스큐를 구할 때 쓰는 호가 범위를 비교한다.",
      narration: "−6 변동성포인트라는 수치에서 어떤 정보가 빠졌을까?",
      mentions: ["CME 사례"],
    },
    {
      label: "위험반전",
      title: "위험반전 · 두 점 비교",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(sourceRows, 1),
      takeaway: "위험반전은 델타의 절댓값이나 상대 행사가를 맞춰 비교한다.",
      narration: "CME 사례는 스큐를 구할 때 쓰는 호가 범위를 비교한다.",
      mentions: ["CME 사례", "위험반전"],
    },
    {
      label: "CVOL 스큐",
      title: "CVOL 스큐 · 전체 행사가",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(sourceRows, 2),
      takeaway: "**위험반전**은 비교할 두 점을 고른다. 그 밖의 호가가 달라진 사실은 놓칠 수 있다.",
      narration: "위험반전은 델타의 절댓값이나 상대 행사가를 맞춰 비교한다.",
      mentions: ["위험반전", "위험반전"],
    },
  ],
};

const comparRows = [["내부모형", "변동성 표면"], ["새 자료와 거래", "주기적 재보정"], ["대용 위험요인", "차이 반영"]] as const;

export const SKEW_COMPAR: ShortExplainerSpec = {
  id: "fn-skew-compar",
  tag: "보정",
  question: "다른 표면을 빌려 쓰면?",
  scenes: [
    {
      label: "내부모형",
      title: "내부모형 · 변동성 표면",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(comparRows, 0),
      takeaway: "내부모형에서 표면을 정하는 매개변수도 위험요인이다.",
      narration: "은행이 다른 종목의 변동성 자료를 대신 썼다면 그 차이도 위험요인에 포함해야 한다.",
      mentions: ["내부모형"],
    },
    {
      label: "새 자료와 거래",
      title: "새 자료와 거래 · 주기적 재보정",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(comparRows, 1),
      takeaway: "새 자료와 거래에 맞춰 주기적으로 보정한다.",
      narration: "내부모형에서 표면을 정하는 매개변수도 위험요인이다.",
      mentions: ["새 자료와 거래", "새 자료와 거래"],
    },
    {
      label: "대용 위험요인",
      title: "대용 위험요인 · 차이 반영",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(comparRows, 2),
      takeaway: "다른 종목의 **대용 위험요인**을 쓸 때는 바젤 지침에 따라 둘 사이의 차이도 위험으로 반영한다.",
      narration: "새 자료와 거래에 맞춰 주기적으로 보정한다.",
      mentions: ["새 자료와 거래", "새 자료와 거래"],
    },
  ],
};

const limitsRows = [["풋 변동성", "가격에 담긴 것"], ["보험 수요", "위험프리미엄"], ["실제 하락 확률", "별도 추정"]] as const;

export const SKEW_LIMITS: ShortExplainerSpec = {
  id: "fn-skew-limits",
  tag: "한계",
  question: "주가 하락을 예측할 수 있을까?",
  scenes: [
    {
      label: "풋 변동성",
      title: "풋 변동성 · 가격에 담긴 것",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(limitsRows, 0),
      takeaway: "풋 변동성을 현재 시장에서 매긴 가격과 연결한다.",
      narration: "풋 가격에는 큰 하락을 걱정하는 수요와 위험을 떠안는 대가가 함께 반영된다.",
      mentions: ["풋 변동성"],
    },
    {
      label: "보험 수요",
      title: "보험 수요 · 위험프리미엄",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(limitsRows, 1),
      takeaway: "보험 수요와 위험을 떠안을 때 요구하는 대가가 가격에 영향을 준다.",
      narration: "풋 변동성을 현재 시장에서 매긴 가격과 연결한다.",
      mentions: ["풋 변동성", "보험 수요"],
    },
    {
      label: "실제 하락 확률",
      title: "실제 하락 확률 · 별도 추정",
      subtitle: "1.3 · 변동성 차이",
      diagram: reveal(limitsRows, 2),
      takeaway: "**풋 변동성**에는 수급과 거래 제약도 반영된다. 이 값만으로 실제 하락 확률과 크기를 나눌 수 없다.",
      narration: "보험 수요와 위험을 떠안을 때 요구하는 대가가 가격에 영향을 준다.",
      mentions: ["실제 하락 확률", "실제 하락 확률"],
    },
  ],
};
