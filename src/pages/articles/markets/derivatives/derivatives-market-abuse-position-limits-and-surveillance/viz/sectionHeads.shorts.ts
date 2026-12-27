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

const overviRows = [["두 계좌", "지배관계"], ["따로 볼 때", "400과 200"], ["공통 지배", "합계 600계약"]] as const;

export const SURV_OVERVI: ShortExplainerSpec = {
  id: "fn-surv-overvi",
  tag: "합산",
  question: "계좌가 둘이면 따로 셀까?",
  scenes: [
    {
      label: "두 계좌",
      title: "두 계좌 · 지배관계",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "두 계좌가 같은 선물을 같은 방향으로 보유한다.",
      narration: "한 사람이 두 계좌로 선물 400계약과 200계약을 보유한다고 하자.",
      mentions: ["두 계좌"],
    },
    {
      label: "따로 볼 때",
      title: "따로 볼 때 · 400과 200",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "따로 볼 때는 어느 쪽도 500계약을 넘지 않는다.",
      narration: "두 계좌가 같은 선물을 같은 방향으로 보유한다.",
      mentions: ["따로 볼 때", "따로 볼 때"],
    },
    {
      label: "공통 지배",
      title: "공통 지배 · 합계 600계약",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "한 사람이 지배하는 **두 계좌**에 합산 규칙을 적용하면 총 600계약이다.",
      narration: "따로 볼 때는 어느 쪽도 500계약을 넘지 않는다.",
      mentions: ["따로 볼 때", "따로 볼 때"],
    },
  ],
};

const picturRows = [["감시 경보", "주문 전후"], ["거래 기록", "정정과 취소"], ["시장 자료", "뉴스와 현물"]] as const;

export const SURV_PICTUR: ShortExplainerSpec = {
  id: "fn-surv-pictur",
  tag: "경보",
  question: "경보가 울리면 뭘 볼까?",
  scenes: [
    {
      label: "감시 경보",
      title: "감시 경보 · 주문 전후",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(picturRows, 0),
      takeaway: "감시 경보는 이상 징후를 알린다.",
      narration: "거래소와 감독기관은 계좌별 주문 기록에 현물시장 자료를 더한다.",
      mentions: ["감시 경보", "시장 자료"],
    },
    {
      label: "거래 기록",
      title: "거래 기록 · 정정과 취소",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(picturRows, 1),
      takeaway: "거래 기록에서 주문을 고치거나 취소한 시각을 찾는다.",
      narration: "감시 경보는 이상 징후를 알린다.",
      mentions: ["감시 경보", "거래 기록"],
    },
    {
      label: "시장 자료",
      title: "시장 자료 · 뉴스와 현물",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(picturRows, 2),
      takeaway: "**감시 경보**가 울리면 거래 기록과 시장 자료를 시간순으로 비교한다.",
      narration: "거래 기록에서 주문을 고치거나 취소한 시각을 찾는다.",
      mentions: ["감시 경보", "거래 기록"],
    },
  ],
};

const needRows = [["큰 포지션", "원유 거래"], ["재고 위험", "헤지 검토"], ["물량 독점", "인도 차질"]] as const;

export const SURV_NEED: ShortExplainerSpec = {
  id: "fn-surv-need",
  tag: "원유",
  question: "정유사가 보유한 목적은?",
  scenes: [
    {
      label: "큰 포지션",
      title: "큰 포지션 · 원유 거래",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(needRows, 0),
      takeaway: "큰 포지션의 수량만으로는 목적을 알 수 없다.",
      narration: "같은 수량의 선물이라도 보유 목적과 시장에 미치는 영향이 다를 수 있다.",
      mentions: ["큰 포지션"],
    },
    {
      label: "재고 위험",
      title: "재고 위험 · 헤지 검토",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(needRows, 1),
      takeaway: "재고 위험을 줄이려고 거래했는지 서류로 확인한다.",
      narration: "큰 포지션의 수량만으로는 목적을 알 수 없다.",
      mentions: ["큰 포지션", "재고 위험"],
    },
    {
      label: "물량 독점",
      title: "물량 독점 · 인도 차질",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(needRows, 2),
      takeaway: "**큰 포지션**이 다른 회사의 원유 인도에 미치는 영향도 확인한다.",
      narration: "재고 위험을 줄이려고 거래했는지 서류로 확인한다.",
      mentions: ["큰 포지션", "재고 위험"],
    },
  ],
};

const namesRows = [["보유 계약", "한도와 예외"], ["보유 한도", "최대 수량"], ["헤지 예외", "상업 위험"]] as const;

export const SURV_NAMES: ShortExplainerSpec = {
  id: "fn-surv-names",
  tag: "규칙",
  question: "어떤 규칙을 적용할까?",
  scenes: [
    {
      label: "보유 계약",
      title: "보유 계약 · 한도와 예외",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(namesRows, 0),
      takeaway: "보유 계약을 합산하고 예외 근거를 찾는다.",
      narration: "보유 수량을 제한하는 규칙과 그 예외, 위반 징후를 찾는 절차를 구분한다.",
      mentions: ["보유 계약"],
    },
    {
      label: "보유 한도",
      title: "보유 한도 · 최대 수량",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(namesRows, 1),
      takeaway: "보유 한도는 한 사람에게 허용한 최대 수량이다.",
      narration: "보유 계약을 합산하고 예외 근거를 찾는다.",
      mentions: ["보유 계약", "보유 한도"],
    },
    {
      label: "헤지 예외",
      title: "헤지 예외 · 상업 위험",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(namesRows, 2),
      takeaway: "**헤지 예외**는 실제 또는 예상 상업 위험을 줄일 때 조건부로 적용한다.",
      narration: "보유 한도는 한 사람에게 허용한 최대 수량이다.",
      mentions: ["보유 한도", "최대 수량"],
    },
  ],
};

const mechanRows = [["기존 600계약", "추가 주문"], ["주문 전", "예외 승인"], ["체결 후", "경보 조사"]] as const;

export const SURV_MECHAN: ShortExplainerSpec = {
  id: "fn-surv-mechan",
  tag: "통제",
  question: "거래 전후에 뭘 확인할까?",
  scenes: [
    {
      label: "기존 600계약",
      title: "기존 600계약 · 추가 주문",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "기존 600계약에 추가 주문을 반영해 본다.",
      narration: "주문 전에 확인한 계좌 관계와 헤지 서류는 거래 후 경보를 조사할 때도 쓰인다.",
      mentions: ["기존 600계약", "추가 주문"],
    },
    {
      label: "주문 전",
      title: "주문 전 · 예외 승인",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "주문 전에는 승인번호와 적용 기간을 확인한다.",
      narration: "기존 600계약에 추가 주문을 반영해 본다.",
      mentions: ["기존 600계약", "추가 주문"],
    },
    {
      label: "체결 후",
      title: "체결 후 · 경보 조사",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**기존 600계약**과 새 주문에 적용할 한도와 예외를 확인한다.",
      narration: "주문 전에는 승인번호와 적용 기간을 확인한다.",
      mentions: ["기존 600계약", "주문 전"],
    },
  ],
};

const sourceRows = [["핵심 25종", "연결 계약"], ["추정 공급량", "25% 이하"], ["예시 100만", "최대 25만"]] as const;

export const SURV_SOURCE: ShortExplainerSpec = {
  id: "fn-surv-source",
  tag: "기준",
  question: "현물월 한도는 얼마일까?",
  scenes: [
    {
      label: "핵심 25종",
      title: "핵심 25종 · 연결 계약",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(sourceRows, 0),
      takeaway: "미국 연방 한도에는 핵심 25종과 규정상 연결 계약이 포함된다.",
      narration: "미국 상품선물거래위원회(CFTC)는 핵심 계약과 경제적으로 연결된 계약도 규정에 따라 한도에 포함한다.",
      mentions: ["핵심 25종", "연결 계약"],
    },
    {
      label: "추정 공급량",
      title: "추정 공급량 · 25% 이하",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(sourceRows, 1),
      takeaway: "현물월 한도는 추정 공급량의 25% 이하다.",
      narration: "미국 연방 한도에는 핵심 25종과 규정상 연결 계약이 포함된다.",
      mentions: ["핵심 25종", "추정 공급량"],
    },
    {
      label: "예시 100만",
      title: "예시 100만 · 최대 25만",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(sourceRows, 2),
      takeaway: "인도 가능한 **추정 공급량**이 100만 단위라면 한도는 25만 단위 이하다.",
      narration: "현물월 한도는 추정 공급량의 25% 이하다.",
      mentions: ["추정 공급량", "25% 이하"],
    },
  ],
};

const comparRows = [["결제 방식", "가격 영향"], ["실물인도", "인도 가능량"], ["현금결제", "만기 가격"]] as const;

export const SURV_COMPAR: ShortExplainerSpec = {
  id: "fn-surv-compar",
  tag: "만기",
  question: "만기 때는 무엇을 살필까?",
  scenes: [
    {
      label: "결제 방식",
      title: "결제 방식 · 가격 영향",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(comparRows, 0),
      takeaway: "계약의 결제 방식에 따라 필요한 자료가 바뀐다.",
      narration: "가격을 움직일 유인이 있는지 살피려면 만기에 계약을 어떻게 이행하는지 알아야 한다.",
      mentions: ["결제 방식"],
    },
    {
      label: "실물인도",
      title: "실물인도 · 인도 가능량",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(comparRows, 1),
      takeaway: "실물인도 계약이라면 인도할 수 있는 물량을 본다.",
      narration: "계약의 결제 방식에 따라 필요한 자료가 바뀐다.",
      mentions: ["결제 방식", "실물인도"],
    },
    {
      label: "현금결제",
      title: "현금결제 · 만기 가격",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(comparRows, 2),
      takeaway: "**결제 방식**에 따라 인도 가능량이나 정산 기준 가격을 살핀다.",
      narration: "실물인도 계약이라면 인도할 수 있는 물량을 본다.",
      mentions: ["인도 가능량", "결제 방식"],
    },
  ],
};

const limitsRows = [["큰 수익", "의도 확인"], ["경보 단계", "취소율"], ["조사 단계", "통신과 계좌"]] as const;

export const SURV_LIMITS: ShortExplainerSpec = {
  id: "fn-surv-limits",
  tag: "판정",
  question: "수익이 크면 조작일까?",
  scenes: [
    {
      label: "큰 수익",
      title: "큰 수익 · 의도 확인",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(limitsRows, 0),
      takeaway: "큰 수익이 났더라도 주문 당시의 사정을 살펴야 한다.",
      narration: "수익이 크거나 취소가 잦다는 사실만으로 시세조종을 단정할 수 없다.",
      mentions: ["큰 수익"],
    },
    {
      label: "경보 단계",
      title: "경보 단계 · 취소율",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(limitsRows, 1),
      takeaway: "경보 단계에서는 평소와 다른 취소율을 찾는다.",
      narration: "큰 수익이 났더라도 주문 당시의 사정을 살펴야 한다.",
      mentions: ["경보 단계", "경보 단계"],
    },
    {
      label: "조사 단계",
      title: "조사 단계 · 통신과 계좌",
      subtitle: "4.1 · 관련 계좌",
      diagram: reveal(limitsRows, 2),
      takeaway: "**큰 수익**이나 높은 취소율만으로 시세조종을 단정할 수 없다.",
      narration: "경보 단계에서는 평소와 다른 취소율을 찾는다.",
      mentions: ["경보 단계", "경보 단계"],
    },
  ],
};
