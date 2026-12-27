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

const overviRows = [["원유 1,000배럴", "생산 일정"], ["창고 재고", "지금 사용"], ["석 달 뒤 인도", "오늘은 못 씀"]] as const;

export const OIL_OVERVI: ShortExplainerSpec = {
  id: "fn-oil-overvi",
  tag: "재고",
  question: "지금 쓸 수 있을까?",
  scenes: [
    {
      label: "원유 1,000배럴",
      title: "원유 1,000배럴 · 생산 일정",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "원유 1,000배럴이 오늘 필요하다고 가정한다.",
      narration: "오늘 원유가 떨어지면 공장이 멈춘다. 나중에 같은 양을 받을 계약으로 지금의 원유를 대신할 수 있을까?",
      mentions: ["원유 1,000배럴"],
    },
    {
      label: "창고 재고",
      title: "창고 재고 · 지금 사용",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "창고 재고를 바로 쓰면 생산을 멈추지 않아도 된다.",
      narration: "원유 1,000배럴이 오늘 필요하다고 가정한다.",
      mentions: ["원유 1,000배럴", "창고 재고"],
    },
    {
      label: "석 달 뒤 인도",
      title: "석 달 뒤 인도 · 오늘은 못 씀",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**창고 재고**는 오늘의 주문을 처리할 수 있다. 석 달 뒤 받을 원유로는 오늘 공장을 돌릴 수 없다.",
      narration: "창고 재고를 바로 쓰면 생산을 멈추지 않아도 된다.",
      mentions: ["창고 재고", "창고 재고"],
    },
  ],
};

const blackRows = [["현물 매입", "재고 보유"], ["자금과 창고", "비용 발생"], ["생산 중단 방지", "편의수익"]] as const;

export const OIL_BLACK: ShortExplainerSpec = {
  id: "fn-oil-black",
  tag: "창고",
  question: "보유하면 무엇이 들까?",
  scenes: [
    {
      label: "현물 매입",
      title: "현물 매입 · 재고 보유",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(blackRows, 0),
      takeaway: "현물 매입 뒤에는 인도 날까지 원유를 보관한다.",
      narration: "화면에 뜬 선물 가격을 이해하려면 창고에 원유를 확보해 두는 비용과 이점을 알아야 한다.",
      mentions: ["현물 매입"],
    },
    {
      label: "자금과 창고",
      title: "자금과 창고 · 비용 발생",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(blackRows, 1),
      takeaway: "자금과 창고 외에 보험료와 운송비도 든다.",
      narration: "현물 매입 뒤에는 인도 날까지 원유를 보관한다.",
      mentions: ["자금과 창고", "자금과 창고"],
    },
    {
      label: "생산 중단 방지",
      title: "생산 중단 방지 · 편의수익",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(blackRows, 2),
      takeaway: "**생산 중단 방지**처럼 재고를 들고 있어 얻는 운영상 편익을 편의수익이라 한다.",
      narration: "자금과 창고 외에 보험료와 운송비도 든다.",
      mentions: ["생산 중단 방지", "생산 중단 방지"],
    },
  ],
};

const caseRows = [["현물 75달러", "석 달 보유"], ["비용 1.75달러", "76.75달러"], ["편익 2달러", "74.75달러"]] as const;

export const OIL_CASE: ShortExplainerSpec = {
  id: "fn-oil-case",
  tag: "계산",
  question: "한 배럴에 얼마일까?",
  scenes: [
    {
      label: "현물 75달러",
      title: "현물 75달러 · 석 달 보유",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "석 달 보유에 쓸 자금과 저장비를 더한다.",
      narration: "석 달 동안 배럴당 자금비용 0.75달러와 보관비 1달러가 든다고 가정한다.",
      mentions: ["석 달 보유"],
    },
    {
      label: "비용 1.75달러",
      title: "비용 1.75달러 · 76.75달러",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "비용 1.75달러에는 자금과 보관, 보험 비용이 들어간다.",
      narration: "석 달 보유에 쓸 자금과 저장비를 더한다.",
      mentions: ["비용 1.75달러", "비용 1.75달러"],
    },
    {
      label: "편익 2달러",
      title: "편익 2달러 · 74.75달러",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "현물 75달러에 비용 1.75달러를 더하고 편익 2달러를 빼면 **74.75달러**다.",
      narration: "비용 1.75달러에는 자금과 보관, 보험 비용이 들어간다.",
      mentions: ["비용 1.75달러", "비용 1.75달러"],
    },
  ],
};

const needRows = [["원유 매입", "선물 매수"], ["가격 상승", "비용 일부 상쇄"], ["항만 폐쇄", "납품 지연"]] as const;

export const OIL_NEED: ShortExplainerSpec = {
  id: "fn-oil-need",
  tag: "인도",
  question: "원유는 제때 올까?",
  scenes: [
    {
      label: "원유 매입",
      title: "원유 매입 · 선물 매수",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(needRows, 0),
      takeaway: "원유 매입 비용과 인도 가능성을 따로 본다.",
      narration: "원유 가격이 올라서 생긴 손실과 원유가 도착하지 않아 생긴 손실을 나눠 보자.",
      mentions: ["원유 매입"],
    },
    {
      label: "가격 상승",
      title: "가격 상승 · 비용 일부 상쇄",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(needRows, 1),
      takeaway: "가격 상승으로 늘어난 매입비를 선물 이익으로 일부 메울 수 있다.",
      narration: "원유 매입 비용과 인도 가능성을 따로 본다.",
      mentions: ["원유 매입", "가격 상승"],
    },
    {
      label: "항만 폐쇄",
      title: "항만 폐쇄 · 납품 지연",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(needRows, 2),
      takeaway: "**선물 매수**로 가격 상승에 대비해도 항만 폐쇄나 원유 등급 차이 때문에 필요한 물량이 늦을 수 있다.",
      narration: "가격 상승으로 늘어난 매입비를 선물 이익으로 일부 메울 수 있다.",
      mentions: ["선물 매수", "가격 상승"],
    },
  ],
};

const namesRows = [["선물곡선", "같은 날 호가"], ["먼 만기 고가", "콘탱고"], ["가까운 쪽 고가", "백워데이션"]] as const;

export const OIL_NAMES: ShortExplainerSpec = {
  id: "fn-oil-names",
  tag: "곡선",
  question: "어느 만기가 비쌀까?",
  scenes: [
    {
      label: "선물곡선",
      title: "선물곡선 · 같은 날 호가",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(namesRows, 0),
      takeaway: "선물곡선은 여러 만기의 같은 날 호가를 연결한다.",
      narration: "실물을 보유할 때 얻는 이점과 만기에 따라 달라지는 가격, 계약을 바꾼 뒤의 손익을 비교한다.",
      mentions: ["같은 날 호가", "선물곡선"],
    },
    {
      label: "먼 만기 고가",
      title: "먼 만기 고가 · 콘탱고",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(namesRows, 1),
      takeaway: "콘탱고에서는 먼 만기 계약이 더 비싸다.",
      narration: "선물곡선은 여러 만기의 같은 날 호가를 연결한다.",
      mentions: ["같은 날 호가", "선물곡선"],
    },
    {
      label: "가까운 쪽 고가",
      title: "가까운 쪽 고가 · 백워데이션",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(namesRows, 2),
      takeaway: "가까운 쪽보다 먼 만기가 비싼 **콘탱고**와 반대인 백워데이션을 구분한다.",
      narration: "콘탱고에서는 먼 만기 계약이 더 비싸다.",
      mentions: ["백워데이션", "콘탱고"],
    },
  ],
};

const sourceRows = [["보유비용", "실물의 편익"], ["재고 넉넉", "보관비 영향"], ["재고 부족", "편의수익 증가"]] as const;

export const OIL_SOURCE: ShortExplainerSpec = {
  id: "fn-oil-source",
  tag: "근거",
  question: "CME는 어떻게 설명할까?",
  scenes: [
    {
      label: "보유비용",
      title: "보유비용 · 실물의 편익",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(sourceRows, 0),
      takeaway: "CME는 보유비용과 실물의 편익을 함께 설명한다.",
      narration: "선물 가격이 현물보다 얼마나 높거나 낮은지 비용과 편익을 기준으로 따져 보자.",
      mentions: ["실물의 편익", "보유비용"],
    },
    {
      label: "재고 넉넉",
      title: "재고 넉넉 · 보관비 영향",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(sourceRows, 1),
      takeaway: "재고가 넉넉할 때는 보관비 영향이 두드러질 수 있다.",
      narration: "CME는 보유비용과 실물의 편익을 함께 설명한다.",
      mentions: ["실물의 편익", "보관비 영향"],
    },
    {
      label: "재고 부족",
      title: "재고 부족 · 편의수익 증가",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(sourceRows, 2),
      takeaway: "재고 부족으로 **편의수익**이 커지면 가까운 쪽 가격이 더 높아질 수 있다.",
      narration: "재고가 넉넉할 때는 보관비 영향이 두드러질 수 있다.",
      mentions: ["보관비 영향", "재고 부족"],
    },
  ],
};

const comparRows = [["WTI 선물", "만기 결제"], ["실물 인도", "쿠싱의 원유"], ["현금결제 계약", "지수 차액"]] as const;

export const OIL_COMPAR: ShortExplainerSpec = {
  id: "fn-oil-compar",
  tag: "규격",
  question: "어디에서 인도할까?",
  scenes: [
    {
      label: "WTI 선물",
      title: "WTI 선물 · 만기 결제",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(comparRows, 0),
      takeaway: "만기 결제 방식과 마지막 거래일을 확인한다.",
      narration: "실물 인도가 드물어도 선물 가격을 현물 가격과 가깝게 만드는 조건이 있다.",
      mentions: ["만기 결제", "실물 인도"],
    },
    {
      label: "실물 인도",
      title: "실물 인도 · 쿠싱의 원유",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(comparRows, 1),
      takeaway: "만기까지 WTI 선물을 보유하면 실물 인도 의무가 남는다.",
      narration: "만기 결제 방식과 마지막 거래일을 확인한다.",
      mentions: ["WTI 선물", "만기 결제"],
    },
    {
      label: "현금결제 계약",
      title: "현금결제 계약 · 지수 차액",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(comparRows, 2),
      takeaway: "CME의 **WTI 선물**은 미국 쿠싱에서 원유를 인도하므로 인도 가능한 현물 가격과 연결된다.",
      narration: "만기까지 WTI 선물을 보유하면 실물 인도 의무가 남는다.",
      mentions: ["WTI 선물", "실물 인도"],
    },
  ],
};

const limitsRows = [["전체 손익", "항목 구분"], ["롤수익 유리", "교체 효과"], ["현물 급락", "총손실 가능"]] as const;

export const OIL_LIMITS: ShortExplainerSpec = {
  id: "fn-oil-limits",
  tag: "결과",
  question: "곡선이 수익을 보장할까?",
  scenes: [
    {
      label: "전체 손익",
      title: "전체 손익 · 항목 구분",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(limitsRows, 0),
      takeaway: "전체 손익에는 현물 가격의 변화도 들어간다.",
      narration: "선물 가격이 만기마다 어떻게 다른지 살핀 뒤 보유자가 실제로 얻을 손익을 따져 보자.",
      mentions: ["전체 손익"],
    },
    {
      label: "롤수익 유리",
      title: "롤수익 유리 · 교체 효과",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(limitsRows, 1),
      takeaway: "백워데이션에서 만기를 바꾸면 유리한 교체 효과가 날 수도 있다.",
      narration: "전체 손익에는 현물 가격의 변화도 들어간다.",
      mentions: ["전체 손익", "교체 효과"],
    },
    {
      label: "현물 급락",
      title: "현물 급락 · 총손실 가능",
      subtitle: "4.2 · 재고 편익",
      diagram: reveal(limitsRows, 2),
      takeaway: "**현물 급락**의 손실이 롤수익보다 클 수 있다. 담보 이자와 거래비용도 따로 본다.",
      narration: "백워데이션에서 만기를 바꾸면 유리한 교체 효과가 날 수도 있다.",
      mentions: ["교체 효과", "현물 급락"],
    },
  ],
};
