// 장면 1 overview, 장면 2 field-layout, 장면 3 fp-montgomery, 장면 4 point-ops, 장면 5 msm-mapping, 장면 6 release-gate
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

const zoom = { path: ["3권 응용과 회로", "작업 분담", "출력 대조"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp34-main", tag: "출력 대조", question: "6번 작업의 결과가 맞는지 어떻게 확인할까?",
  scenes: [
    {
      label: "배정", title: "42번부터 세면 44번이다", subtitle: "44번 통에 점이 들어가는 까닭은?",
      diagram: { ...draw([["증명 요청", "작업 6"], ["세 비트", "읽은 값 3"], ["42번부터", "세 번째 통"], ["44번", "점 더하기"]]), zoom },
      takeaway: "44번 통에 점을 더한다",
      narration: "세 비트를 읽은 값이 3이면 이 작업에 배정한 일곱 통 중 세 번째에 점을 더한다. 44번 통의 값은 마지막 부분합에 세 번 들어간다.",
      mentions: ["세 비트", "44번"],
    },
    {
      label: "표현", title: "513은 1과 2로 나뉜다", subtitle: "513을 네 자리에 어떻게 쓸까?",
      diagram: { ...draw([["증명 요청", "수 513"], ["8비트", "0부터 255"], ["1과 2", "가중치 1과 256"], ["앞자리 1", "뒤에 2, 0, 0"]]), zoom },
      takeaway: "앞자리 1부터 읽어 513이 된다",
      narration: "8비트에 담을 수 있는 수는 0부터 255까지다. 앞자리 1의 가중치는 1이고 그다음 2의 가중치는 256이다. 1+2×256=513이다.",
      mentions: ["8비트", "0부터 255", "앞자리 1"],
    },
    {
      label: "올림", title: "올림 2를 더해 5를 쓴다", subtitle: "506과 3을 곱하면?",
      diagram: { ...draw([["증명 요청", "506×3"], ["첫 자리", "250×3"], ["올림 2", "다음 자리 5"], ["1518", "238+5×256"]]), zoom },
      takeaway: "두 자리의 합은 1518이다",
      narration: "첫 자리에서 250에 3을 곱하면 750이다. 256으로 나눈 나머지 238을 쓴다. 다음 자리에 올림 2를 더하면 1×3+2=5다. 두 자리를 합쳐 읽으면 1518이다.",
      mentions: ["첫 자리", "올림 2", "1518"],
    },
    {
      label: "좌표", title: "가로축은 X를 4로 나눈다", subtitle: "Z가 2인 점은 어떻게 읽을까?",
      diagram: { ...draw([["증명 요청", "세 좌표"], ["Z=2", "유한한 점"], ["가로축", "X/4"], ["세로축", "Y/8"]]), zoom },
      takeaway: "세로축은 Y를 8로 나눈다",
      narration: "Z=2인 점을 아핀 좌표로 되돌린다. Z가 0인 무한원점은 따로 확인한다. 세로축에는 2의 세제곱이 붙어 있다. X/4와 Y/8을 구해 CPU가 낸 좌표와 비교한다.",
      mentions: ["Z=2", "X/4", "세로축", "Y/8"],
    },
    {
      label: "누적", title: "2번 통은 세 번 들어간다", subtitle: "세 번째 통은 몇 번 더할까?",
      diagram: { ...draw([["증명 요청", "일곱 통"], ["맨 끝", "6번 통"], ["2번 통", "세 번째 통"], ["세 번", "2, 1, 0"]]), zoom },
      takeaway: "세 번 더해 원래 값 3을 반영한다",
      narration: "한 작업 안의 통 번호는 0에서 6까지다. 맨 끝에서 왼쪽으로 하나씩 누적한다. 2번 통에 든 값은 2, 1, 0번에서 각각 누적합에 들어가 총 세 번 더해진다.",
      mentions: ["맨 끝", "2번 통", "세 번", "2, 1, 0"],
    },
    {
      label: "측정", title: "커널 2ms면 초당 5억 번이다", subtitle: "변환에 8ms가 더 걸리면?",
      diagram: { ...draw([["증명 요청", "덧셈 100만 번"], ["정답 대조", "모두 일치"], ["커널 2ms", "초당 5억 번"], ["전체 10ms", "초당 1억 번"]]), zoom },
      takeaway: "전체 10ms면 초당 1억 번이다",
      narration: "정규화한 점으로 정답 대조를 하니 100만 번 모두 일치했다. 변환에 8ms를 더 쓰면 전체 10ms다. 같은 일도 측정 구간에 따라 초당 처리 횟수가 달라진다.",
      mentions: ["정답 대조", "모두 일치", "전체 10ms", "초당 1억 번"],
    },
  ],
};
