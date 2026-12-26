// 장면 1 overview, 장면 2 dispatch, 장면 3 permission-gating, 장면 4 plugin-tools
/**
 * 글 머리 큰 그림: ai/claw-tool-system(3권 2장의 사례 글. 장 흐름의 "도구 계약" 칸에서 갈라진다. 로그인 401 요청의 tool call이 host의 검사를 지나 실행 증거가 된다.)
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 계약", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: Record<string, ShortNode> = {
  req: { id: "req", label: "요청 하나", role: "로그인 401 고쳐", x: C[0], y: R[0] },
  main: { id: "main", label: "도구 계약", role: "2장의 본 흐름", x: C[1], y: R[0] },
  br: { id: "br", label: "tool system", role: "제안과 실행", x: C[1], y: R[1] },
  d: { id: "d", label: "dispatch", role: "결과까지 한 길", x: C[0], y: R[1] },
  p: { id: "p", label: "permission", role: "실제 effect", x: C[0], y: R[2] },
  x: { id: "x", label: "plugin·MCP", role: "출처를 보존", x: C[1], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "d" },
  { from: "d", to: "p" },
  { from: "p", to: "x" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-claw-tools",
  tag: "2장 갈라짐 · 사례",
  question: "제안은 언제 실행되나?",
  scenes: [
    {
      label: "제안",
      title: "모델의 tool call은 아직 제안일 뿐이다",
      subtitle: "1절 · 일곱 경계",
      diagram: draw(["req", "main", "br"], ["req", "main", "br"]),
      takeaway: "**tool system**이 제안과 실제 실행을 나눈다",
      narration: "요청 하나가 도구 계약에서 갈라져 tool system의 실제 코드를 본다. 모델의 제안은 host의 검사를 지나야 실행된다.",
      mentions: ["요청 하나", "도구 계약", "tool system", "제안"],
    },
    {
      label: "조회",
      title: "이름을 찾고 결과를 돌려주기까지",
      subtitle: "2절 · 한 실행 계약",
      diagram: draw(["req", "main", "br", "d"], ["d"]),
      takeaway: "모든 call을 한 **dispatch** 계약에 태우는 것이 목표다",
      narration: "dispatch 계약은 registry에서 tool을 찾아 입력을 검사하고 결과에 receipt를 남긴다. pinned source는 runtime과 MCP tool을 따로 분기한다.",
      mentions: ["dispatch", "결과"],
    },
    {
      label: "권한",
      title: "이번 arguments의 effect를 판정한다",
      subtitle: "3절 · allow, deny, ask",
      diagram: draw(["req", "main", "br", "d", "p"], ["p"]),
      takeaway: "**permission**은 executor보다 앞에서 막는다",
      narration: "permission은 tool 이름이 아니라 이번 호출이 만들 실제 effect를 보고 허용 여부를 정한다.",
      mentions: ["permission", "실제 effect"],
    },
    {
      label: "출처",
      title: "plugin과 MCP도 같은 표면에 올린다",
      subtitle: "4절 · lifecycle은 따로",
      diagram: draw(["req", "main", "br", "d", "p", "x"], ["x"]),
      takeaway: "**plugin·MCP**의 출처와 세대는 지우지 않는다",
      narration: "plugin·MCP는 같은 tool 목록으로 보여도 출처와 lifecycle을 기록에 남겨야 한다.",
      mentions: ["plugin·MCP", "출처"],
    },
  ],
};
