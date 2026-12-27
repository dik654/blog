// 장면 1 overview, 장면 2 naive, 장면 3 tiled, 장면 4 performance, 장면 5 release-gate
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

const zoom = { path: ["2권 GPU 실행", "행렬곱 분담", "결과 한 칸"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp22-main", tag: "결과 한 칸", question: "행렬곱에서 같은 수를 몇 번 쓸까?",
  scenes: [
    {
      label: "한 칸", title: "나머지 두 곱은 21과 32다", subtitle: "1번 행과 2번 열을 곱하면 얼마일까?",
      diagram: { ...draw([["행과 열", "1번과 2번"], ["같은 순번", "1×5와 2×6"], ["나머지", "3×7과 4×8"], ["C[1,2]", "70"]]), zoom },
      takeaway: "C[1,2]에 네 곱을 더해 쓴다",
      narration: "같은 순번끼리 곱하면 처음 두 값은 5와 12다. 네 곱 5, 12, 21, 32를 더하면 C[1,2]는 70이다.",
      mentions: ["같은 순번", "C[1,2]", "70"],
    },
    {
      label: "요청", title: "읽기 요청은 128번이다", subtitle: "서로 다른 수는 모두 몇 개일까?",
      diagram: { ...draw([["행과 열", "결과 16칸"], ["칸마다", "8개 읽기"], ["읽기 요청", "128번"], ["입력 합계", "32개"]]), zoom },
      takeaway: "입력 합계는 32개뿐이다",
      narration: "칸마다 두 입력에서 네 수씩 읽는다. 한 수를 네 번씩 요청했으므로 입력 합계는 32개다.",
      mentions: ["칸마다", "입력 합계", "32개"],
    },
    {
      label: "공유", title: "곱누산은 한 칸에 네 번이다", subtitle: "한 번 가져온 수로 얼마나 계산할까?",
      diagram: { ...draw([["행과 열", "4×4 타일"], ["두 조각", "128바이트"], ["곱누산", "64번"], ["연산량", "128회"]]), zoom },
      takeaway: "연산량은 128회다",
      narration: "두 조각에 든 FP32 값 32개는 128바이트다. 블록 안에서 나눠 쓰면 입력 128바이트로 연산량 128회를 채운다.",
      mentions: ["두 조각", "128바이트", "연산량", "128회"],
    },
    {
      label: "측정", title: "가정 시간으로 나눈다", subtitle: "커널 시간이 0.20ms라면 얼마나 빠를까?",
      diagram: { ...draw([["행과 열", "한 변 1024"], ["유효 연산", "2.147 GFLOP"], ["가정 시간", "0.20ms"], ["초당 연산", "10.74 TFLOP"]]), zoom },
      takeaway: "초당 연산 수를 추정한다",
      narration: "한 변이 1,024인 두 행렬을 곱하면 유효 연산은 약 21억 회다. 예시 시간 0.20ms로 나누면 초당 연산 수는 약 10.74 TFLOP이다.",
      mentions: ["유효 연산", "0.20ms", "초당 연산", "10.74 TFLOP"],
    },
    {
      label: "선택", title: "유효한 칸만 저장한다", subtitle: "끝에 남는 네 칸까지 맞을까?",
      diagram: { ...draw([["행과 열", "10×10"], ["마지막 조각", "순번 10과 11"], ["유효한 칸", "네 칸"], ["전체 시간", "중앙값과 p95"]]), zoom },
      takeaway: "정답을 맞춘 뒤 전체 시간을 잰다",
      narration: "마지막 조각에 없는 두 순번의 값은 0으로 채운다. 모서리 네 칸까지 정답을 확인하고 전체 시간을 비교한다.",
      mentions: ["마지막 조각", "네 칸", "전체 시간"],
    },
  ],
};
