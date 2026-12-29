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

const cells1 = [["보낸 주문", "승인한 주문"], ["신청량", "0.1개"], ["첫 체결", "0.04개"], ["대기", "0.06개"], ["이후 체결", "0.06개"], ["포지션", "0.1개"], ["잔액", "998.65"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc154-s1",
  tag: "주문",
  question: "0.1개가 다 체결됐을까?",
  scenes: [
    {
      label: "대기",
      title: "첫 체결과 잔량을 나눈다",
      subtitle: "BTC 무기한 계약 예시",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "대기 수량은 **0.06개**다",
      narration: "첫 체결은 0.04개이므로 0.06개는 아직 대기 중이다.",
      mentions: ["첫 체결", "0.04개", "대기", "0.06개"],
    },
    {
      label: "포지션",
      title: "나머지 주문도 맞는다",
      subtitle: "BTC 무기한 계약 예시",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "두 체결을 더하면 **0.1개**다",
      narration: "나중에 0.06개도 같은 가격으로 체결되면 포지션이 0.1개가 된다.",
      mentions: ["0.1개", "0.06개", "0.06개", "포지션"],
    },
    {
      label: "잔액",
      title: "비용을 뺀 잔액을 본다",
      subtitle: "BTC 무기한 계약 예시",
      diagram: trace(cells1),
      takeaway: "수수료를 뺀 **998.65**가 남는다",
      narration: "이 사례의 잔액은 998.65다. 가격 손익과 펀딩은 아직 반영하지 않았다.",
      mentions: ["잔액", "998.65"],
    },
  ],
};

const cells5 = [["보낸 주문", "0.1개"], ["연결 중단", "첫 주문 유효"], ["새 번호", "0.1개 추가"], ["첫 체결", "0.1개"], ["다음 체결", "0.1개"], ["합계", "0.2개"], ["계약 금액", "10,000달러"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc154-s5",
  tag: "중복",
  question: "주문이 두 번 체결될까?",
  scenes: [
    {
      label: "첫 체결",
      title: "연결이 먼저 끊겼다",
      subtitle: "둘 다 체결된 가정",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "첫 주문이 **유효**한 경우다",
      narration: "연결 중단 뒤에도 첫 주문이 유효한 상황에서 새 번호의 요청도 들어왔다.",
      mentions: ["연결 중단", "새 번호"],
    },
    {
      label: "합계",
      title: "두 주문이 모두 체결됐다",
      subtitle: "둘 다 체결된 가정",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "의도한 수량의 **두 배**다",
      narration: "첫 체결 0.1개와 다음 체결 0.1개를 합하면 0.2개다.",
      mentions: ["0.1개", "첫 체결", "0.1개", "다음 체결"],
    },
    {
      label: "계약 금액",
      title: "같은 가격을 적용한다",
      subtitle: "둘 다 체결된 가정",
      diagram: trace(cells5),
      takeaway: "계약 금액은 **10,000달러**다",
      narration: "합계 0.2개에 가격 50,000달러를 곱하면 계약 금액이 10,000달러가 된다.",
      mentions: ["합계", "0.2개", "계약 금액", "10,000달러"],
    },
  ],
};

const cells6 = [["보낸 주문", "승인한 주문"], ["API", "요청 접수"], ["HyperCore", "주문과 담보"], ["HyperBFT", "순서에 합의"], ["체결 이력", "0.04개"], ["대기 주문", "0.06개"], ["주문 번호", "oid"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc154-s6",
  tag: "분담",
  question: "누가 순서를 정할까?",
  scenes: [
    {
      label: "HyperBFT",
      title: "주문과 담보를 처리한다",
      subtitle: "한 주문의 기록",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "공통 순서에 **합의**한다",
      narration: "API는 요청을 받는다. HyperCore가 주문과 담보를 처리하고 HyperBFT로 순서에 합의한다.",
      mentions: ["API", "HyperCore", "주문과 담보", "HyperBFT"],
    },
    {
      label: "대기 주문",
      title: "체결과 잔량을 읽는다",
      subtitle: "한 주문의 기록",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**0.06개**는 아직 기다린다",
      narration: "체결 이력에는 0.04개만 들어 있다. 대기 주문으로 0.06개가 남는다.",
      mentions: ["체결 이력", "0.04개", "대기 주문", "0.06개"],
    },
    {
      label: "주문 번호",
      title: "한 주문의 기록을 모은다",
      subtitle: "한 주문의 기록",
      diagram: trace(cells6),
      takeaway: "주문 번호는 **oid**다",
      narration: "주문 번호인 oid로 어떤 주문이었는지 찾는다. 체결 이력과 포지션도 따로 조회한다.",
      mentions: ["체결 이력", "주문 번호", "oid"],
    },
  ],
};

const cells10 = [["보낸 주문", "계정의 변화"], ["화면 잔액", "기록 확인"], ["출금 요청", "처리 대기"], ["발행자", "인증 확인"], ["도착지", "반영 확인"], ["회수 결과", "별도 판단"], ["최종 확인", "실제 수령"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "bc154-s10",
  tag: "회수",
  question: "언제 자금이 돌아올까?",
  scenes: [
    {
      label: "발행자",
      title: "출금을 요청한 뒤에도 기다린다",
      subtitle: "별도 출금이 필요한 경우",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**발행자** 인증을 확인한다",
      narration: "화면 잔액을 읽고 출금 요청이 접수돼도 발행자 인증은 별도로 확인한다.",
      mentions: ["화면 잔액", "출금 요청", "발행자"],
    },
    {
      label: "회수 결과",
      title: "도착지 기록을 확인한다",
      subtitle: "별도 출금이 필요한 경우",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**도착지** 반영까지 살핀다",
      narration: "도착지에서 처리가 끝나야 실제 회수 결과를 판단할 수 있다.",
      mentions: ["도착지", "회수 결과"],
    },
    {
      label: "최종 확인",
      title: "잔액과 회수를 구분한다",
      subtitle: "별도 출금이 필요한 경우",
      diagram: trace(cells10),
      takeaway: "마지막은 **실제 수령**이다",
      narration: "화면 잔액과 실제 수령한 금액을 대조한다.",
      mentions: ["화면 잔액", "실제 수령"],
    },
  ],
};
