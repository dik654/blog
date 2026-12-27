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

const overviRows = [["회원 부도", "민감도 +80"], ["임시 헤지", "−60 더하기"], ["경매 전", "잔여 +20"]] as const;

export const PORT_OVERVI: ShortExplainerSpec = {
  id: "fn-port-overvi",
  tag: "부도",
  question: "금리 민감도는 얼마나 줄까?",
  scenes: [
    {
      label: "회원 부도",
      title: "회원 부도 · 민감도 +80",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "회원 부도 뒤 금리가 오르면 손익이 늘어나는 계약이 남았다.",
      narration: "손실을 누가 부담할지 정하기 전에 금리 변화로 손실이 더 커질 가능성을 줄인다.",
      mentions: ["회원 부도"],
    },
    {
      label: "임시 헤지",
      title: "임시 헤지 · −60 더하기",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "임시 헤지로 금리 변화의 영향을 줄인다.",
      narration: "회원 부도 뒤 금리가 오르면 손익이 늘어나는 계약이 남았다.",
      mentions: ["회원 부도", "임시 헤지"],
    },
    {
      label: "경매 전",
      title: "경매 전 · 잔여 +20",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "임시 헤지 뒤에도 금리가 바뀌면 손익이 달라진다.",
      narration: "임시 헤지로 금리 변화의 영향을 줄인다.",
      mentions: ["임시 헤지", "임시 헤지"],
    },
  ],
};

const blackRows = [["회원 부도", "계정 구분"], ["회원 계약", "헤지와 경매"], ["고객 계약", "이전 검토"]] as const;

export const PORT_BLACK: ShortExplainerSpec = {
  id: "fn-port-black",
  tag: "구분",
  question: "어떤 계약을 옮길까?",
  scenes: [
    {
      label: "회원 부도",
      title: "회원 부도 · 계정 구분",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(blackRows, 0),
      takeaway: "회원 부도 뒤 누구의 계약인지부터 가린다.",
      narration: "회원 한 곳의 부도가 고객과 다른 시장 참가자에게 어떻게 영향을 미치는지 살핀다.",
      mentions: ["회원 부도"],
    },
    {
      label: "회원 계약",
      title: "회원 계약 · 헤지와 경매",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(blackRows, 1),
      takeaway: "회원 계약은 헤지한 뒤 경매에 부칠 수 있다.",
      narration: "회원 부도 뒤 누구의 계약인지부터 가린다.",
      mentions: ["회원 부도", "회원 계약"],
    },
    {
      label: "고객 계약",
      title: "고객 계약 · 이전 검토",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(blackRows, 2),
      takeaway: "경매와 별도로 고객 계약을 옮길 수 있는지 확인한다.",
      narration: "회원 계약은 헤지한 뒤 경매에 부칠 수 있다.",
      mentions: ["회원 계약", "고객 계약"],
    },
  ],
};

const needRows = [["민감도 +80", "헤지 규모"], ["전부 헤지", "가격 충격"], ["일부 헤지", "위험 잔존"]] as const;

export const PORT_NEED: ShortExplainerSpec = {
  id: "fn-port-need",
  tag: "충격",
  question: "전부 헤지하면 안전할까?",
  scenes: [
    {
      label: "민감도 +80",
      title: "민감도 +80 · 헤지 규모",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "민감도 +80을 얼마까지 줄일지 정한다.",
      narration: "시장에서 서둘러 거래할 때 생기는 가격 충격과 경매를 기다리는 동안 남는 위험을 비교한다.",
      mentions: ["민감도 +80"],
    },
    {
      label: "전부 헤지",
      title: "전부 헤지 · 가격 충격",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "전부 헤지하면 거래 규모가 커져 계약 내용이 드러날 수도 있다.",
      narration: "민감도 +80을 얼마까지 줄일지 정한다.",
      mentions: ["민감도 +80", "전부 헤지"],
    },
    {
      label: "일부 헤지",
      title: "일부 헤지 · 위험 잔존",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "전부 헤지하려다 오히려 시장가격을 움직일 수 있다.",
      narration: "전부 헤지하면 거래 규모가 커져 계약 내용이 드러날 수도 있다.",
      mentions: ["전부 헤지", "전부 헤지"],
    },
  ],
};

const namesRows = [["회원 계약", "임시 헤지"], ["부도 경매", "낙찰자 인수"], ["고객 계약", "인수자 동의"]] as const;

export const PORT_NAMES: ShortExplainerSpec = {
  id: "fn-port-names",
  tag: "대상",
  question: "누가 계약을 넘겨받을까?",
  scenes: [
    {
      label: "회원 계약",
      title: "회원 계약 · 임시 헤지",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(namesRows, 0),
      takeaway: "회원 계약은 경매 전까지 임시 헤지로 위험을 줄인다.",
      narration: "임시 헤지와 부도 경매, 고객 포지션 이전은 각각 누구의 어떤 위험을 줄일까?",
      mentions: ["회원 계약", "임시 헤지"],
    },
    {
      label: "부도 경매",
      title: "부도 경매 · 낙찰자 인수",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(namesRows, 1),
      takeaway: "부도 경매는 회원 자신이 보유하던 계약을 정리하는 절차다.",
      narration: "회원 계약은 경매 전까지 임시 헤지로 위험을 줄인다.",
      mentions: ["회원 계약", "임시 헤지"],
    },
    {
      label: "고객 계약",
      title: "고객 계약 · 인수자 동의",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(namesRows, 2),
      takeaway: "고객 계약을 받는 회원은 이전에 동의하고 계약을 감당할 수 있어야 한다.",
      narration: "부도 경매는 회원 자신이 보유하던 계약을 정리하는 절차다.",
      mentions: ["부도 경매", "고객 계약"],
    },
  ],
};

const mechanRows = [["잔여 +20", "입찰 비교"], ["비용 4·6·9", "같은 조건"], ["최저 비용 4", "손실 정산"]] as const;

export const PORT_MECHAN: ShortExplainerSpec = {
  id: "fn-port-mechan",
  tag: "비용",
  question: "비용이 가장 낮은 입찰은?",
  scenes: [
    {
      label: "잔여 +20",
      title: "잔여 +20 · 입찰 비교",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "잔여 +20과 비선형 위험을 입찰자에게 알린다.",
      narration: "경매에서 제시한 비용을 비교한 뒤 손실이 생기면 누구의 돈으로 먼저 메우는지 확인한다.",
      mentions: ["잔여 +20"],
    },
    {
      label: "비용 4·6·9",
      title: "비용 4·6·9 · 같은 조건",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "비용 4·6·9는 계약을 넘겨받을 때 요구한 금액이다.",
      narration: "잔여 +20과 비선형 위험을 입찰자에게 알린다.",
      mentions: ["비용 4·6·9", "비용 4·6·9"],
    },
    {
      label: "최저 비용 4",
      title: "최저 비용 4 · 손실 정산",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "다른 조건이 같다면 청산소에는 최저 비용 4가 가장 유리하다.",
      narration: "비용 4·6·9는 계약을 넘겨받을 때 요구한 금액이다.",
      mentions: ["비용 4·6·9", "비용 4·6·9"],
    },
  ],
};

const sourceRows = [["경매 준비", "권한 지정"], ["승인권자 부재", "대리인 검토"], ["모의 경매", "절차 시험"]] as const;

export const PORT_SOURCE: ShortExplainerSpec = {
  id: "fn-port-source",
  tag: "준비",
  question: "경매 전에 정할 일은?",
  scenes: [
    {
      label: "경매 준비",
      title: "경매 준비 · 권한 지정",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(sourceRows, 0),
      takeaway: "경매 준비 단계에서 결정권자와 전문가의 역할을 나눈다.",
      narration: "경매에 부칠 계약의 범위와 긴급한 결정을 승인할 사람은 미리 정해 둬야 한다.",
      mentions: ["경매 준비"],
    },
    {
      label: "승인권자 부재",
      title: "승인권자 부재 · 대리인 검토",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(sourceRows, 1),
      takeaway: "승인권자 부재에 대비해 대리인을 지정할 수 있다.",
      narration: "경매 준비 단계에서 결정권자와 전문가의 역할을 나눈다.",
      mentions: ["승인권자 부재", "승인권자 부재"],
    },
    {
      label: "모의 경매",
      title: "모의 경매 · 절차 시험",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(sourceRows, 2),
      takeaway: "승인권자 부재로 헤지가 늦어지지 않도록 대체 권한을 검토한다.",
      narration: "승인권자 부재에 대비해 대리인을 지정할 수 있다.",
      mentions: ["승인권자 부재", "승인권자 부재"],
    },
  ],
};

const comparRows = [["국제 원칙", "적용 대상"], ["원칙 13", "부도 절차 시험"], ["원칙 14", "구분과 이전"]] as const;

export const PORT_COMPAR: ShortExplainerSpec = {
  id: "fn-port-compar",
  tag: "기준",
  question: "두 원칙은 어떻게 다를까?",
  scenes: [
    {
      label: "국제 원칙",
      title: "국제 원칙 · 적용 대상",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(comparRows, 0),
      takeaway: "국제 원칙은 부도 처리와 고객 자산 보호를 구분한다.",
      narration: "낙찰자가 나와도 고객의 계약과 담보를 옮기려면 별도로 확인할 사항이 있다.",
      mentions: ["국제 원칙"],
    },
    {
      label: "원칙 13",
      title: "원칙 13 · 부도 절차 시험",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(comparRows, 1),
      takeaway: "원칙 13은 최소한 해마다 또는 규칙이 크게 바뀐 뒤 절차를 시험하도록 한다.",
      narration: "국제 원칙은 부도 처리와 고객 자산 보호를 구분한다.",
      mentions: ["국제 원칙", "원칙 13"],
    },
    {
      label: "원칙 14",
      title: "원칙 14 · 구분과 이전",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(comparRows, 2),
      takeaway: "원칙 14는 고객 포지션과 담보를 구분하고 옮기는 절차를 다룬다.",
      narration: "원칙 13은 최소한 해마다 또는 규칙이 크게 바뀐 뒤 절차를 시험하도록 한다.",
      mentions: ["원칙 13", "원칙 14"],
    },
  ],
};

const limitsRows = [["동시 경매", "중복 참여"], ["증거금 납부", "자금 부족"], ["소수 낙찰", "위험 집중"]] as const;

export const PORT_LIMITS: ShortExplainerSpec = {
  id: "fn-port-limits",
  tag: "집중",
  question: "경매 뒤에도 위험이 남을까?",
  scenes: [
    {
      label: "동시 경매",
      title: "동시 경매 · 중복 참여",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(limitsRows, 0),
      takeaway: "동시 경매에 같은 회원들이 참여하면 인력도 모자랄 수 있다.",
      narration: "여러 청산소의 부도 경매가 겹치거나 소수 회원이 계약을 집중해서 넘겨받으면 어떤 일이 생길까?",
      mentions: ["동시 경매"],
    },
    {
      label: "증거금 납부",
      title: "증거금 납부 · 자금 부족",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(limitsRows, 1),
      takeaway: "증거금 납부 요청까지 한꺼번에 받으면 현금이 부족해질 수 있다.",
      narration: "동시 경매에 같은 회원들이 참여하면 인력도 모자랄 수 있다.",
      mentions: ["증거금 납부", "증거금 납부"],
    },
    {
      label: "소수 낙찰",
      title: "소수 낙찰 · 위험 집중",
      subtitle: "2.3 · 부도 경매",
      diagram: reveal(limitsRows, 2),
      takeaway: "동시 경매에서 일부 회원이 여러 계약을 떠안으면 위험이 몰린다.",
      narration: "증거금 납부 요청까지 한꺼번에 받으면 현금이 부족해질 수 있다.",
      mentions: ["증거금 납부", "증거금 납부"],
    },
  ],
};
