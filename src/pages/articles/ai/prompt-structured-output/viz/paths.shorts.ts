/** 본문 대응: #output-paths — 세 경로 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  q: { id: "q", label: "요청", role: "같은 schema", x: C[0], y: R[1] },
  po: { id: "po", label: "prompt-only", role: "규칙을 요청", x: C[1], y: R[0] },
  cd: { id: "cd", label: "constrained", role: "token을 제한", x: C[1], y: R[1] },
  rp: { id: "rp", label: "repair", role: "나온 뒤 고침", x: C[1], y: R[2] },
  v: { id: "v", label: "validator", role: "같은 검사", x: C[0], y: R[3] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "q", to: "po" },
  { from: "q", to: "cd" },
  { from: "q", to: "rp" },
  { from: "q", to: "v" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const SO_PATHS_SHORT: ShortExplainerSpec = {
  id: "so-paths",
  tag: "세 경로",
  question: "어느 경로로 만드나?",
  scenes: [
    {
      label: "요청",
      title: "prompt-only는 규칙을 부탁하는 데서 끝난다",
      subtitle: "한 번 성공하면 가장 단순하다",
      diagram: draw(["q", "po"], ["q", "po"]),
      takeaway: "**prompt-only**는 실패가 잦으면 retry가 늘어난다",
      narration: "같은 schema를 담은 요청을 prompt-only로 보내면 모델이 형식을 따르기를 기대할 뿐이다.",
      mentions: ["prompt-only", "요청", "schema"],
    },
    {
      label: "제한",
      title: "constrained는 생성 중에 token을 가린다",
      subtitle: "grammar 처리 비용이 붙는다",
      diagram: draw(["q", "po", "cd"], ["cd"]),
      takeaway: "**constrained** 경로도 의미 오류는 남긴다",
      narration: "constrained decoding은 허용하지 않는 token을 decoder에서 가려 문법 실패를 줄인다.",
      mentions: ["constrained", "token"],
    },
    {
      label: "수리",
      title: "repair는 나온 답을 나중에 고친다",
      subtitle: "call이 하나 더 든다",
      diagram: draw(["q", "po", "cd", "rp"], ["rp"]),
      takeaway: "**repair**는 의미를 몰래 바꿀 수 있어 횟수를 제한한다",
      narration: "repair는 검사에 실패한 output을 parser나 다른 model이 고친 뒤 다시 검증한다.",
      mentions: ["repair"],
    },
    {
      label: "비교",
      title: "세 경로를 같은 validator에 통과시킨다",
      subtitle: "실패율과 p95를 함께 본다",
      diagram: draw(["q", "po", "cd", "rp", "v"], ["v"]),
      takeaway: "**같은 검사**를 지나야 경로끼리 비교가 된다",
      narration: "어느 경로가 늘 가장 빠르다고 할 수 없으니 같은 validator로 결과를 잰다.",
      mentions: ["validator", "같은 검사"],
    },
  ],
};
