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

const overviRows = [["비교 기준 5", "열흘의 손실"], ["기준 초과", "6과 7과 8"], ["예외 세 건", "원인 조사"]] as const;

export const TEST_OVERVI: ShortExplainerSpec = {
  id: "fn-test-overvi",
  tag: "열흘",
  question: "어느 날 손실이 기준을 넘었나?",
  scenes: [
    {
      label: "비교 기준 5",
      title: "비교 기준 5 · 열흘의 손실",
      subtitle: "2.3 · 사후 검증 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "비교 기준 5와 다음 날의 손실을 대조한다.",
      narration: "전날 모형이 내놓은 손실 기준을 다음 날 실제로 얼마나 자주 넘었는지 세어 보자.",
      mentions: ["비교 기준 5"],
    },
    {
      label: "기준 초과",
      title: "기준 초과 · 6과 7과 8",
      subtitle: "2.3 · 사후 검증 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "기준 초과에 해당하는 손실만 표시한다.",
      narration: "비교 기준 5와 다음 날의 손실을 대조한다.",
      mentions: ["비교 기준 5", "기준 초과"],
    },
    {
      label: "예외 세 건",
      title: "예외 세 건 · 원인 조사",
      subtitle: "2.3 · 사후 검증 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**예외 세 건**은 열흘의 기록이다. 이 숫자를 250일 표에 바로 넣을 수는 없다.",
      narration: "기준 초과에 해당하는 손실만 표시한다.",
      mentions: ["예외 세 건", "예외 세 건"],
    },
  ],
};

const caseRows = [["은행 전체", "250일과 99%"], ["예외 7번", "황색 구간"], ["연동 승수", "1.83"]] as const;

export const TEST_CASE: ShortExplainerSpec = {
  id: "fn-test-case",
  tag: "승수",
  question: "예외 7번이면 어느 구간일까?",
  scenes: [
    {
      label: "은행 전체",
      title: "은행 전체 · 250일과 99%",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(caseRows, 0),
      takeaway: "은행 전체의 하루 VaR를 250거래일 동안 비교한다.",
      narration: "은행 전체의 하루 위험가치(VaR)를 신뢰수준 99%에서 검증하는 바젤 기준을 보자.",
      mentions: ["은행 전체"],
    },
    {
      label: "예외 7번",
      title: "예외 7번 · 황색 구간",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(caseRows, 1),
      takeaway: "예외 7번은 5~9번인 황색 구간이다.",
      narration: "은행 전체의 하루 VaR를 250거래일 동안 비교한다.",
      mentions: ["은행 전체", "예외 7번"],
    },
    {
      label: "연동 승수",
      title: "연동 승수 · 1.83",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(caseRows, 2),
      takeaway: "**예외 7번**이면 바젤 백테스트 표의 황색 구간에 속한다. 원인을 더 살펴야 한다.",
      narration: "예외 7번은 5~9번인 황색 구간이다.",
      mentions: ["예외 7번", "황색 구간"],
    },
  ],
};

const needRows = [["예외 횟수", "손실 기준"], ["너무 높은 기준", "예외 감소"], ["일부 거래 집중", "위험요인 검토"]] as const;

export const TEST_NEED: ShortExplainerSpec = {
  id: "fn-test-need",
  tag: "원인",
  question: "예외가 적으면 안심할까?",
  scenes: [
    {
      label: "예외 횟수",
      title: "예외 횟수 · 손실 기준",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(needRows, 0),
      takeaway: "손실 기준을 바꾸면 예외 횟수도 달라진다.",
      narration: "손실이 드물게 커지는 경우를 찾는 일과 평소의 손익을 설명하는 일은 별개다.",
      mentions: ["예외 횟수", "손실 기준"],
    },
    {
      label: "너무 높은 기준",
      title: "너무 높은 기준 · 예외 감소",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(needRows, 1),
      takeaway: "너무 높은 기준은 큰 손실도 예외에서 빠지게 한다.",
      narration: "손실 기준을 바꾸면 예외 횟수도 달라진다.",
      mentions: ["너무 높은 기준", "너무 높은 기준"],
    },
    {
      label: "일부 거래 집중",
      title: "일부 거래 집중 · 위험요인 검토",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(needRows, 2),
      takeaway: "**예외 감소**가 모형 개선을 뜻하지는 않는다. 어느 장부에서 예외가 반복됐는지도 살핀다.",
      narration: "너무 높은 기준은 큰 손실도 예외에서 빠지게 한다.",
      mentions: ["너무 높은 기준", "너무 높은 기준"],
    },
  ],
};

const namesRows = [["가상 손익", "위험이론 손익"], ["순위 상관", "움직임 비교"], ["경험분포", "최대 차이"]] as const;

export const TEST_NAMES: ShortExplainerSpec = {
  id: "fn-test-names",
  tag: "검사",
  question: "손익이 함께 움직일까?",
  scenes: [
    {
      label: "가상 손익",
      title: "가상 손익 · 위험이론 손익",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(namesRows, 0),
      takeaway: "가상 손익과 모형이 설명한 위험이론 손익을 비교한다.",
      narration: "예외 횟수와 손익의 차이를 각각 살핀 뒤 모형을 독립적으로 검토한다.",
      mentions: ["위험이론 손익", "가상 손익"],
    },
    {
      label: "순위 상관",
      title: "순위 상관 · 움직임 비교",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(namesRows, 1),
      takeaway: "순위 상관은 두 손익의 크기 순서가 비슷한지 보여 준다.",
      narration: "가상 손익과 모형이 설명한 위험이론 손익을 비교한다.",
      mentions: ["위험이론 손익", "가상 손익"],
    },
    {
      label: "경험분포",
      title: "경험분포 · 최대 차이",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(namesRows, 2),
      takeaway: "**순위 상관**과 두 분포의 차이를 쓰는 손익 귀속 검사는 백테스트와 다른 정보를 준다.",
      narration: "순위 상관은 두 손익의 크기 순서가 비슷한지 보여 준다.",
      mentions: ["순위 상관", "순위 상관"],
    },
  ],
};

const mechanRows = [["예외 재현", "같은 날과 장부"], ["위험요인 누락", "모형 수정"], ["자료 부족", "별도 한도"]] as const;

export const TEST_MECHAN: ShortExplainerSpec = {
  id: "fn-test-mechan",
  tag: "조치",
  question: "문제가 어디서 생겼을까?",
  scenes: [
    {
      label: "예외 재현",
      title: "예외 재현 · 같은 날과 장부",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(mechanRows, 0),
      takeaway: "같은 날과 장부를 기준으로 가격 시각과 단위를 대조한다.",
      narration: "거래데스크와 날짜를 고정하고 예외가 생긴 과정을 재현한다.",
      mentions: ["같은 날과 장부"],
    },
    {
      label: "위험요인 누락",
      title: "위험요인 누락 · 모형 수정",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(mechanRows, 1),
      takeaway: "위험요인 누락이 반복되면 모형에 해당 요인을 반영한다.",
      narration: "같은 날과 장부를 기준으로 가격 시각과 단위를 대조한다.",
      mentions: ["같은 날과 장부", "위험요인 누락"],
    },
    {
      label: "자료 부족",
      title: "자료 부족 · 별도 한도",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(mechanRows, 2),
      takeaway: "**예외 재현** 뒤에는 변경 전후의 독립 검증 결과와 승인, 시행일도 남긴다.",
      narration: "위험요인 누락이 반복되면 모형에 해당 요인을 반영한다.",
      mentions: ["위험요인 누락", "위험요인 누락"],
    },
  ],
};

const sourceRows = [["최근 250일", "손익 비교"], ["은행 백테스트", "큰 예외 횟수"], ["데스크 귀속 검사", "순위와 분포"]] as const;

export const TEST_SOURCE: ShortExplainerSpec = {
  id: "fn-test-source",
  tag: "바젤",
  question: "두 검사의 결과를 더할까?",
  scenes: [
    {
      label: "최근 250일",
      title: "최근 250일 · 손익 비교",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(sourceRows, 0),
      takeaway: "최근 250일 손익으로 목적이 다른 두 검사를 한다.",
      narration: "열흘 예제와 감독 기준을 구분하고, 거래데스크에서 하는 손익 귀속 검사와도 비교한다.",
      mentions: ["최근 250일"],
    },
    {
      label: "은행 백테스트",
      title: "은행 백테스트 · 큰 예외 횟수",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(sourceRows, 1),
      takeaway: "은행 백테스트에서 두 예외 횟수를 더하지 않는다.",
      narration: "최근 250일 손익으로 목적이 다른 두 검사를 한다.",
      mentions: ["최근 250일", "은행 백테스트"],
    },
    {
      label: "데스크 귀속 검사",
      title: "데스크 귀속 검사 · 순위와 분포",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(sourceRows, 2),
      takeaway: "**은행 백테스트**는 실제 손익과 가상 손익에서 예외를 따로 세어 더 큰 쪽을 쓴다.",
      narration: "은행 백테스트에서 두 예외 횟수를 더하지 않는다.",
      mentions: ["은행 백테스트", "은행 백테스트"],
    },
  ],
};

const comparRows = [["미국 2026년", "모형위험 지침"], ["독립 검토", "변경 요구"], ["승인 뒤", "성능 감시"]] as const;

export const TEST_COMPAR: ShortExplainerSpec = {
  id: "fn-test-compar",
  tag: "지침",
  question: "검증자가 무엇을 할 수 있을까?",
  scenes: [
    {
      label: "미국 2026년",
      title: "미국 2026년 · 모형위험 지침",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(comparRows, 0),
      takeaway: "모형위험 지침은 모형의 용도와 노출을 함께 고려한다.",
      narration: "모형을 개발할 때부터 실제 업무에 사용하고 성능을 지켜볼 때까지 검토가 이어진다.",
      mentions: ["모형위험 지침"],
    },
    {
      label: "독립 검토",
      title: "독립 검토 · 변경 요구",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(comparRows, 1),
      takeaway: "독립 검토에는 모형을 사용한 업무가 적절한지 확인하는 일도 들어간다.",
      narration: "모형위험 지침은 모형의 용도와 노출을 함께 고려한다.",
      mentions: ["모형위험 지침", "독립 검토"],
    },
    {
      label: "승인 뒤",
      title: "승인 뒤 · 성능 감시",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(comparRows, 2),
      takeaway: "**독립 검토**가 효과를 내려면 전문성과 객관성, 변경을 이끌 권한이 있어야 한다.",
      narration: "독립 검토에는 모형을 사용한 업무가 적절한지 확인하는 일도 들어간다.",
      mentions: ["독립 검토", "독립 검토"],
    },
  ],
};

const limitsRows = [["검사 통과", "표본 한계"], ["평온한 시장", "위험 과소평가"], ["시장 변화", "예외 집중"]] as const;

export const TEST_LIMITS: ShortExplainerSpec = {
  id: "fn-test-limits",
  tag: "한계",
  question: "통과한 뒤에도 살펴야 할까?",
  scenes: [
    {
      label: "검사 통과",
      title: "검사 통과 · 표본 한계",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(limitsRows, 0),
      takeaway: "검사 통과 여부는 주어진 표본에서 얻은 결과다.",
      narration: "표본이 달라지거나 시장 상황이 바뀌면 같은 모형에서도 예외가 다른 양상으로 나타날 수 있다.",
      mentions: ["검사 통과"],
    },
    {
      label: "평온한 시장",
      title: "평온한 시장 · 위험 과소평가",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(limitsRows, 1),
      takeaway: "평온한 시장에서는 위험을 놓쳐도 예외가 드물 수 있다.",
      narration: "검사 통과 여부는 주어진 표본에서 얻은 결과다.",
      mentions: ["평온한 시장", "평온한 시장"],
    },
    {
      label: "시장 변화",
      title: "시장 변화 · 예외 집중",
      subtitle: "2.3 · 사후 검증",
      diagram: reveal(limitsRows, 2),
      takeaway: "**검사 통과** 뒤에도 사용처가 달라졌거나 자료가 오래됐는지 확인한다.",
      narration: "평온한 시장에서는 위험을 놓쳐도 예외가 드물 수 있다.",
      mentions: ["평온한 시장", "평온한 시장"],
    },
  ],
};
