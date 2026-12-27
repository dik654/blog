import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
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

export const KUBO_ROUTE: ShortExplainerSpec = {
  id: "pn-kubo-route",
  tag: "제공자 검색",
  question: "제공 후보가 답하지 않으면?",
  scenes: [
    {
      label: "등록",
      title: "앨리스가 블록을 알릴 준비를 한다",
      subtitle: "비동기 제공 경로를 쓰는 경우",
      diagram: trace(
        ["앨리스", "CID A"], ["대기열", "등록 성공"],
        ["원격 DHT", "반영 미확인"]),
      takeaway: "**대기열**에 넣은 시점에는 전파 여부를 모른다",
      narration: "앨리스가 알릴 키를 대기열에 넣는다. 원격 DHT에서 그 키를 벌써 찾을 수 있는지는 알 수 없다.",
      mentions: ["앨리스", "대기열", "원격 DHT"],
    },
    {
      label: "검색",
      title: "밥이 CID로 후보를 찾는다",
      subtitle: "Kubo v0.43.1 기본 설정",
      diagram: trace(
        ["밥", "저장소에 없음"], ["대기", "기본 1초"],
        ["검색 상한", "10명"], ["검색 결과", "P1과 P2"]),
      takeaway: "**대기** 시간과 검색을 마칠 시간은 다르다",
      narration: "밥은 대기 시간 1초가 지나면 제공자를 검색한다. 검색 상한은 10명이고 이번 검색 결과는 두 명이다.",
      mentions: ["밥", "대기", "검색 상한", "검색 결과"],
    },
    {
      label: "수신",
      title: "다음 후보에게 같은 CID를 요청한다",
      subtitle: "첫 제공자 기록이 오래된 경우",
      diagram: trace(
        ["P1", "시간 초과"], ["P2", "A 전송"],
        ["CID 대조", "일치"], ["블록 저장", "A"]),
      takeaway: "**CID 대조**를 통과한 A만 남긴다",
      narration: "P1에서 시간이 지나면 P2에 같은 요청을 보낸다. 응답을 받으면 CID 대조를 거쳐 블록 저장을 마친다.",
      mentions: ["P1", "P2", "CID 대조", "블록 저장"],
    },
  ],
};
