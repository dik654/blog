// 장면 1 overview, 장면 2 capability, 장면 3 result-contract, 장면 4 effects, 장면 5 execution-loop
/**
 * 글 머리 큰 그림: ai/code-mode-runtime-contracts(3권 7장의 더 읽기 글). 장 흐름(chapter-many-tools)의 "많은 도구" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있고, 이 글에서는 issue 다섯 건에 label을 붙이는 요청이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "많은 도구", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "label 5건", x: C[0], y: R[0] },
  { id: "main", label: "많은 도구", role: "7장의 본 흐름", x: C[1], y: R[0] },
  { id: "br", label: "program", role: "loop로 실행", x: C[1], y: R[1] },
  { id: "cap", label: "허용 도구", role: "read와 write", x: C[0], y: R[1] },
  { id: "result", label: "결과 제한", role: "50행·32KiB", x: C[0], y: R[2] },
  { id: "effect", label: "재시도 집합", role: "#104·#105", x: C[1], y: R[2] },
  { id: "loop", label: "실행 한도", role: "5초·재시도", x: C[0], y: R[3] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "cap" },
  { from: "cap", to: "result" },
  { from: "result", to: "effect" },
  { from: "result", to: "loop" },
] as const;

function upto(count: number) {
  const nodes = NODES.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const edges = EDGES.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight: [nodes[count - 1].id] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cm-contract",
  tag: "7장 갈라짐 · 계약",
  question: "program에 무엇을 맡길까?",
  scenes: [
    {
      label: "program",
      title: "loop는 돌려도 바깥은 그대로다",
      subtitle: "00절 · 비결정성은 남는다",
      diagram: upto(3),
      takeaway: "**program**의 loop는 되풀이돼도 API 응답은 다를 수 있다",
      narration: "요청 하나가 많은 도구 칸에서 갈라진다. 모델이 쓴 program을 runtime이 loop로 실행해도 issue API의 응답과 시간은 매번 다를 수 있다.",
      mentions: ["요청 하나", "많은 도구", "program", "loop"],
    },
    {
      label: "권한",
      title: "타입 검사가 권한을 주지 않는다",
      subtitle: "01절 · 연결한 것만 부른다",
      diagram: upto(4),
      takeaway: "**허용 도구**만 program에 연결한다",
      narration: "허용 도구는 repo의 read와 write뿐이고 shell과 임의 network는 연결하지 않는다. 컴파일이 됐다고 이 범위가 정해지지는 않는다.",
      mentions: ["허용 도구", "read와 write"],
    },
    {
      label: "결과",
      title: "내보낼 때 다시 거른다",
      subtitle: "02절 · 행과 byte를 함께",
      diagram: upto(5),
      takeaway: "**결과 제한**은 행 수와 byte를 함께 건다",
      narration: "결과 제한은 50행·32KiB처럼 두 한도를 함께 둔다. 행 수만 보면 한 행에 큰 값을 실어 보낼 수 있다.",
      mentions: ["결과 제한", "50행·32KiB"],
    },
    {
      label: "재시도",
      title: "#103이 끊기면 다 다시 돌리지 않는다",
      subtitle: "03절 · receipt부터 확인",
      diagram: upto(6),
      takeaway: "**재시도 집합**에는 #104·#105만 남는다",
      narration: "#101과 #102는 성공했고 #103은 결과를 모른다. 재시도 집합에는 시작하지 않은 #104·#105만 남고, #103은 receipt를 먼저 조회한다.",
      mentions: ["재시도 집합", "#104·#105"],
      textOnly: ["#101", "#102", "#103"],
    },
    {
      label: "한도",
      title: "시간을 끊고 error로 고치게 한다",
      subtitle: "04절 · 예산 안에서",
      diagram: upto(7),
      takeaway: "**실행 한도**는 시간과 재시도 횟수를 묶는다",
      narration: "실행 한도는 부를 수 있는 API와 timeout 5초 같은 시간을 정한다. error를 모델에 돌려줘 program을 고치되 재시도 횟수는 예산으로 막는다.",
      mentions: ["실행 한도"],
    },
  ],
};
