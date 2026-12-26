/** 본문 대응: #json-mode-boundary — JSON mode 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  m: { id: "m", label: "JSON mode", role: "decoder 옵션", x: C[0], y: R[0] },
  o: { id: "o", label: "출력", role: "result: true", x: C[1], y: R[0] },
  pa: { id: "pa", label: "parse", role: "문법 통과", x: C[1], y: R[1] },
  sc: { id: "sc", label: "schema 검사", role: "필드를 확인", x: C[0], y: R[1] },
  x: { id: "x", label: "status 없음", role: "누락을 발견", x: C[0], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "m", to: "o" },
  { from: "o", to: "pa" },
  { from: "pa", to: "sc" },
  { from: "sc", to: "x" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const SO_JSON_MODE_SHORT: ShortExplainerSpec = {
  id: "so-json-mode",
  tag: "JSON mode",
  question: "문법이면 충분한가?",
  scenes: [
    {
      label: "옵션",
      title: "JSON mode를 켠 출력이 나온다",
      subtitle: "언제나 문법에 맞는다",
      diagram: draw(["m", "o", "pa"], ["m", "o", "pa"]),
      takeaway: "**JSON mode**는 parse되는 JSON을 내게 한다",
      narration: "JSON mode를 켠 출력은 result: true처럼 문법에 맞아서 parse를 지난다.",
      mentions: ["JSON mode", "result: true", "parse"],
    },
    {
      label: "통과",
      title: "문법만 보고 지나간 것이다",
      subtitle: "필드는 아직 안 봤다",
      diagram: draw(["m", "o", "pa"], []),
      takeaway: "**문법 통과**가 필요한 필드까지 보장하지는 않는다",
      narration: "parse는 성공하지만 어떤 필드가 있어야 하는지는 아직 아무도 보지 않았다.",
      mentions: ["parse", "문법 통과"],
    },
    {
      label: "누락",
      title: "schema 검사가 status 누락을 잡는다",
      subtitle: "그래서 검사를 남겨 둔다",
      diagram: draw(["m", "o", "pa", "sc", "x"], ["sc", "x"], ["x"]),
      takeaway: "**schema 검사**를 JSON mode 뒤에도 그대로 둔다",
      narration: "schema 검사에서야 status 없음이 드러난다. JSON mode 혼자서는 이 누락을 막지 못한다.",
      mentions: ["schema 검사", "status 없음", "JSON mode"],
    },
  ],
};
