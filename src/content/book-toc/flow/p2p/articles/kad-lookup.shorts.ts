// 장면 1 overview, 장면 2 algorithm, 장면 3 geth-lookup, 장면 4 refresh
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
    zoom: { path: ["1권 발견과 연결", "거리와 신뢰", "후보 갱신"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-lookup",
  tag: "후보 갱신",
  question: "다음은 누구에게 물을까?",
  scenes: [
    {
      label: "시작",
      title: "목표 0까지의 거리로 세 곳을 고른다",
      subtitle: "동시 요청 상한 α=3",
      diagram: trace(
        ["파일 한 조각", "연락처 찾기"], ["목표 0", "XOR 거리"],
        ["A", "거리 40"], ["B", "거리 52"],
        ["C", "거리 77"], ["요청 3개", "동시에 시작"]),
      takeaway: "먼저 **A·B·C** 세 곳에 동시에 묻는다",
      narration: "목표 0을 기준으로 A는 거리 40, B는 거리 52, C는 거리 77이다. 요청 3개가 진행 중이다.",
      mentions: ["목표 0", "거리 40", "요청 3개"],
    },
    {
      label: "추가",
      title: "A가 알려 준 곳 중 누가 새로울까?",
      subtitle: "가까운 네 곳을 남기는 예시",
      diagram: trace(
        ["파일 한 조각", "답 합치기"], ["첫 목록", "40·52·77"],
        ["A의 답", "11·65·52"], ["B 중복", "52 한 번만"],
        ["C 제외", "77도 응답 대기"], ["새 목록", "11·40·52·65"]),
      takeaway: "**B**는 한 번만 세고 11·40·52·65를 남긴다",
      narration: "A의 답에는 B가 또 들어 있다. B 중복을 빼고 가까운 네 곳을 남긴다. C가 빠져도 77에 보낸 요청은 계속된다.",
      mentions: ["A의 답", "B 중복", "11·40·52·65"],
    },
    {
      label: "응답",
      title: "명단에서 빠진 C의 답도 받는다",
      subtitle: "B의 응답 기한은 A가 답한 뒤",
      diagram: trace(
        ["파일 한 조각", "응답 확인"], ["B 기한 만료", "52 유지"],
        ["C의 답", "F = 18"], ["D의 답", "G = 3"],
        ["최종 후보", "3·11·18·40"], ["탐색 종료", "진행·미조회 0"]),
      takeaway: "**C의 답**과 D의 답을 합치면 3·11·18·40이 남는다",
      narration: "B 기한 만료 직후에는 52가 남는다. C의 답과 D의 답에서 더 가까운 곳을 찾으면 52가 밀려난다. 남은 요청과 미조회 후보가 없을 때 끝낸다.",
      mentions: ["C의 답", "D의 답", "3·11·18·40"],
    },
    {
      label: "갱신",
      title: "다음 탐색은 어디서 시작할까?",
      subtitle: "Geth v1.17.8",
      diagram: trace(
        ["파일 한 조각", "경로표 갱신"], ["최근 5일", "최대 30개"],
        ["시작 노드", "설정에서 추가"], ["첫 연락처", "응답 검증"],
        ["내 ID", "한 번 탐색"], ["무작위 목표", "세 번 탐색"]),
      takeaway: "첫 연락처를 모아 **내 ID**를 찾고 세 번 더 찾는다",
      narration: "최근 5일 이내의 연락처와 시작 노드를 모은다. 첫 연락처가 있다면 내 ID를 먼저 찾고 무작위 목표를 세 번 더 찾는다.",
      mentions: ["최근 5일", "시작 노드", "무작위 목표"],
    },
  ],
};
