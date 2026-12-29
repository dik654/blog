// 장면 1 data-movement, 장면 2 global-to-shared, 장면 3 shared-to-register, 장면 4 round-trip, 장면 5 prefetching, 장면 6 overlap, 장면 7 evidence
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

const zoom = { path: ["2권 GPU 실행", "데이터 이동", "옮길 양"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp27-main", tag: "옮길 양", question: "8KiB짜리 조각을 옮기며 계산하면 얼마나 빨라질까?",
  scenes: [
    {
      label: "한 조각", title: "한 값이 2바이트다", subtitle: "128 × 32칸은 몇 바이트일까?",
      diagram: { ...draw([["입력 배열", "128 × 32칸"], ["값의 수", "4096개"], ["한 값", "2바이트"], ["한 타일", "8KiB"]]), zoom },
      takeaway: "한 타일은 8KiB다",
      narration: "가로세로 길이를 곱하면 값의 수는 4,096개다. 한 값에 2바이트씩 곱하면 한 타일에 8,192바이트가 든다.",
      mentions: ["값의 수", "한 값", "2바이트", "한 타일", "8KiB"],
    },
    {
      label: "재사용", title: "공유 메모리에 한 번씩 둔다", subtitle: "워프 둘이 같은 값을 읽을 때는?",
      diagram: { ...draw([["입력 배열", "A와 B"], ["두 조각", "각각 8KiB"], ["공유 메모리", "한 번씩만"], ["요청량", "16KiB"]]), zoom },
      takeaway: "요청량이 절반으로 준다",
      narration: "두 조각을 각각 두 번씩 요청하면 32KiB다. 공유 메모리에서 다시 읽으면 전역 메모리 요청량은 16KiB로 준다.",
      mentions: ["두 조각", "공유 메모리", "요청량", "16KiB"],
    },
    {
      label: "명령", title: "네 장씩 한 번에 읽는다", subtitle: "4KiB는 몇 번에 읽을까?",
      diagram: { ...draw([["입력 배열", "4KiB"], ["기본 읽기", "128바이트씩"], ["네 장씩", "512바이트"], ["명령 수", "4096 ÷ 512"]]), zoom },
      takeaway: "명령 수가 8번으로 준다",
      narration: "기본 읽기로 128바이트씩 읽으면 32번이다. 네 장씩 묶어 한 번에 512바이트를 읽으면 명령 수가 8번으로 준다.",
      mentions: ["기본 읽기", "128바이트씩", "네 장씩", "512바이트", "명령 수"],
    },
    {
      label: "출력", title: "세 커널의 출력 전송량은 160MiB다", subtitle: "같은 결과를 몇 번 쓸까?",
      diagram: { ...draw([["입력 배열", "32MiB"], ["행렬 곱셈", "한 번 쓰기"], ["세 커널", "160MiB"], ["마무리", "32MiB"]]), zoom },
      takeaway: "마무리 연산까지 합치면 한 번만 쓴다",
      narration: "행렬 곱셈이 32MiB를 쓰고 다음 두 연산이 각각 64MiB씩 주고받는다. 편향과 GELU를 마무리 연산에 넣으면 32MiB를 한 번만 쓴다.",
      mentions: ["32MiB", "행렬 곱셈", "마무리"],
    },
    {
      label: "미리 읽기", title: "올림하면 두 조각이다", subtitle: "몇 타일 앞서 요청할까?",
      diagram: { ...draw([["입력 배열", "읽기 1.2µs"], ["한 번 계산", "0.8µs"], ["올림", "1.5 → 2"], ["공간", "타일 세 칸"]]), zoom },
      takeaway: "공간이 세 칸 필요하다",
      narration: "읽기 1.2µs는 한 번 계산할 때 드는 0.8µs의 1.5배다. 읽기끼리 겹칠 수 있으면 두 장 앞서 요청한다. 현재 타일까지 공간이 세 칸 필요하다.",
      mentions: ["읽기 1.2µs", "한 번 계산", "0.8µs", "공간"],
    },
    {
      label: "겹치기", title: "중간 99구간에서 읽기와 계산이 겹친다", subtitle: "타일 100개는 얼마나 걸릴까?",
      diagram: { ...draw([["입력 배열", "타일 100개"], ["처음", "1.2µs"], ["중간", "99 × 1.2µs"], ["마지막", "0.8µs"]]), zoom },
      takeaway: "마지막 계산까지 120.8µs다",
      narration: "처음 1.2µs는 타일 하나를 읽는다. 두 칸으로 중간 99구간을 1.2µs씩 처리하고 마지막 계산에 0.8µs를 쓴다.",
      mentions: ["처음", "1.2µs", "중간", "마지막", "0.8µs"],
    },
    {
      label: "근거", title: "연산 시간이 더 길다", subtitle: "40.1µs를 다 아낄 수 있을까?",
      diagram: { ...draw([["입력 배열", "출력 160MiB"], ["전송 시간", "50.1µs"], ["연산 시간", "139.0µs"], ["실측", "응답 시간"]]), zoom },
      takeaway: "실측으로 절감량을 확인한다",
      narration: "3.35TB/s로 160MiB를 나누면 전송 시간이 약 50.1µs다. 전송이 10.0µs로 줄어도 연산이 더 길다. 두 시간이 얼마나 겹치는지 실측으로 확인한다.",
      mentions: ["전송 시간", "50.1µs", "실측"],
    },
  ],
};
