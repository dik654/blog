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

const overviRows = [["하루 손실", "열 가지 상황"], ["작은 여덟 건", "0부터 4까지"], ["큰 두 건", "6과 10"]] as const;

export const TAIL_OVERVI: ShortExplainerSpec = {
  id: "fn-tail-overvi",
  tag: "표본",
  question: "큰 손실은 몇 건일까?",
  scenes: [
    {
      label: "하루 손실",
      title: "하루 손실 · 열 가지 상황",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "하루 손실을 작은 순서로 나란히 놓는다.",
      narration: "하루 손실을 작은 순서로 적으면 손실이 어느 선을 넘는지, 그 뒤에는 얼마나 커지는지 볼 수 있다.",
      mentions: ["하루 손실"],
    },
    {
      label: "작은 여덟 건",
      title: "작은 여덟 건 · 0부터 4까지",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "작은 여덟 건 가운데 가장 큰 값은 4다.",
      narration: "하루 손실을 작은 순서로 나란히 놓는다.",
      mentions: ["작은 여덟 건", "작은 여덟 건"],
    },
    {
      label: "큰 두 건",
      title: "큰 두 건 · 6과 10",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "열 가지 상황의 확률이 같을 때 손실이 4를 넘는 경우는 **6과 10** 두 건이다.",
      narration: "작은 여덟 건 가운데 가장 큰 값은 4다.",
      mentions: ["열 가지 상황", "작은 여덟 건"],
    },
  ],
};

const picturRows = [["과거 표본", "최대 10"], ["금리와 주가", "동시에 충격"], ["별도 평가", "손실 18"]] as const;

export const TAIL_PICTUR: ShortExplainerSpec = {
  id: "fn-tail-pictur",
  tag: "충격",
  question: "18도 표본에 넣을까?",
  scenes: [
    {
      label: "과거 표본",
      title: "과거 표본 · 최대 10",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "과거 표본에서는 손실이 가장 커도 10이다.",
      narration: "환율 급등과 매수호가 축소도 함께 가정한 시나리오다.",
      mentions: ["과거 표본"],
    },
    {
      label: "금리와 주가",
      title: "금리와 주가 · 동시에 충격",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "금리와 주가에 각각 2%포인트 상승과 25% 하락을 가정한다.",
      narration: "과거 표본에서는 손실이 가장 커도 10이다.",
      mentions: ["금리와 주가", "금리와 주가"],
    },
    {
      label: "별도 평가",
      title: "별도 평가 · 손실 18",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "**손실 18**은 과거 표본과 분리한 스트레스 결과다. 발생확률을 알려 주지는 않는다.",
      narration: "금리와 주가에 각각 2%포인트 상승과 25% 하락을 가정한다.",
      mentions: ["금리와 주가", "금리와 주가"],
    },
  ],
};

const needRows = [["손익 분석", "움직임의 크기"], ["그릭스", "작은 변동"], ["스트레스 시험", "지정한 충격"]] as const;

export const TAIL_NEED: ShortExplainerSpec = {
  id: "fn-tail-need",
  tag: "비교",
  question: "어떤 질문에 답할까?",
  scenes: [
    {
      label: "손익 분석",
      title: "손익 분석 · 움직임의 크기",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(needRows, 0),
      takeaway: "손익 분석에서 쓴 충격의 크기를 맞춰 본다.",
      narration: "시장 가격이 조금 움직일 때와 여러 요인이 동시에 크게 움직일 때는 위험을 보는 방법도 달라진다.",
      mentions: ["손익 분석"],
    },
    {
      label: "그릭스",
      title: "그릭스 · 작은 변동",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(needRows, 1),
      takeaway: "그릭스에는 주가에 대한 델타와 변동성에 대한 베가가 있다.",
      narration: "손익 분석에서 쓴 충격의 크기를 맞춰 본다.",
      mentions: ["손익 분석", "그릭스"],
    },
    {
      label: "스트레스 시험",
      title: "스트레스 시험 · 지정한 충격",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(needRows, 2),
      takeaway: "**그릭스**는 작은 변동을, 스트레스 시험은 지정한 충격을 다룬다. VaR와 ES는 분포를 요약한다.",
      narration: "그릭스에는 주가에 대한 델타와 변동성에 대한 베가가 있다.",
      mentions: ["스트레스 시험", "스트레스 시험"],
    },
  ],
};

const namesRows = [["위험 측정", "분포 가정"], ["VaR와 ES", "분포의 요약"], ["모형 위험", "입력과 가정"]] as const;

export const TAIL_NAMES: ShortExplainerSpec = {
  id: "fn-tail-names",
  tag: "범위",
  question: "무엇을 놓칠 수 있을까?",
  scenes: [
    {
      label: "위험 측정",
      title: "위험 측정 · 분포 가정",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(namesRows, 0),
      takeaway: "위험 측정에 쓴 가정을 확인한다.",
      narration: "손실의 경계와 큰 손실의 평균, 별도로 지정한 사건의 손실을 구분한다.",
      mentions: ["위험 측정"],
    },
    {
      label: "VaR와 ES",
      title: "VaR와 ES · 분포의 요약",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(namesRows, 1),
      takeaway: "VaR와 ES로 손실의 문턱과 꼬리의 평균을 볼 수 있다.",
      narration: "위험 측정에 쓴 가정을 확인한다.",
      mentions: ["VaR와 ES", "VaR와 ES"],
    },
    {
      label: "모형 위험",
      title: "모형 위험 · 입력과 가정",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(namesRows, 2),
      takeaway: "**모형 위험**은 가격과 분포, 상관관계에 대한 가정이나 자료와 구현이 틀려 생긴다.",
      narration: "VaR와 ES로 손실의 문턱과 꼬리의 평균을 볼 수 있다.",
      mentions: ["VaR와 ES", "VaR와 ES"],
    },
  ],
};

const sourceRows = [["ES 기준", "쓰임새"], ["설명용 표본", "80%"], ["바젤 내부모형", "단측 97.5%"]] as const;

export const TAIL_SOURCE: ShortExplainerSpec = {
  id: "fn-tail-source",
  tag: "제도",
  question: "어느 신뢰수준을 쓸까?",
  scenes: [
    {
      label: "ES 기준",
      title: "ES 기준 · 쓰임새",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(sourceRows, 0),
      takeaway: "ES 기준은 위험을 어디에 쓰는지에 따라 달라진다.",
      narration: "손으로 계산한 80% 사례와 은행 시장위험 기준을 구분하자.",
      mentions: ["ES 기준"],
    },
    {
      label: "설명용 표본",
      title: "설명용 표본 · 80%",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(sourceRows, 1),
      takeaway: "설명용 표본의 80%로 은행의 규제 자본을 구한 것은 아니다.",
      narration: "ES 기준은 위험을 어디에 쓰는지에 따라 달라진다.",
      mentions: ["설명용 표본", "설명용 표본"],
    },
    {
      label: "바젤 내부모형",
      title: "바젤 내부모형 · 단측 97.5%",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(sourceRows, 2),
      takeaway: "**바젤 내부모형**은 단측 97.5%로 ES를 매일 계산한다. 위험요인별 유동성 기간도 반영한다.",
      narration: "설명용 표본의 80%로 은행의 규제 자본을 구한 것은 아니다.",
      mentions: ["단측 97.5%", "바젤 내부모형"],
    },
  ],
};

const comparRows = [["스트레스 시험", "가정 검토"], ["과거 위기", "현재 취약점 확인"], ["가상 시나리오", "일관성 확인"]] as const;

export const TAIL_COMPAR: ShortExplainerSpec = {
  id: "fn-tail-compar",
  tag: "검증",
  question: "누가 결과를 검토할까?",
  scenes: [
    {
      label: "스트레스 시험",
      title: "스트레스 시험 · 가정 검토",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(comparRows, 0),
      takeaway: "스트레스 시험의 가정과 책임자를 확인한다.",
      narration: "누가 가정을 검토하고 그 결과로 어떤 결정을 내리는지 확인한다.",
      mentions: ["스트레스 시험"],
    },
    {
      label: "과거 위기",
      title: "과거 위기 · 현재 취약점 확인",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(comparRows, 1),
      takeaway: "과거 위기를 다시 적용하면 비교하기 쉽지만 새 위험을 놓칠 수 있다.",
      narration: "스트레스 시험의 가정과 책임자를 확인한다.",
      mentions: ["스트레스 시험", "과거 위기"],
    },
    {
      label: "가상 시나리오",
      title: "가상 시나리오 · 일관성 확인",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(comparRows, 2),
      takeaway: "**가상 시나리오**라면 충격을 왜 함께 넣었는지 설명해야 한다. 경영진은 결과와 대응을 기록한다.",
      narration: "과거 위기를 다시 적용하면 비교하기 쉽지만 새 위험을 놓칠 수 있다.",
      mentions: ["가상 시나리오", "가상 시나리오"],
    },
  ],
};

const limitsRows = [["손실 추정", "자료와 유동성"], ["평온한 표본", "급락 과소평가"], ["매수호가 소멸", "청산 지연"]] as const;

export const TAIL_LIMITS: ShortExplainerSpec = {
  id: "fn-tail-limits",
  tag: "한계",
  question: "VaR가 낮으면 안전할까?",
  scenes: [
    {
      label: "손실 추정",
      title: "손실 추정 · 자료와 유동성",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(limitsRows, 0),
      takeaway: "손실 추정에 쓴 표본과 유동성 가정을 확인한다.",
      narration: "자료를 모은 기간과 상관관계, 유동성 가정이나 모형을 바꾸면 결과도 달라질 수 있다.",
      mentions: ["손실 추정"],
    },
    {
      label: "평온한 표본",
      title: "평온한 표본 · 급락 과소평가",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(limitsRows, 1),
      takeaway: "평온한 표본에서는 변동성과 상관관계가 작게 보일 수 있다.",
      narration: "손실 추정에 쓴 표본과 유동성 가정을 확인한다.",
      mentions: ["평온한 표본", "평온한 표본"],
    },
    {
      label: "매수호가 소멸",
      title: "매수호가 소멸 · 청산 지연",
      subtitle: "5.3 · 꼬리 손실",
      diagram: reveal(limitsRows, 2),
      takeaway: "**평온한 표본**에서는 위기 손실을 작게 볼 수 있다. 호가가 사라지면 모형 가격으로 팔지 못할 수 있다.",
      narration: "평온한 표본에서는 변동성과 상관관계가 작게 보일 수 있다.",
      mentions: ["평온한 표본", "평온한 표본"],
    },
  ],
};
