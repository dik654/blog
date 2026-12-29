import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells1 = [["보유한 토큰", "토큰 한 단위"], ["보유량", "1 S"], ["목표", "1달러"], ["거래소", "구매자 호가"], ["발행자", "상환 약정"], ["자격 확인", "신청 조건"], ["지급 수단", "달러"], ["상환 경로", "은행 입금"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc161-s1",
  tag: "창구",
  question: "보유자는 누구에게 갈까?",
  scenes: [
    {
      label: "거래소",
      title: "토큰 한 개의 시장 가격을 본다",
      subtitle: "가상 토큰 S의 목표는 1달러다.",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "시장은 **구매자 호가**를 보여 준다.",
      narration: "1 S를 거래소에서 팔 때는 구매자 호가가 중요하다.",
      mentions: ["1 S", "거래소", "구매자 호가"],
    },
    {
      label: "자격 확인",
      title: "돌려줄 수 있는지 확인한다",
      subtitle: "가상 토큰 S의 목표는 1달러다.",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "발행자가 정한 **신청 조건**을 읽는다.",
      narration: "발행자에게 직접 돌려줄 자격이 있는지 상환 약정을 읽는다.",
      mentions: ["발행자", "상환 약정"],
    },
    {
      label: "상환 경로",
      title: "어떤 자산을 받을지 대조한다",
      subtitle: "가상 토큰 S의 목표는 1달러다.",
      diagram: trace(cells1),
      takeaway: "실제로 돈을 받는 곳은 이 예에서 **은행**이다.",
      narration: "상환 경로를 따라가 보니 마지막에 확인할 것은 은행 입금이다.",
      mentions: ["상환 경로", "은행 입금"],
    },
  ],
};

const cells2 = [["보유한 토큰", "발행 전"], ["돈을 받음", "10000달러"], ["새로 발행", "10000 S"], ["다른 지갑", "토큰 이전"], ["약정 대조", "상환 자격"], ["전량 반환", "10000 S"], ["유통량 감소", "회수·소각"], ["지급", "10000달러"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc161-s2",
  tag: "유통",
  question: "언제 유통량이 줄어들까?",
  scenes: [
    {
      label: "다른 지갑",
      title: "돈을 받고 S를 발행한다",
      subtitle: "발행과 상환 사이에 보유자가 바뀐다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "지갑을 옮겨도 **수량**은 같다.",
      narration: "10000달러를 받고 만든 10000 S가 다른 지갑에 들어갔다.",
      mentions: ["10000달러", "10000 S", "다른 지갑"],
    },
    {
      label: "전량 반환",
      title: "새 보유자가 돌려준다",
      subtitle: "발행과 상환 사이에 보유자가 바뀐다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "발행자는 **상환 자격**을 확인한다.",
      narration: "약정 대조를 마친 뒤 10000 S를 돌려받는다.",
      mentions: ["10000 S", "약정 대조", "10000 S"],
    },
    {
      label: "지급",
      title: "회수량과 지급액을 함께 적는다",
      subtitle: "발행과 상환 사이에 보유자가 바뀐다.",
      diagram: trace(cells2),
      takeaway: "**회수·소각**과 달러 지급에는 각각 기록이 남는다.",
      narration: "유통량 감소를 확인하고 10000달러를 지급했는지 살핀다.",
      mentions: ["10000달러", "유통량 감소", "지급", "10000달러"],
    },
  ],
};

const cells3 = [["보유한 토큰", "매수 전"], ["시장 단가", "0.97달러"], ["매수량", "10000 S"], ["매수 대금", "9700달러"], ["상환액", "10000달러"], ["총비용", "100달러"], ["남는 금액", "200달러"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc161-s3",
  tag: "차액",
  question: "언제 200달러가 남을까?",
  scenes: [
    {
      label: "매수 대금",
      title: "구매에 쓴 돈부터 센다",
      subtitle: "전량을 한 가격에 사고 상환까지 끝낸다고 가정한다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "모두 같은 값에 사면 **9700달러**를 쓴다.",
      narration: "10000 S에 시장 단가 0.97달러를 곱해 매수 대금을 구한다.",
      mentions: ["시장 단가", "0.97달러", "10000 S", "매수 대금"],
    },
    {
      label: "총비용",
      title: "지급액과 비용을 확인한다",
      subtitle: "전량을 한 가격에 사고 상환까지 끝낸다고 가정한다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**100달러**에 매매와 송금, 상환 비용이 모두 들어 있다.",
      narration: "상환액 10000달러와 총비용 100달러를 확인했다.",
      mentions: ["상환액", "10000달러", "총비용", "100달러"],
    },
    {
      label: "남는 금액",
      title: "받은 돈에서 지출을 뺀다",
      subtitle: "전량을 한 가격에 사고 상환까지 끝낸다고 가정한다.",
      diagram: trace(cells3),
      takeaway: "지연되면 **가격과 비용**이 바뀔 수 있다.",
      narration: "10000달러에서 9700달러와 100달러를 빼면 200달러가 남는다.",
      mentions: ["9700달러", "10000달러", "100달러", "200달러"],
    },
  ],
};

const cells4 = [["보유한 토큰", "최초 발행"], ["발행자", "10000달러"], ["보관 기관", "자산 보관"], ["갚을 자산", "10000달러"], ["토큰 계약", "10000 S"], ["상환 의무", "10000개"], ["전량 요청", "자격 충족"], ["지급 은행", "달러 송금"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc161-s4",
  tag: "두 장부",
  question: "수량과 자산을 누가 기록할까?",
  scenes: [
    {
      label: "갚을 자산",
      title: "돈이 어디에 있는지 확인한다",
      subtitle: "다른 부채와 비용은 생략한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "보관 기관이 **자산**을 맡는다.",
      narration: "발행자가 받은 10000달러를 보관 기관이 맡는다.",
      mentions: ["발행자", "10000달러", "보관 기관", "10000달러"],
    },
    {
      label: "상환 의무",
      title: "토큰 수량과 의무를 맞춘다",
      subtitle: "다른 부채와 비용은 생략한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "전량 상환할 때 필요한 돈을 **수량**에서 읽는다.",
      narration: "토큰 계약에는 10000 S가 기록된다. 모두 상환하려면 10000달러가 필요하다.",
      mentions: ["10000달러", "10000달러", "토큰 계약", "10000 S"],
    },
    {
      label: "지급 은행",
      title: "지급 은행이 달러를 보낸다",
      subtitle: "다른 부채와 비용은 생략한다.",
      diagram: trace(cells4),
      takeaway: "**송금 기록**이 있어야 실제 지급을 대조할 수 있다.",
      narration: "전량 요청이 들어오면 발행자는 자격을 확인하고 지급 은행이 달러를 보낸다.",
      mentions: ["발행자", "전량 요청", "지급 은행"],
    },
  ],
};

const cells6 = [["보유한 토큰", "1 S를 보유"], ["목표 가격", "1달러"], ["시장 가격", "0.97달러"], ["차이", "0.03달러"], ["청구 상대", "약정 확인"], ["지급 조건", "자격·기한"], ["받을 자산", "달러인지 확인"], ["지급 여력", "준비금·담보"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc161-s6",
  tag: "권리",
  question: "0.97달러로 무엇을 알까?",
  scenes: [
    {
      label: "차이",
      title: "기준과 거래가를 비교한다",
      subtitle: "가격 두 개만으로 청구권을 판단할 수 없다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**0.03달러**만큼 목표보다 낮다.",
      narration: "같은 시각의 시장 가격을 목표 가격과 비교한다.",
      mentions: ["목표 가격", "시장 가격"],
    },
    {
      label: "지급 조건",
      title: "청구의 근거를 살핀다",
      subtitle: "가격 두 개만으로 청구권을 판단할 수 없다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**상대와 조건**은 약정에서 찾는다.",
      narration: "0.03달러 차이만으로는 청구 상대와 지급 조건을 알 수 없다.",
      mentions: ["차이", "0.03달러", "청구 상대", "지급 조건"],
    },
    {
      label: "지급 여력",
      title: "실제로 줄 수 있는지 따진다",
      subtitle: "가격 두 개만으로 청구권을 판단할 수 없다.",
      diagram: trace(cells6),
      takeaway: "**지급 여력**을 보려면 유동성도 확인한다.",
      narration: "받을 자산이 무엇인지 확인하고 준비금·담보가 제때 현금으로 바뀔 수 있는지 살핀다.",
      mentions: ["받을 자산", "준비금·담보"],
    },
  ],
};

const cells8 = [["보유한 토큰", "USDC"], ["적용 지역", "EEA 밖"], ["계정 확인", "Circle Mint"], ["유형", "Type A"], ["약관 준수", "계정 상태"], ["법적 제한", "조건 확인"], ["직접 상환", "Circle에 청구"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc161-s8",
  tag: "약관",
  question: "누가 직접 청구할 수 있을까?",
  scenes: [
    {
      label: "유형",
      title: "약관의 적용 지역부터 확인한다",
      subtitle: "유럽경제지역 밖 약관의 직접 상환 조건을 본다.",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**EEA 밖**을 다루는 약관이다.",
      narration: "EEA 밖에서 적용하는 약관은 Circle Mint 계정을 가진 사람을 Type A로 분류한다.",
      mentions: ["EEA 밖", "Circle Mint", "Type A"],
    },
    {
      label: "법적 제한",
      title: "계정과 법적 조건을 읽는다",
      subtitle: "유럽경제지역 밖 약관의 직접 상환 조건을 본다.",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**계정 상태**를 비롯해 여러 조건이 있다.",
      narration: "약관 준수 여부와 법적 제한을 차례로 살핀다.",
      mentions: ["약관 준수", "법적 제한"],
    },
    {
      label: "직접 상환",
      title: "발행자에게 청구하는 길을 확인한다",
      subtitle: "유럽경제지역 밖 약관의 직접 상환 조건을 본다.",
      diagram: trace(cells8),
      takeaway: "시장 판매와 **직접 상환**을 구별한다.",
      narration: "Type A가 해당 조건을 충족하면 Circle에 청구할 수 있다.",
      mentions: ["Type A", "Circle에 청구"],
    },
  ],
};

const cells9 = [["보유한 토큰", "S 한 개"], ["기준", "1달러"], ["관측", "0.97달러"], ["방향", "−0.03달러"], ["크기", "0.03달러"], ["기준으로 나눔", "0.03"], ["아래로 이탈", "3%"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc161-s9",
  tag: "이탈률",
  question: "가격 차이는 몇 퍼센트일까?",
  scenes: [
    {
      label: "방향",
      title: "관측값에서 기준을 뺀다",
      subtitle: "기준값으로 나눈 비율을 구한다.",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "음수는 **아래쪽** 이탈을 뜻한다.",
      narration: "0.97달러에서 1달러를 빼면 −0.03달러다.",
      mentions: ["1달러", "0.97달러", "−0.03달러"],
    },
    {
      label: "기준으로 나눔",
      title: "차이의 크기만 비교한다",
      subtitle: "기준값으로 나눈 비율을 구한다.",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**절댓값**을 쓰면 방향이 사라진다.",
      narration: "0.03달러를 기준인 1달러로 나누면 0.03이다.",
      mentions: ["기준", "1달러", "0.03달러", "0.03"],
    },
    {
      label: "아래로 이탈",
      title: "비율에 방향을 덧붙인다",
      subtitle: "기준값으로 나눈 비율을 구한다.",
      diagram: trace(cells9),
      takeaway: "**가격 이탈**과 준비금 손실은 별개다.",
      narration: "3%라는 크기에 아래로 이탈했다는 방향도 기록한다.",
      mentions: ["방향", "크기", "아래로 이탈", "3%"],
    },
  ],
};

const cells11 = [["보유한 토큰", "처리 기록"], ["계약과 약관", "버전 기록"], ["가격 이탈", "3%"], ["지급 대기", "요청별 분류"], ["복구 뒤", "기록 대조"], ["실제 수령액", "중복·누락"], ["남은 청구", "손실 부담자"], ["상환 경로", "계속 유효한가"]] as const;

export const SECTION_11: ShortExplainerSpec = {
  id: "bc161-s11",
  tag: "복구",
  question: "복구한 뒤 무엇을 대조할까?",
  scenes: [
    {
      label: "지급 대기",
      title: "평소와 다른 상황을 시험한다",
      subtitle: "서비스를 연결하기 전 각 상황을 가정해 시험한다.",
      diagram: trace(cells11.slice(0, 4)),
      takeaway: "시험에 쓴 **버전**을 기록한다.",
      narration: "3% 가격 이탈을 가정하고 지급 대기 요청을 나눠 본다.",
      mentions: ["가격 이탈", "3%", "지급 대기"],
    },
    {
      label: "실제 수령액",
      title: "누가 얼마를 받았는지 확인한다",
      subtitle: "서비스를 연결하기 전 각 상황을 가정해 시험한다.",
      diagram: trace(cells11.slice(0, 6)),
      takeaway: "**중복·누락**을 요청별로 가린다.",
      narration: "복구 뒤 요청 기록과 실제 수령액을 맞춰 본다.",
      mentions: ["복구 뒤", "실제 수령액"],
    },
    {
      label: "상환 경로",
      title: "돌려받을 길이 남았는지 본다",
      subtitle: "서비스를 연결하기 전 각 상황을 가정해 시험한다.",
      diagram: trace(cells11),
      takeaway: "**손실 부담자**와 미지급액을 확인한다.",
      narration: "남은 청구가 있다면 상환 경로가 여전히 열려 있는지 확인한다.",
      mentions: ["남은 청구", "상환 경로"],
    },
  ],
};
