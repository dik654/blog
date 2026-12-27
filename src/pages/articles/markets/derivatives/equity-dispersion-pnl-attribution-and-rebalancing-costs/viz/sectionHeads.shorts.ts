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

const overviRows = [["종목과 지수", "변동성 변화"], ["베가 손익", "1만 3천 달러"], ["추가 손익", "합계 0달러"]] as const;

export const PNL_OVERVI: ShortExplainerSpec = {
  id: "fn-pnl-overvi",
  tag: "총계",
  question: "이익은 어디서 생겼을까?",
  scenes: [
    {
      label: "종목과 지수",
      title: "종목과 지수 · 변동성 변화",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "종목과 지수 옵션을 서로 반대 방향으로 거래한 사례다.",
      narration: "개별 종목 옵션과 지수 옵션에서 난 이익과 손실을 하루 단위로 합쳐 보자.",
      mentions: ["종목과 지수"],
    },
    {
      label: "베가 손익",
      title: "베가 손익 · 1만 3천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "베가 손익은 변동성이 바뀌어 생긴 이익과 손실이다.",
      narration: "종목과 지수 옵션을 서로 반대 방향으로 거래한 사례다.",
      mentions: ["종목과 지수", "베가 손익"],
    },
    {
      label: "추가 손익",
      title: "추가 손익 · 합계 0달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "베가 손익 외에 가격 움직임과 시간, 비용의 합은 이 사례에서만 우연히 상쇄된다.",
      narration: "베가 손익은 변동성이 바뀌어 생긴 이익과 손실이다.",
      mentions: ["베가 손익", "베가 손익"],
    },
  ],
};

const blackRows = [["평가손익", "요인 구분"], ["변동성과 주가", "시간가치 변화"], ["주문 집행", "거래비용"]] as const;

export const PNL_BLACK: ShortExplainerSpec = {
  id: "fn-pnl-black",
  tag: "원인",
  question: "네 항목을 어떻게 나눌까?",
  scenes: [
    {
      label: "평가손익",
      title: "평가손익 · 요인 구분",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(blackRows, 0),
      takeaway: "평가손익에 시장 변화와 시간 경과가 반영된다.",
      narration: "같은 날 생긴 손익을 네 가지 원인으로 나눠 기록한다.",
      mentions: ["평가손익"],
    },
    {
      label: "변동성과 주가",
      title: "변동성과 주가 · 시간가치 변화",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(blackRows, 1),
      takeaway: "변동성과 주가에 따른 손익 외에 하루가 흐른 영향도 적는다.",
      narration: "평가손익에 시장 변화와 시간 경과가 반영된다.",
      mentions: ["변동성과 주가", "변동성과 주가"],
    },
    {
      label: "주문 집행",
      title: "주문 집행 · 거래비용",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(blackRows, 2),
      takeaway: "거래비용은 평가손익과 분리해 적는다.",
      narration: "변동성과 주가에 따른 손익 외에 하루가 흐른 영향도 적는다.",
      mentions: ["변동성과 주가", "변동성과 주가"],
    },
  ],
};

const needRows = [["변동성 상승", "1%포인트"], ["A 옵션", "4천 달러"], ["B 옵션", "8천 달러"]] as const;

export const PNL_NEED: ShortExplainerSpec = {
  id: "fn-pnl-need",
  tag: "민감도",
  question: "한 계약씩이면 위험도 같을까?",
  scenes: [
    {
      label: "변동성 상승",
      title: "변동성 상승 · 1%포인트",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "변동성 상승에 따른 계약별 손익을 비교한다.",
      narration: "계약 수만 맞추면 변동성이 바뀔 때 어느 쪽의 가격이 더 크게 움직일지 알기 어렵다.",
      mentions: ["변동성 상승"],
    },
    {
      label: "A 옵션",
      title: "A 옵션 · 4천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "A 옵션의 민감도는 B 옵션의 절반이다.",
      narration: "변동성 상승에 따른 계약별 손익을 비교한다.",
      mentions: ["변동성 상승", "A 옵션"],
    },
    {
      label: "B 옵션",
      title: "B 옵션 · 8천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "변동성 상승 폭이 같아도 B 옵션의 민감도가 더 크다.",
      narration: "A 옵션의 민감도는 B 옵션의 절반이다.",
      mentions: ["변동성 상승", "A 옵션"],
    },
  ],
};

const namesRows = [["실제 움직임", "델타 조정"], ["곡률과 조정", "+7천 달러"], ["집행비용", "따로 기록"]] as const;

export const PNL_NAMES: ShortExplainerSpec = {
  id: "fn-pnl-names",
  tag: "조정",
  question: "주가가 움직인 영향은?",
  scenes: [
    {
      label: "실제 움직임",
      title: "실제 움직임 · 델타 조정",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(namesRows, 0),
      takeaway: "주가의 실제 움직임에 따라 옵션의 델타가 바뀐다.",
      narration: "시장에 대한 예상이 달라진 효과와 주가가 실제로 움직인 효과를 구별한다.",
      mentions: ["실제 움직임"],
    },
    {
      label: "곡률과 조정",
      title: "곡률과 조정 · +7천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(namesRows, 1),
      takeaway: "곡률과 조정의 효과는 계약을 합쳐 계산한 값이다.",
      narration: "주가의 실제 움직임에 따라 옵션의 델타가 바뀐다.",
      mentions: ["실제 움직임", "곡률과 조정"],
    },
    {
      label: "집행비용",
      title: "집행비용 · 따로 기록",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(namesRows, 2),
      takeaway: "델타 조정으로 생긴 손익과 주문 집행비용을 구분한다.",
      narration: "곡률과 조정의 효과는 계약을 합쳐 계산한 값이다.",
      mentions: ["곡률과 조정", "곡률과 조정"],
    },
  ],
};

const mechanRows = [["평가이익", "1만 6천 달러"], ["체결가 차이", "−2천 달러"], ["수수료", "−1천 달러"]] as const;

export const PNL_MECHAN: ShortExplainerSpec = {
  id: "fn-pnl-mechan",
  tag: "비용",
  question: "체결 원장에서 찾을 값은?",
  scenes: [
    {
      label: "평가이익",
      title: "평가이익 · 1만 6천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "평가이익에 변동성 변화와 주가 움직임, 시간 경과가 들어 있다.",
      narration: "장부의 총액에서 출발해 각 종목의 민감도와 실제로 지급한 비용까지 확인한다.",
      mentions: ["평가이익"],
    },
    {
      label: "체결가 차이",
      title: "체결가 차이 · −2천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "체결가 차이는 주식 수량을 조정할 때 생겼다.",
      narration: "평가이익에 변동성 변화와 주가 움직임, 시간 경과가 들어 있다.",
      mentions: ["체결가 차이", "체결가 차이"],
    },
    {
      label: "수수료",
      title: "수수료 · −1천 달러",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "평가이익에서 두 비용을 빼면 1만 3천 달러다.",
      narration: "체결가 차이는 주식 수량을 조정할 때 생겼다.",
      mentions: ["체결가 차이", "체결가 차이"],
    },
  ],
};

const sourceRows = [["30일 기준", "예상분산"], ["종목 가중평균", "지수 분산 차감"], ["분산 차이", "제곱근"]] as const;

export const PNL_SOURCE: ShortExplainerSpec = {
  id: "fn-pnl-source",
  tag: "기준",
  question: "DSPX는 무슨 차이를 잴까?",
  scenes: [
    {
      label: "30일 기준",
      title: "30일 기준 · 예상분산",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(sourceRows, 0),
      takeaway: "30일 기준을 맞추기 위해 만기가 다른 옵션 자료를 보간한다.",
      narration: "시카고옵션거래소(Cboe)가 디스퍼전 지수를 계산할 때 어떤 자료를 쓰는지 살핀다.",
      mentions: ["30일 기준"],
    },
    {
      label: "종목 가중평균",
      title: "종목 가중평균 · 지수 분산 차감",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(sourceRows, 1),
      takeaway: "종목 가중평균에서 지수의 예상분산을 뺀다.",
      narration: "30일 기준을 맞추기 위해 만기가 다른 옵션 자료를 보간한다.",
      mentions: ["종목 가중평균", "종목 가중평균"],
    },
    {
      label: "분산 차이",
      title: "분산 차이 · 제곱근",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(sourceRows, 2),
      takeaway: "DSPX는 30일 기준으로 예상분산을 비교한다.",
      narration: "종목 가중평균에서 지수의 예상분산을 뺀다.",
      mentions: ["종목 가중평균", "종목 가중평균"],
    },
  ],
};

const comparRows = [["시장 지표", "분산 차이"], ["거래 장부", "계약 수량"], ["헤지 주문", "거래비용"]] as const;

export const PNL_COMPAR: ShortExplainerSpec = {
  id: "fn-pnl-compar",
  tag: "지표",
  question: "지표가 올라가도 손실이 날까?",
  scenes: [
    {
      label: "시장 지표",
      title: "시장 지표 · 분산 차이",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(comparRows, 0),
      takeaway: "시장 지표에는 옵션 가격에 반영된 분산 차이가 나타난다.",
      narration: "시장 지표에 담긴 정보와 거래 장부에서 따로 확인할 항목을 비교한다.",
      mentions: ["시장 지표", "분산 차이"],
    },
    {
      label: "거래 장부",
      title: "거래 장부 · 계약 수량",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(comparRows, 1),
      takeaway: "거래 장부의 계약 수량에 따라 손익이 달라진다.",
      narration: "시장 지표에는 옵션 가격에 반영된 분산 차이가 나타난다.",
      mentions: ["시장 지표", "분산 차이"],
    },
    {
      label: "헤지 주문",
      title: "헤지 주문 · 거래비용",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(comparRows, 2),
      takeaway: "시장 지표에는 개별 거래의 수량이나 비용이 들어 있지 않다.",
      narration: "거래 장부의 계약 수량에 따라 손익이 달라진다.",
      mentions: ["시장 지표", "거래 장부"],
    },
  ],
};

const limitsRows = [["작은 잔차", "당일 대조"], ["큰 가격 변화", "추정 오차"], ["호가 공백", "헤지 위험"]] as const;

export const PNL_LIMITS: ShortExplainerSpec = {
  id: "fn-pnl-limits",
  tag: "오차",
  question: "하루 계산이 잘 맞는다면?",
  scenes: [
    {
      label: "작은 잔차",
      title: "작은 잔차 · 당일 대조",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(limitsRows, 0),
      takeaway: "작은 잔차는 그날의 추정과 실제 손익이 가까웠다는 뜻이다.",
      narration: "하루 손익을 검산한 뒤에도 시장이 크게 움직일 때 생길 오차가 남는다.",
      mentions: ["작은 잔차"],
    },
    {
      label: "큰 가격 변화",
      title: "큰 가격 변화 · 추정 오차",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(limitsRows, 1),
      takeaway: "큰 가격 변화가 생기면 민감도도 달라질 수 있다.",
      narration: "작은 잔차는 그날의 추정과 실제 손익이 가까웠다는 뜻이다.",
      mentions: ["큰 가격 변화", "큰 가격 변화"],
    },
    {
      label: "호가 공백",
      title: "호가 공백 · 헤지 위험",
      subtitle: "5.1 · 하루 손익",
      diagram: reveal(limitsRows, 2),
      takeaway: "작은 잔차는 위기에 거래할 수 있다는 보장이 아니다.",
      narration: "큰 가격 변화가 생기면 민감도도 달라질 수 있다.",
      mentions: ["큰 가격 변화", "큰 가격 변화"],
    },
  ],
};
