// 장면 1 overview, 장면 2 orderbook-architecture, 장면 3 matching-engine, 장면 4 cosmos-integration, 장면 5 indexer, 장면 6 evidence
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
    zoom: { path: ["7권 거래 결과", "1부 교환 정산", "1장 주문 처리"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc153",
  tag: "주문 후보",
  question: "5계약은 언제 확정될까?",
  scenes: [
    {
      label: "접수",
      title: "두 주문이 한 노드에 도착한다",
      subtitle: "앨리스와 밥의 주문 예시",
      diagram: trace([["보낸 주문", "전파한 주문"], ["앨리스", "매수 10"], ["밥", "매도 6"], ["메모리", "두 주문 접수"], ["체결 기록", "아직 없음"]]),
      takeaway: "**접수**만으로 잔액은 바뀌지 않는다",
      narration: "앨리스가 10계약을 사고 밥이 6계약을 팔겠다고 한다. 한 노드가 두 주문을 받아도 아직 체결 기록은 없다.",
      mentions: ["앨리스", "체결 기록"],
    },
    {
      label: "보관",
      title: "주문이 어디에 남는지 살핀다",
      subtitle: "두 주문 유형의 만료 기준",
      diagram: trace([["보낸 주문", "주문 종류"], ["구분값", "0과 64"], ["단기 0", "메모리"], ["만료 기준", "블록 높이"], ["장기 64", "KV 저장소"], ["만료 기준", "블록 시각"]]),
      takeaway: "단기 주문은 **블록 높이**로 만료를 판단한다",
      narration: "단기 주문은 메모리에 두고 블록 높이로 만료를 판단한다. 장기 주문은 KV 저장소에 보존하고 블록 시각으로 만료를 판단한다.",
      mentions: ["메모리", "블록 높이", "KV 저장소", "블록 시각"],
    },
    {
      label: "잔량",
      title: "가격이 맞으면 남은 수량을 비교한다",
      subtitle: "먼저 체결한 수량을 뺀 예시",
      diagram: trace([["보낸 주문", "두 주문"], ["가격", "101 ≥ 100"], ["앨리스", "10 − 2"], ["매수 잔량", "8계약"], ["밥", "6 − 1"], ["매도 잔량", "5계약"], ["작은 쪽", "최대 5계약"]]),
      takeaway: "**5계약**은 위험 검사 전의 상한이다",
      narration: "앨리스는 8계약, 밥은 5계약이 남았다. 가격도 맞아서 두 잔량 중 작은 5계약까지 체결 후보가 된다.",
      mentions: ["가격", "앨리스", "8계약", "5계약"],
    },
    {
      label: "확정",
      title: "제안을 통과한 뒤에도 검사가 남는다",
      subtitle: "5계약이 모두 체결되는 가정",
      diagram: trace([["보낸 주문", "후보 5계약"], ["제안 검사", "ACCEPT"], ["실행", "담보 확인"], ["블록 저장", "체결 5계약"], ["앨리스 누적", "7계약"], ["밥 누적", "6계약"]]),
      takeaway: "실행과 **블록 저장**이 끝나야 체결이 확정된다",
      narration: "ACCEPT 뒤에도 남은 양과 담보를 검사한다. 실행과 블록 저장까지 성공하면 누적 체결량은 앨리스 7계약, 밥 6계약이다.",
      mentions: ["ACCEPT", "실행", "블록 저장", "7계약"],
    },
    {
      label: "조회",
      title: "같은 블록을 두 번 받았다",
      subtitle: "인덱서의 도착 순서 가정",
      diagram: trace([["보낸 주문", "체결 기록"], ["도착 순서", "42·41·41"], ["저장 키", "41 중복"], ["순서 복원", "41 → 42"], ["조회 화면", "한 번 반영"]]),
      takeaway: "중복된 **41**의 체결은 한 번만 반영한다",
      narration: "도착 순서만 보면 41의 체결을 두 번 더할 수 있다. 저장 키로 중복을 빼고 블록의 원래 순서대로 조회 화면을 만든다.",
      mentions: ["도착 순서", "저장 키", "조회 화면"],
    },
    {
      label: "근거",
      title: "코드에서 확인한 범위를 구분한다",
      subtitle: "원문이 기록한 테스트 결과",
      diagram: trace([["보낸 주문", "체결 기록"], ["고정 판본", "v9.7.1"], ["분류 검사", "0부터 512"], ["제안 검사", "형식과 순서"], ["두 패키지", "테스트 통과"], ["실행 기록", "188.26초"], ["실제 정산", "측정 안 함"]]),
      takeaway: "두 패키지의 **테스트 통과**로 거래 성능을 알 수 없다",
      narration: "v9.7.1의 분류 검사에는 0부터 512까지 들어간다. 두 패키지의 테스트 결과로 실제 정산 성능까지 확인할 수는 없다.",
      mentions: ["v9.7.1", "분류 검사", "0부터 512", "두 패키지"],
    },
  ],
};
