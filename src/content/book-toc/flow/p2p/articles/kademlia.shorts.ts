// 장면 1 overview, 장면 2 xor-distance, 장면 3 routing, 장면 4 bucket-ops, 장면 5 revalidation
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
    zoom: { path: ["1권 발견과 연결", "거리와 신뢰", "연락처 거리"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-xor",
  tag: "연락처 거리",
  question: "P1은 어디에 둘까?",
  scenes: [
    {
      label: "거리",
      title: "S와 P1은 얼마나 멀까?",
      subtitle: "8비트 ID 예시",
      diagram: trace(
        ["파일 한 조각", "보유자 찾기"], ["내 ID", "S = 180"],
        ["P1", "185"], ["XOR 결과", "00001101"],
        ["8 + 4 + 1", "1인 자리만"], ["거리 13", "ID 사이"]),
      takeaway: "다른 자리에만 1을 쓰면 **거리 13**이 나온다",
      narration: "내 ID와 P1의 ID를 같은 자리끼리 비교한다. XOR 결과 00001101에서 1이 있는 자리의 값은 8, 4, 1이다.",
      mentions: ["P1", "00001101", "거리 13"],
    },
    {
      label: "구간",
      title: "거리 13을 몇 번에 넣을까?",
      subtitle: "오른쪽 끝은 0번",
      diagram: trace(
        ["파일 한 조각", "연락처 분류"], ["P1", "거리 13"],
        ["00001101", "맨 왼쪽 1"], ["3번 자리", "8의 자리"],
        ["3 + 1", "구간 계산"], ["거리 구간 4", "8 이상 16 미만"]),
      takeaway: "**3번 자리**에 1이 있어 구간 번호는 4다",
      narration: "P1의 거리 13은 8 이상 16 미만이다. 00001101에서 맨 왼쪽 1이 있는 3번 자리에 1을 더한다.",
      mentions: ["P1", "3번 자리"],
    },
    {
      label: "정원",
      title: "4번 구간에 몇 자리가 남을까?",
      subtitle: "세 자리를 둔 예시",
      diagram: trace(
        ["파일 한 조각", "연락처 확인"], ["거리 구간 4", "최대 3개"],
        ["P1", "첫째"], ["N188", "둘째"],
        ["N189", "셋째"], ["빈자리 0개", "모두 사용"]),
      takeaway: "P1과 N188, N189로 **세 자리**가 찼다",
      narration: "거리 구간 4에서 최대 3개까지 보관하는 예다. P1, N188, N189를 모두 넣으면 빈자리 0개가 된다.",
      mentions: ["거리 구간 4", "N188", "N189"],
    },
    {
      label: "대기",
      title: "마지막에 온 N190은 언제 들어갈까?",
      subtitle: "대기 후보가 하나인 예시",
      diagram: trace(
        ["파일 한 조각", "새 연락처"], ["N190", "일단 대기"],
        ["P1", "다시 확인"], ["확인 실패", "P1 삭제"],
        ["빈자리 1개", "후보 선택"], ["N190 등록", "빈자리 0개"]),
      takeaway: "**P1**을 다시 확인해 실패한 뒤 N190이 들어간다",
      narration: "N190이 와도 일단 대기한다. P1을 다시 확인해 실패하면 자리가 하나 비고 대기 중인 N190이 들어간다.",
      mentions: ["N190", "P1"],
    },
    {
      label: "점검",
      title: "연락처가 다 차면 충분할까?",
      subtitle: "같은 버전과 시점에서 비교",
      diagram: trace(
        ["파일 한 조각", "다음 조회"], ["빈자리 0개", "등록 수"],
        ["응답 여부", "거리별 비율"], ["시간 초과", "이유 기록"],
        ["대기 후보", "승격률"], ["탐색 결과", "수렴률"]),
      takeaway: "빈자리가 없어도 **응답 여부**를 다시 본다",
      narration: "빈자리 0개는 몇 개를 등록했는지만 알려 준다. 응답 여부를 구간별로 보고 시간 초과와 승격률, 수렴률을 함께 확인한다.",
      mentions: ["빈자리 0개", "응답 여부", "시간 초과"],
    },
  ],
};
