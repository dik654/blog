// 장면 1 overview, 장면 2 work-plan, 장면 3 bucket-ownership, 장면 4 reduction, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "작업 분담", "합산 결과"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp35-main", tag: "합산 결과", question: "여덟 쌍을 나눠 더해도 같은 점이 남을까?",
  scenes: [
    {
      label: "점 여덟 개", title: "값 0인 점은 건너뛴다", subtitle: "같은 통에 어떤 점이 모일까?",
      diagram: { ...draw([["증명 요청", "여덟 쌍"], ["세 비트", "낮은 자리"], ["값 0", "P4 제외"], ["값 3", "P2와 P6"]]), zoom },
      takeaway: "값 3인 두 점을 함께 더한다",
      narration: "여덟 쌍에서 스칼라의 낮은 세 비트를 읽으면 1, 2, 3, 1, 0, 2, 3, 1이다. 값 0인 P4는 빼고 값 3인 P2와 P6를 같은 통에 넣어 더한다.",
      mentions: ["여덟 쌍", "세 비트", "값 0", "값 3", "P2와 P6"],
    },
    {
      label: "자리", title: "마지막 자리는 한 비트다", subtitle: "13비트를 네 비트씩 읽으면?",
      diagram: { ...draw([["증명 요청", "13비트"], ["세 윈도", "12비트"], ["남는 값", "한 비트"], ["네 번째", "세 칸 가림"]]), zoom },
      takeaway: "네 번째는 한 비트만 읽는다",
      narration: "네 비트씩 자른 세 윈도에는 12비트가 들어간다. 네 번째 윈도에 남은 한 비트를 읽을 때 범위 밖 세 칸을 가린다.",
      mentions: ["세 윈도", "12비트", "한 비트", "네 번째"],
    },
    {
      label: "크기", title: "한 벌 여덟 통씩 64개다", subtitle: "통을 두 벌씩 두면?",
      diagram: { ...draw([["증명 요청", "윈도 넷"], ["두 벌씩", "총 여덟 벌"], ["한 벌", "통 여덟 개"], ["64개", "점마다 96B"]]), zoom },
      takeaway: "64개에 총 6,144B가 든다",
      narration: "윈도마다 통을 두 벌씩 두면 모두 여덟 벌이다. 한 벌에 여덟 통이면 모두 64개다. 각 점이 96바이트라면 6,144바이트가 필요하다.",
      mentions: ["두 벌씩", "한 벌", "64개"],
    },
    {
      label: "가중치", title: "B3+B2를 더해 두 번이 된다", subtitle: "B3는 왜 세 번 더할까?",
      diagram: { ...draw([["증명 요청", "세 통"], ["B3", "한 번"], ["B3+B2", "두 번"], ["세 통의 합", "세 번"]]), zoom },
      takeaway: "이제 마지막 통이 세 번 들어간다",
      narration: "가장 큰 번호인 B3부터 차례로 쌓은 합을 모두 더한다. 세 통의 합을 한 번 더 더하면 B1+2B2+3B3이다. B3가 세 번 들어간다.",
      mentions: ["세 통", "B3", "한 번", "세 통의 합", "세 번"],
    },
    {
      label: "시간", title: "보내기와 계산까지 5ms다", subtitle: "CPU의 10ms와 무엇을 비교할까?",
      diagram: { ...draw([["증명 요청", "같은 결과"], ["커널", "2ms"], ["보내기", "3ms"], ["받고 검증", "2ms 추가"]]), zoom },
      takeaway: "받고 검증하면 총 7ms다",
      narration: "CPU와 결과가 같을 때 커널의 실행 시간을 잰다. 분해부터 합산까지 2ms다. 받고 검증하는 시간까지 세 구간을 합치면 7ms다. CPU의 10ms와 비교하면 약 1.43배다.",
      mentions: ["커널", "2ms", "받고 검증"],
    },
  ],
};
