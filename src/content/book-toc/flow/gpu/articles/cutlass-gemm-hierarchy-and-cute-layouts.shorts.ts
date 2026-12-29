// 장면 1 overview, 장면 2 tile-hierarchy, 장면 3 mainloop-epilogue, 장면 4 cute-layout, 장면 5 tv-partition, 장면 6 swizzle, 장면 7 evidence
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

const zoom = { path: ["2권 GPU 실행", "행렬곱 분담", "조각 크기"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp23-main", tag: "조각 크기", question: "512행 640열을 어떻게 나눌까?",
  scenes: [
    {
      label: "블록", title: "가로 분할은 다섯 조각이다", subtitle: "128칸씩 나눌 때 몇 조각일까?",
      diagram: { ...draw([["행과 열", "512 × 640"], ["세로 분할", "512 ÷ 128"], ["가로 분할", "640 ÷ 128"], ["블록 수", "4 × 5 = 20"]]), zoom },
      takeaway: "블록 수는 20개다",
      narration: "세로 분할은 512행을 128행씩 잘라 네 조각이다. 가로로 다섯 조각씩 놓으면 블록 수는 모두 20개다.",
      mentions: ["세로 분할", "블록 수"],
    },
    {
      label: "워프", title: "명령 크기로 세 방향을 나눈다", subtitle: "워프 한 개가 몇 번 계산할까?",
      diagram: { ...draw([["행과 열", "128 × 128"], ["네 워프", "64 × 64씩"], ["명령 크기", "16 × 8 × 16"], ["명령 수", "4 × 8 × 2"]]), zoom },
      takeaway: "한 구간의 명령 수는 64개다",
      narration: "네 워프가 64행과 64열씩 나눠 갖는다. 깊이 32를 진행하는 동안 한 워프의 명령 수는 4 × 8 × 2로 64개다.",
      mentions: ["네 워프", "명령 수", "4 × 8 × 2"],
    },
    {
      label: "복사", title: "스레드 몫은 입력마다 64바이트다", subtitle: "한 스레드는 몇 번 옮길까?",
      diagram: { ...draw([["행과 열", "한 구간"], ["두 입력", "8KiB씩"], ["스레드 몫", "64B씩"], ["복사 횟수", "4 + 4회"]]), zoom },
      takeaway: "복사 횟수는 모두 여덟 번이다",
      narration: "두 입력을 각각 8KiB씩 128개 스레드가 나눠 옮긴다. 한 번에 16바이트를 옮기면 복사 횟수는 A와 B에서 네 번씩이다.",
      mentions: ["두 입력", "8KiB씩", "복사 횟수"],
    },
    {
      label: "위치", title: "행 우선에서는 19다", subtitle: "좌표가 같으면 주소도 같을까?",
      diagram: { ...draw([["행과 열", "좌표 (2,3)"], ["열 우선", "간격 1과 4"], ["행 우선", "간격 8과 1"], ["위치 차이", "5칸"]]), zoom },
      takeaway: "위치 차이는 다섯 칸이다",
      narration: "열 우선으로 4행과 8열을 놓으면 2 + 3 × 4 = 14다. 행 우선의 2 × 8 + 3 = 19와 비교하면 위치 차이는 5칸이다.",
      mentions: ["열 우선", "행 우선", "위치 차이", "5칸"],
    },
    {
      label: "분담", title: "한 차례에 1,024개를 옮긴다", subtitle: "한 차례에 몇 개를 옮길까?",
      diagram: { ...draw([["행과 열", "A의 4096개"], ["한 스레드", "FP16 값 8개"], ["한 차례", "스레드 128개"], ["네 차례", "4096개 완료"]]), zoom },
      takeaway: "네 차례면 A를 다 옮긴다",
      narration: "한 스레드에 FP16 값 여덟 개씩 맡긴다. 스레드 128개가 함께 옮긴다. 한 차례에 1,024개라 네 차례면 4,096개를 다 옮긴다.",
      mentions: ["한 스레드", "한 차례", "스레드 128개", "네 차례"],
    },
    {
      label: "뱅크", title: "위치 변환에 행 번호를 쓴다", subtitle: "같은 번호를 한꺼번에 읽으면 어떨까?",
      diagram: { ...draw([["행과 열", "한 행 128B"], ["여덟 행", "0번 묶음"], ["위치 변환", "행 번호로 XOR"], ["분산", "0번부터 7번"]]), zoom },
      takeaway: "번호를 바꿔 여덟 곳에 분산한다",
      narration: "여덟 행에서 0번 묶음을 읽으면 같은 뱅크 네 개에 몰린다. 행 번호로 위치를 바꿔 0번부터 7번 묶음에 분산한다.",
      mentions: ["여덟 행", "0번 묶음", "분산", "0번부터 7번"],
    },
    {
      label: "검산", title: "두 행은 여덟 줄 떨어져 있다", subtitle: "5번 레인은 결과 중 어디를 맡을까?",
      diagram: { ...draw([["행과 열", "명령 한 번"], ["5 ÷ 4", "몫 1"], ["두 행", "1행과 9행"], ["네 칸", "각각 2열과 3열"]]), zoom },
      takeaway: "한 레인의 몫은 모두 네 칸이다",
      narration: "5 ÷ 4의 몫 1로 첫 행을 정하고 나머지 1로 열 두 개를 고른다. 1번과 9번 행에서 각각 2번과 3번 열을 맡으므로 모두 네 칸이다.",
      mentions: ["5 ÷ 4", "몫 1", "네 칸"],
    },
  ],
};
