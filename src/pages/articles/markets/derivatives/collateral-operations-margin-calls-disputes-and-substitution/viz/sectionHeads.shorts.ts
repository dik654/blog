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

const blackRows = [["필요액 5", "최소이체금액"], ["하한 1", "요청 대상"], ["이체 중", "도착 확인"]] as const;

export const COLL_BLACK: ShortExplainerSpec = {
  id: "fn-coll-black",
  tag: "계약",
  question: "추가 요청을 보낼까?",
  scenes: [
    {
      label: "필요액 5",
      title: "필요액 5 · 최소이체금액",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "필요액 5를 계약의 최소이체금액과 비교한다.",
      narration: "추가로 요구할 담보 5를 계산할 때는 계약 조건과 기존 담보의 결제 상태도 살핀다.",
      mentions: ["최소이체금액", "필요액 5"],
    },
    {
      label: "하한 1",
      title: "하한 1 · 요청 대상",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "하한 1을 넘으면 이체를 요청할 수 있다.",
      narration: "필요액 5를 계약의 최소이체금액과 비교한다.",
      mentions: ["최소이체금액", "필요액 5"],
    },
    {
      label: "이체 중",
      title: "이체 중 · 도착 확인",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "**필요액 5**는 하한 1을 넘는다. 이미 이체 중인 금액도 확인한다.",
      narration: "하한 1을 넘으면 이체를 요청할 수 있다.",
      mentions: ["필요액 5", "하한 1"],
    },
  ],
};

const caseRows = [["시장가 6", "할인율 10%"], ["인정 비율", "90%"], ["할인 가치", "5.4"]] as const;

export const COLL_CASE: ShortExplainerSpec = {
  id: "fn-coll-case",
  tag: "할인",
  question: "채권 6을 얼마로 인정할까?",
  scenes: [
    {
      label: "시장가 6",
      title: "시장가 6 · 할인율 10%",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "시장가 6에서 가격과 현금화 위험을 반영해 일부를 뺀다.",
      narration: "얼마를 요구했고 상대방이 내놓은 자산을 얼마까지 담보로 인정할지 구분한다.",
      mentions: ["시장가 6"],
    },
    {
      label: "인정 비율",
      title: "인정 비율 · 90%",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "인정 비율은 100%에서 할인율 10%를 뺀 90%다.",
      narration: "시장가 6에서 가격과 현금화 위험을 반영해 일부를 뺀다.",
      mentions: ["할인율 10%", "시장가 6"],
    },
    {
      label: "할인 가치",
      title: "할인 가치 · 5.4",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "**시장가 6**의 90%인 5.4가 호출액을 넘는다. 적격성도 확인해야 한다.",
      narration: "인정 비율은 100%에서 할인율 10%를 뺀 90%다.",
      mentions: ["할인율 10%", "시장가 6"],
    },
  ],
};

const picturRows = [["추가 요청 5", "상대방 응답"], ["전액 동의", "자산 배정"], ["결제 실패", "재지시"]] as const;

export const COLL_PICTUR: ShortExplainerSpec = {
  id: "fn-coll-pictur",
  tag: "결제",
  question: "실제로 얼마나 받았을까?",
  scenes: [
    {
      label: "추가 요청 5",
      title: "추가 요청 5 · 상대방 응답",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "추가 요청 5에 상대방이 얼마까지 동의하는지 본다.",
      narration: "오전 평가부터 장 마감 뒤 잔액 대사까지 하루를 따라간다.",
      mentions: ["추가 요청 5"],
    },
    {
      label: "전액 동의",
      title: "전액 동의 · 자산 배정",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "전액 동의하면 적격 담보를 골라 결제를 지시한다.",
      narration: "추가 요청 5에 상대방이 얼마까지 동의하는지 본다.",
      mentions: ["추가 요청 5", "전액 동의"],
    },
    {
      label: "결제 실패",
      title: "결제 실패 · 재지시",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "**결제 실패**로 받지 못한 담보는 잔액에서 구분한다.",
      narration: "전액 동의하면 적격 담보를 골라 결제를 지시한다.",
      mentions: ["전액 동의", "결제 실패"],
    },
  ],
};

const namesRows = [["담보 교체", "처리 순서"], ["수취 시각", "반환 조건"], ["결제 실패", "복구 절차"]] as const;

export const COLL_NAMES: ShortExplainerSpec = {
  id: "fn-coll-names",
  tag: "동시성",
  question: "두 자산을 함께 옮길 수 없다면?",
  scenes: [
    {
      label: "담보 교체",
      title: "담보 교체 · 처리 순서",
      subtitle: "5.3 · 담보 교체",
      diagram: reveal(namesRows, 0),
      takeaway: "담보 교체 때는 먼저 새 자산의 가치를 승인한다.",
      narration: "추가 담보를 요청하고 가치를 매긴 뒤 새 담보로 바꿀 때 쓰는 용어를 정리한다.",
      mentions: ["담보 교체"],
    },
    {
      label: "수취 시각",
      title: "수취 시각 · 반환 조건",
      subtitle: "5.3 · 담보 교체",
      diagram: reveal(namesRows, 1),
      takeaway: "수취 시각에 맞춰 기존 자산을 돌려준다.",
      narration: "담보 교체 때는 먼저 새 자산의 가치를 승인한다.",
      mentions: ["담보 교체", "수취 시각"],
    },
    {
      label: "결제 실패",
      title: "결제 실패 · 복구 절차",
      subtitle: "5.3 · 담보 교체",
      diagram: reveal(namesRows, 2),
      takeaway: "**담보 교체** 전에 수취와 반환 순서, 실패 시 대처 방법을 정한다.",
      narration: "수취 시각에 맞춰 기존 자산을 돌려준다.",
      mentions: ["담보 교체", "수취 시각"],
    },
  ],
};

const mechanRows = [["요구액 5", "상대방 응답"], ["합의한 3", "먼저 결제"], ["남은 2", "차이 조사"]] as const;

export const COLL_MECHAN: ShortExplainerSpec = {
  id: "fn-coll-mechan",
  tag: "분쟁",
  question: "5 중 3만 합의했다면?",
  scenes: [
    {
      label: "요구액 5",
      title: "요구액 5 · 상대방 응답",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "요구액 5가 맞는지 두 회사의 자료를 비교한다.",
      narration: "전액에 동의할 때와 일부 금액을 다툴 때의 처리 과정을 비교한다.",
      mentions: ["요구액 5"],
    },
    {
      label: "합의한 3",
      title: "합의한 3 · 먼저 결제",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "합의한 3은 분쟁이 끝날 때까지 미루지 않는다.",
      narration: "요구액 5가 맞는지 두 회사의 자료를 비교한다.",
      mentions: ["요구액 5", "합의한 3"],
    },
    {
      label: "남은 2",
      title: "남은 2 · 차이 조사",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**합의한 3**을 먼저 보내고 남은 2는 평가와 계약을 대조한다.",
      narration: "합의한 3은 분쟁이 끝날 때까지 미루지 않는다.",
      mentions: ["합의한 3", "합의한 3"],
    },
  ],
};

const comparRows = [["산출액 차이", "증거금 종류"], ["변동증거금", "거래별 평가"], ["개시증거금", "민감도·버전"]] as const;

export const COLL_COMPAR: ShortExplainerSpec = {
  id: "fn-coll-compar",
  tag: "대사",
  question: "무슨 파일부터 볼까?",
  scenes: [
    {
      label: "산출액 차이",
      title: "산출액 차이 · 증거금 종류",
      subtitle: "5.3 · 담보 교체",
      diagram: reveal(comparRows, 0),
      takeaway: "산출액 차이의 원인을 찾으려면 먼저 증거금 종류를 확인한다.",
      narration: "두 회사가 서로 다른 증거금 액수를 계산했다면 어디서부터 대조할까?",
      mentions: ["산출액 차이", "증거금 종류"],
    },
    {
      label: "변동증거금",
      title: "변동증거금 · 거래별 평가",
      subtitle: "5.3 · 담보 교체",
      diagram: reveal(comparRows, 1),
      takeaway: "변동증거금은 같은 묶음의 거래별 평가액부터 비교한다.",
      narration: "산출액 차이의 원인을 찾으려면 먼저 증거금 종류를 확인한다.",
      mentions: ["산출액 차이", "증거금 종류"],
    },
    {
      label: "개시증거금",
      title: "개시증거금 · 민감도·버전",
      subtitle: "5.3 · 담보 교체",
      diagram: reveal(comparRows, 2),
      takeaway: "**개시증거금**은 거래 목록과 민감도 파일, 모형 버전을 맞춰 본다.",
      narration: "변동증거금은 같은 묶음의 거래별 평가액부터 비교한다.",
      mentions: ["거래별 평가", "변동증거금"],
    },
  ],
};

const limitsRows = [["인정 가치 5.4", "실제 보호"], ["계좌 오류", "결제 실패"], ["발행자 집중", "유동성 저하"]] as const;

export const COLL_LIMITS: ShortExplainerSpec = {
  id: "fn-coll-limits",
  tag: "위험",
  question: "5.4면 충분할까?",
  scenes: [
    {
      label: "인정 가치 5.4",
      title: "인정 가치 5.4 · 실제 보호",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "인정 가치 5.4는 정상 결제를 전제로 한다.",
      narration: "계약상 인정 가치가 5.4여도 자산이 도착하지 않으면 보호를 받기 어렵다.",
      mentions: ["인정 가치 5.4"],
    },
    {
      label: "계좌 오류",
      title: "계좌 오류 · 결제 실패",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "계좌 오류로 자산이 도착하지 않으면 보호를 받지 못한다.",
      narration: "인정 가치 5.4는 정상 결제를 전제로 한다.",
      mentions: ["인정 가치 5.4", "계좌 오류"],
    },
    {
      label: "발행자 집중",
      title: "발행자 집중 · 유동성 저하",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**인정 가치 5.4**가 충분해도 결제 실패와 발행자 집중 위험은 남는다.",
      narration: "계좌 오류로 자산이 도착하지 않으면 보호를 받지 못한다.",
      mentions: ["인정 가치 5.4", "발행자 집중"],
    },
  ],
};
