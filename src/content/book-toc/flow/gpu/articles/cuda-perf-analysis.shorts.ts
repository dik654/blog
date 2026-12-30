// 장면 1 overview, 장면 2 measurement-protocol, 장면 3 throughput-ledger, 장면 4 profiling, 장면 5 release-gate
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

const zoom = { path: ["2권 GPU 실행", "제출과 측정", "시간 측정"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp09-main", tag: "시간 측정", question: "계산이 2배 빨라지면 요청은 몇 ms일까?",
  scenes: [
    {
      label: "요청", title: "제출과 대기 뒤 커널이 실행된다", subtitle: "100 ms 중 어디서 기다릴까?",
      diagram: { ...draw([["시간 측정", "전체 100 ms"], ["준비와 복사", "20 ms"], ["제출과 대기", "15 ms"], ["커널", "60 ms"], ["결과 전달", "5 ms"]]), zoom },
      takeaway: "결과 전달까지 합쳐 100 ms다",
      narration: "호스트 준비와 복사에 각각 10 ms가 든다고 하자. 결과 전달에 5 ms가 들면 총 100 ms다. 이 중 60 ms가 커널 실행 시간이다.",
      mentions: ["준비와 복사", "커널", "60 ms", "결과 전달", "5 ms"],
    },
    {
      label: "시계", title: "장치 이벤트로 60 ms를 잰다", subtitle: "25 μs와 60 ms 중 무엇을 잴까?",
      diagram: { ...draw([["시간 측정", "같은 요청"], ["호출 반환", "25 μs"], ["장치 이벤트", "60 ms"], ["호스트 시계", "100 ms"]]), zoom },
      takeaway: "호스트 시계로 전체를 잰다",
      narration: "호출 반환까지 25 μs가 걸려도 GPU가 계산을 마친 시각은 다를 수 있다. 호스트 시계로 입력을 준비할 때부터 결과를 쓸 수 있을 때까지 100 ms를 잰다.",
      mentions: ["호출 반환", "25 μs", "호스트 시계", "100 ms"],
    },
    {
      label: "상한", title: "다른 구간 40 ms는 남는다", subtitle: "60 ms를 절반으로 줄이면?",
      diagram: { ...draw([["시간 측정", "계산 60 ms"], ["바뀐 계산", "30 ms"], ["다른 구간", "40 ms"], ["합계", "70 ms"]]), zoom },
      takeaway: "합계는 70 ms로 줄어든다",
      narration: "같은 일을 두 배 빠르게 처리하면 바뀐 계산에 30 ms가 든다. 합계는 30 + 40 = 70 ms다. 전체 속도는 약 1.43배가 된다.",
      mentions: ["바뀐 계산", "30 ms", "합계", "70 ms"],
    },
    {
      label: "대조", title: "전송량 160 GB를 0.06초로 나눈다", subtitle: "DRAM의 89%를 어떻게 읽을까?",
      diagram: { ...draw([["시간 측정", "60 ms"], ["L2 요청", "200 GB"], ["전송량", "160 GB"], ["상한 대비", "약 89%"]]), zoom },
      takeaway: "상한 대비 약 89%를 쓴다",
      narration: "L2 요청 200 GB 중 20%를 찾고 나머지를 HBM에서 읽는다고 가정한다. 3 TB/s 상한 대비 약 89%다. 값을 다시 쓰도록 한 곳만 바꾸고 실제 시간을 잰다.",
      mentions: ["L2 요청", "200 GB", "상한 대비", "약 89%"],
    },
    {
      label: "판단", title: "중앙값이 100 ms에서 70 ms로 줄었다", subtitle: "70 ms만 보면 채택해도 될까?",
      diagram: { ...draw([["시간 측정", "바꾼 코드"], ["기준값", "오차 대조"], ["중앙값", "100 → 70"], ["p95", "120 → 84"]]), zoom },
      takeaway: "p95도 120 ms에서 84 ms로 줄었나?",
      narration: "입력 크기를 바꿔도 기준값과 허용 오차 안에서 일치해야 한다. p95까지 줄었는지 살피고 시험한 입력 범위와 이전 코드로 돌아갈 조건을 남긴다.",
      mentions: ["기준값", "p95"],
    },
  ],
};
