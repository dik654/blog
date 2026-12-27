import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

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

const pairRows = [["A와 B", "총액과 차액"], ["100과 90", "총액 190"], ["서로 상계", "차액 10"]] as const;

export const SEND_PAIR: ShortExplainerSpec = {
  id: "fn-send-pair",
  tag: "송금",
  question: "상계하면 얼마를 보낼까?",
  scenes: [
    {
      label: "A와 B",
      title: "같은 통화로 주고받는다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(pairRows, 0),
      takeaway: "A와 B가 서로 돈을 보낼 차례다.",
      narration: "A와 B가 각각 100과 90을 보내야 한다. 조건을 갖추면 차액 10만 옮겨도 된다.",
      mentions: ["100과 90", "A와 B"],
    },
    {
      label: "100과 90",
      title: "한 건씩 옮겨 본다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(pairRows, 1),
      takeaway: "100과 90을 더하면 총액은 190이다.",
      narration: "B는 받은 100에서 90을 다시 보낼 수 있다.",
      mentions: ["100과 90", "100과 90"],
    },
    {
      label: "서로 상계",
      title: "공통으로 갚을 부분을 뺀다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(pairRows, 2),
      takeaway: "서로 상계할 수 있는 조건을 갖추면 차액 10만 옮긴다.",
      narration: "고객 화면에 입금이 떠도 A와 B 사이에는 이행할 의무가 남을 수 있다.",
      mentions: ["서로 상계", "차액 10"],
    },
  ],
};

const orderRows = [["지급 지시", "처리 기록"], ["지시 접수", "내용 확인"], ["의무 이행", "계정 확인"]] as const;

export const SEND_ORDER: ShortExplainerSpec = {
  id: "fn-send-order",
  tag: "지시",
  question: "접수 뒤 무엇을 확인할까?",
  scenes: [
    {
      label: "지급 지시",
      title: "보낼 사람과 받을 사람을 읽는다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(orderRows, 0),
      takeaway: "지급 지시에는 금액과 양쪽 당사자가 적혀 있다.",
      narration: "지시 내용을 대조한 뒤 실제로 어느 계정에서 의무를 이행했는지 따로 확인한다.",
      mentions: ["지급 지시"],
    },
    {
      label: "지시 접수",
      title: "지시를 대조한다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(orderRows, 1),
      takeaway: "지시 접수 후 형식과 자격이 맞는지 확인한다.",
      narration: "지급 지시에는 금액과 양쪽 당사자가 적혀 있다.",
      mentions: ["지급 지시", "지시 접수"],
    },
    {
      label: "의무 이행",
      title: "실제로 의무를 이행했을까?",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(orderRows, 2),
      takeaway: "의무 이행 여부는 계정과 처리 시점까지 봐야 알 수 있다.",
      narration: "지시 접수만으로 의무 이행까지 확인할 수는 없다.",
      mentions: ["지시 접수", "의무 이행"],
    },
  ],
};

const sixRows = [["A와 B", "100과 90"], ["B와 C", "30과 20"], ["A와 C", "10씩 두 건"]] as const;

export const SEND_SIX: ShortExplainerSpec = {
  id: "fn-send-six",
  tag: "여섯 건",
  question: "셋이 주고받는 돈은 얼마일까?",
  scenes: [
    {
      label: "A와 B",
      title: "두 은행 사이의 지시부터 본다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(sixRows, 0),
      takeaway: "A와 B 사이에 양방향으로 100과 90이 오간다.",
      narration: "억 원 단위로 A와 B가 100과 90, B와 C가 30과 20, A와 C가 10씩 서로 보낸다.",
      mentions: ["100과 90", "A와 B"],
    },
    {
      label: "B와 C",
      title: "C가 주고받을 돈을 적는다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(sixRows, 1),
      takeaway: "B와 C는 반대 방향으로 30과 20을 보낸다.",
      narration: "A와 B 사이에 양방향으로 100과 90이 오간다.",
      mentions: ["100과 90", "30과 20"],
    },
    {
      label: "A와 C",
      title: "두 건을 더하면 여섯 건이다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(sixRows, 2),
      takeaway: "A와 C도 서로 10씩 보낸다. 두 건 모두 총액에 넣는다.",
      narration: "여섯 건에 적힌 금액을 모두 더하면 260이다.",
      mentions: ["A와 C", "A와 C"],
    },
  ],
};

const waitRows = [["A의 첫 지시", "100 지급"], ["잔액 10", "처리 보류"], ["잔액 100", "지급 가능"]] as const;

export const SEND_WAIT: ShortExplainerSpec = {
  id: "fn-send-wait",
  tag: "대기",
  question: "첫 지급이 막히면 어떻게 될까?",
  scenes: [
    {
      label: "A의 첫 지시",
      title: "지시를 쪼갤 수 없다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(waitRows, 0),
      takeaway: "A의 첫 지시를 처리하려면 한 번에 100이 필요하다.",
      narration: "지시를 나누거나 돈을 더 빌릴 수 없는 조건이다. 받은 돈은 다시 쓸 수 있지만 들어올 때까지는 기다려야 한다.",
      mentions: ["A의 첫 지시"],
    },
    {
      label: "잔액 10",
      title: "보유한 돈이 적은 경우",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(waitRows, 1),
      takeaway: "잔액 10으로는 100을 먼저 보낼 수 없다.",
      narration: "A의 첫 지시를 처리하려면 한 번에 100이 필요하다.",
      mentions: ["A의 첫 지시", "잔액 10"],
    },
    {
      label: "잔액 100",
      title: "처음부터 보낼 돈이 있는 경우",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(waitRows, 2),
      takeaway: "잔액 100을 갖고 시작하면 받은 은행도 그 돈을 다시 쓸 수 있다.",
      narration: "A에게 잔액 10만 있으면 첫 지시부터 기다려야 한다.",
      mentions: ["잔액 100", "잔액 100"],
    },
  ],
};

const clearRows = [["지급 지시", "남은 의무"], ["청산", "확인과 대조"], ["결제", "의무 이행"]] as const;

export const SEND_CLEAR: ShortExplainerSpec = {
  id: "fn-send-clear",
  tag: "청산",
  question: "청산과 결제는 어떻게 다를까?",
  scenes: [
    {
      label: "지급 지시",
      title: "지시한 금액을 확인한다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(clearRows, 0),
      takeaway: "지급 지시를 받고 나서 누구에게 어떤 의무가 남는지 살펴보자.",
      narration: "지급 지시를 대조해 남은 의무를 계산해도 아직 이행한 것은 아니다. 결제와 그 최종성은 따로 확인한다.",
      mentions: ["지급 지시", "남은 의무"],
    },
    {
      label: "청산",
      title: "기록을 맞춘다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(clearRows, 1),
      takeaway: "청산은 지시를 전달하고 대조하는 일을 포함한다.",
      narration: "지급 지시를 받고 나서 누구에게 어떤 의무가 남는지 살펴보자.",
      mentions: ["지급 지시", "청산"],
    },
    {
      label: "결제",
      title: "갚아야 할 돈을 갚는다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(clearRows, 2),
      takeaway: "결제에서는 약정에 따라 의무를 이행한다.",
      narration: "청산 과정에서 필요하면 주고받을 의무를 상계한다.",
      mentions: ["청산", "결제"],
    },
  ],
};

const fxRows = [["A의 환전", "최종 이전"], ["보낸 원화", "14억 원"], ["받을 달러", "100만 달러"]] as const;

export const SEND_FX: ShortExplainerSpec = {
  id: "fn-send-fx",
  tag: "환전",
  question: "어느 원금이 위험해질까?",
  scenes: [
    {
      label: "A의 환전",
      title: "두 통화의 액수를 맞춰 본다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(fxRows, 0),
      takeaway: "A의 환전에는 1달러당 1,400원을 가정했다.",
      narration: "A가 14억 원을 먼저 보냈는데 상대가 100만 달러를 보내지 못하면 원금 회수 문제가 남는다.",
      mentions: ["A의 환전"],
    },
    {
      label: "보낸 원화",
      title: "원화만 먼저 넘어간다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(fxRows, 1),
      takeaway: "보낸 원화 14억 원은 이미 최종 이전됐다.",
      narration: "A의 환전에는 1달러당 1,400원을 가정했다.",
      mentions: ["A의 환전", "최종 이전"],
    },
    {
      label: "받을 달러",
      title: "달러가 안 들어올 수 있다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(fxRows, 2),
      takeaway: "받을 달러가 들어오지 않으면 원금 회수와 재거래 비용을 따로 따져야 한다.",
      narration: "14억 원이 위험에 노출됐어도 전액 손실이 확정된 것은 아니다.",
      mentions: ["14억 원", "받을 달러"],
    },
  ],
};

const railsRows = [["소액 지급", "운영 사례"], ["한국 차액결제", "한은금융망"], ["미국 FedNow", "실시간 총액"]] as const;

export const SEND_RAILS: ShortExplainerSpec = {
  id: "fn-send-rails",
  tag: "운영",
  question: "소액은 늘 차액결제일까?",
  scenes: [
    {
      label: "소액 지급",
      title: "실제 서비스 규칙을 읽는다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(railsRows, 0),
      takeaway: "소액 지급도 처리 방식과 최종성 조건은 서로 다르다.",
      narration: "한국의 차액결제 사례와 미국 FedNow를 비교한다. 한은금융망에도 혼합형 기능이 있다.",
      mentions: ["미국 FedNow", "소액 지급"],
    },
    {
      label: "한국 차액결제",
      title: "한국의 차액결제 사례를 본다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(railsRows, 1),
      takeaway: "한은금융망에서 금융기관 사이의 의무를 이행한다.",
      narration: "소액 지급도 처리 방식과 최종성 조건은 서로 다르다.",
      mentions: ["소액 지급", "한은금융망"],
    },
    {
      label: "미국 FedNow",
      title: "미국의 즉시결제 사례를 본다",
      subtitle: "2.3 · 차액결제",
      diagram: reveal(railsRows, 2),
      takeaway: "미국 FedNow는 청산 기능과 실시간 총액결제를 함께 제공한다.",
      narration: "소액 지급이라는 이름만으로 결제 방식을 알 수 없다.",
      mentions: ["미국 FedNow", "미국 FedNow"],
    },
  ],
};

const minRows = [["720가지 순서", "별도 모형 비교"], ["한 건씩", "최소 100"], ["한 묶음", "10 가능"]] as const;

export const SEND_MIN: ShortExplainerSpec = {
  id: "fn-send-min",
  tag: "검산",
  question: "10과 100은 왜 다를까?",
  scenes: [
    {
      label: "720가지 순서",
      title: "여섯 건의 순서를 바꾼다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(minRows, 0),
      takeaway: "720가지 순서에서 처음 필요한 돈을 구해 본다.",
      narration: "720가지 순서를 모두 확인한 값이다. 한 묶음으로 처리할 때의 10은 다른 가정에서 나온다.",
      mentions: ["720가지 순서", "한 묶음"],
    },
    {
      label: "한 건씩",
      title: "개별 지시를 처리한다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(minRows, 1),
      takeaway: "한 건씩 처리하면 100을 보내는 순간 그만큼 잔액이 필요하다.",
      narration: "720가지 순서에서 처음 필요한 돈을 구해 본다.",
      mentions: ["720가지 순서", "한 건씩"],
    },
    {
      label: "한 묶음",
      title: "묶음 전체의 잔액을 확인한다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(minRows, 2),
      takeaway: "한 묶음으로 유효하게 처리할 수 있을 때만 10으로 여섯 건을 끝낸다.",
      narration: "분할과 추가 신용 없이 한 건씩 처리하면 처음에 최소 100이 필요하다.",
      mentions: ["최소 100", "한 건씩"],
    },
  ],
};

const retryRows = [["A가 보낸 100", "B의 다음 지급"], ["A에 90 먼저", "남은 10"], ["C에 30 먼저", "20을 돌려받음"]] as const;

export const SEND_RETRY: ShortExplainerSpec = {
  id: "fn-send-retry",
  tag: "변경",
  question: "B가 90을 먼저 보내면?",
  scenes: [
    {
      label: "A가 보낸 100",
      title: "B가 받은 돈을 확인한다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(retryRows, 0),
      takeaway: "A가 보낸 100이 B에 도착했다. B가 원래 가진 돈은 없다.",
      narration: "A가 보낸 100을 B가 받았다. B가 A에 90을 먼저 보내면 남은 10으로는 다음 지시 30을 보낼 수 없다.",
      mentions: ["A가 보낸 100"],
    },
    {
      label: "A에 90 먼저",
      title: "먼저 A에 돌려보낸다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(retryRows, 1),
      takeaway: "A에 90 먼저 보내면 다음 30은 보낼 수 없다.",
      narration: "A가 보낸 100이 B에 도착했다. B가 원래 가진 돈은 없다.",
      mentions: ["A가 보낸 100", "A에 90 먼저"],
    },
    {
      label: "C에 30 먼저",
      title: "대신 C에 먼저 보내 본다",
      subtitle: "2.3 · 차액결제 (가정)",
      diagram: reveal(retryRows, 2),
      takeaway: "C에 30 먼저 보내고 20을 돌려받으면 A에 보낼 90이 마련된다.",
      narration: "C에 30 먼저 보내면 B는 A에 지급할 90을 마련할 수 있다.",
      mentions: ["C에 30 먼저", "C에 30 먼저"],
    },
  ],
};
