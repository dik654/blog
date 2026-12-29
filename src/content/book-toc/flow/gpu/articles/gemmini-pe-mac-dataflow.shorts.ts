// 장면 1 problem, 장면 2 mac-unit, 장면 3 dataflow, 장면 4 double-buffer, 장면 5 build, 장면 6 boundary, 장면 7 paper-gemmini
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

const zoom = { path: ["3권 응용과 회로", "곱셈과 누적", "누적값"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp45-main", tag: "누적값", question: "21을 42로 바꿀 때 무엇을 남길까?",
  scenes: [
    {
      label: "목표", title: "둘째 곱도 21이다", subtitle: "중간 합 21을 어떻게 이어 쓸까?",
      diagram: { ...draw([["한 칸의 계산", "중간 합 21"], ["입력쌍", "3과 7"], ["둘째 곱", "3×7=21"], ["누적값", "21+21=42"]]), zoom },
      takeaway: "누적값은 42다",
      narration: "중간 합 21이 남은 칸에 다음 입력쌍 3과 7이 도착한다. 3과 7의 곱 21을 원래 있던 수에 더하면 누적값 42가 된다.",
      mentions: ["중간 합 21", "입력쌍", "3과 7", "누적값"],
    },
    {
      label: "회로", title: "곱셈에서 10을 얻는다", subtitle: "처음의 21은 어디서 왔을까?",
      diagram: { ...draw([["한 칸의 계산", "초기값 11"], ["in_c", "11"], ["곱셈", "2×5=10"], ["out_d", "11+10=21"]]), zoom },
      takeaway: "out_d로 21이 나온다",
      narration: "아직 더한 항이 없다. in_c에 초기값 11을 넣는다. 2와 5의 곱 10을 더하면 out_d에 첫 결과 21이 나온다.",
      mentions: ["초기값 11", "in_c", "11", "out_d"],
    },
    {
      label: "고정값", title: "1행에서도 5를 쓴다", subtitle: "5를 그대로 두고 행을 바꾸면?",
      diagram: { ...draw([["한 칸의 계산", "가중치 5"], ["0행", "11+2×5"], ["1행", "13+4×5"], ["전달", "21과 33"]]), zoom },
      takeaway: "두 결과를 다음 칸에 전달한다",
      narration: "0행에서 11에 2와 5의 곱을 더하면 21이다. 이 칸에 가중치 5를 남긴다. 이번에는 13에 4와 5의 곱을 더한다. 결과 33도 앞서 구한 21처럼 다음 칸에 전달한다.",
      mentions: ["가중치 5", "0행", "전달"],
    },
    {
      label: "교대", title: "선택 신호를 1로 바꾼다", subtitle: "42를 내보낼 때 누가 더할까?",
      diagram: { ...draw([["한 칸의 계산", "출력 고정"], ["c1", "21→42"], ["선택 신호", "0→1"], ["c2", "다음 합"]]), zoom },
      takeaway: "c2로 다음 합을 구한다",
      narration: "prop이 0인 동안 c1에 21과 3×7을 더한 값 42가 남는다. prop이 1로 바뀔 때 c1의 값 42에 지정한 이동량을 적용해 내보낸다. c2에서는 다음 계산을 시작한다.",
      mentions: ["c1", "c2", "다음 합"],
    },
    {
      label: "준비", title: "시험 코드를 빌드한다", subtitle: "한 칸의 계산을 어디서 확인할까?",
      diagram: { ...draw([["한 칸의 계산", "고정한 판본"], ["칩야드", "환경 설치"], ["시험 코드", "실행 파일"], ["시뮬레이터", "클록 단위"]]), zoom },
      takeaway: "시뮬레이터를 만든다",
      narration: "같은 설정을 쓰도록 제미니 판본과 맞는 칩야드 환경을 준비한다. 시험 코드를 실행할 시뮬레이터를 만든다. 한 칸만 따로 살피려면 별도의 시험이 필요하다.",
      mentions: ["칩야드", "시험 코드", "시뮬레이터"],
    },
    {
      label: "격자", title: "세로로 16줄을 둔다", subtitle: "한 칸이 모이면 모두 몇 개일까?",
      diagram: { ...draw([["한 칸의 계산", "타일당 한 칸"], ["가로", "16열"], ["세로", "16행"], ["전체", "256칸"]]), zoom },
      takeaway: "전체는 16×16칸이다",
      narration: "기본 설정에서는 타일 하나에 처리 요소가 하나다. 가로로 타일 16개를 둔다. 16칸짜리 줄을 16개 연결하면 전체는 256칸이다. 다른 설정이면 칸 수도 달라질 수 있다.",
      mentions: ["가로", "전체", "256칸"],
    },
    {
      label: "근거", title: "논문은 시스템을 평가했다", subtitle: "42를 구하면 속도도 알 수 있을까?",
      diagram: { ...draw([["한 칸의 계산", "정수 계산"], ["소스", "8c3f992"], ["논문", "시스템 평가"], ["측정 범위", "저자 설정"]]), zoom },
      takeaway: "측정 범위는 저자의 구성이다",
      narration: "고정한 소스에서 한 칸이 같은 회로를 두 방식에 쓰는 과정을 확인한다. 저자가 보고한 속도는 정해진 측정 범위에서 얻은 결과다. 한 칸에서 42를 얻었다는 사실만으로 속도를 알 수는 없다.",
      mentions: ["소스", "측정 범위"],
    },
  ],
};
