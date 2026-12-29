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

const cells2 = [["보유한 토큰", "100달러"], ["이더리움", "100 USDC"], ["25 이동 완료", "75와 25"], ["40 소각", "35와 25"], ["남은 수량", "60 USDC"], ["지급 대기", "40달러"], ["은행 입금", "40달러"], ["지급 기록", "대기액 0"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc162-s2",
  tag: "상환",
  question: "40을 소각하면 끝날까?",
  scenes: [
    {
      label: "40 소각",
      title: "두 체인의 잔액을 확인한다",
      subtitle: "이동 전후 두 체인의 수량과 지급 상태를 연결한다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "처음 받은 **100 USDC** 중 25를 옮겼다.",
      narration: "25 이동 완료 뒤 잔액은 75와 25다. 이더리움에서 40을 소각하면 35와 25가 된다.",
      mentions: ["이더리움", "25 이동 완료", "75와 25", "35와 25"],
    },
    {
      label: "지급 대기",
      title: "은행 지급이 남아 있다",
      subtitle: "이동 전후 두 체인의 수량과 지급 상태를 연결한다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "남은 토큰과 **지급 대기** 금액을 나눠 기록한다.",
      narration: "남은 수량은 60 USDC다. 아직 은행에서 받지 못한 40달러도 따로 적는다.",
      mentions: ["남은 수량", "60 USDC", "40달러"],
    },
    {
      label: "지급 기록",
      title: "은행 기록으로 상환을 확인한다",
      subtitle: "이동 전후 두 체인의 수량과 지급 상태를 연결한다.",
      diagram: trace(cells2),
      takeaway: "**40달러** 입금이 확인되면 대기에서 뺀다.",
      narration: "은행 입금 뒤 지급 기록을 확인하면 대기액 0이 된다.",
      mentions: ["은행 입금", "지급 기록", "대기액 0"],
    },
  ],
};

const cells4 = [["보유한 토큰", "상환 직후"], ["이더리움 잔액", "35"], ["베이스 잔액", "25"], ["예시 합계", "60"], ["예시 준비금", "60달러"], ["전체 공시", "기준일 확인"], ["실제 유통량", "같은 시점"], ["비교 근거", "월간 인증"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc162-s4",
  tag: "공시",
  question: "60을 어느 값과 비교할까?",
  scenes: [
    {
      label: "예시 합계",
      title: "같은 사례의 수량을 더한다",
      subtitle: "한 건의 거래와 발행자 전체의 공시를 구분한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "두 체인의 **예시 합계**는 60이다.",
      narration: "이더리움 잔액 35에 베이스 잔액 25를 더한다.",
      mentions: ["이더리움 잔액", "35", "베이스 잔액", "25"],
    },
    {
      label: "전체 공시",
      title: "한 고객의 예에서 전체로 넘어간다",
      subtitle: "한 건의 거래와 발행자 전체의 공시를 구분한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**전체 공시**에는 다른 거래도 섞여 있다.",
      narration: "예시 준비금은 60달러다. 전체 공시를 읽을 때는 먼저 기준일을 확인한다.",
      mentions: ["60", "예시 준비금", "60달러", "전체 공시"],
    },
    {
      label: "비교 근거",
      title: "예시 대신 전체 수량을 맞춘다",
      subtitle: "한 건의 거래와 발행자 전체의 공시를 구분한다.",
      diagram: trace(cells4),
      takeaway: "**같은 시점**의 준비금과 유통량이 필요하다.",
      narration: "월간 인증에서 확인한 기준일에 맞춰 실제 유통량을 집계한다.",
      mentions: ["실제 유통량", "월간 인증"],
    },
  ],
};
