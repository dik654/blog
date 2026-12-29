// 장면 1 overview, 장면 2 prefix-set, 장면 3 state-root, 장면 4 parallel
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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "4장 상태 읽기"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc46-main", tag: "상태 요약", question: "잔액이 1 늘면 어디까지 다시 계산할까?",
  scenes: [
    {
      label: "잔액", title: "계정의 잎에 새 잔액이 들어간다", subtitle: "10이 11이 되면 어디가 바뀔까?",
      diagram: { ...draw([["바뀐 계정", "A의 잔액"], ["부모 상태", "r100"], ["계정의 잎", "10→11"], ["새 루트", "r101"]]), zoom },
      takeaway: "새 루트를 헤더와 비교한다",
      narration: "부모 상태 r100에서 A의 잔액은 10이다. 블록 101을 실행해 11이 됐다고 하자. 바뀌지 않은 이웃 경로의 값은 다시 쓴다. 새 루트 r101을 101번 블록의 헤더와 비교한다.",
      mentions: ["A의 잔액", "부모 상태", "r100", "새 루트", "r101"],
    },
    {
      label: "경로", title: "한 바이트에서 두 자리를 읽는다", subtitle: "주소가 어느 길로 이어질까?",
      diagram: { ...draw([["주소", "20바이트"], ["해시 길이", "32바이트"], ["한 바이트", "3f→3과 f"], ["경로 길이", "64자리"]]), zoom },
      takeaway: "경로 길이는 64자리다",
      narration: "주소를 해시한 키로 위치를 찾는다. 해시 길이는 32바이트다. 경로 길이는 64자리지만 공통 구간을 줄여 담을 수 있다. 노드를 꼭 64번 읽어야 하는 것은 아니다.",
      mentions: ["주소", "해시 길이", "32바이트", "경로 길이", "64자리"],
    },
    {
      label: "검증", title: "변경 경로를 따라 올라간다", subtitle: "두 값 중 어느 쪽을 쓸까?",
      diagram: { ...draw([["계정 A", "기존 값 10"], ["실행 결과", "잔액 11"], ["변경 경로", "위로 계산"], ["불일치", "블록 거절"]]), zoom },
      takeaway: "불일치하면 기록을 공개하지 않는다",
      narration: "실행 결과에서 A가 바뀌었으니 11을 쓴다. 부모 쪽의 10을 덮어쓰지는 않는다. 불일치하면 블록을 거절한다. 일치하더라도 그 사실 하나로 기준 체인이 정해지지는 않는다.",
      mentions: ["실행 결과", "불일치"],
    },
    {
      label: "병렬", title: "합칠 차례는 미리 정해 둔다", subtitle: "계산이 끝난 순서가 다르면?",
      diagram: { ...draw([["계약", "C1·C2·C3"], ["세 작업", "같은 시작점"], ["합칠 차례", "계정 키 순"], ["같은 입력", "같은 뿌리"]]), zoom },
      takeaway: "같은 입력이면 뿌리도 같다",
      narration: "같은 시점의 자료로 세 작업을 시작한다. 계약마다 저장 루트를 따로 계산한다. 같은 입력으로 순서대로 계산한 결과와 비교한다. 뿌리와 노드, 변경 내역이 모두 일치해야 속도를 비교할 수 있다.",
      mentions: ["계약", "세 작업", "같은 입력"],
    },
  ],
};
