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

const overviRows = [["명목 100", "손실 7"], ["처음 두 구간", "3과 4"], ["셋째 구간", "손실 없음"]] as const;

export const DEBT_OVERVI: ShortExplainerSpec = {
  id: "fn-debt-overvi",
  tag: "배분",
  question: "어느 구간부터 손실을 입을까?",
  scenes: [
    {
      label: "명목 100",
      title: "명목 100 · 손실 7",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "명목 100인 회사채 묶음에서 손실이 생겼다.",
      narration: "회사채 여러 개를 한데 묶었을 때 손실을 먼저 떠안는 계약은 어느 쪽일까?",
      mentions: ["명목 100"],
    },
    {
      label: "처음 두 구간",
      title: "처음 두 구간 · 3과 4",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "처음 두 구간이 맡은 손실의 합은 7이다.",
      narration: "명목 100인 회사채 묶음에서 손실이 생겼다.",
      mentions: ["처음 두 구간", "처음 두 구간"],
    },
    {
      label: "셋째 구간",
      title: "셋째 구간 · 손실 없음",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "처음 두 구간에서 손실을 모두 떠안는다.",
      narration: "처음 두 구간이 맡은 손실의 합은 7이다.",
      mentions: ["처음 두 구간", "처음 두 구간"],
    },
  ],
};

const blackRows = [["회사 부도", "회수액 확인"], ["구간별 계약", "손실 배분"], ["개별 CDS", "경매 결제"]] as const;

export const DEBT_BLACK: ShortExplainerSpec = {
  id: "fn-debt-black",
  tag: "계약",
  question: "계약마다 어떤 값을 확인할까?",
  scenes: [
    {
      label: "회사 부도",
      title: "회사 부도 · 회수액 확인",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(blackRows, 0),
      takeaway: "회사 부도 뒤 회수액을 뺀 손실을 합한다.",
      narration: "개별 회사의 부도와 회수액, 전체 손실, 손실을 맡을 구간, 계약을 결제할 가격을 구분한다.",
      mentions: ["회사 부도"],
    },
    {
      label: "구간별 계약",
      title: "구간별 계약 · 손실 배분",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(blackRows, 1),
      takeaway: "구간별 계약은 시작점과 끝점 사이의 손실만 맡는다.",
      narration: "회사 부도 뒤 회수액을 뺀 손실을 합한다.",
      mentions: ["구간별 계약", "구간별 계약"],
    },
    {
      label: "개별 CDS",
      title: "개별 CDS · 경매 결제",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(blackRows, 2),
      takeaway: "회사 부도 뒤 구간별 계약과 개별 CDS에서 확인할 값은 다르다.",
      narration: "구간별 계약은 시작점과 끝점 사이의 손실만 맡는다.",
      mentions: ["구간별 계약", "개별 CDS"],
    },
  ],
};

const picturRows = [["개별 CDS", "액면 100"], ["최종가격 35", "손실률 65%"], ["1천만 달러", "650만 달러"]] as const;

export const DEBT_PICTUR: ShortExplainerSpec = {
  id: "fn-debt-pictur",
  tag: "결제",
  question: "최종가격 35로 결제한다면?",
  scenes: [
    {
      label: "개별 CDS",
      title: "개별 CDS · 액면 100",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "개별 CDS는 앞의 포트폴리오와 별도 계약이다.",
      narration: "여러 회사의 손실을 합산하는 사례와 개별 신용사건 뒤 현금을 지급하는 사례를 비교한다.",
      mentions: ["개별 CDS"],
    },
    {
      label: "최종가격 35",
      title: "최종가격 35 · 손실률 65%",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "최종가격 35를 액면에서 빼 손실률을 구한다.",
      narration: "개별 CDS는 앞의 포트폴리오와 별도 계약이다.",
      mentions: ["최종가격 35", "최종가격 35"],
    },
    {
      label: "1천만 달러",
      title: "1천만 달러 · 650만 달러",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "개별 CDS의 지급액은 미지급분 등을 제외하고 650만 달러다.",
      narration: "최종가격 35를 액면에서 빼 손실률을 구한다.",
      mentions: ["최종가격 35", "650만 달러"],
    },
  ],
};

const needRows = [["여러 회사", "부도 시점"], ["개별 부도", "손실 분산 가능"], ["동시 부도", "상위 구간 손실"]] as const;

export const DEBT_NEED: ShortExplainerSpec = {
  id: "fn-debt-need",
  tag: "집중",
  question: "손실이 7을 넘는다면?",
  scenes: [
    {
      label: "여러 회사",
      title: "여러 회사 · 부도 시점",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(needRows, 0),
      takeaway: "여러 회사의 부도가 한 시기에 집중되는지 본다.",
      narration: "평균 손실이 같아도 손실이 한꺼번에 몰리면 더 높은 구간까지 영향을 받는다.",
      mentions: ["여러 회사"],
    },
    {
      label: "개별 부도",
      title: "개별 부도 · 손실 분산 가능",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(needRows, 1),
      takeaway: "개별 부도가 서로 다른 시기에 일어나면 손실이 분산될 수 있다.",
      narration: "여러 회사의 부도가 한 시기에 집중되는지 본다.",
      mentions: ["여러 회사", "개별 부도"],
    },
    {
      label: "동시 부도",
      title: "동시 부도 · 상위 구간 손실",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(needRows, 2),
      takeaway: "동시 부도로 손실이 7을 넘으면 상위 구간도 손실을 입는다.",
      narration: "개별 부도가 서로 다른 시기에 일어나면 손실이 분산될 수 있다.",
      mentions: ["개별 부도", "동시 부도"],
    },
  ],
};

const mechanRows = [["포트폴리오", "손실 7"], ["구간별 배분", "3·4·0"], ["별도 CDS", "최종가격 35"]] as const;

export const DEBT_MECHAN: ShortExplainerSpec = {
  id: "fn-debt-mechan",
  tag: "기록",
  question: "두 계산은 어디에 적을까?",
  scenes: [
    {
      label: "포트폴리오",
      title: "포트폴리오 · 손실 7",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "포트폴리오 손실은 아래 구간부터 차례로 채운다.",
      narration: "손실 배분을 기록할 때와 개별 계약의 지급액을 정할 때 확인할 자료가 다르다.",
      mentions: ["포트폴리오"],
    },
    {
      label: "구간별 배분",
      title: "구간별 배분 · 3·4·0",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "구간별 배분 뒤에는 상관의 변화에 따른 손익도 비교한다.",
      narration: "포트폴리오 손실은 아래 구간부터 차례로 채운다.",
      mentions: ["구간별 배분", "구간별 배분"],
    },
    {
      label: "별도 CDS",
      title: "별도 CDS · 최종가격 35",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "구간별 배분은 계약마다 적고 별도 CDS는 최종가격과 결제일을 확인한다.",
      narration: "구간별 배분 뒤에는 상관의 변화에 따른 손익도 비교한다.",
      mentions: ["구간별 배분", "별도 CDS"],
    },
  ],
};

const comparRows = [["개별 CDS", "계약 확인"], ["결정위원회", "신용사건 판단"], ["경매 조건", "일정과 채무"]] as const;

export const DEBT_COMPAR: ShortExplainerSpec = {
  id: "fn-debt-compar",
  tag: "절차",
  question: "신용사건 여부는 누가 정할까?",
  scenes: [
    {
      label: "개별 CDS",
      title: "개별 CDS · 계약 확인",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(comparRows, 0),
      takeaway: "개별 CDS의 계약과 적용되는 절차를 확인한다.",
      narration: "계약의 가격을 매길 때와 실제 부도 뒤 지급할 금액을 정할 때는 서로 다른 값을 쓴다.",
      mentions: ["개별 CDS"],
    },
    {
      label: "결정위원회",
      title: "결정위원회 · 신용사건 판단",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(comparRows, 1),
      takeaway: "결정위원회가 신용사건 여부를 판단한다.",
      narration: "개별 CDS의 계약과 적용되는 절차를 확인한다.",
      mentions: ["개별 CDS", "결정위원회"],
    },
    {
      label: "경매 조건",
      title: "경매 조건 · 일정과 채무",
      subtitle: "3.4 · 신용 구간",
      diagram: reveal(comparRows, 2),
      takeaway: "결정위원회 판단 뒤 계약에 적용할 경매 조건을 확인한다.",
      narration: "결정위원회가 신용사건 여부를 판단한다.",
      mentions: ["결정위원회", "경매 조건"],
    },
  ],
};

const limitsRows = [["상관 30%", "모형 입력"], ["시장 호가", "가격 보정"], ["공동부도 확률", "별도 추정"]] as const;

export const DEBT_LIMITS: ShortExplainerSpec = {
  id: "fn-debt-limits",
  tag: "한계",
  question: "상관 30%가 부도확률일까?",
  scenes: [
    {
      label: "상관 30%",
      title: "상관 30% · 모형 입력",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "상관 30%는 모형에서 가격을 맞춰 구한 값이다.",
      narration: "시장 호가를 재현하는 곡선과 미래의 공동부도를 예측하는 확률표는 어떻게 다를까?",
      mentions: ["상관 30%", "시장 호가"],
    },
    {
      label: "시장 호가",
      title: "시장 호가 · 가격 보정",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "시장 호가가 드물면 보간 방식도 상관에 영향을 준다.",
      narration: "상관 30%는 모형에서 가격을 맞춰 구한 값이다.",
      mentions: ["상관 30%", "시장 호가"],
    },
    {
      label: "공동부도 확률",
      title: "공동부도 확률 · 별도 추정",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "상관 30%만으로 두 회사가 함께 부도날 확률을 알 수 없다.",
      narration: "시장 호가가 드물면 보간 방식도 상관에 영향을 준다.",
      mentions: ["상관 30%", "시장 호가"],
    },
  ],
};
