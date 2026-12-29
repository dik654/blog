// 장면 1 overview, 장면 2 workload-contract, 장면 3 parallel-frontier, 장면 4 residency-budget, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "작업 분담", "두 연산"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp32-main", tag: "두 연산", question: "한 증명 안에서 MSM과 NTT는 어디서 기다릴까?",
  scenes: [
    {
      label: "두 연산", title: "합계는 점 하나다", subtitle: "두 계산이 남기는 값은 뭘까?",
      diagram: { ...draw([["증명 요청", "같은 입력"], ["MSM", "점과 스칼라"], ["합계", "점 하나"], ["NTT", "변환한 배열"]]), zoom },
      takeaway: "NTT의 결과는 배열이다",
      narration: "MSM은 점마다 정해진 스칼라를 곱하고 전부 더한다. NTT는 다항식의 계수를 받아 변환한 배열을 남긴다.",
      mentions: ["MSM", "NTT", "변환한 배열"],
    },
    {
      label: "입력", title: "남는 값은 1, 2, 3이다", subtitle: "8비트를 두 비트씩 읽으면?",
      diagram: { ...draw([["증명 요청", "스칼라 179"], ["두 비트씩", "네 자리"], ["0 제외", "1, 2, 3"], ["통 세 개", "자리마다"]]), zoom },
      takeaway: "자리마다 통 세 개를 둔다",
      narration: "179를 두 비트씩 나누면 왼쪽부터 2, 3, 0, 3이다. 한 자리에서 0은 건너뛰므로 통 세 개면 된다.",
      mentions: ["두 비트씩", "통 세 개", "자리마다"],
    },
    {
      label: "대기", title: "두 블록이 네 개씩 맡는다", subtitle: "네 쌍을 함께 계산할 수 있을까?",
      diagram: { ...draw([["증명 요청", "원소 8개"], ["첫 단계", "네 쌍"], ["두 블록", "각각 네 개"], ["거리 4", "완료 확인"]]), zoom },
      takeaway: "거리 4의 짝은 블록을 건넌다",
      narration: "원소 여덟 개를 변환하는 첫 단계에서 겹치지 않는 네 쌍은 함께 계산한다. 거리 4에서 짝이 다른 블록에 있으면 두 블록 모두가 앞 단계를 마쳤는지 확인한다.",
      mentions: ["첫 단계", "네 쌍", "두 블록", "거리 4"],
    },
    {
      label: "시간", title: "계산 7ms가 더 길다", subtitle: "4ms와 7ms를 더해야 할까?",
      diagram: { ...draw([["증명 요청", "조각 두 개"], ["전송 4ms", "다음 조각"], ["계산 7ms", "긴 쪽을 센다"], ["동기화 1ms", "합계 8ms"]]), zoom },
      takeaway: "동기화 1ms까지 약 8ms다",
      narration: "다음 조각의 전송 4ms를 현재 조각의 계산 7ms와 완전히 겹친다. 마지막 동기화 1ms를 더하면 약 8ms다. 전부 차례로 실행하면 12ms다.",
      mentions: ["전송 4ms", "다음 조각", "계산 7ms", "동기화 1ms"],
    },
    {
      label: "실행", title: "지원 확인 뒤 전체 시간을 잰다", subtitle: "언제 CPU에 맡길까?",
      diagram: { ...draw([["증명 요청", "같은 입력"], ["기준값", "CPU 출력"], ["지원 확인", "메모리와 근"], ["실행 경로", "GPU 또는 CPU"]]), zoom },
      takeaway: "실행 경로는 전체 결과로 정한다",
      narration: "CPU 출력과 비교해 지원하는 입력에서 점과 배열이 일치해야 한다. 전송을 넣은 전체 시간도 비교한다. 지원하지 않는 입력은 CPU가 처리할 수 있는지 확인해 실행 경로를 정한다.",
      mentions: ["CPU 출력", "실행 경로"],
    },
  ],
};
