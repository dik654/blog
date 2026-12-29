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

const cells1 = [["보유한 토큰", "보유한 토큰"], ["지갑", "지분 잔액"], ["발행 문서", "받을 권리"], ["등록부", "보유자"], ["거래 조건", "이전 허용"], ["매도 대금", "결제 토큰"], ["상환 신청", "발행자"], ["현금 회수 절차", "은행 입금"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc164-s1",
  tag: "지분",
  question: "지갑에 어떤 권리가 남을까?",
  scenes: [
    {
      label: "등록부",
      title: "계약과 등록부를 찾는다",
      subtitle: "펀드 지분을 나타내는 토큰이 출발점이다.",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**발행 문서**가 청구할 권리를 정한다.",
      narration: "지갑의 지분 잔액을 읽고 등록부에 기록한 보유자를 확인한다.",
      mentions: ["지갑", "지분 잔액", "등록부", "보유자"],
    },
    {
      label: "매도 대금",
      title: "지분을 넘기고 무엇을 받았을까?",
      subtitle: "펀드 지분을 나타내는 토큰이 출발점이다.",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "거래가 끝나면 **결제 토큰**이 들어온다.",
      narration: "이전 허용 조건을 충족하면 지분을 팔고 매도 대금을 받을 수 있다.",
      mentions: ["이전 허용", "매도 대금"],
    },
    {
      label: "현금 회수 절차",
      title: "은행에 돈이 들어왔는지 확인한다",
      subtitle: "펀드 지분을 나타내는 토큰이 출발점이다.",
      diagram: trace(cells1),
      takeaway: "**상환 신청**과 은행 지급의 처리 시점은 다를 수 있다.",
      narration: "결제 토큰을 받은 뒤 발행자에게 상환 신청을 하고 은행 입금 기록까지 확인한다.",
      mentions: ["결제 토큰", "상환 신청", "발행자", "은행 입금"],
    },
  ],
};

const cells5 = [["보유한 토큰", "A의 10개"], ["거래 시간", "주말"], ["주소 조건", "이전 허용"], ["지분 전달", "계약 처리"], ["자산 시장", "휴장"], ["환매 창구", "처리 대기"], ["평가액", "10.20"], ["현금 수령", "시각 미정"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc164-s5",
  tag: "주말",
  question: "주말에 어디까지 가능할까?",
  scenes: [
    {
      label: "지분 전달",
      title: "받는 주소가 자격을 갖췄다",
      subtitle: "주말에 A가 지분을 옮긴다고 가정한다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**지분 전달**은 계약이 허용하면 가능하다.",
      narration: "주말에도 주소 조건을 충족해 이전을 허용한 경우를 보자.",
      mentions: ["주말", "주소 조건"],
    },
    {
      label: "환매 창구",
      title: "현금으로 돌려받을 수 있을까?",
      subtitle: "주말에 A가 지분을 옮긴다고 가정한다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**환매 창구**가 쉬면 기다려야 한다.",
      narration: "자산 시장은 휴장이고 환매 창구는 처리 대기 상태다.",
      mentions: ["자산 시장", "휴장", "환매 창구", "처리 대기"],
    },
    {
      label: "현금 수령",
      title: "장부의 값에 언제 팔 수 있을까?",
      subtitle: "주말에 A가 지분을 옮긴다고 가정한다.",
      diagram: trace(cells5),
      takeaway: "**평가액**은 당장 받을 현금을 약속하지 않는다.",
      narration: "10.20에 사 줄 상대방이 있는지 확인해야 한다. 현금 수령 시각도 확정되지 않았다.",
      mentions: ["10.20", "현금 수령"],
    },
  ],
};
