// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 phase, 장면 5 global, 장면 6 bloch, 장면 7 basis, 장면 8 collapse, 장면 9 mistakes
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 회로", "1장 측정"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "q01",
  tag: "한 큐비트",
  question: "반반인 두 상태는 같을까?",
  scenes: [
    {
      label: "준비",
      title: "부호 하나가 다른 큐비트를 준비한다",
      subtitle: "0.71은 1÷√2를 반올림한 값",
      diagram: trace([["큐비트 준비", "두 회로"], ["상태 A", "+0.71과 +0.71"], ["상태 B", "+0.71과 −0.71"], ["바로 측정", "모두 반반"]]),
      takeaway: "두 회로를 **바로 측정**하면 0과 1이 나올 확률이 똑같다",
      narration: "큐비트 준비 단계에서 상태 A와 상태 B는 둘째 숫자의 부호만 다르다. 바로 측정하면 어느 쪽이든 0과 1이 반반이다.",
      mentions: ["큐비트 준비", "상태 A", "상태 B", "바로 측정"],
    },
    {
      label: "진폭",
      title: "두 숫자를 넣고 한 비트를 읽는다",
      subtitle: "상태 A를 100번 새로 준비한다",
      diagram: trace([["진폭 두 개", "각각 1÷√2"], ["한 번 측정", "0 또는 1"], ["100번 반복", "매번 새로 준비"], ["0의 횟수", "50번 안팎"]]),
      takeaway: "**한 번 측정**하면 두 진폭 중 어느 쪽에 해당하는지 한 비트로 나온다",
      narration: "진폭 두 개의 크기가 같다. 한 번 측정하면 0이나 1이 나온다. 준비와 측정을 100번 반복하면 0의 횟수는 50번 안팎이다.",
      mentions: ["진폭 두 개", "한 번 측정", "100번 반복", "0의 횟수"],
    },
    {
      label: "제곱",
      title: "첫째 진폭을 0.6으로 바꿔 본다",
      subtitle: "둘째 진폭은 0.8로 잡는다",
      diagram: trace([["새 진폭", "0.6과 0.8"], ["크기의 제곱", "0.36과 0.64"], ["확률의 합", "1"], ["0의 확률", "36%"]]),
      takeaway: "**크기의 제곱**이 해당 결과가 나올 확률이다",
      narration: "새 진폭을 정한 뒤 크기의 제곱을 각각 구한다. 확률의 합은 1이다. 0의 확률은 36%이고 1의 확률은 64%다.",
      mentions: ["새 진폭", "크기의 제곱", "확률의 합", "0의 확률"],
    },
    {
      label: "각도",
      title: "화살표 하나를 60도 돌린다",
      subtitle: "두 진폭의 크기를 다시 같게 맞춘다",
      diagram: trace([["상대 위상", "60도"], ["바로 측정", "0이 50%"], ["H 게이트", "합과 차 계산"], ["새 확률", "0이 75%"]]),
      takeaway: "**H 게이트**를 거치면 두 화살표 사이의 각도가 확률에 반영된다",
      narration: "상대 위상을 60도로 두고 바로 측정하면 0이 나올 확률은 50%다. H 게이트를 적용하면 새 확률은 75%가 된다.",
      mentions: ["상대 위상", "바로 측정", "H 게이트", "새 확률"],
    },
    {
      label: "공통 회전",
      title: "A의 두 진폭에 모두 −1을 곱한다",
      subtitle: "두 화살표가 함께 돌아간다",
      diagram: trace([["상태 A", "둘 다 양수"], ["함께 회전", "둘 다 음수"], ["사이각", "여전히 0도"], ["H 뒤 측정", "항상 0"]]),
      takeaway: "**사이각**을 그대로 두고 두 부호를 모두 바꾸면 결과의 확률이 같다",
      narration: "상태 A의 두 화살표를 함께 회전하면 사이각은 그대로다. 두 부호를 모두 바꿔도 H 뒤 측정 결과는 항상 0이다.",
      mentions: ["상태 A", "함께 회전", "사이각", "H 뒤 측정"],
    },
    {
      label: "구 위의 점",
      title: "적도 앞뒤의 점이 두 극으로 갈린다",
      subtitle: "블로흐 구에서 H의 효과",
      diagram: trace([["적도 앞", "A"], ["H로 회전", "북극으로"], ["적도 뒤", "B"], ["같은 회전", "남극으로"]]),
      takeaway: "**적도 앞**과 적도 뒤의 점이 H를 거쳐 북극과 남극으로 간다",
      narration: "적도 앞에 있던 A는 H로 회전하면 북극으로 간다. 적도 뒤의 B에 같은 회전을 적용하면 남극으로 간다.",
      mentions: ["적도 앞", "H로 회전", "적도 뒤", "같은 회전"],
    },
    {
      label: "측정 축",
      title: "북극에서 60도 내려온 점을 읽는다",
      subtitle: "북남 축을 고른 예",
      diagram: trace([["북극과 각도", "60도"], ["축 위 높이", "0.5"], ["0의 확률", "0.75"], ["100회 준비", "0이 75번 안팎"]]),
      takeaway: "**축 위 높이**를 알면 0이 나올 확률을 계산할 수 있다",
      narration: "북극과 각도가 60도면 축 위 높이는 0.5다. 0의 확률은 0.75이므로 같은 상태를 100회 준비해 재면 0이 75번 안팎 나온다.",
      mentions: ["북극과 각도", "축 위 높이", "0의 확률", "100회 준비"],
    },
    {
      label: "중간 측정",
      title: "A를 H 앞에서 한 번 더 잰다",
      subtitle: "앞에서 본 항상 0인 결과와 비교",
      diagram: trace([["상태 A", "적도 앞"], ["중간 측정", "북극 또는 남극"], ["H 게이트", "적도 위로"], ["다시 측정", "반반"]]),
      takeaway: "**중간 측정** 한 번으로 항상 0이던 규칙이 사라진다",
      narration: "상태 A에 중간 측정을 하면 북극이나 남극 중 한 곳에 놓인다. H 게이트를 거쳐 다시 측정하면 어느 쪽에서 출발했든 반반이다.",
      mentions: ["상태 A", "중간 측정", "H 게이트", "다시 측정"],
    },
    {
      label: "확인",
      title: "어느 조건에서 잰 결과인지 살핀다",
      subtitle: "상태 A를 매번 새로 준비한다",
      diagram: trace([["회로 비교", "같은 상태 A"], ["직접 측정", "0이 50%"], ["H만 적용", "0이 100%"], ["측정 뒤 H", "0이 50%"]]),
      takeaway: "**회로 비교**에서는 측정 순서를 함께 기록한다",
      narration: "상태 A로 회로 비교를 해 보자. 직접 측정한 결과와 측정 뒤 H를 거쳐 한 번 더 잰 결과는 반반이다. H만 적용하고 재면 항상 0이다.",
      mentions: ["회로 비교", "직접 측정", "H만 적용", "측정 뒤 H"],
    },
  ],
};
