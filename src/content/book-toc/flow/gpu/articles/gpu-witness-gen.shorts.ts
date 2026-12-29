// 장면 1 overview, 장면 2 dataflow-dag, 장면 3 frontier-schedule, 장면 4 residency-plan, 장면 5 release-gate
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

const zoom = { path: ["3권 응용과 회로", "결과 확인", "입력 준비"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp44-main", tag: "입력 준비", question: "입력 3에서 72까지 무엇을 기다릴까?",
  scenes: [
    {
      label: "입력", title: "덧셈도 바로 시작한다", subtitle: "3으로 두 값을 한꺼번에 구할까?",
      diagram: { ...draw([["실행 기록", "x=3"], ["제곱", "3×3=9"], ["덧셈", "3+5=8"], ["곱하기", "9×8=72"]]), zoom },
      takeaway: "곱하기로 72를 만든다",
      narration: "3을 제곱하면 9다. 이 계산은 다른 값을 기다릴 필요가 없다. 덧셈의 결과 8까지 준비되면 곱하기를 시작한다. 9와 8을 곱하면 72다.",
      mentions: ["제곱", "덧셈", "곱하기"],
    },
    {
      label: "순서", title: "1단계에 9와 8을 얻는다", subtitle: "어떤 값이 있어야 2단계로 갈까?",
      diagram: { ...draw([["실행 기록", "시작 대기"], ["0단계", "입력 3과 5"], ["1단계", "9와 8"], ["2단계", "결과 72"]]), zoom },
      takeaway: "2단계에서 72를 얻는다",
      narration: "0단계에는 입력 3과 상수 5가 있다. 앞에서 받아야 할 결과가 없다. 9와 8이 둘 다 나온 뒤인 2단계에서 두 수를 곱한다. 나중에 준비된 값의 바로 다음 단계다.",
      mentions: ["0단계", "9와 8", "2단계"],
    },
    {
      label: "시간", title: "세 연산은 앞의 결과가 필요하다", subtitle: "연산 여덟 개를 넷이 맡는다면?",
      diagram: { ...draw([["실행 기록", "연산 8개"], ["분배", "8÷4=2"], ["최장 경로", "세 연산"], ["하한", "최소 세 단계"]]), zoom },
      takeaway: "하한은 세 단계다",
      narration: "여덟 연산을 네 작업자에게 고르게 분배하면 한 명당 두 개다. 앞의 값이 필요한 세 연산은 차례로 계산한다. 실행 시간의 하한은 세 단계이고 실제로는 더 걸릴 수 있다.",
      mentions: ["분배", "세 연산", "하한"],
    },
    {
      label: "메모리", title: "명령과 상수에 160바이트를 쓴다", subtitle: "지금 필요한 공간은 얼마일까?",
      diagram: { ...draw([["실행 기록", "값 10개"], ["중간값", "320바이트"], ["명령과 상수", "160바이트"], ["전체", "864바이트"]]), zoom },
      takeaway: "전체 합은 864바이트다",
      narration: "다시 읽을 중간값 열 개가 한 개에 32바이트씩 320바이트다. 명령과 상수 160바이트에 임시 공간 128바이트와 실행 환경의 256바이트까지 포함하면 전체는 864바이트다.",
      mentions: ["중간값", "320바이트", "명령과 상수", "160바이트", "전체", "864바이트"],
    },
    {
      label: "승인", title: "검증을 통과한 수는 98개다", subtitle: "두 개가 검증에 실패하면?",
      diagram: { ...draw([["실행 기록", "입력 100개"], ["실패", "2개"], ["통과", "98개"], ["초당", "196개"]]), zoom },
      takeaway: "초당 196개를 처리했다",
      narration: "100개 중 마지막 검증에서 실패한 두 개는 빼고 센다. 검증을 통과한 98개를 걸린 시간 0.5초로 나누면 초당 196개다.",
      mentions: ["실패", "통과", "98개", "초당", "196개"],
    },
  ],
};
