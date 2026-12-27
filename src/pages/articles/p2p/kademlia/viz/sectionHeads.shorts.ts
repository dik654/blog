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

export const LD4_WAIT: ShortExplainerSpec = {
  id: "pn-ldwait",
  tag: "대기 명단",
  question: "N190은 언제 들어갈까?",
  scenes: [
    {
      label: "정원",
      title: "LD4에 세 자리가 다 찼다",
      subtitle: "k=3인 예시",
      diagram: trace(
        ["LD4", "세 자리"], ["P1", "185"],
        ["N188", "등록"], ["N189", "등록"]),
      takeaway: "**P1**, N188, N189가 세 자리를 쓴다",
      narration: "LD4에서 P1의 ID는 185다. N188과 N189까지 넣으면 빈자리가 없다.",
      mentions: ["LD4", "P1", "N189"],
    },
    {
      label: "후보",
      title: "N190도 LD4에 속한다",
      subtitle: "중복 ID와 주소 정책 확인",
      diagram: trace(
        ["LD4", "세 자리"], ["P1", "185"],
        ["N188", "등록"], ["N189", "등록"],
        ["N190", "조건 통과"], ["대기 명단", "후보 1개"]),
      takeaway: "기존 연락처를 두고 **N190**은 대기한다",
      narration: "N190의 ID가 겹치지 않고 주소와 포트가 유효하며 IP 제한도 지켰다. LD4가 가득 차서 대기 명단에만 올린다.",
      mentions: ["N190", "대기 명단"],
    },
    {
      label: "교체",
      title: "P1의 응답을 다시 확인한다",
      subtitle: "확인 실패를 가정한 예시",
      diagram: trace(
        ["LD4", "세 자리"], ["P1", "확인 실패"],
        ["N188", "유지"], ["N189", "유지"],
        ["N190", "유일한 후보"], ["대기 명단", "후보 0개"],
        ["교체 후", "N190 등록"]),
      takeaway: "P1을 지운 자리에 **N190**을 넣는다",
      narration: "P1의 응답을 다시 확인해 실패했다. 대기 명단에 있던 유일한 후보 N190이 올라가고 N188과 N189는 그대로 남는다.",
      mentions: ["P1", "N190", "N188", "N189"],
    },
  ],
};

export const LD4_CHECK: ShortExplainerSpec = {
  id: "pn-ldstate",
  tag: "경로표 점검",
  question: "주소가 아직 유효할까?",
  scenes: [
    {
      label: "조회",
      title: "표가 가득 차도 응답을 따로 본다",
      subtitle: "같은 버전의 같은 시점",
      diagram: trace(
        ["경로표", "등록 수"], ["거리 구간", "응답 비율"],
        ["시간 초과", "이유 기록"]),
      takeaway: "**등록 수**와 응답 비율은 따로 잰다",
      narration: "경로표에서 거리 구간마다 응답 비율을 확인한다. 시간 초과가 발생했다면 그 이유도 기록한다.",
      mentions: ["경로표", "응답 비율"],
    },
    {
      label: "원인",
      title: "어디서 실패했을까?",
      subtitle: "재시도 횟수 제한",
      diagram: trace(
        ["경로표", "기록 비교"], ["거리 구간", "실패 분포"],
        ["주소 변경", "이전 주소"], ["일련번호", "이전 기록"],
        ["반복 실패", "FIND_NODE"]),
      takeaway: "**주소 변경**과 반복 실패를 구분한다",
      narration: "주소 변경과 일련번호 변경을 따로 기록한다. 같은 요청의 반복 실패가 계속되면 재시도 횟수를 제한한다.",
      mentions: ["주소 변경", "일련번호", "반복 실패"],
    },
    {
      label: "결과",
      title: "대역과 탐색 결과를 함께 확인한다",
      subtitle: "같은 자료로 나란히 비교",
      diagram: trace(
        ["경로표", "등록 수"], ["거리 구간", "실패 분포"],
        ["대역 수", "쏠림 확인"], ["초기 연락처", "출처 확인"],
        ["대기 후보", "승격률"], ["탐색 결과", "수렴률"]),
      takeaway: "**승격률**과 탐색 수렴률을 함께 본다",
      narration: "대역 수를 확인한다. 한 대역에 몰리거나 가까운 거리 구간에서 계속 실패하면 초기 연락처의 출처와 대역을 고르는 기준을 살핀다.",
      mentions: ["대역 수", "초기 연락처", "거리 구간"],
    },
  ],
};
