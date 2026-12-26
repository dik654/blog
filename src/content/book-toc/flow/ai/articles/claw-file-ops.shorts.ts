// 장면 1 overview, 장면 2 read-write, 장면 3 search, 장면 4 boundary
/**
 * 글 머리 큰 그림: ai/claw-file-ops(3권 2장의 사례 글. 장 흐름의 "도구 계약" 칸에서 갈라진다. auth.ts를 고치는 요청이 파일 도구의 읽기·검색·경계를 지난다.)
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 계약", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: Record<string, ShortNode> = {
  req: { id: "req", label: "요청 하나", role: "auth.ts 고쳐", x: C[0], y: R[0] },
  main: { id: "main", label: "도구 계약", role: "2장의 본 흐름", x: C[1], y: R[0] },
  br: { id: "br", label: "파일 도구", role: "탐색과 변경", x: C[1], y: R[1] },
  v: { id: "v", label: "version", role: "h1과 h2", x: C[0], y: R[1] },
  s: { id: "s", label: "검색 범위", role: "glob·grep", x: C[0], y: R[2] },
  b: { id: "b", label: "경계 검사", role: "실제 open", x: C[1], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "v" },
  { from: "v", to: "s" },
  { from: "s", to: "b" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-claw-files",
  tag: "2장 갈라짐 · 사례",
  question: "파일을 안전히 고치나?",
  scenes: [
    {
      label: "나눔",
      title: "파일 도구는 탐색과 변경을 나눈다",
      subtitle: "1절 · 작은 연산",
      diagram: draw(["req", "main", "br"], ["req", "main", "br"]),
      takeaway: "**파일 도구**는 찾고, 읽고, 고치는 일을 따로 한다",
      narration: "요청 하나가 도구 계약에서 갈라져 파일 도구를 본다. 후보를 좁히고 필요한 구간을 읽은 뒤에 고친다.",
      mentions: ["요청 하나", "도구 계약", "파일 도구"],
    },
    {
      label: "버전",
      title: "읽은 뒤 파일이 바뀔 수 있다",
      subtitle: "2절 · 현재와 목표",
      diagram: draw(["req", "main", "br", "v"], ["v"]),
      takeaway: "지금 구현은 **version** 조건 없이 바로 쓴다",
      narration: "version이 h1에서 h2로 바뀌어도 edit는 비교하지 않는다. 비교는 개선 목표다.",
      mentions: ["version", "h1", "h2"],
    },
    {
      label: "검색",
      title: "이름과 내용으로 후보를 줄인다",
      subtitle: "3절 · 상한과 순서",
      diagram: draw(["req", "main", "br", "v", "s"], ["s"]),
      takeaway: "**검색 범위**의 offset은 cursor가 아니다",
      narration: "검색 범위는 glob·grep으로 좁히며, 결과의 offset은 저장소 변경을 알지 못한다.",
      mentions: ["검색 범위", "glob·grep"],
    },
    {
      label: "경계",
      title: "열리는 대상이 workspace 안이어야 한다",
      subtitle: "4절 · 검사와 사용 사이",
      diagram: draw(["req", "main", "br", "v", "s", "b"], ["b"]),
      takeaway: "**경계 검사**와 실제 open 사이에 틈이 남는다",
      narration: "경계 검사는 canonical path를 확인하지만 실제 open까지 묶지 못해 경합이 남는다.",
      mentions: ["경계 검사", "실제 open"],
    },
  ],
};
