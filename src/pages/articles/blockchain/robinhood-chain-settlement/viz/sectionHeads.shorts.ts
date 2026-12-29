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

const cells1 = [["거래 묶음", "보낸 자산"], ["전송 성공", "L2 영수증"], ["묶음 게시", "L1에 기록"], ["블록 확정", "순서 확인"], ["인출 요청", "5개 대기"], ["지급 청구", "L1 실행"], ["인출 기록", "5개 수령"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc13-s1",
  tag: "전송 확인",
  question: "어떤 성공을 확인했을까?",
  scenes: [
    {
      label: "블록 확정",
      title: "거래 기록을 먼저 본다",
      subtitle: "로빈후드 체인에서 이더리움으로 가는 예다.",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**L2 영수증**은 실행 결과다.",
      narration: "전송 성공을 확인하고 묶음 게시와 블록 확정 기록을 따라간다.",
      mentions: ["전송 성공", "묶음 게시", "블록 확정"],
    },
    {
      label: "지급 청구",
      title: "인출 시점을 따로 확인한다",
      subtitle: "로빈후드 체인에서 이더리움으로 가는 예다.",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**지급 청구**가 남아 있다.",
      narration: "인출 요청 뒤 5개 대기 상태에서 지급 청구를 거친다.",
      mentions: ["인출 요청", "5개 대기", "지급 청구"],
    },
    {
      label: "인출 기록",
      title: "수령 기록까지 잇는다",
      subtitle: "로빈후드 체인에서 이더리움으로 가는 예다.",
      diagram: trace(cells1),
      takeaway: "마지막은 **수령**이다.",
      narration: "L1 실행 뒤 인출 기록에 5개 수령을 적는다.",
      mentions: ["L1 실행", "인출 기록", "5개 수령"],
    },
  ],
};

const cells3 = [["거래 묶음", "가상 TOK"], ["A 100개", "B 0개"], ["10개 전송", "A 90개"], ["B 10개", "L2 잔액"], ["인출 시작", "5개 요청"], ["남은 수량", "L2에 5개"], ["기다리는 양", "인출 중 5개"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc13-s3",
  tag: "가상 전송",
  question: "B의 10개는 어디로 갈까?",
  scenes: [
    {
      label: "B 10개",
      title: "먼저 10개를 받는다",
      subtitle: "수수료는 ETH로 따로 낸다고 가정한다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "받은 뒤 잔액은 **10개**다.",
      narration: "A 100개에서 10개 전송 뒤 A 90개와 B 10개가 남는다.",
      mentions: ["A 100개", "10개 전송", "A 90개", "B 10개"],
    },
    {
      label: "남은 수량",
      title: "그중 5개만 인출한다",
      subtitle: "수수료는 ETH로 따로 낸다고 가정한다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "지금 쓸 수 있는 수량은 **5개**다.",
      narration: "인출 시작 뒤 남은 수량은 L2에 5개다.",
      mentions: ["인출 시작", "남은 수량", "L2에 5개"],
    },
    {
      label: "기다리는 양",
      title: "처리 중인 칸을 채운다",
      subtitle: "수수료는 ETH로 따로 낸다고 가정한다.",
      diagram: trace(cells3),
      takeaway: "인출 중인 **5개**도 따로 적는다.",
      narration: "기다리는 양은 인출 중 5개로 적고 수령 기록은 비워 둔다.",
      mentions: ["기다리는 양", "인출 중 5개"],
    },
  ],
};

const cells4 = [["거래 묶음", "인출 전"], ["A 90개", "B 10개"], ["B의 요청", "5개 인출"], ["L2 잔액", "B 5개"], ["처리 중", "5개 대기"], ["지급 성공", "대기 0개"], ["L1 수령", "B 5개"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc13-s4",
  tag: "잔액 검산",
  question: "5개는 어디에 적을까?",
  scenes: [
    {
      label: "L2 잔액",
      title: "L2 잔액부터 확인한다",
      subtitle: "한 단계에서 네 칸의 합은 늘 100개다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "B에게 당장 남은 수량은 **5개**다.",
      narration: "B의 요청 뒤 L2 잔액은 B 5개가 된다.",
      mentions: ["B의 요청", "L2 잔액", "B 5개"],
    },
    {
      label: "지급 성공",
      title: "처리 중인 칸을 비운다",
      subtitle: "한 단계에서 네 칸의 합은 늘 100개다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "지급 뒤에는 **대기 0개**다.",
      narration: "처리 중에는 5개 대기 상태다. 지급 성공 뒤에는 대기 0개로 바꾼다.",
      mentions: ["처리 중", "5개 대기", "지급 성공", "대기 0개"],
    },
    {
      label: "L1 수령",
      title: "L1 수령을 한 번만 적는다",
      subtitle: "한 단계에서 네 칸의 합은 늘 100개다.",
      diagram: trace(cells4),
      takeaway: "수령과 대기를 **중복 계산하지 않는다**.",
      narration: "L1 수령과 L2 잔액을 합쳐 B에게는 10개가 있다.",
      mentions: ["L2 잔액", "L1 수령"],
    },
  ],
};

const cells6 = [["거래 묶음", "시퀀서"], ["빠른 응답", "실행 영수증"], ["거래 묶음", "게시 자료"], ["수신함", "L1에 게시"], ["최종 확정", "블록 기준"], ["인출 메시지", "이의 기간"], ["발신함", "조건 뒤 실행"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc13-s6",
  tag: "기록 이름",
  question: "어떤 기록을 읽을까?",
  scenes: [
    {
      label: "수신함",
      title: "수신함에 게시한다",
      subtitle: "같은 거래의 확인 횟수로 더할 수 없는 기록이다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "묶음 안에 **실행한 거래**가 들어간다.",
      narration: "시퀀서의 빠른 응답 뒤에는 거래 묶음을 수신함에 게시한다.",
      mentions: ["거래 묶음", "시퀀서", "빠른 응답", "거래 묶음"],
    },
    {
      label: "인출 메시지",
      title: "메시지의 조건을 살핀다",
      subtitle: "같은 거래의 확인 횟수로 더할 수 없는 기록이다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "블록 확정과 **이의 기간**을 구분한다.",
      narration: "최종 확정이 끝났어도 인출 메시지에는 별도 이의 기간이 있다.",
      mentions: ["최종 확정", "인출 메시지", "이의 기간"],
    },
    {
      label: "발신함",
      title: "조건을 충족한 메시지를 실행한다",
      subtitle: "같은 거래의 확인 횟수로 더할 수 없는 기록이다.",
      diagram: trace(cells6),
      takeaway: "**발신함**에 전달한 뒤 지급을 확인한다.",
      narration: "이의 기간과 다른 조건을 충족한 인출 메시지를 발신함에서 실행한다.",
      mentions: ["인출 메시지", "이의 기간", "발신함"],
    },
  ],
};
