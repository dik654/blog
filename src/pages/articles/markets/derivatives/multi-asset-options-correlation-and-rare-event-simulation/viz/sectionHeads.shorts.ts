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

const overviRows = [["각각 20%", "절반씩 투자"], ["상관 0", "약 14.14%"], ["상관 1", "20% 유지"]] as const;

export const RARE_OVERVI: ShortExplainerSpec = {
  id: "fn-rare-overvi",
  tag: "두 자산",
  question: "같은 비중으로 담으면?",
  scenes: [
    {
      label: "각각 20%",
      title: "각각 20% · 절반씩 투자",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "각각 20%는 두 자산의 연 변동성이다.",
      narration: "연 변동성이 각각 20%인 두 자산을 같은 비중으로 담는다.",
      mentions: ["각각 20%"],
    },
    {
      label: "상관 0",
      title: "상관 0 · 약 14.14%",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "상관 0이면 함께 움직이는 몫이 사라져 바스켓 변동성이 낮아진다.",
      narration: "각각 20%는 두 자산의 연 변동성이다.",
      mentions: ["각각 20%", "상관 0"],
    },
    {
      label: "상관 1",
      title: "상관 1 · 20% 유지",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "연 변동성이 **각각 20%**여도 두 수익률의 상관에 따라 결과가 달라진다.",
      narration: "상관 0이면 함께 움직이는 몫이 사라져 바스켓 변동성이 낮아진다.",
      mentions: ["각각 20%", "상관 0"],
    },
  ],
};

const blackRows = [["두 자산", "지급 조건"], ["평균 사용", "바스켓"], ["최솟값 사용", "낮은 성과"]] as const;

export const RARE_BLACK: ShortExplainerSpec = {
  id: "fn-rare-black",
  tag: "지급 조건",
  question: "무엇을 기준으로 지급할까?",
  scenes: [
    {
      label: "두 자산",
      title: "두 자산 · 지급 조건",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(blackRows, 0),
      takeaway: "두 자산이 언제 함께 하락하는지 모형에 반영한다.",
      narration: "두 자산의 결합분포와 지급 조건을 정한 뒤 표본 오차까지 확인해야 한다.",
      mentions: ["지급 조건", "두 자산"],
    },
    {
      label: "평균 사용",
      title: "평균 사용 · 바스켓",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(blackRows, 1),
      takeaway: "평균 사용 조건에서는 두 자산을 함께 반영한다.",
      narration: "두 자산이 언제 함께 하락하는지 모형에 반영한다.",
      mentions: ["평균 사용", "평균 사용"],
    },
    {
      label: "최솟값 사용",
      title: "최솟값 사용 · 낮은 성과",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(blackRows, 2),
      takeaway: "**두 자산**의 분포가 같아도 평균과 최솟값 중 무엇을 쓰는지에 따라 지급액이 다르다.",
      narration: "평균 사용 조건에서는 두 자산을 함께 반영한다.",
      mentions: ["평균 사용", "평균 사용"],
    },
  ],
};

const mechanRows = [["희귀 지급", "추정값 비교"], ["일반 표본", "발생 횟수"], ["가중 표본", "독립 검증"]] as const;

export const RARE_MECHAN: ShortExplainerSpec = {
  id: "fn-rare-mechan",
  tag: "검증",
  question: "다른 계산과 일치할까?",
  scenes: [
    {
      label: "희귀 지급",
      title: "희귀 지급 · 추정값 비교",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(mechanRows, 0),
      takeaway: "희귀 지급은 일부 경로에만 나타난다.",
      narration: "개별 자산의 시장 자료부터 시작해 상관 가정과 표본 오차를 확인한다.",
      mentions: ["희귀 지급"],
    },
    {
      label: "일반 표본",
      title: "일반 표본 · 발생 횟수",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(mechanRows, 1),
      takeaway: "일반 표본에서는 실제로 몇 번 지급됐는지부터 본다.",
      narration: "희귀 지급은 일부 경로에만 나타난다.",
      mentions: ["희귀 지급", "일반 표본"],
    },
    {
      label: "가중 표본",
      title: "가중 표본 · 독립 검증",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(mechanRows, 2),
      takeaway: "**희귀 지급**을 추정할 때는 발생 횟수와 표준오차를 기록하고 다른 계산과 맞춘다.",
      narration: "일반 표본에서는 실제로 몇 번 지급됐는지부터 본다.",
      mentions: ["희귀 지급", "일반 표본"],
    },
  ],
};

const sourceRows = [["대조변수", "지급액과 상관"], ["상관이 약함", "개선도 작음"], ["기법 적용 뒤", "표준오차 비교"]] as const;

export const RARE_SOURCE: ShortExplainerSpec = {
  id: "fn-rare-source",
  tag: "강의",
  question: "오차가 줄었는지 어떻게 알까?",
  scenes: [
    {
      label: "대조변수",
      title: "대조변수 · 지급액과 상관",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(sourceRows, 0),
      takeaway: "대조변수와 지급액이 함께 움직이는 정도를 확인한다.",
      narration: "표본을 뽑는 방법을 바꾼 뒤에는 오차가 실제로 줄었는지 확인한다.",
      mentions: ["대조변수"],
    },
    {
      label: "상관이 약함",
      title: "상관이 약함 · 개선도 작음",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(sourceRows, 1),
      takeaway: "상관이 약하면 분산감소 효과도 작다.",
      narration: "대조변수와 지급액이 함께 움직이는 정도를 확인한다.",
      mentions: ["대조변수"],
    },
    {
      label: "기법 적용 뒤",
      title: "기법 적용 뒤 · 표준오차 비교",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(sourceRows, 2),
      takeaway: "**대조변수**를 쓴 뒤 표준오차가 얼마나 줄었는지 측정한다.",
      narration: "상관이 약하면 분산감소 효과도 작다.",
      mentions: ["대조변수"],
    },
  ],
};

const comparRows = [["가중치", "경로별 차이"], ["일부만 큼", "추정값 불안"], ["시작값 변경", "재현 확인"]] as const;

export const RARE_COMPAR: ShortExplainerSpec = {
  id: "fn-rare-compar",
  tag: "분포",
  question: "표본 분포를 잘못 고르면?",
  scenes: [
    {
      label: "가중치",
      title: "가중치 · 경로별 차이",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(comparRows, 0),
      takeaway: "가중치는 원래 분포와 표본 분포의 비율로 구한다.",
      narration: "표본을 뽑는 분포를 바꾸면 원래 기대값을 구하기 위해 각 경로의 가중치도 바꿔야 한다.",
      mentions: ["가중치"],
    },
    {
      label: "일부만 큼",
      title: "일부만 큼 · 추정값 불안",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(comparRows, 1),
      takeaway: "일부만 크면 소수의 경로가 추정값을 좌우한다.",
      narration: "가중치는 원래 분포와 표본 분포의 비율로 구한다.",
      mentions: ["가중치"],
    },
    {
      label: "시작값 변경",
      title: "시작값 변경 · 재현 확인",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(comparRows, 2),
      takeaway: "일부 경로의 **가중치**가 너무 크면 표본 분포를 바꿔도 오차가 커질 수 있다.",
      narration: "일부만 크면 소수의 경로가 추정값을 좌우한다.",
      mentions: ["가중치"],
    },
  ],
};

const limitsRows = [["가격 추정", "오차의 원인"], ["표본 부족", "표준오차"], ["동반 하락 누락", "모형 오차"]] as const;

export const RARE_LIMITS: ShortExplainerSpec = {
  id: "fn-rare-limits",
  tag: "위기",
  question: "작은 오차면 안심할까?",
  scenes: [
    {
      label: "가격 추정",
      title: "가격 추정 · 오차의 원인",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(limitsRows, 0),
      takeaway: "가격 추정에 쓰는 모형과 표본을 따로 살핀다.",
      narration: "표본을 늘려도 모형의 가정이 틀리면 가격 추정에 오차가 남는다.",
      mentions: ["가격 추정"],
    },
    {
      label: "표본 부족",
      title: "표본 부족 · 표준오차",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(limitsRows, 1),
      takeaway: "표본 부족으로 생긴 오차는 경로를 늘리면 대체로 줄어든다.",
      narration: "가격 추정에 쓰는 모형과 표본을 따로 살핀다.",
      mentions: ["가격 추정", "표본 부족"],
    },
    {
      label: "동반 하락 누락",
      title: "동반 하락 누락 · 모형 오차",
      subtitle: "1.1 · 다중 자산",
      diagram: reveal(limitsRows, 2),
      takeaway: "**표준오차**가 작아져도 모형이 위기 때의 동반 하락을 놓칠 수 있다.",
      narration: "표본 부족으로 생긴 오차는 경로를 늘리면 대체로 줄어든다.",
      mentions: ["표본 부족", "표본 부족"],
    },
  ],
};
