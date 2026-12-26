/** 본문 대응: #read-write — 현재 쓰기와 hardening 목표의 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  r: { id: "r", label: "read", role: "digest h1", x: C[0], y: R[0] },
  o: { id: "o", label: "다른 쓰기", role: "파일이 h2로", x: C[1], y: R[0] },
  e: { id: "e", label: "edit_file", role: "첫 match 교체", x: C[1], y: R[1] },
  cmp: { id: "cmp", label: "digest 비교", role: "아직 목표", x: C[0], y: R[1] },
  rn: { id: "rn", label: "rename", role: "원자 교체 목표", x: C[0], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "r", to: "o" },
  { from: "o", to: "e" },
  { from: "e", to: "cmp" },
  { from: "cmp", to: "rn" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const FO_VERSION_SHORT: ShortExplainerSpec = {
  id: "fo-version",
  tag: "읽기·쓰기",
  question: "낡은 edit는 막히나?",
  scenes: [
    {
      label: "변경",
      title: "수정이 도착하기 전에 파일이 바뀐다",
      subtitle: "다른 process의 쓰기",
      diagram: draw(["r", "o", "e"], ["r", "o", "e"]),
      takeaway: "지금의 **edit_file**은 h1과 h2를 비교하지 않는다",
      narration: "agent가 read한 뒤 다른 쓰기가 파일을 h2로 바꿔도 edit_file은 첫 match를 바꿔 곧바로 쓴다.",
      mentions: ["edit_file", "다른 쓰기", "read", "h2", "첫 match"],
    },
    {
      label: "비교",
      title: "개선안은 digest를 조건으로 받는다",
      subtitle: "다르면 stale input",
      diagram: draw(["r", "o", "e", "cmp"], ["cmp"]),
      takeaway: "**digest 비교**는 아직 구현이 아니라 목표다",
      narration: "digest 비교를 넣으면 h1과 h2가 다를 때 덮어쓰지 않고 새로 읽게 한다.",
      mentions: ["digest 비교"],
    },
    {
      label: "교체",
      title: "통과하면 임시 파일을 rename한다",
      subtitle: "한 파일의 원자성만 보장",
      diagram: draw(["r", "o", "e", "cmp", "rn"], ["rn"]),
      takeaway: "**rename**은 여러 파일의 transaction이 아니다",
      narration: "통과한 내용은 temporary file에 쓰고 rename해 한 파일을 한순간에 바꾼다.",
      mentions: ["rename"],
    },
  ],
};
