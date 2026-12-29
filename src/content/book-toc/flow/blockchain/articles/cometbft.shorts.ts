// 장면 1 overview, 장면 2 owners, 장면 3 lifecycle, 장면 4 failure, 장면 5 source
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 장면이 바뀌면 칸을 한두 개 더한다.
function trace(cells: readonly Cell[], added: number): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i >= cells.length - added ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["5권 앱과 합의", "1부 블록 전달", "1장 역할 구분"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: nodes.slice(-added).map((node) => node.id),
    pulses: edges.slice(-added).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-a-comet",
  tag: "거래의 순서",
  question: "받은 거래는 언제 정해질까?",
  scenes: [
    {
      label: "질문",
      title: "받은 거래가 순서를 얻기까지",
      subtitle: "높이 40에 도착한 거래 하나",
      diagram: trace([["거래 목록", "Alice→Bob 10"], ["합의 엔진", "정한 순서"], ["앱", "상태 계산"]], 2),
      takeaway: "**합의 엔진**이 거래의 순서를 정한다",
      narration: "거래 목록에 Alice→Bob 10이 도착한다. 합의 엔진은 잔액 규칙을 모른 채 정한 순서를 앱에 넘긴다. 상태 계산은 앱의 일이다.",
      mentions: ["거래 목록", "Alice→Bob 10", "합의 엔진", "정한 순서"],
    },
    {
      label: "맡는 곳",
      title: "순서를 받은 뒤 누가 무엇을 쓸까?",
      subtitle: "경로는 하나, 상태를 쓰는 곳은 여럿",
      diagram: trace([["거래 목록", "Alice→Bob 10"], ["합의 엔진", "정한 순서"], ["앱", "상태 계산"], ["저장소", "기록 남김"]], 1),
      takeaway: "**앱**과 **저장소**는 맡는 일이 다르다",
      narration: "앱은 상태 계산을 맡고 저장소는 기록 남김을 맡는다. 앞 단계의 성공이 뒤 단계를 약속하지 않는다.",
      mentions: ["앱", "저장소", "상태 계산", "기록 남김"],
    },
    {
      label: "세 지점",
      title: "후보 등록과 순서 결정은 다르다",
      subtitle: "코드에서 갈라지는 지점",
      diagram: trace([["거래 목록", "Alice→Bob 10"], ["합의 엔진", "정한 순서"], ["앱", "상태 계산"], ["저장소", "기록 남김"], ["CheckTx", "후보 등록"], ["precommit", "순서 결정"]], 2),
      takeaway: "**CheckTx** 통과는 순서 결정이 아니다",
      narration: "CheckTx는 이 노드의 후보 등록을 뜻한다. 순서 결정은 precommit이 3분의 2를 넘어야 한다.",
      mentions: ["CheckTx", "후보 등록", "precommit", "순서 결정"],
    },
    {
      label: "재시작",
      title: "중간에 멈추면 어디서 다시 할까?",
      subtitle: "남아 있는 기록이 출발점",
      diagram: trace([["거래 목록", "Alice→Bob 10"], ["합의 엔진", "정한 순서"], ["앱", "상태 계산"], ["저장소", "기록 남김"], ["CheckTx", "후보 등록"], ["precommit", "순서 결정"], ["멈춘 노드", "기록 대조"]], 1),
      takeaway: "**멈춘 노드**는 남은 기록을 견준다",
      narration: "멈춘 노드는 다시 켤 때 기록 대조를 한다. 빠진 단계를 찾아 이어서 한다.",
      mentions: ["멈춘 노드", "기록 대조"],
    },
    {
      label: "읽은 판",
      title: "이 순서는 어느 코드에서 읽었나?",
      subtitle: "한 시점에 고정한 근거",
      diagram: trace([["거래 목록", "Alice→Bob 10"], ["합의 엔진", "정한 순서"], ["앱", "상태 계산"], ["저장소", "기록 남김"], ["CheckTx", "후보 등록"], ["precommit", "순서 결정"], ["멈춘 노드", "기록 대조"], ["v0.40.0", "읽은 판"]], 1),
      takeaway: "**v0.40.0** 한 판을 기준으로 읽는다",
      narration: "읽은 판이 다르면 메서드 이름과 저장 순서가 섞인다. 그래서 v0.40.0에 고정한다.",
      mentions: ["v0.40.0", "읽은 판"],
    },
  ],
};
