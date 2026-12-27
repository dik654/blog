// 장면 1 overview, 장면 2 memory-hierarchy, 장면 3 warp, 장면 4 optimization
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

const zoom = { path: ["2권 GPU 실행", "일의 단위", "실행 배치"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp12-main", tag: "실행 배치", question: "스레드 256개는 어떻게 나뉠까?",
  scenes: [
    {
      label: "블록", title: "블록 0을 한 SM이 맡는다", subtitle: "첫 블록에 워프가 몇 개일까?",
      diagram: { ...draw([["배열 길이", "1,048,576"], ["그리드", "4,096블록"], ["블록 0", "스레드 256개"], ["8워프", "256 ÷ 32"]]), zoom },
      takeaway: "블록당 8워프가 생긴다",
      narration: "스레드 256개씩 묶으면 그리드에 블록 4,096개가 생긴다. 8워프에 스레드 32개씩 배정한다.",
      mentions: ["그리드", "스레드 256개", "8워프"],
    },
    {
      label: "메모리", title: "곱셈과 덧셈은 총 64 FLOP이다", subtitle: "워프 하나가 몇 바이트를 옮길까?",
      diagram: { ...draw([["배열 길이", "1,048,576"], ["두 배열 읽기", "256 B"], ["곱셈과 덧셈", "64 FLOP"], ["결과 쓰기", "128 B"]]), zoom },
      takeaway: "결과 쓰기까지 합치면 384 B다",
      narration: "워프가 두 배열에서 원소를 32개씩 읽으면 256 B다. 128 B를 쓴다. 모두 HBM을 오가고 상수 전송을 빼면 1바이트당 1/6 FLOP이다.",
      mentions: ["256 B", "결과 쓰기", "128 B"],
    },
    {
      label: "대기", title: "스케줄러가 다음 명령을 고른다", subtitle: "워프 0이 기다리면 누가 일할까?",
      diagram: { ...draw([["배열 길이", "1,048,576"], ["워프 0", "읽기 대기"], ["스케줄러", "다른 워프 선택"], ["워프 1", "명령 발행"]]), zoom },
      takeaway: "워프 1이 먼저 계산한다",
      narration: "워프 0은 읽기 결과를 기다린다. 워프 1에 필요한 값과 실행 장치가 준비됐다면 그 명령을 먼저 내보낼 수 있다.",
      mentions: ["워프 0", "워프 1"],
    },
    {
      label: "측정", title: "대역폭이 상한을 정한다", subtitle: "실제 처리량은 어디에 견줄까?",
      diagram: { ...draw([["배열 길이", "1,048,576"], ["다른 커널", "2 FLOP/B"], ["대역폭", "3 TB/s"], ["전송 상한", "6 TFLOP/s"], ["측정값", "4 TFLOP/s"]]), zoom },
      takeaway: "측정값 4와 상한 6을 비교한다",
      narration: "다른 커널의 연산 집약도가 2 FLOP/B라고 하자. 연산 상한이 60 TFLOP/s라면 측정값은 더 낮은 전송 상한인 6 TFLOP/s와 먼저 비교한다.",
      mentions: ["다른 커널", "2 FLOP/B", "전송 상한", "6 TFLOP/s", "측정값"],
    },
  ],
};
