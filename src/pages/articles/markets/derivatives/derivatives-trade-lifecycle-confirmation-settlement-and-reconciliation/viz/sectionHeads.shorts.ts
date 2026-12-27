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

const overviRows = [["명목 100", "고정금리"], ["A의 3.00%", "지급 3.00"], ["B의 3.05%", "수취 3.05"]] as const;

export const LIFE_OVERVI: ShortExplainerSpec = {
  id: "fn-life-overvi",
  tag: "입력",
  question: "두 회사의 지급액이 같을까?",
  scenes: [
    {
      label: "명목 100",
      title: "명목 100 · 고정금리",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "명목 100인 스왑에서 두 회사가 고정금리를 다르게 기록했다.",
      narration: "두 회사가 같은 스왑을 장부에 기록하면서 생긴 금리 차이 5bp를 추적한다.",
      mentions: ["명목 100", "고정금리"],
    },
    {
      label: "A의 3.00%",
      title: "A의 3.00% · 지급 3.00",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "A의 3.00%를 적용하면 해마다 3.00을 지급한다.",
      narration: "명목 100인 스왑에서 두 회사가 고정금리를 다르게 기록했다.",
      mentions: ["A의 3.00%", "A의 3.00%"],
    },
    {
      label: "B의 3.05%",
      title: "B의 3.05% · 수취 3.05",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**명목 100**에 금리를 각각 곱하면 연 지급액이 0.05 차이 난다.",
      narration: "A의 3.00%를 적용하면 해마다 3.00을 지급한다.",
      mentions: ["A의 3.00%", "A의 3.00%"],
    },
  ],
};

const blackRows = [["거래 식별자", "버전 확인"], ["결제 장부", "금액과 계좌"], ["위험 장부", "평가와 민감도"]] as const;

export const LIFE_BLACK: ShortExplainerSpec = {
  id: "fn-life-black",
  tag: "장부",
  question: "한 거래를 어떻게 찾을까?",
  scenes: [
    {
      label: "거래 식별자",
      title: "거래 식별자 · 버전 확인",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(blackRows, 0),
      takeaway: "거래 식별자와 버전이 맞지 않으면 거래를 빠뜨리거나 중복할 수 있다.",
      narration: "회사마다 같은 계약의 조건과 현금, 위험을 여러 장부에 나눠 기록한다.",
      mentions: ["거래 식별자"],
    },
    {
      label: "결제 장부",
      title: "결제 장부 · 금액과 계좌",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(blackRows, 1),
      takeaway: "결제 장부에는 실제로 돈을 보낼 계좌와 금액이 있다.",
      narration: "거래 식별자와 버전이 맞지 않으면 거래를 빠뜨리거나 중복할 수 있다.",
      mentions: ["거래 식별자", "결제 장부"],
    },
    {
      label: "위험 장부",
      title: "위험 장부 · 평가와 민감도",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(blackRows, 2),
      takeaway: "**거래 식별자**와 버전으로 여러 시스템의 같은 거래를 찾는다.",
      narration: "결제 장부에는 실제로 돈을 보낼 계좌와 금액이 있다.",
      mentions: ["거래 식별자", "결제 장부"],
    },
  ],
};

const namesRows = [["지급 지시", "입금 확인"], ["거래 확인", "조건 합의"], ["결제 완결", "취소 불가"]] as const;

export const LIFE_NAMES: ShortExplainerSpec = {
  id: "fn-life-names",
  tag: "완결",
  question: "지시하면 지급이 끝날까?",
  scenes: [
    {
      label: "지급 지시",
      title: "지급 지시 · 입금 확인",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(namesRows, 0),
      takeaway: "지급 지시를 보냈더라도 입금과 결제 규칙을 확인해야 한다.",
      narration: "양쪽이 조건에 합의하는 일과 자산을 이전하는 일, 장부를 대조하는 일을 구분한다.",
      mentions: ["지급 지시"],
    },
    {
      label: "거래 확인",
      title: "거래 확인 · 조건 합의",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(namesRows, 1),
      takeaway: "거래 확인은 양쪽이 핵심 조건에 합의하는 단계다.",
      narration: "지급 지시를 보냈더라도 입금과 결제 규칙을 확인해야 한다.",
      mentions: ["지급 지시", "거래 확인"],
    },
    {
      label: "결제 완결",
      title: "결제 완결 · 취소 불가",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(namesRows, 2),
      takeaway: "**결제 완결**은 자산 이전이나 의무 이행이 조건 없이 확정된 상태다.",
      narration: "거래 확인은 양쪽이 핵심 조건에 합의하는 단계다.",
      mentions: ["거래 확인", "결제 완결"],
    },
  ],
};

const mechanRows = [["5bp 차이", "주문 원본"], ["합의 금리", "3.00%"], ["입금액 확인", "3.00"]] as const;

export const LIFE_MECHAN: ShortExplainerSpec = {
  id: "fn-life-mechan",
  tag: "정정",
  question: "오류는 어떻게 바로잡을까?",
  scenes: [
    {
      label: "5bp 차이",
      title: "5bp 차이 · 주문 원본",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "5bp 차이가 나면 녹취와 주문 원본을 비교한다.",
      narration: "오류가 생기면 누가 어떤 자료로 정정하고 결제 결과를 확인했는지 기록한다.",
      mentions: ["5bp 차이", "주문 원본"],
    },
    {
      label: "합의 금리",
      title: "합의 금리 · 3.00%",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "합의 금리에 맞춰 같은 수정안을 양쪽이 승인한다.",
      narration: "5bp 차이가 나면 녹취와 주문 원본을 비교한다.",
      mentions: ["5bp 차이", "주문 원본"],
    },
    {
      label: "입금액 확인",
      title: "입금액 확인 · 3.00",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**합의 금리**로 고친 뒤 두 장부의 지급액과 실제 입금액을 맞춘다.",
      narration: "합의 금리에 맞춰 같은 수정안을 양쪽이 승인한다.",
      mentions: ["합의 금리", "합의 금리"],
    },
  ],
};

const sourceRows = [["미국 스왑", "참가자 지위"], ["확인과 대사", "거래 조건"], ["압축과 문서", "거래관계"]] as const;

export const LIFE_SOURCE: ShortExplainerSpec = {
  id: "fn-life-source",
  tag: "규칙",
  question: "미국은 무엇을 요구할까?",
  scenes: [
    {
      label: "미국 스왑",
      title: "미국 스왑 · 참가자 지위",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(sourceRows, 0),
      takeaway: "미국 스왑 딜러와 주요 스왑 참가자에 관한 규칙이다.",
      narration: "스왑 딜러와 주요 스왑 참가자에게 어떤 절차가 필요한지 살핀다.",
      mentions: ["미국 스왑"],
    },
    {
      label: "확인과 대사",
      title: "확인과 대사 · 거래 조건",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(sourceRows, 1),
      takeaway: "확인과 대사는 거래 조건의 차이를 줄인다.",
      narration: "미국 스왑 딜러와 주요 스왑 참가자에 관한 규칙이다.",
      mentions: ["확인과 대사", "확인과 대사"],
    },
    {
      label: "압축과 문서",
      title: "압축과 문서 · 거래관계",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(sourceRows, 2),
      takeaway: "**미국 스왑** 규칙의 적용 대상과 주기는 당사자 지위와 거래 규모에 따라 다르다.",
      narration: "확인과 대사는 거래 조건의 차이를 줄인다.",
      mentions: ["확인과 대사", "확인과 대사"],
    },
  ],
};

const comparRows = [["불일치 기록", "우선순위"], ["큰 금액", "손실 위험"], ["임박한 지급", "남은 시간"]] as const;

export const LIFE_COMPAR: ShortExplainerSpec = {
  id: "fn-life-compar",
  tag: "예외",
  question: "어떤 차이부터 살필까?",
  scenes: [
    {
      label: "불일치 기록",
      title: "불일치 기록 · 우선순위",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(comparRows, 0),
      takeaway: "불일치 기록에는 사람이 직접 확인할 비표준 조건도 있다.",
      narration: "비표준 계약과 입력 차이를 누가 언제 해결하는지 확인한다.",
      mentions: ["불일치 기록"],
    },
    {
      label: "큰 금액",
      title: "큰 금액 · 손실 위험",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(comparRows, 1),
      takeaway: "큰 금액의 오류는 한 건이라도 위험이 클 수 있다.",
      narration: "불일치 기록에는 사람이 직접 확인할 비표준 조건도 있다.",
      mentions: ["불일치 기록", "큰 금액"],
    },
    {
      label: "임박한 지급",
      title: "임박한 지급 · 남은 시간",
      subtitle: "5.2 · 장부 대조",
      diagram: reveal(comparRows, 2),
      takeaway: "**큰 금액**과 지급일이 가까운 거래부터 조사하고 해결 시간을 잰다.",
      narration: "큰 금액의 오류는 한 건이라도 위험이 클 수 있다.",
      mentions: ["큰 금액", "큰 금액"],
    },
  ],
};
