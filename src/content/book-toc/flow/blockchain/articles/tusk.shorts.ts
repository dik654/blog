// 장면 1 overview, 장면 2 wave-commit, 장면 3 causal-order, 장면 4 limits
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

// 위쪽은 두 기록을 대조하는 자리다. 세 번째 장면의 화살표는 자식에서 부모로 향한다.
function compare(left: Cell, right: Cell, result: string): ShortDiagram;
function compare(path: "parents"): ShortDiagram;
function compare(left: Cell | "parents", right?: Cell, result = "L1 → L2"): ShortDiagram {
  const path = left === "parents";
  const nodes: ShortNode[] = [
    { id: "first", label: "첫 지도자 L1", role: "1라운드 D", x: C[0], y: R[0], tone: "accent" },
    { id: "second", label: "다음 지도자 L2", role: "3라운드 C", x: C[1], y: R[0], tone: "base" },
  ];
  if (path) {
    nodes.push({ id: "parent", label: "2라운드 기록", role: "R2-B", x: 80, y: R[1], tone: "base" });
  } else if (right) {
    nodes.push(
      { id: "left", label: left[0], role: left[1], x: C[0], y: R[1], tone: "base" },
      { id: "right", label: right[0], role: right[1], x: C[1], y: R[1], tone: "base" },
    );
  }
  nodes.push({ id: "out", label: "다시 찾은 순서", role: result, x: 80, y: R[2], tone: "store" });
  const edges = path ? [
    { from: "second", to: "parent" }, { from: "parent", to: "first" },
  ] : [
    { from: "first", to: "left" }, { from: "second", to: "right" },
    { from: "left", to: "out" }, { from: "right", to: "out" },
  ];
  return {
    nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: (path ? i : Math.floor(i / 2)) * 0.25 })),
    highlight: ["out"],
    zoom: { path: ["1권 합의", "2부 의견 모으기", "4장 병렬 전파"], origin: { x: 66, y: 173 } },
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "tusk-order", tag: "건너뛴 차례", question: "L2를 먼저 확정했는데 왜 L1부터 출력할까?",
  scenes: [
    {
      label: "두 지도자", title: "먼저 확정한 L2에서 L1을 찾는다", subtitle: "1라운드 D와 3라운드 C의 기록",
      diagram: compare(["한 명 지지", "일단 건너뜀"], ["두 명 지지", "먼저 확정"], "L1 다음 L2"),
      takeaway: "**다시 찾은 순서**는 L1 다음 L2다",
      narration: "첫 지도자 L1을 지지한 사람은 한 명이라 처음에는 건너뛴다. 다음 지도자 L2는 두 명이 지지해 먼저 확정된다. L2에서 부모를 따라가면 L1이 나온다.",
      mentions: ["첫 지도자 L1", "다음 지도자 L2", "먼저 확정", "다시 찾은 순서"],
    },
    {
      label: "지지 수", title: "서로 다른 두 명이 가리켜야 한다", subtitle: "네 명 중 누가 지도자를 직접 가리켰을까?",
      diagram: compare(["2라운드 B", "1명 지지"], ["4라운드 A와 B", "2명 지지"], "L1 다음 L2"),
      takeaway: "지지 기준을 채운 쪽은 **다음 지도자 L2**다",
      narration: "네 명인 이 예에서 지지 기준은 두 명이다. 2라운드 B만 L1을 가리켰다. 4라운드 A와 B가 L2를 가리키므로 L2가 뽑히면 바로 확정할 수 있다.",
      mentions: ["2라운드 B", "4라운드 A와 B", "다음 지도자 L2"],
    },
    {
      label: "부모 연결", title: "거슬러 찾은 기록을 오래된 것부터 놓는다", subtitle: "L2에서 출발해 어디까지 갈까?",
      diagram: compare("parents"),
      takeaway: "찾는 방향은 L2에서 L1로, 출력은 **L1 → L2**다",
      narration: "다음 지도자 L2에서 2라운드 기록 R2-B를 찾는다. 그 기록의 앞선 부모 중 1라운드 D가 L1이다. 각 지도자 앞에는 아직 출력하지 않은 조상만 놓는다.",
      mentions: ["다음 지도자 L2", "2라운드 기록", "R2-B", "1라운드 D", "L1 → L2"],
    },
    {
      label: "해석", title: "순서가 같으면 모든 노드가 계속 확정할까?", subtitle: "예시의 두 묶음에서 확인한 범위",
      diagram: compare(["첫 묶음", "1~3라운드"], ["둘째 묶음", "3~5라운드"], "L1 → L2"),
      takeaway: "**다시 찾은 순서**만으로 이후의 확정까지 보장할 수 없다",
      narration: "첫 묶음과 둘째 묶음은 3라운드를 함께 쓴다. 이 예에서 L1과 L2의 순서가 정해져도 모든 노드가 계속 확정할지, 언제 실행하고 사용자에게 답을 보낼지는 알 수 없다.",
      mentions: ["첫 묶음", "둘째 묶음", "다시 찾은 순서"],
    },
  ],
};
