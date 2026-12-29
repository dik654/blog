// 장면 1 overview, 장면 2 stage-tile, 장면 3 twiddle-contract, 장면 4 permutation-plan, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "자료 전달", "출력 순서"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp36-main", tag: "출력 순서", question: "길이 8의 배열을 같은 순서로 되돌릴 수 있을까?",
  scenes: [
    {
      label: "배열", title: "역변환으로 계수를 복원한다", subtitle: "같은 길이면 같은 변환일까?",
      diagram: { ...draw([["두 요청", "길이 8"], ["정변환", "값 여덟 개"], ["역변환", "계수 복원"], ["순서 확인", "같은 칸끼리"]]), zoom },
      takeaway: "순서 확인 뒤 원래 값과 맞춘다",
      narration: "한 요청은 계수 여덟 개를 정변환해 값 여덟 개를 얻는다. 다른 요청이 역변환을 맡는다. 순서 확인 뒤 같은 칸끼리 비교해야 복원이 맞는지 알 수 있다.",
      mentions: ["정변환", "값 여덟 개", "역변환", "순서 확인", "같은 칸끼리"],
    },
    {
      label: "짝", title: "두 번째 묶음은 4번에서 시작한다", subtitle: "3번 스레드가 읽을 칸은?",
      diagram: { ...draw([["두 요청", "1단계"], ["거리 2", "두 칸 간격"], ["두 번째", "네 칸 묶음"], ["5번과 7번", "한 쌍"]]), zoom },
      takeaway: "5번과 7번이 짝이다",
      narration: "거리 2인 단계다. 번호 3을 2로 나누면 몫과 나머지가 모두 1이다. 두 번째 묶음에서 4번에 나머지 1을 더한 뒤 두 칸 떨어진 짝을 찾으면 5번과 7번이다.",
      mentions: ["거리 2", "두 번째", "5번과 7번"],
    },
    {
      label: "계산", title: "합 11을 첫 칸에 쓴다", subtitle: "17로 나눈 나머지를 쓰면?",
      diagram: { ...draw([["두 요청", "두 입력 3과 2"], ["회전 인자", "4를 곱함"], ["합 11", "3+8"], ["차 12", "3−8 ≡ 12"]]), zoom },
      takeaway: "차 12를 둘째 칸에 쓴다",
      narration: "첫 입력 3은 두고 둘째 입력 2에 회전 인자 4를 곱하면 8이다. 3−8은 −5다. 17을 더해 12로 나타낸다. 합 11과 차 12를 모두 기록한 뒤 다음 단계로 넘어간다.",
      mentions: ["회전 인자", "합 11", "차 12"],
    },
    {
      label: "순서", title: "역순으로 읽으면 110이다", subtitle: "3번 칸은 어디로 갈까?",
      diagram: { ...draw([["두 요청", "원래 3번"], ["세 비트", "011"], ["역순", "110"], ["6번 칸", "한 번 교환"]]), zoom },
      takeaway: "6번 칸과 한 번만 바꾼다",
      narration: "길이 8이면 3번 칸을 세 비트로 써서 011로 나타낸다. 뒤집은 110은 6번 칸이다. 3번과 한 번만 바꿔야 한다.",
      mentions: ["세 비트", "011", "110", "6번 칸"],
    },
    {
      label: "전송량", title: "읽고 쓰기에 512바이트가 든다", subtitle: "세 단계의 요청량은 얼마일까?",
      diagram: { ...draw([["두 요청", "원소 8개"], ["32바이트", "총 256바이트"], ["읽고 쓰기", "512바이트"], ["세 단계", "1,536바이트"]]), zoom },
      takeaway: "세 단계에 1,536바이트를 요청한다",
      narration: "원소 하나에 32바이트다. 배열 하나를 읽으면 모두 256바이트다. 세 단계마다 전부 읽고 쓰면 1,536바이트다. 실제 장치에서 전송한 양은 따로 잰다.",
      mentions: ["32바이트", "세 단계", "1,536바이트"],
    },
  ],
};
