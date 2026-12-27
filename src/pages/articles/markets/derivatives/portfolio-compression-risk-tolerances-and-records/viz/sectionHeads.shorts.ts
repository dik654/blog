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

const overviRows = [["스왑 세 건", "수취와 지급"], ["수취 100", "지급 60·40"], ["순액 0", "총 명목 200"]] as const;

export const COMP_OVERVI: ShortExplainerSpec = {
  id: "fn-comp-overvi",
  tag: "순액",
  question: "왜 명목원금이 남을까?",
  scenes: [
    {
      label: "스왑 세 건",
      title: "스왑 세 건 · 수취와 지급",
      subtitle: "2.1 · 거래 압축 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "스왑 세 건은 상대방과 통화, 만기가 같다.",
      narration: "같은 현금흐름을 유지하면서 계약 수를 줄이는 예를 살핀다.",
      mentions: ["스왑 세 건"],
    },
    {
      label: "수취 100",
      title: "수취 100 · 지급 60·40",
      subtitle: "2.1 · 거래 압축 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "수취 100에서 두 지급분을 빼면 순액이 나온다.",
      narration: "스왑 세 건은 상대방과 통화, 만기가 같다.",
      mentions: ["스왑 세 건", "수취 100"],
    },
    {
      label: "순액 0",
      title: "순액 0 · 총 명목 200",
      subtitle: "2.1 · 거래 압축 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**순액 0**은 금리 노출이 상쇄됐다는 뜻이다. 계약의 명목원금은 남아 있다.",
      narration: "수취 100에서 두 지급분을 빼면 순액이 나온다.",
      mentions: ["수취 100", "수취 100"],
    },
  ],
};

const blackRows = [["압축 후보", "허용오차"], ["조건 일치", "종료 검토"], ["조건 차이", "대체 검토"]] as const;

export const COMP_BLACK: ShortExplainerSpec = {
  id: "fn-comp-black",
  tag: "합의",
  question: "계산만으로 계약이 끝날까?",
  scenes: [
    {
      label: "압축 후보",
      title: "압축 후보 · 허용오차",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(blackRows, 0),
      takeaway: "압축 후보를 고르기 전에 가치와 민감도의 허용오차를 정한다.",
      narration: "계산상 노출이 상쇄돼도 당사자가 합의해야 계약을 종료할 수 있다.",
      mentions: ["압축 후보", "허용오차"],
    },
    {
      label: "조건 일치",
      title: "조건 일치 · 종료 검토",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(blackRows, 1),
      takeaway: "조건 일치 여부에 따라 대체계약이 필요할 수 있다.",
      narration: "압축 후보를 고르기 전에 가치와 민감도의 허용오차를 정한다.",
      mentions: ["압축 후보", "조건 일치"],
    },
    {
      label: "조건 차이",
      title: "조건 차이 · 대체 검토",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(blackRows, 2),
      takeaway: "**압축 후보**가 허용오차 안에 들면 각 당사자가 검토해 승인한다.",
      narration: "조건 일치 여부에 따라 대체계약이 필요할 수 있다.",
      mentions: ["압축 후보", "조건 일치"],
    },
  ],
};

const picturRows = [["거래 대조", "같은 기준 시각"], ["압축안 승인", "효력 시점 합의"], ["종료와 대체", "장부 갱신"]] as const;

export const COMP_PICTUR: ShortExplainerSpec = {
  id: "fn-comp-pictur",
  tag: "효력",
  question: "언제 계약이 바뀔까?",
  scenes: [
    {
      label: "거래 대조",
      title: "거래 대조 · 같은 기준 시각",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(picturRows, 0),
      takeaway: "거래 대조를 위해 기준 시각을 일치시킨다.",
      narration: "계산 결과가 실제 계약에 반영되는 과정을 따라간다.",
      mentions: ["거래 대조"],
    },
    {
      label: "압축안 승인",
      title: "압축안 승인 · 효력 시점 합의",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(picturRows, 1),
      takeaway: "압축안 승인 전에 각 회사가 제안된 결과를 살핀다.",
      narration: "거래 대조를 위해 기준 시각을 일치시킨다.",
      mentions: ["압축안 승인", "압축안 승인"],
    },
    {
      label: "종료와 대체",
      title: "종료와 대체 · 장부 갱신",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(picturRows, 2),
      takeaway: "**종료와 대체**를 같은 효력 시점으로 기록하고 장부를 대조한다.",
      narration: "압축안 승인 전에 각 회사가 제안된 결과를 살핀다.",
      mentions: ["압축안 승인", "종료와 대체"],
    },
  ],
};

const needRows = [["명목원금 감소", "위험 재검사"], ["금리 민감도", "헤지 영향"], ["지급 일정", "자금 영향"]] as const;

export const COMP_NEED: ShortExplainerSpec = {
  id: "fn-comp-need",
  tag: "위험",
  question: "총액이 줄면 위험도 줄까?",
  scenes: [
    {
      label: "명목원금 감소",
      title: "명목원금 감소 · 위험 재검사",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(needRows, 0),
      takeaway: "명목원금 감소는 계약 규모가 줄었다는 뜻이다.",
      narration: "계약 규모와 손실 가능성을 보여 주는 지표는 다르다.",
      mentions: ["명목원금 감소"],
    },
    {
      label: "금리 민감도",
      title: "금리 민감도 · 헤지 영향",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(needRows, 1),
      takeaway: "금리 민감도 변화가 헤지에 미치는 영향을 살핀다.",
      narration: "명목원금 감소는 계약 규모가 줄었다는 뜻이다.",
      mentions: ["명목원금 감소", "금리 민감도"],
    },
    {
      label: "지급 일정",
      title: "지급 일정 · 자금 영향",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(needRows, 2),
      takeaway: "**명목원금 감소**만으로는 압축 뒤 남은 위험을 알 수 없다.",
      narration: "금리 민감도 변화가 헤지에 미치는 영향을 살핀다.",
      mentions: ["명목원금 감소", "금리 민감도"],
    },
  ],
};

const namesRows = [["참여자 합의", "위험 허용오차"], ["범위 안", "승인 검토"], ["범위 밖", "조합 재검토"]] as const;

export const COMP_NAMES: ShortExplainerSpec = {
  id: "fn-comp-names",
  tag: "오차",
  question: "어디까지 달라도 될까?",
  scenes: [
    {
      label: "참여자 합의",
      title: "참여자 합의 · 위험 허용오차",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(namesRows, 0),
      takeaway: "참여자 합의 없이 서비스 회사가 임의로 한도를 정할 수 없다.",
      narration: "계약을 얼마나 줄일지와 위험을 얼마나 바꿔도 될지 따로 정한다.",
      mentions: ["참여자 합의"],
    },
    {
      label: "범위 안",
      title: "범위 안 · 승인 검토",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(namesRows, 1),
      takeaway: "범위 안이라도 당사자가 승인해야 한다.",
      narration: "참여자 합의 없이 서비스 회사가 임의로 한도를 정할 수 없다.",
      mentions: ["참여자 합의", "범위 안"],
    },
    {
      label: "범위 밖",
      title: "범위 밖 · 조합 재검토",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(namesRows, 2),
      takeaway: "**위험 허용오차**는 각 참여자가 정한 가치와 민감도 변화의 한도다.",
      narration: "범위 안이라도 당사자가 승인해야 한다.",
      mentions: ["위험 허용오차", "범위 안"],
    },
  ],
};

const sourceRows = [["스왑 압축", "당사자 지위"], ["완전 상쇄", "종료와 기록"], ["일부 차이", "대체와 허용폭"]] as const;

export const COMP_SOURCE: ShortExplainerSpec = {
  id: "fn-comp-source",
  tag: "규칙",
  question: "미국은 무엇을 확인할까?",
  scenes: [
    {
      label: "스왑 압축",
      title: "스왑 압축 · 당사자 지위",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(sourceRows, 0),
      takeaway: "스왑 압축에 관한 미국 규칙의 적용 범위를 살핀다.",
      narration: "미국 상품선물거래위원회(CFTC)의 스왑 압축 규칙을 살핀다.",
      mentions: ["스왑 압축"],
    },
    {
      label: "완전 상쇄",
      title: "완전 상쇄 · 종료와 기록",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(sourceRows, 1),
      takeaway: "완전 상쇄된 계약도 종료와 기록 절차를 거친다.",
      narration: "스왑 압축에 관한 미국 규칙의 적용 범위를 살핀다.",
      mentions: ["종료와 기록", "스왑 압축"],
    },
    {
      label: "일부 차이",
      title: "일부 차이 · 대체와 허용폭",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(sourceRows, 2),
      takeaway: "미국의 **스왑 압축** 의무는 회사 지위와 거래 관계에 따라 달라진다.",
      narration: "완전 상쇄된 계약도 종료와 기록 절차를 거친다.",
      mentions: ["종료와 기록", "스왑 압축"],
    },
  ],
};

const comparRows = [["명목원금 잔액", "약 12% 감소"], ["2014년 말", "629조 달러"], ["2015년 6월", "553조 달러"]] as const;

export const COMP_COMPAR: ShortExplainerSpec = {
  id: "fn-comp-compar",
  tag: "통계",
  question: "12% 감소한 지표는 무엇일까?",
  scenes: [
    {
      label: "명목원금 잔액",
      title: "명목원금 잔액 · 약 12% 감소",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(comparRows, 0),
      takeaway: "BIS가 조사한 장외파생상품 명목원금 잔액을 비교한다.",
      narration: "국제결제은행(BIS)은 장외파생상품 잔액 변화와 실제 위험을 구분한다.",
      mentions: ["명목원금 잔액"],
    },
    {
      label: "2014년 말",
      title: "2014년 말 · 629조 달러",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(comparRows, 1),
      takeaway: "2014년 말 잔액은 629조 달러였다.",
      narration: "BIS가 조사한 장외파생상품 명목원금 잔액을 비교한다.",
      mentions: ["명목원금 잔액", "2014년 말"],
    },
    {
      label: "2015년 6월",
      title: "2015년 6월 · 553조 달러",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(comparRows, 2),
      takeaway: "감소한 것은 **명목원금 잔액**이다. 실제 위험이 같은 비율로 줄었다는 뜻은 아니다.",
      narration: "2014년 말 잔액은 629조 달러였다.",
      mentions: ["명목원금 잔액", "2014년 말"],
    },
  ],
};

const limitsRows = [["남은 계약", "거래상대방"], ["시장 급변", "증거금 수요"], ["기록 오류", "복구와 대사"]] as const;

export const COMP_LIMITS: ShortExplainerSpec = {
  id: "fn-comp-limits",
  tag: "남은 위험",
  question: "압축 뒤 무엇을 살필까?",
  scenes: [
    {
      label: "남은 계약",
      title: "남은 계약 · 거래상대방",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(limitsRows, 0),
      takeaway: "남은 계약에는 거래상대방의 부도 위험이 있다.",
      narration: "압축 뒤 남은 계약뿐 아니라 압축 과정 자체의 위험도 확인한다.",
      mentions: ["남은 계약", "거래상대방"],
    },
    {
      label: "시장 급변",
      title: "시장 급변 · 증거금 수요",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(limitsRows, 1),
      takeaway: "시장 급변 시 추가 증거금이 필요할 수 있다.",
      narration: "남은 계약에는 거래상대방의 부도 위험이 있다.",
      mentions: ["남은 계약", "거래상대방"],
    },
    {
      label: "기록 오류",
      title: "기록 오류 · 복구와 대사",
      subtitle: "2.1 · 거래 압축",
      diagram: reveal(limitsRows, 2),
      takeaway: "**남은 계약**의 신용과 유동성 위험, 압축 과정의 기록 오류를 함께 점검한다.",
      narration: "시장 급변 시 추가 증거금이 필요할 수 있다.",
      mentions: ["남은 계약", "시장 급변"],
    },
  ],
};
