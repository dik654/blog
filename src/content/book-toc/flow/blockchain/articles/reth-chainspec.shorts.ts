// 장면 1 overview, 장면 2 rules, 장면 3 hardfork, 장면 4 genesis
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "1장 실행 준비"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc34-main", tag: "최초 상태", question: "777번 체인의 첫 상태가 다르다면?",
  scenes: [
    {
      label: "첫 상태", title: "다른 입력은 잔액 101이다", subtitle: "같은 777번에 두 잔액이 있다면?",
      diagram: { ...draw([["체인 설정", "번호 777"], ["첫 입력", "앨리스 100"], ["다른 입력", "앨리스 101"], ["첫 블록", "서로 다른 값"]]), zoom },
      takeaway: "첫 블록부터 달라진다",
      narration: "체인 번호 777의 첫 입력에서 앨리스의 잔액은 100이다. 다른 설정에는 101이 적혀 있다. 이 예에서는 두 계정의 값이 달라서 첫 블록에 적는 상태 요약값도 달라진다.",
      mentions: ["번호 777", "첫 입력", "첫 블록"],
    },
    {
      label: "판정", title: "실행과 검증에 새 규칙을 쓴다", subtitle: "어느 규칙을 쓸지 어떻게 맞출까?",
      diagram: { ...draw([["체인 설정", "변경 시각"], ["후보 시각", "1,000"], ["실행과 검증", "새 규칙"], ["블록 제작", "새 필드"]]), zoom },
      takeaway: "블록 제작에도 새 규칙을 쓴다",
      narration: "새 규칙을 적용할 시각과 후보 시각이 모두 1,000이라고 하자. 후보를 검사할 때와 블록 제작에 적용할 규칙이 같아야 한다. 이웃을 확인할 때도 같은 일정을 쓴다.",
      mentions: ["후보 시각", "1,000", "새 규칙", "블록 제작"],
    },
    {
      label: "시각", title: "경계부터 새 규칙이다", subtitle: "999에서 한 단위 지나면?",
      diagram: { ...draw([["체인 설정", "기준 1,000"], ["직전", "999"], ["경계", "1,000"], ["다음", "1,001"]]), zoom },
      takeaway: "다음 시각에도 새 규칙이다",
      narration: "변경 직전인 999에는 아직 이전 규칙을 쓴다. 1,000에서 새 규칙을 고른다. 다음 시각인 1,001에서도 같은 규칙을 고른다.",
      mentions: ["직전", "999", "1,000", "다음", "1,001"],
    },
    {
      label: "생성", title: "상태 루트는 R₁₀₀이다", subtitle: "처음의 잔액을 어떻게 기록할까?",
      diagram: { ...draw([["체인 설정", "앨리스 100"], ["상태 트리", "초기 계정"], ["상태 루트", "R₁₀₀"], ["헤더 해시", "G₁₀₀"]]), zoom },
      takeaway: "헤더 해시는 G₁₀₀이다",
      narration: "잔액이 100인 앨리스의 계정을 다른 초기 계정과 함께 상태 트리에 넣는다. 계정 전체의 요약값 R₁₀₀을 담은 머리글에서 헤더 해시 G₁₀₀을 구한다. 이것이 체인 맨 앞의 블록을 식별한다.",
      mentions: ["상태 트리", "초기 계정", "R₁₀₀", "헤더 해시", "G₁₀₀"],
    },
  ],
};
