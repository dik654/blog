/** 본문 대응: #output-release — 운영 순서 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  g: { id: "g", label: "generate", role: "출력 생성", x: C[0], y: R[0] },
  pa: { id: "pa", label: "parse", role: "문법", x: C[1], y: R[0] },
  sc: { id: "sc", label: "schema", role: "구조", x: C[1], y: R[1] },
  do: { id: "do", label: "domain", role: "업무 규칙", x: C[0], y: R[1] },
  rt: { id: "rt", label: "제한 retry", role: "횟수를 정함", x: C[0], y: R[2] },
  fb: { id: "fb", label: "fallback", role: "unknown·검토", x: C[1], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "g", to: "pa" },
  { from: "pa", to: "sc" },
  { from: "sc", to: "do" },
  { from: "do", to: "rt" },
  { from: "rt", to: "fb" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const SO_RELEASE_SHORT: ShortExplainerSpec = {
  id: "so-release",
  tag: "종료 상태",
  question: "실패하면 어디서 끝내나?",
  scenes: [
    {
      label: "생성",
      title: "출력을 만들고 문법과 구조를 읽는다",
      subtitle: "generate에서 schema까지",
      diagram: draw(["g", "pa", "sc"], ["g", "pa", "sc"]),
      takeaway: "**parse** 다음에 **schema**가 구조를 본다",
      narration: "generate가 낸 출력을 parse가 먼저 읽고, schema가 구조를 검사한다.",
      mentions: ["generate", "parse", "schema"],
    },
    {
      label: "업무",
      title: "업무 규칙은 따로 본다",
      subtitle: "실패한 자리를 따로 남긴다",
      diagram: draw(["g", "pa", "sc", "do"], ["do"]),
      takeaway: "**schema**와 **domain**의 실패는 따로 기록한다",
      narration: "schema를 지난 출력도 domain의 업무 규칙에서 다시 걸릴 수 있다.",
      mentions: ["schema", "domain", "업무 규칙"],
    },
    {
      label: "재시도",
      title: "retry에는 최대 횟수를 둔다",
      subtitle: "원인마다 고치는 방법을 정한다",
      diagram: draw(["g", "pa", "sc", "do", "rt"], ["rt"]),
      takeaway: "**제한 retry**로 tail latency가 폭주하지 않게 한다",
      narration: "검사에 실패하면 제한 retry가 원인에 맞춰 한 번 더 시도한다.",
      mentions: ["제한 retry"],
    },
    {
      label: "종료",
      title: "못 고치면 record를 억지로 채우지 않는다",
      subtitle: "typed 값이나 사람 검토",
      diagram: draw(["g", "pa", "sc", "do", "rt", "fb"], ["fb"]),
      takeaway: "**fallback**이 분명한 끝 상태를 만든다",
      narration: "횟수를 넘으면 fallback으로 typed unknown을 돌려주거나 사람 검토로 보낸다.",
      mentions: ["fallback", "unknown"],
    },
  ],
};
