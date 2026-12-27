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

const dateRows = [["원재료 선물", "시점별 현금"], ["첫날 하락", "현금 유출"], ["만기 상승", "헤지 효과 가능"]] as const;

export const CCP_DATE: ShortExplainerSpec = {
  id: "fn-ccp-date",
  tag: "시점",
  question: "만기 전에 돈이 나갈까?",
  scenes: [
    {
      label: "원재료 선물",
      title: "계약한 이유를 짚는다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(dateRows, 0),
      takeaway: "원재료 선물로 만기 때 가격이 오를 위험에 대비한다.",
      narration: "원재료 가격이 올라서 생길 부담을 줄이려 계약을 맺은 경우다.",
      mentions: ["원재료 선물"],
    },
    {
      label: "첫날 하락",
      title: "중간 손실을 정산한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(dateRows, 1),
      takeaway: "첫날 하락하면 손실을 낸 쪽에서 현금이 나간다.",
      narration: "원재료 선물로 만기 때 가격이 오를 위험에 대비한다.",
      mentions: ["원재료 선물", "첫날 하락"],
    },
    {
      label: "만기 상승",
      title: "만기 효과를 본다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(dateRows, 2),
      takeaway: "만기 상승에 대비한 회사라도 중간에 쓸 현금이 필요하다.",
      narration: "첫날 하락하면 손실을 바로 정산한다. 만기에 헤지가 효과를 봐도 먼저 돈이 나간다.",
      mentions: ["첫날 하락", "만기 상승"],
    },
  ],
};

const roleRows = [["선물 계약", "가격 변동"], ["변동증거금", "오늘 손익 지급"], ["개시증거금", "미래 손실 대비"]] as const;

export const CCP_ROLE: ShortExplainerSpec = {
  id: "fn-ccp-role",
  tag: "구분",
  question: "손실 한도는 얼마일까?",
  scenes: [
    {
      label: "선물 계약",
      title: "계약 가치를 다시 매긴다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(roleRows, 0),
      takeaway: "선물 계약에 손익이 생기는 것은 가격 변동 때문이다.",
      narration: "현재 가격과 진입 가격을 비교해 손익을 계산한다. 처음 맡긴 금액보다 더 큰 손실이 날 수 있다.",
      mentions: ["선물 계약", "가격 변동"],
    },
    {
      label: "변동증거금",
      title: "현재 손익을 지급한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(roleRows, 1),
      takeaway: "변동증거금은 이미 생긴 손익을 주고받는 돈이다.",
      narration: "선물 계약에 손익이 생기는 것은 가격 변동 때문이다.",
      mentions: ["선물 계약", "가격 변동"],
    },
    {
      label: "개시증거금",
      title: "미래 손실에 대비한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(roleRows, 2),
      takeaway: "개시증거금보다 더 큰 손실도 날 수 있다.",
      narration: "개시증거금은 계약을 정리하는 동안 더 생길 수 있는 손실에 대비한 담보다.",
      mentions: ["개시증거금", "개시증거금"],
    },
  ],
};

const whenRows = [["상대방의 손실", "정산 날짜"], ["만기까지 보류", "미수금 누적"], ["일일정산", "미수금 감소"]] as const;

export const CCP_WHEN: ShortExplainerSpec = {
  id: "fn-ccp-when",
  tag: "노출",
  question: "미수금이 왜 줄어들까?",
  scenes: [
    {
      label: "상대방의 손실",
      title: "손실이 난 날을 짚는다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(whenRows, 0),
      takeaway: "상대방의 손실이 생겨도 아직 정산하지 않았다면 받을 돈이 남는다.",
      narration: "신용위험을 누가 언제 지는지 바뀐다. 청산소에 계약이 모인다는 점도 따져야 한다.",
      mentions: ["상대방의 손실"],
    },
    {
      label: "만기까지 보류",
      title: "한 번에 정산한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(whenRows, 1),
      takeaway: "만기까지 보류하면 받을 돈이 쌓일 수 있다.",
      narration: "상대방의 손실이 생겨도 아직 정산하지 않았다면 받을 돈이 남는다.",
      mentions: ["상대방의 손실", "만기까지 보류"],
    },
    {
      label: "일일정산",
      title: "날마다 정산한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(whenRows, 2),
      takeaway: "일일정산을 하면 그날 손실을 바로 지급한다.",
      narration: "일일정산은 미수금을 줄인다. 대신 매일 현금이 필요해 여러 회원이 동시에 돈을 구할 수 있다.",
      mentions: ["일일정산", "일일정산"],
    },
  ],
};

const fundRows = [["회원 부도", "재원 순서"], ["부도 회원", "담보와 기금"], ["부족분", "규정대로 분담"]] as const;

export const CCP_FUND: ShortExplainerSpec = {
  id: "fn-ccp-fund",
  tag: "재원",
  question: "어느 돈부터 쓸까?",
  scenes: [
    {
      label: "회원 부도",
      title: "규정을 찾는다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(fundRows, 0),
      takeaway: "회원 부도 때 남은 계약의 손실을 감당할 재원 순서를 확인한다.",
      narration: "청산소의 자기자본 일부와 다른 회원의 공동 재원, 추가 부담이 뒤따를 수 있다. 순서는 규정에 달렸다.",
      mentions: ["회원 부도", "재원 순서"],
    },
    {
      label: "부도 회원",
      title: "본인이 맡긴 돈을 쓴다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(fundRows, 1),
      takeaway: "보통 부도 회원의 담보와 기금 부담분을 먼저 쓴다.",
      narration: "회원 부도 때 남은 계약의 손실을 감당할 재원 순서를 확인한다.",
      mentions: ["담보와 기금", "회원 부도"],
    },
    {
      label: "부족분",
      title: "남은 금액을 나눈다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(fundRows, 2),
      takeaway: "부족분은 청산소나 다른 회원도 규정에 따라 부담할 수 있다.",
      narration: "보통 부도 회원이 맡긴 증거금과 공동기금 부담분을 먼저 쓴다.",
      mentions: ["부도 회원", "부도 회원"],
    },
  ],
};

const timeRows = [["회원의 거래", "계약 단계"], ["체결 전", "자격과 한도"], ["지급 실패", "이전·경매·헤지"]] as const;

export const CCP_TIME: ShortExplainerSpec = {
  id: "fn-ccp-time",
  tag: "처리",
  question: "청산소는 언제 개입할까?",
  scenes: [
    {
      label: "회원의 거래",
      title: "회원의 의무를 추적한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(timeRows, 0),
      takeaway: "회원의 거래를 계약 단계별로 나눈다.",
      narration: "거래가 커지거나 변동성이 높아지면 체결 후에도 개시증거금 요구액이 달라질 수 있다.",
      mentions: ["회원의 거래", "계약 단계"],
    },
    {
      label: "체결 전",
      title: "거래 자격을 살핀다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(timeRows, 1),
      takeaway: "체결 전에는 한도를 확인하고 증거금 모형을 적용한다.",
      narration: "회원의 거래를 계약 단계별로 나눈다.",
      mentions: ["회원의 거래", "계약 단계"],
    },
    {
      label: "지급 실패",
      title: "미지급을 처리한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(timeRows, 2),
      takeaway: "지급 실패 때는 남은 포지션을 넘기거나 정리할 수 있다.",
      narration: "체결 전에는 회원 자격과 거래 한도를 살피고 지급 실패 때는 계약을 넘기거나 정리한다.",
      mentions: ["지급 실패", "지급 실패"],
    },
  ],
};

const testRows = [["정산 계좌", "백만 원 단위"], ["첫날 −8", "시가 손실 지급"], ["처음 맡긴 12", "이행보증금"]] as const;

export const CCP_TEST: ShortExplainerSpec = {
  id: "fn-ccp-test",
  tag: "감독",
  question: "12와 8은 왜 다를까?",
  scenes: [
    {
      label: "정산 계좌",
      title: "정산 기록을 펼친다",
      subtitle: "2.2 · 일일정산 (가정)",
      diagram: reveal(testRows, 0),
      takeaway: "정산 계좌의 금액은 백만 원 단위다.",
      narration: "모형의 신뢰수준이 높아도 실제 손실은 예상보다 클 수 있다. 스트레스 시험과 공동 재원이 필요하다.",
      mentions: ["백만 원 단위", "정산 계좌"],
    },
    {
      label: "첫날 −8",
      title: "첫날 손실을 낸다",
      subtitle: "2.2 · 일일정산 (가정)",
      diagram: reveal(testRows, 1),
      takeaway: "첫날 −8은 그날 가격 변동에 따라 돈을 내는 경우다.",
      narration: "정산 계좌의 금액은 백만 원 단위다.",
      mentions: ["백만 원 단위", "정산 계좌"],
    },
    {
      label: "처음 맡긴 12",
      title: "미래의 손실을 따진다",
      subtitle: "2.2 · 일일정산 (가정)",
      diagram: reveal(testRows, 2),
      takeaway: "처음 맡긴 12는 남은 계약을 정리할 때 생길 손실에 대비한 담보다.",
      narration: "처음 맡긴 12가 이행보증금이다. 첫날 −8은 가격 변화로 이미 난 손실을 낸 것이다.",
      mentions: ["처음 맡긴 12", "처음 맡긴 12"],
    },
  ],
};

const riskRows = [["시장 급변", "증거금 인상"], ["회원의 매각", "가격 하락 압력"], ["청산소 집중", "실패 파급 확대"]] as const;

export const CCP_RISK: ShortExplainerSpec = {
  id: "fn-ccp-risk",
  tag: "한계",
  question: "누가 동시에 팔까?",
  scenes: [
    {
      label: "시장 급변",
      title: "현금 수요가 늘어난다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(riskRows, 0),
      takeaway: "시장 급변으로 증거금 인상 요구가 한꺼번에 들어온다.",
      narration: "청산소가 있어도 명목금액, 현재 노출, 각 증거금, 추가 납부 능력과 손실 분담 순서를 따져야 한다.",
      mentions: ["증거금 인상", "시장 급변"],
    },
    {
      label: "회원의 매각",
      title: "자산을 내다 판다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(riskRows, 1),
      takeaway: "동시에 일어나는 회원의 매각은 가격 하락 압력을 키운다.",
      narration: "시장 급변으로 증거금 인상 요구가 한꺼번에 들어온다.",
      mentions: ["가격 하락 압력", "증거금 인상"],
    },
    {
      label: "청산소 집중",
      title: "관리 주체를 확인한다",
      subtitle: "2.2 · 일일정산",
      diagram: reveal(riskRows, 2),
      takeaway: "청산소 집중으로 한곳의 문제가 여러 거래에 번질 수 있다.",
      narration: "증거금 인상이 자산 매각으로 이어져 가격이 더 내리면 필요한 담보가 다시 늘 수 있다.",
      mentions: ["증거금 인상", "청산소 집중"],
    },
  ],
};
