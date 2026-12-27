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

const overviRows = [["아연 25톤", "톤당 2,800"], ["7만 달러", "대금 지급"], ["전자 증서", "아연은 창고에"]] as const;

export const ZINC_OVERVI: ShortExplainerSpec = {
  id: "fn-zinc-overvi",
  tag: "계약",
  question: "한 로트의 가치는?",
  scenes: [
    {
      label: "아연 25톤",
      title: "아연 25톤 · 톤당 2,800",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "아연 25톤을 톤당 2,800달러에 거래한다고 가정한다.",
      narration: "금속 가격을 알면 한 계약의 가치는 계산할 수 있다. 인도하려면 창고의 증서도 필요하다.",
      mentions: ["톤당 2,800", "아연 25톤"],
    },
    {
      label: "7만 달러",
      title: "7만 달러 · 대금 지급",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "매수자는 7만 달러를 내고 특정 아연에 대한 권리를 받는다.",
      narration: "아연 25톤을 톤당 2,800달러에 거래한다고 가정한다.",
      mentions: ["톤당 2,800", "아연 25톤"],
    },
    {
      label: "전자 증서",
      title: "전자 증서 · 아연은 창고에",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "전자 증서를 넘겨도 금속은 아직 창고에 있다.",
      narration: "매수자는 7만 달러를 내고 특정 아연에 대한 권리를 받는다.",
      mentions: ["7만 달러", "전자 증서"],
    },
  ],
};

const blackRows = [["승인 브랜드", "순도와 형태"], ["승인 창고", "로트별 무게"], ["증서 발행", "보관료 발생"]] as const;

export const ZINC_BLACK: ShortExplainerSpec = {
  id: "fn-zinc-black",
  tag: "검사",
  question: "증서에 무엇을 적을까?",
  scenes: [
    {
      label: "승인 브랜드",
      title: "승인 브랜드 · 순도와 형태",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(blackRows, 0),
      takeaway: "승인 브랜드 제품인지 확인한 뒤 성분을 대조한다.",
      narration: "같은 아연 25톤이 선물 계약의 대상이자 창고가 관리할 물량이다.",
      mentions: ["승인 브랜드"],
    },
    {
      label: "승인 창고",
      title: "승인 창고 · 로트별 무게",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(blackRows, 1),
      takeaway: "승인 창고에서 무게를 재야 어느 로트에 대한 권리인지 적을 수 있다.",
      narration: "승인 브랜드 제품인지 확인한 뒤 성분을 대조한다.",
      mentions: ["승인 브랜드", "승인 창고"],
    },
    {
      label: "증서 발행",
      title: "증서 발행 · 보관료 발생",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(blackRows, 2),
      takeaway: "승인 창고가 로트별 무게를 확인하고 전자 증서를 발행한다.",
      narration: "승인 창고에서 무게를 재야 어느 로트에 대한 권리인지 적을 수 있다.",
      mentions: ["로트별 무게", "승인 창고"],
    },
  ],
};

const needRows = [["증서 인수", "창고의 아연"], ["출고 대기", "보관료 추가"], ["운송 일정", "공장 도착 비용"]] as const;

export const ZINC_NEED: ShortExplainerSpec = {
  id: "fn-zinc-need",
  tag: "납기",
  question: "같은 값에 도착할까?",
  scenes: [
    {
      label: "증서 인수",
      title: "증서 인수 · 창고의 아연",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(needRows, 0),
      takeaway: "증서 인수 단계에서 아연이 있는 장소를 알 수 있다.",
      narration: "대금을 치른 뒤 공장에 도착할 때까지 시간이 걸리고 비용도 든다.",
      mentions: ["증서 인수"],
    },
    {
      label: "출고 대기",
      title: "출고 대기 · 보관료 추가",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(needRows, 1),
      takeaway: "출고 대기 중 보관료와 차량·항만 일정이 운송비에 영향을 준다.",
      narration: "증서 인수 단계에서 아연이 있는 장소를 알 수 있다.",
      mentions: ["증서 인수", "출고 대기"],
    },
    {
      label: "운송 일정",
      title: "운송 일정 · 공장 도착 비용",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(needRows, 2),
      takeaway: "출고 대기가 길면 공장 도착 비용이 현물 시세와 크게 벌어질 수 있다.",
      narration: "출고 대기 중 보관료와 차량·항만 일정이 운송비에 영향을 준다.",
      mentions: ["공장 도착 비용", "출고 대기"],
    },
  ],
};

const namesRows = [["워런트", "로트의 권리"], ["워런트 취소", "증서 유통 종료"], ["출고 장부", "운송비와 구별"]] as const;

export const ZINC_NAMES: ShortExplainerSpec = {
  id: "fn-zinc-names",
  tag: "용어",
  question: "어떤 권리를 취소할까?",
  scenes: [
    {
      label: "워런트",
      title: "워런트 · 로트의 권리",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(namesRows, 0),
      takeaway: "워런트는 특정 금속에 대한 권리를 나타내는 증서다.",
      narration: "전자 증서와 물류 절차를 구분하면 비용이 언제 생기는지 알 수 있다.",
      mentions: ["워런트"],
    },
    {
      label: "워런트 취소",
      title: "워런트 취소 · 증서 유통 종료",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(namesRows, 1),
      takeaway: "워런트 취소로 유통이 끝난 증서를 다시 발행하면 비용이 들 수 있다.",
      narration: "워런트는 특정 금속에 대한 권리를 나타내는 증서다.",
      mentions: ["워런트 취소", "워런트 취소"],
    },
    {
      label: "출고 장부",
      title: "출고 장부 · 운송비와 구별",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(namesRows, 2),
      takeaway: "워런트 취소 뒤 트럭에 싣는 비용과 보관료를 출고 장부에 적는다.",
      narration: "워런트 취소로 유통이 끝난 증서를 다시 발행하면 비용이 들 수 있다.",
      mentions: ["워런트 취소", "워런트 취소"],
    },
  ],
};

const mechanRows = [["25.3톤", "톤당 2,800"], ["금속 값", "70,840달러"], ["20일 뒤 출고", "1,518달러"]] as const;

export const ZINC_MECHAN: ShortExplainerSpec = {
  id: "fn-zinc-mechan",
  tag: "합계",
  question: "무엇을 따로 계산할까?",
  scenes: [
    {
      label: "25.3톤",
      title: "25.3톤 · 톤당 2,800",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "25.3톤이 중량 범위 안에 드는지 확인한다.",
      narration: "앞서 가정한 무게와 요금을 적용해 창고에 들어갈 때부터 출고까지 순서대로 계산한다.",
      mentions: ["25.3톤"],
    },
    {
      label: "금속 값",
      title: "금속 값 · 70,840달러",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "금속 값은 실제 무게에 가정한 단가를 곱해 구한다.",
      narration: "25.3톤이 중량 범위 안에 드는지 확인한다.",
      mentions: ["25.3톤", "금속 값"],
    },
    {
      label: "20일 뒤 출고",
      title: "20일 뒤 출고 · 1,518달러",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "금속 값과 별도로 보관과 출고에 1,518달러를 쓴다.",
      narration: "금속 값은 실제 무게에 가정한 단가를 곱해 구한다.",
      mentions: ["1,518달러", "금속 값"],
    },
  ],
};

const sourceRows = [["순도 하한", "99.995%"], ["워런트 25톤", "오차 ±2%"], ["승인 브랜드", "승인 창고"]] as const;

export const ZINC_SOURCE: ShortExplainerSpec = {
  id: "fn-zinc-source",
  tag: "규정 품질",
  question: "무게만 맞으면 될까?",
  scenes: [
    {
      label: "순도 하한",
      title: "순도 하한 · 99.995%",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(sourceRows, 0),
      takeaway: "순도 하한과 함께 화학 조성 표준도 확인한다.",
      narration: "사례의 아연을 거래소의 현행 상품 규격과 비교한다.",
      mentions: ["순도 하한"],
    },
    {
      label: "워런트 25톤",
      title: "워런트 25톤 · 오차 ±2%",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(sourceRows, 1),
      takeaway: "워런트 25톤에 허용하는 오차는 ±2%다.",
      narration: "순도 하한과 함께 화학 조성 표준도 확인한다.",
      mentions: ["워런트 25톤", "워런트 25톤"],
    },
    {
      label: "승인 브랜드",
      title: "승인 브랜드 · 승인 창고",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(sourceRows, 2),
      takeaway: "승인 브랜드와 승인 창고 요건도 모두 맞아야 한다.",
      narration: "워런트 25톤에 허용하는 오차는 ±2%다.",
      mentions: ["워런트 25톤", "워런트 25톤"],
    },
  ],
};

const comparRows = [["2021년부터", "전자 관리"], ["취소 기록", "출고 예약"], ["보관 일수", "일별 보관료"]] as const;

export const ZINC_COMPAR: ShortExplainerSpec = {
  id: "fn-zinc-compar",
  tag: "규정 기록",
  question: "창고는 무엇을 남길까?",
  scenes: [
    {
      label: "2021년부터",
      title: "2021년부터 · 전자 관리",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(comparRows, 0),
      takeaway: "LME는 2021년부터 워런트를 전자 방식으로 관리한다.",
      narration: "창고 계약을 보면 권리 이전과 실제 출고 사이에 창고가 어떤 일을 맡는지 알 수 있다.",
      mentions: ["2021년부터"],
    },
    {
      label: "취소 기록",
      title: "취소 기록 · 출고 예약",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(comparRows, 1),
      takeaway: "창고는 취소 기록을 보관하고 실제 출고 시간을 조율한다.",
      narration: "LME는 2021년부터 워런트를 전자 방식으로 관리한다.",
      mentions: ["2021년부터", "취소 기록"],
    },
    {
      label: "보관 일수",
      title: "보관 일수 · 일별 보관료",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(comparRows, 2),
      takeaway: "취소 기록을 보존하고 출고 예약과 보관료도 관리한다.",
      narration: "창고는 취소 기록을 보관하고 실제 출고 시간을 조율한다.",
      mentions: ["취소 기록", "출고 예약"],
    },
  ],
};

const limitsRows = [["표준 순도", "계약 충족"], ["합금 조성", "덩어리 크기"], ["공장 거리", "운임과 납기"]] as const;

export const ZINC_LIMITS: ShortExplainerSpec = {
  id: "fn-zinc-limits",
  tag: "공장",
  question: "도착하면 쓸 수 있을까?",
  scenes: [
    {
      label: "표준 순도",
      title: "표준 순도 · 계약 충족",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(limitsRows, 0),
      takeaway: "표준 순도는 계약에서 정한 최소 조건이다.",
      narration: "공장까지 운송할 때는 계약 규격에 없는 조건도 따져야 한다.",
      mentions: ["표준 순도"],
    },
    {
      label: "합금 조성",
      title: "합금 조성 · 덩어리 크기",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(limitsRows, 1),
      takeaway: "공장은 합금 조성과 덩어리 크기에 더 엄격한 조건을 둘 수 있다.",
      narration: "표준 순도는 계약에서 정한 최소 조건이다.",
      mentions: ["덩어리 크기", "표준 순도"],
    },
    {
      label: "공장 거리",
      title: "공장 거리 · 운임과 납기",
      subtitle: "6.2 · 금속 출고",
      diagram: reveal(limitsRows, 2),
      takeaway: "표준 순도를 충족해도 공장마다 가공할 수 있는 아연의 형태가 다르다.",
      narration: "공장은 합금 조성과 덩어리 크기에 더 엄격한 조건을 둘 수 있다.",
      mentions: ["덩어리 크기", "표준 순도"],
    },
  ],
};
