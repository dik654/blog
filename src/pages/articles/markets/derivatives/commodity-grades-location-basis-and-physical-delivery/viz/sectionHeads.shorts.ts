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

const overviRows = [["기준 5달러", "5,000부셸"], ["품질 할인", "−4센트"], ["지역 가산", "+6.25센트"]] as const;

export const CORN_OVERVI: ShortExplainerSpec = {
  id: "fn-corn-overvi",
  tag: "가격",
  question: "부셸당 얼마가 더 붙을까?",
  scenes: [
    {
      label: "기준 5달러",
      title: "기준 5달러 · 5,000부셸",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "기준 5달러는 예시에 쓴 부셸당 선물가격이다.",
      narration: "옥수수 선물가격이 5달러라도 정작 곡물을 넘길 때 받을 금액은 다를 수 있다.",
      mentions: ["기준 5달러"],
    },
    {
      label: "품질 할인",
      title: "품질 할인 · −4센트",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "품질 할인은 이 등급의 두 조건이 겹칠 때 적용한다.",
      narration: "기준 5달러는 예시에 쓴 부셸당 선물가격이다.",
      mentions: ["기준 5달러", "품질 할인"],
    },
    {
      label: "지역 가산",
      title: "지역 가산 · +6.25센트",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "지역 가산에서 품질 할인을 빼면 부셸당 2.25센트가 남는다.",
      narration: "품질 할인은 이 등급의 두 조건이 겹칠 때 적용한다.",
      mentions: ["품질 할인", "지역 가산"],
    },
  ],
};

const blackRows = [["승인 시설", "증서 등록"], ["선물 매도자", "증서 인도"], ["선물 매수자", "대금 지급"]] as const;

export const CORN_BLACK: ShortExplainerSpec = {
  id: "fn-corn-black",
  tag: "장부",
  question: "누가 증서를 넘길까?",
  scenes: [
    {
      label: "승인 시설",
      title: "승인 시설 · 증서 등록",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(blackRows, 0),
      takeaway: "승인 시설은 등급과 무게를 확인한다.",
      narration: "시장가격이 실제 인도 대금으로 바뀌려면 어떤 기록이 필요할까?",
      mentions: ["승인 시설"],
    },
    {
      label: "선물 매도자",
      title: "선물 매도자 · 증서 인도",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(blackRows, 1),
      takeaway: "선물 매도자는 청산 절차를 통해 증서를 넘긴다.",
      narration: "승인 시설은 등급과 무게를 확인한다.",
      mentions: ["선물 매도자", "선물 매도자"],
    },
    {
      label: "선물 매수자",
      title: "선물 매수자 · 대금 지급",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(blackRows, 2),
      takeaway: "선물 매수자는 증서를 받은 뒤 출고를 요청할 수 있다.",
      narration: "선물 매도자는 청산 절차를 통해 증서를 넘긴다.",
      mentions: ["선물 매도자", "선물 매수자"],
    },
  ],
};

const caseRows = [["부셸당 달러", "5.0225"], ["기준과 차이", "0.0225"], ["5,000부셸", "112.50달러"]] as const;

export const CORN_CASE: ShortExplainerSpec = {
  id: "fn-corn-case",
  tag: "조정",
  question: "계약 전체의 조정액은?",
  scenes: [
    {
      label: "부셸당 달러",
      title: "부셸당 달러 · 5.0225",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "부셸당 달러로 할인과 가산을 합산한다.",
      narration: "등급에 따른 할인과 인도 지역에 따른 가산을 모두 부셸당 달러로 바꿔 계산한다.",
      mentions: ["부셸당 달러"],
    },
    {
      label: "기준과 차이",
      title: "기준과 차이 · 0.0225",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "기준과 차이를 구해 계약 수량에 곱한다.",
      narration: "부셸당 달러로 할인과 가산을 합산한다.",
      mentions: ["부셸당 달러", "기준과 차이"],
    },
    {
      label: "5,000부셸",
      title: "5,000부셸 · 112.50달러",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "5,000부셸을 인도할 때 기준가격보다 112.50달러를 더 받는다.",
      narration: "기준과 차이를 구해 계약 수량에 곱한다.",
      mentions: ["112.50달러", "5,000부셸"],
    },
  ],
};

const namesRows = [["품질 차등", "계약 등급"], ["지역 베이시스", "현물과 선물"], ["선적증서", "출고 권리"]] as const;

export const CORN_NAMES: ShortExplainerSpec = {
  id: "fn-corn-names",
  tag: "구분",
  question: "무엇이 가격을 바꿀까?",
  scenes: [
    {
      label: "품질 차등",
      title: "품질 차등 · 계약 등급",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(namesRows, 0),
      takeaway: "품질 차등은 계약에 적힌 등급을 기준으로 정한다.",
      narration: "어느 가격을 기준으로 계산하는지, 누가 곡물을 내줄 의무를 지는지 살핀다.",
      mentions: ["품질 차등"],
    },
    {
      label: "지역 베이시스",
      title: "지역 베이시스 · 현물과 선물",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(namesRows, 1),
      takeaway: "지역 베이시스는 수급과 운송비에도 영향을 받는다.",
      narration: "품질 차등은 계약에 적힌 등급을 기준으로 정한다.",
      mentions: ["지역 베이시스", "지역 베이시스"],
    },
    {
      label: "선적증서",
      title: "선적증서 · 출고 권리",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(namesRows, 2),
      takeaway: "선적증서는 승인 시설에 출고를 요청할 수 있는 권리를 나타낸다.",
      narration: "지역 베이시스는 수급과 운송비에도 영향을 받는다.",
      mentions: ["지역 베이시스", "지역 베이시스"],
    },
  ],
};

const mechanRows = [["계약 월물", "규정표 선택"], ["품질과 지역", "+2.25센트"], ["총 조정액", "112.50달러"]] as const;

export const CORN_MECHAN: ShortExplainerSpec = {
  id: "fn-corn-mechan",
  tag: "확인",
  question: "송장에 적을 금액은 맞을까?",
  scenes: [
    {
      label: "계약 월물",
      title: "계약 월물 · 규정표 선택",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "계약 월물에 맞는 지역 가산표를 찾는다.",
      narration: "계산한 조정액을 인도 통지부터 출고까지의 기록과 맞춰 본다.",
      mentions: ["계약 월물"],
    },
    {
      label: "품질과 지역",
      title: "품질과 지역 · +2.25센트",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "품질과 지역을 확인한 뒤 부셸당 순조정액을 구한다.",
      narration: "계약 월물에 맞는 지역 가산표를 찾는다.",
      mentions: ["품질과 지역", "품질과 지역"],
    },
    {
      label: "총 조정액",
      title: "총 조정액 · 112.50달러",
      subtitle: "4.1 · 인도 가격 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "총 조정액과 함께 증서 번호와 인도 통지를 대조한다.",
      narration: "품질과 지역을 확인한 뒤 부셸당 순조정액을 구한다.",
      mentions: ["품질과 지역", "품질과 지역"],
    },
  ],
};

const comparRows = [["선적증서", "발행 시설"], ["보유자 요청", "출고 준비"], ["적재 단계", "등급과 무게"]] as const;

export const CORN_COMPAR: ShortExplainerSpec = {
  id: "fn-corn-compar",
  tag: "증서",
  question: "어느 시설에 요청할까?",
  scenes: [
    {
      label: "선적증서",
      title: "선적증서 · 발행 시설",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(comparRows, 0),
      takeaway: "선적증서는 다른 사람에게 양도할 수 있다.",
      narration: "증서 보유자는 어느 시설에 출고를 요청할 수 있을까?",
      mentions: ["선적증서"],
    },
    {
      label: "보유자 요청",
      title: "보유자 요청 · 출고 준비",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(comparRows, 1),
      takeaway: "보유자 요청 뒤 발행 시설에서 출고를 준비한다.",
      narration: "선적증서는 다른 사람에게 양도할 수 있다.",
      mentions: ["보유자 요청", "보유자 요청"],
    },
    {
      label: "적재 단계",
      title: "적재 단계 · 등급과 무게",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(comparRows, 2),
      takeaway: "선적증서에 적힌 발행 시설이 곡물을 내줄 의무를 진다.",
      narration: "보유자 요청 뒤 발행 시설에서 출고를 준비한다.",
      mentions: ["보유자 요청", "보유자 요청"],
    },
  ],
};

const limitsRows = [["승인 시설", "사업장 거리"], ["먼 사업장", "운송비"], ["수로 정체", "시간과 저장료"]] as const;

export const CORN_LIMITS: ShortExplainerSpec = {
  id: "fn-corn-limits",
  tag: "물류",
  question: "인도 후에도 남는 비용은?",
  scenes: [
    {
      label: "승인 시설",
      title: "승인 시설 · 사업장 거리",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(limitsRows, 0),
      takeaway: "승인 시설과 실제 사업장의 위치를 비교한다.",
      narration: "승인 시설에서 실제 사업장까지 곡물을 옮길 때 드는 비용과 시간은 별도로 남는다.",
      mentions: ["승인 시설"],
    },
    {
      label: "먼 사업장",
      title: "먼 사업장 · 운송비",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(limitsRows, 1),
      takeaway: "먼 사업장까지 운송할 비용은 별도로 들어간다.",
      narration: "승인 시설과 실제 사업장의 위치를 비교한다.",
      mentions: ["승인 시설", "먼 사업장"],
    },
    {
      label: "수로 정체",
      title: "수로 정체 · 시간과 저장료",
      subtitle: "4.1 · 인도 가격",
      diagram: reveal(limitsRows, 2),
      takeaway: "승인 시설까지의 거리가 멀거나 수로가 막히면 물류비가 달라진다.",
      narration: "먼 사업장까지 운송할 비용은 별도로 들어간다.",
      mentions: ["승인 시설", "먼 사업장"],
    },
  ],
};
