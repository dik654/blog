/** 본문 대응: #overview — 찾기·읽기·수정 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  w: { id: "w", label: "저장소", role: "파일이 많다", x: C[0], y: R[0] },
  g: { id: "g", label: "glob", role: "이름으로 후보", x: C[1], y: R[0] },
  gr: { id: "gr", label: "grep", role: "내용으로 좁힘", x: C[1], y: R[1] },
  r: { id: "r", label: "read", role: "필요한 구간", x: C[0], y: R[1] },
  e: { id: "e", label: "edit", role: "정확한 대상", x: C[0], y: R[2] },
  bd: { id: "bd", label: "경계 검사", role: "workspace 안", x: C[1], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "w", to: "g" },
  { from: "g", to: "gr" },
  { from: "gr", to: "r" },
  { from: "r", to: "e" },
  { from: "e", to: "bd" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const FO_FLOW_SHORT: ShortExplainerSpec = {
  id: "fo-flow",
  tag: "파일 도구",
  question: "파일은 어떻게 고치나?",
  scenes: [
    {
      label: "찾기",
      title: "이름으로 고르고 내용으로 좁힌다",
      subtitle: "전부 읽지 않는다",
      diagram: draw(["w", "g", "gr"], ["w", "g", "gr"]),
      takeaway: "**glob**과 **grep**이 후보를 차례로 좁힌다",
      narration: "저장소 전체를 읽는 대신 glob으로 이름 후보를 찾고 grep으로 내용을 확인한다.",
      mentions: ["glob", "grep", "저장소"],
    },
    {
      label: "읽기",
      title: "필요한 line 구간만 가져온다",
      subtitle: "offset과 limit",
      diagram: draw(["w", "g", "gr", "r"], ["r"]),
      takeaway: "**read**는 필요한 구간만 읽는다",
      narration: "read는 offset과 limit으로 필요한 구간을 가져온다.",
      mentions: ["read", "필요한 구간"],
    },
    {
      label: "수정",
      title: "정확한 대상을 확인하고 고친다",
      subtitle: "경계 안인지도 본다",
      diagram: draw(["w", "g", "gr", "r", "e", "bd"], ["e", "bd"]),
      takeaway: "**edit**는 대상과 경계를 함께 확인해야 한다",
      narration: "edit는 고칠 위치를 확인하고, 경계 검사는 대상이 workspace 안인지 판정한다.",
      mentions: ["edit", "경계 검사", "workspace"],
    },
  ],
};
