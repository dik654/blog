// 장면 1 overview, 장면 2 sybil, 장면 3 eclipse, 장면 4 geth-defense, 장면 5 limits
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
    zoom: { path: ["1권 발견과 연결", "거리와 신뢰", "신뢰 점검"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-trust",
  tag: "신뢰 점검",
  question: "누구에게 다시 물을까?",
  scenes: [
    {
      label: "거리",
      title: "가깝다는 말로 무엇을 알 수 있을까?",
      subtitle: "앨리스의 탐색",
      diagram: trace(
        ["파일 한 조각", "연락처 확인"], ["목표 T", "거리 계산"],
        ["후보 ID", "가까운 순"], ["운영자", "별도 확인"]),
      takeaway: "**후보 ID**의 거리는 운영자를 알려 주지 않는다",
      narration: "목표 T에 가까운 순서로 후보 ID를 정렬한다. 운영자가 누구인지도 확인해야 한다.",
      mentions: ["목표 T", "후보 ID", "운영자"],
    },
    {
      label: "독립성",
      title: "다른 키라면 서로 독립적일까?",
      subtitle: "공개 키 40개인 예시",
      diagram: trace(
        ["파일 한 조각", "답 비교"], ["공개 키", "40개"],
        ["서로 다른 ID", "40개"], ["운영자 수", "아직 모름"]),
      takeaway: "**공개 키** 40개만으로 운영자 수를 셀 수 없다",
      narration: "서로 다른 ID 40개를 보아도 운영자 수는 따로 확인해야 한다. 공개 키의 개수와 참여자 수를 구분한다.",
      mentions: ["서로 다른 ID", "운영자 수"],
    },
    {
      label: "범위",
      title: "한 번의 확인으로 충분할까?",
      subtitle: "세 범위의 증거",
      diagram: trace(
        ["파일 한 조각", "출처 비교"], ["목표 T", "한 번의 탐색"],
        ["경로표", "다른 구간도"], ["실제 연결", "수신과 발신"]),
      takeaway: "한 번의 탐색과 **실제 연결**은 따로 확인한다",
      narration: "목표 T를 찾을 때 보인 결과를 경로표 전체로 확대할 수 없다. 실제 연결은 수신과 발신 양쪽을 본다.",
      mentions: ["경로표", "실제 연결"],
    },
    {
      label: "재확인",
      title: "응답이 한 번 없으면 지울까?",
      subtitle: "Geth v1.17.10",
      diagram: trace(
        ["파일 한 조각", "응답 확인"], ["누적 값 6", "한 번 실패"],
        ["6 ÷ 3", "몫 2"], ["연락처 유지", "재확인"]),
      takeaway: "**몫 2**가 0보다 크므로 연락처를 남긴다",
      narration: "누적 값 6에서 한 번 실패하면 6 ÷ 3의 몫 2가 남는다. 이 경우 연락처 유지 후 다시 확인한다.",
      mentions: ["누적 값 6", "몫 2"],
    },
    {
      label: "접속",
      title: "같은 주소를 쓰는 사용자도 살핀다",
      subtitle: "설정 변경 전후",
      diagram: trace(
        ["파일 한 조각", "연결 확인"], ["같은 NAT", "정상 노드 20개"],
        ["거절 기록", "이유별로"], ["탐색 결과", "정상 후보 수"]),
      takeaway: "**같은 NAT**를 쓰는 정상 노드 20개의 결과도 비교한다",
      narration: "같은 NAT를 쓰는 정상 노드 20개를 놓고 거절 기록과 탐색 결과를 비교한다.",
      mentions: ["같은 NAT", "거절 기록", "탐색 결과"],
    },
  ],
};
