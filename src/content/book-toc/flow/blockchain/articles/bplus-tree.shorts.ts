// 장면 1 overview, 장면 2 page-layout, 장면 3 search-range, 장면 4 updates, 장면 5 failure, 장면 6 evidence, 장면 7 review
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "2장 저장 구조"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc38-main", tag: "쪽 나누기", question: "네 칸이 찼는데 25를 넣으면?",
  scenes: [
    {
      label: "입력", title: "정렬 뒤 한 칸이 모자란다", subtitle: "25가 들어갈 자리는 어디일까?",
      diagram: { ...draw([["추가할 항목", "25"], ["기존 잎", "10·20·30·40"], ["정렬 뒤", "항목 5개"], ["두 잎", "2개와 3개"]]), zoom },
      takeaway: "두 잎으로 나눈다",
      narration: "기존 잎에 10과 20, 30과 40이 들어 있다. 25는 20과 30 사이다. 왼쪽에 10과 20을 놓고 오른쪽에 25와 30, 40을 놓는다. 두 잎을 가리킬 연결이 필요하다.",
      mentions: ["25", "기존 잎", "두 잎"],
    },
    {
      label: "높이", title: "최대 개수는 166개다", subtitle: "한 페이지에 몇 갈래가 생길까?",
      diagram: { ...draw([["한 쪽", "4,096B"], ["남는 공간", "4,000B"], ["최대 개수", "166개"], ["선택한 수", "160개"]]), zoom },
      takeaway: "선택한 수는 160개다",
      narration: "4,096바이트에서 관리용 96바이트를 빼면 남는 공간은 4,000바이트다. 한 갈래에 24바이트를 쓴다고 하자. 여유를 둬 선택한 수는 160개다. 100만 항목을 200개씩 담은 잎 5,000장을 부모 32장이 가리키고 그 위에 뿌리 한 장을 둔다.",
      mentions: ["남는 공간", "선택한 수", "160개"],
    },
    {
      label: "조회", title: "첫 잎에서 35와 39를 읽는다", subtitle: "35와 62 사이를 다 읽으려면?",
      diagram: { ...draw([["찾을 값", "35"], ["경곗값", "20과 40"], ["첫 잎", "21·35·39"], ["오른쪽 잎", "41·52·62"]]), zoom },
      takeaway: "오른쪽 잎에서 62까지 읽는다",
      narration: "두 경곗값 20과 40 사이에 35가 있다. 뿌리에서 가운데 자식으로 내려간다. 35와 39를 읽은 뒤에는 오른쪽 잎으로 옮겨 41과 52, 62를 읽는다. 70은 범위를 벗어나므로 멈춘다.",
      mentions: ["35", "경곗값", "20과 40", "오른쪽 잎"],
    },
    {
      label: "분할", title: "분할이 위로 전파된다", subtitle: "어느 순간에 한 층 더 높아질까?",
      diagram: { ...draw([["시작점", "잎 한 장"], ["부모 연결", "3개→4개"], ["위로 전파", "부모 분할"], ["뿌리 분할", "3장→4장"]]), zoom },
      takeaway: "뿌리 분할로 한 층 더 생긴다",
      narration: "잎 한 장을 둘로 나누면 부모 연결이 하나 늘어난다. 세 곳까지 가리킬 수 있는데 네 곳이 됐다고 하자. 뿌리 분할 뒤 새 뿌리가 생기면 잎까지 세 장이던 경로가 모두 네 장으로 늘어난다.",
      mentions: ["잎 한 장", "부모 연결", "뿌리 분할"],
    },
    {
      label: "누락", title: "빠진 연결이 길을 막는다", subtitle: "25가 있는데 왜 못 찾을까?",
      diagram: { ...draw([["저장 위치", "새 잎"], ["저장 상태", "25·30·40"], ["빠진 연결", "부모→새 잎"], ["조회 실패", "25 못 찾음"]]), zoom },
      takeaway: "25를 읽지 못하면 조회 실패다",
      narration: "새 잎의 저장 상태를 보면 25와 30, 40이 있다. 뿌리에서 시작하면 새 잎을 찾지 못한다. 조회 실패를 막으려면 부모에 경계 25와 새 잎의 위치를 함께 반영한다.",
      mentions: ["새 잎", "저장 상태", "조회 실패"],
    },
    {
      label: "구현", title: "실제 구현은 따로 확인한다", subtitle: "조금 빈 페이지도 합칠까?",
      diagram: { ...draw([["살필 동작", "삭제 처리"], ["일반 모형", "최소 2개"], ["실제 구현", "18.6판"], ["삭제 대상", "빈 잎"]]), zoom },
      takeaway: "삭제 대상은 빈 잎에서 찾는다",
      narration: "일반 모형에서 최소 두 개라는 조건을 두었다. 하나만 남으면 이웃에서 빌리거나 합친다. 이 판본에서 VACUUM이 삭제 대상으로 삼으려면 잎이 비어 있어야 한다. 맨 오른쪽 페이지는 지우지 않는다.",
      mentions: ["일반 모형", "삭제 대상", "빈 잎"],
    },
    {
      label: "복습", title: "조회 키는 35다", subtitle: "160과 35, 25는 무슨 뜻일까?",
      diagram: { ...draw([["복습", "연결 확인"], ["160갈래", "부모 한 장"], ["조회 키", "35"], ["삽입 키", "25"]]), zoom },
      takeaway: "삽입 키 25가 새 경계가 된다",
      narration: "한 장에 160갈래를 담는다고 보면 부모 32장으로 잎 5,000장을 가리킬 수 있다. 다른 예에서 삽입 키 25는 나뉜 새 잎의 첫 값이다. 부모에도 그 경계와 연결을 함께 적는다.",
      mentions: ["160갈래", "삽입 키", "25"],
    },
  ],
};
