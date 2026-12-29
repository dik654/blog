// 장면 1 overview, 장면 2 parameter-artifact, 장면 3 round-kernel, 장면 4 batch-tree, 장면 5 release-gate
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
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["3권 응용과 회로", "자료 전달", "결과 순서"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp39-main", tag: "결과 순서", question: "두 요청의 결과를 어떻게 대조할까?",
  scenes: [
    {
      label: "입력", title: "요청 B의 설정을 맞춘다", subtitle: "같은 잎이면 뿌리값도 같을까?",
      diagram: { ...draw([["두 요청", "같은 잎"], ["요청 A", "기준 설정"], ["요청 B", "설정 확인"], ["뿌리값", "각각 비교"]]), zoom },
      takeaway: "뿌리값을 각각 비교한다",
      narration: "요청 A와 B는 같은 잎에서 시작한다. A가 쓴 상수와 행렬을 기록한다. B에 다른 상수나 행렬을 쓰면 뿌리값이 달라질 수 있다. 두 요청을 각각 기준값과 대조한다.",
      mentions: ["두 요청", "같은 잎", "요청 A", "뿌리값", "각각 비교"],
    },
    {
      label: "설정", title: "설정표의 요약값을 대조한다", subtitle: "어떤 값이 같아야 할까?",
      diagram: { ...draw([["두 요청", "A와 B"], ["유한체", "입력 확인"], ["설정표", "상수와 행렬"], ["용도 표식", "따로 확인"]]), zoom },
      takeaway: "용도 표식도 따로 맞춘다",
      narration: "A와 B의 입력이 지정한 유한체의 표현과 맞는지 확인한다. 맞지 않으면 실행 전에 거절한다. 설정이 같아도 잎이나 내부 노드처럼 쓰임새에 따라 용도 표식이 달라진다. 호출할 때 따로 확인한다.",
      mentions: ["A와 B", "유한체", "용도 표식", "따로 확인"],
    },
    {
      label: "한 차례", title: "다섯 제곱을 세 칸에 적용한다", subtitle: "첫 입력의 세 칸은 어떻게 바뀔까?",
      diagram: { ...draw([["두 요청", "A는 1,2,3"], ["더하기", "2,4,6"], ["다섯 제곱", "15,4,7"], ["섞기", "9,10,7"]]), zoom },
      takeaway: "섞기까지 마친 값을 확인한다",
      narration: "17로 나눈 나머지를 쓰는 더하기 예다. A의 세 칸에 각각 1, 2, 3을 더하면 2, 4, 6이 된다. 각 칸의 다섯 제곱은 15, 4, 7이다. 행렬로 섞기까지 마치면 9, 10, 7이다. B도 같은 순서로 확인한다.",
      mentions: ["더하기", "다섯 제곱", "섞기"],
    },
    {
      label: "트리", title: "두 자식이 끝나면 다음 층으로 간다", subtitle: "잎 여덟 개를 둘씩 묶는다면?",
      diagram: { ...draw([["두 요청", "잎 8개"], ["부모 4개", "둘씩 묶기"], ["상위 2개", "자식 대기"], ["뿌리 1개", "순서 확인"]]), zoom },
      takeaway: "뿌리 1개가 남는다",
      narration: "각 요청에서 잎 여덟 개를 둘씩 묶으면 부모 4개를 나란히 계산할 수 있다. 자식 순서를 지켜 두 개씩 다시 묶으면 두 개, 마지막에는 뿌리 1개가 남는다. 잎이 일곱 개면 빈칸 처리 규칙이 필요하다.",
      mentions: ["부모 4개", "뿌리 1개"],
    },
    {
      label: "검증", title: "통과한 1,020개만 센다", subtitle: "네 개가 틀리면 얼마나 처리한 걸까?",
      diagram: { ...draw([["두 요청", "총 1,024개"], ["불일치", "4개"], ["통과", "1,020개"], ["초당", "510,000개"]]), zoom },
      takeaway: "초당 510,000개지만 배포는 보류한다",
      narration: "두 요청을 포함한 1,024개를 기준값과 대조했다. 불일치가 네 개면 그만큼을 뺀다. 1,020개를 2ms로 나누면 초당 510,000개다. 네 개가 틀린 판은 배포하지 않는다.",
      mentions: ["두 요청", "불일치", "4개", "1,020개", "초당", "510,000개"],
    },
  ],
};
