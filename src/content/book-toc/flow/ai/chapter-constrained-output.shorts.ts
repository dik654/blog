import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

// 14.1의 작은 배열 문법에서 출발한다. 14.2의 숫자 필드와 14.3의 도구 호출은
// 각각 다른 규칙을 쓰므로, 기호를 토큰·요청으로 확대할 때 입력 예도 함께 바꾼다.
const path: ShortNode[] = [
  { id: "prefix", label: "쓴 글자", role: "배열의 시작 [0", x: C[0], y: R[0] },
  { id: "grammar", label: "문법", role: "다음 기호", x: C[1], y: R[0] },
  { id: "mask", label: "토큰 마스크", role: "후보마다 검사", x: C[1], y: R[1] },
  { id: "policy", label: "요청별 검사", role: "내용과 권한", x: C[0], y: R[1] },
];

function follow(i: number, roles: string[]): ShortDiagram {
  const nodes = path.map((node, j): ShortNode => ({
    ...node, role: roles[j] ?? node.role,
    tone: j === i ? "accent" : j < i ? "base" : "muted",
  }));
  const edges = nodes.slice(1, i + 1).map(({ id }, j) => ({ from: nodes[j].id, to: id }));
  return {
    nodes, edges, pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" })),
    highlight: [nodes[i].id],
    zoom: { path: ["1권 이론", "늘리고 바꾸기", "출력 형식"], origin: { x: 222, y: 25 } },
  };
}

export const CONSTRAINED_OUTPUT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-output-shape",
  tag: "14장 출력 형식",
  question: "다음 기호를 고르는 일에서 도구 실행까지 무엇을 확인할까?",
  scenes: [
    {
      label: "출발", title: "배열을 [0까지 썼다",
      subtitle: "모델이 다음 토큰을 고르기 직전",
      diagram: follow(0, []),
      takeaway: "**쓴 글자** 뒤에 무엇이 올 수 있을까?",
      narration: "배열의 시작 [0까지 쓴 글자가 있다. 문법으로 다음 기호를 정하고 토큰 마스크로 후보를 거른다. 도구를 부를 때는 요청별 검사도 필요하다.",
      mentions: ["쓴 글자", "배열의 시작 [0", "문법", "토큰 마스크", "요청별 검사"],
    },
    {
      label: "문법", title: "배열을 닫거나 원소를 더 넣는다",
      subtitle: "14.1절 · 원소가 0 또는 1인 작은 문법",
      diagram: follow(1, ["배열의 시작 [0", "] 또는 쉼표"]),
      takeaway: "**문법**이 허용하는 다음 기호는 두 개다",
      narration: "지금까지 쓴 글자는 배열의 시작 [0이다. 이 문법에서는 ] 또는 쉼표가 올 수 있다. ]는 배열을 닫고 쉼표는 다음 원소를 예고한다.",
      mentions: ["쓴 글자", "배열의 시작 [0", "문법", "] 또는 쉼표"],
    },
    {
      label: "토큰", title: "공백과 숫자, 닫는 괄호가 한 토큰일 수 있다",
      subtitle: "14.2절 · 나이 필드에 정수를 쓰는 예",
      diagram: follow(2, ['{"age":', "정수와 끝 기호", "허용 0번과 2번"]),
      takeaway: "**토큰 마스크**는 후보 전체를 검사한 결과다",
      narration: '이번에 쓴 글자는 {"age": 이다. 이 문법은 정수와 끝 기호를 받는다. 토큰 마스크에 허용 0번과 2번이 남는다. 0번은 공백과 42 뒤에 닫는 중괄호까지 붙어 있다.',
      mentions: ["쓴 글자", "문법", "토큰 마스크", "허용 0번과 2번"],
    },
    {
      label: "실행", title: "형식에 맞는 결제 요청을 바로 실행해도 될까?",
      subtitle: "14.3절 · 요청마다 달라지는 검사",
      diagram: follow(3, ["도구 호출", "결제 요청 형식", "요청마다 갱신", "내용과 권한"]),
      takeaway: "**요청별 검사**로 금액과 실행 권한까지 확인한다",
      narration: "도구 호출에서 문법이 같아도 토큰 마스크는 요청마다 갱신한다. 결제 요청 형식을 지켰어도 내용과 권한을 확인해야 한다. 요청별 검사에서 금액이나 권한이 조건에 맞지 않으면 실행을 막는다.",
      mentions: ["도구 호출", "문법", "토큰 마스크", "요청별 검사", "내용과 권한"],
    },
  ].map(withBranches("constrained-output")),
};
