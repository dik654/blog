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

const cells3 = [["보낸 주문", "두 주문"], ["가격", "101 ≥ 100"], ["앨리스", "10 − 2"], ["매수 잔량", "8계약"], ["밥", "6 − 1"], ["매도 잔량", "5계약"], ["작은 쪽", "최대 5계약"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc153-s3",
  tag: "잔량",
  question: "남은 주문은 몇 계약일까?",
  scenes: [
    {
      label: "매수 잔량",
      title: "가격 조건부터 확인한다",
      subtitle: "먼저 체결한 수량을 뺀 예시",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "살 사람의 한도가 **101**이다",
      narration: "두 주문을 비교하면 101에 사려는 쪽의 한도가 100에 팔려는 쪽의 한도보다 높다.",
      mentions: ["두 주문"],
    },
    {
      label: "매도 잔량",
      title: "매수 주문에서 체결량을 뺀다",
      subtitle: "먼저 체결한 수량을 뺀 예시",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "10계약 중 2계약을 빼면 **8계약**이다",
      narration: "앨리스는 10계약 중 2계약이 이미 체결돼 8계약이 남았다.",
      mentions: ["앨리스", "8계약"],
    },
    {
      label: "작은 쪽",
      title: "매도 잔량과 비교한다",
      subtitle: "먼저 체결한 수량을 뺀 예시",
      diagram: trace(cells3),
      takeaway: "더 작은 **5계약**이 후보의 상한이다",
      narration: "밥은 6계약에서 1계약을 빼면 5계약이 남는다. 두 잔량은 8계약과 5계약이다.",
      mentions: ["8계약", "5계약"],
    },
  ],
};

const cells6 = [["보낸 주문", "체결 기록"], ["고정 판본", "v9.7.1"], ["분류 검사", "0부터 512"], ["제안 검사", "형식과 순서"], ["두 패키지", "테스트 통과"], ["실행 기록", "188.26초"], ["실제 정산", "측정 안 함"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc153-s6",
  tag: "근거",
  question: "테스트로 무엇을 알까?",
  scenes: [
    {
      label: "제안 검사",
      title: "판본과 검사 항목을 본다",
      subtitle: "원문이 기록한 테스트 결과",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "대상은 **v9.7.1**이다",
      narration: "체결 기록을 설명한 구현은 v9.7.1이다. 이후 변경은 제외했다.",
      mentions: ["체결 기록", "v9.7.1"],
    },
    {
      label: "실행 기록",
      title: "테스트 기록을 본다",
      subtitle: "원문이 기록한 테스트 결과",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**두 패키지**에서 확인했다",
      narration: "분류 검사와 제안 처리를 맡은 두 패키지의 공식 테스트를 실행한 기록이다.",
      mentions: ["분류 검사", "두 패키지"],
    },
    {
      label: "실제 정산",
      title: "실측 범위를 표시한다",
      subtitle: "원문이 기록한 테스트 결과",
      diagram: trace(cells6),
      takeaway: "**실제 정산** 성능은 확인할 수 없다",
      narration: "테스트 통과로 확인한 범위는 두 패키지다. 실제 정산이나 검증자 네트워크의 성능까지 측정한 기록은 없다.",
      mentions: ["두 패키지", "테스트 통과", "실제 정산"],
    },
  ],
};
