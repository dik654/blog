// 장면 1 overview, 장면 2 publish-heartbeat, 장면 3 peer-scoring, 장면 4 release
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
    zoom: { path: ["2권 요청과 수신", "공지와 요청", "공지 확인"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-lgossip",
  tag: "공지 확인",
  question: "보고서 공지는 어떻게 전달될까?",
  scenes: [
    {
      label: "소식",
      title: "보고서의 이름을 먼저 알린다",
      subtitle: "payroll-report-v1을 알리는 예",
      diagram: trace(
        ["파일 한 조각", "준비 알림"], ["앨리스", "CID와 버전"],
        ["서명", "시각 포함"], ["밥", "공지 확인"],
        ["별도 요청", "블록 수신"], ["CID 대조", "내용 확인"]),
      takeaway: "**별도 요청**으로 실제 블록을 받는다",
      narration: "앨리스가 보낸 공지를 밥이 확인한다. 별도 요청으로 블록을 받은 뒤 CID 대조로 내용까지 확인한다.",
      mentions: ["앨리스", "밥", "별도 요청", "CID 대조"],
    },
    {
      label: "대기",
      title: "첫 발행과 점검에서 누가 받을까?",
      subtitle: "조건을 통과한 38명을 가정한다",
      diagram: trace(
        ["파일 한 조각", "공지 전송"], ["첫 발행", "38명 후보"],
        ["메시 안", "6명"], ["메시 밖", "32명"],
        ["점검", "25% 선택"], ["IHAVE", "8명에게 ID"]),
      takeaway: "첫 발행 후 **점검**에서는 일부에게 ID만 알린다",
      narration: "첫 발행 때는 38명이 후보다. 점검 때 메시 밖 32명 중 25%인 8명에게 IHAVE로 공지 ID를 알린다.",
      mentions: ["첫 발행", "점검", "메시 밖", "IHAVE"],
    },
    {
      label: "점수",
      title: "밥의 점수는 몇 점일까?",
      subtitle: "계산용 수치다",
      diagram: trace(
        ["파일 한 조각", "전달 판단"], ["주제 점수", "12"],
        ["상한", "10"], ["앱", "더하기 2"],
        ["IP", "빼기 3"], ["행동과 지연", "각 1 감점"],
        ["합계", "7점"]),
      takeaway: "같은 **7점**도 발행 기준이 0과 10이면 결과가 다르다",
      narration: "주제 점수 12를 상한 10까지 반영한다. 앱 점수 2를 더하고 IP와 행동과 지연으로 5점을 빼면 합계는 7점이다.",
      mentions: ["주제 점수", "상한", "앱", "IP", "합계"],
    },
    {
      label: "검증",
      title: "공지를 통과시키기 전에 무엇을 볼까?",
      subtitle: "수동 검증을 켜고 승인한 예",
      diagram: trace(
        ["파일 한 조각", "수신 준비"], ["Strict", "발신자 서명"],
        ["캐시", "판단 대기"], ["앱", "권한과 시각"],
        ["Accept", "공지 전달"], ["블록", "내용 대조"]),
      takeaway: "**Accept** 뒤에도 받은 블록은 따로 확인한다",
      narration: "Strict 검사를 통과해도 캐시에서 앱의 판단을 기다린다. Accept로 전달을 허용한 뒤 실제 블록을 받으면 내용을 다시 확인한다.",
      mentions: ["Strict", "캐시", "앱", "Accept", "블록"],
    },
  ],
};
