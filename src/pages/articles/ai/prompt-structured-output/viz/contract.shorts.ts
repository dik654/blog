/** 본문 대응: #structured-output — 설계·강제·세 검사 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const NODES: Record<string, ShortNode> = {
  p: { id: "p", label: "prompt 설계", role: "모양을 알려 줌", x: C[0], y: R[0] },
  d: { id: "d", label: "decoder 강제", role: "token을 제한", x: C[1], y: R[0] },
  s: { id: "s", label: "답 문자열", role: "JSON처럼 보임", x: C[1], y: R[1] },
  pa: { id: "pa", label: "parse", role: "JSON 문법", x: C[0], y: R[1] },
  sc: { id: "sc", label: "schema", role: "필드와 타입", x: C[0], y: R[2] },
  do: { id: "do", label: "domain", role: "실제 ID·근거", x: C[1], y: R[2] },
  r: { id: "r", label: "record", role: "받는 쪽에 전달", x: C[1], y: R[3] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "p", to: "d" },
  { from: "d", to: "s" },
  { from: "s", to: "pa" },
  { from: "pa", to: "sc" },
  { from: "sc", to: "do" },
  { from: "do", to: "r" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh };
}

export const SO_CONTRACT_SHORT: ShortExplainerSpec = {
  id: "so-contract",
  tag: "출력 계약",
  question: "어디서 무엇을 막나?",
  scenes: [
    {
      label: "만들기",
      title: "설계는 알려 주고 decoder는 막는다",
      subtitle: "두 층은 막는 실패가 다르다",
      diagram: draw(["p", "d", "s"], ["p", "d", "s"]),
      takeaway: "**답 문자열**은 두 층을 거쳐도 검사해야 한다",
      narration: "prompt 설계는 모양을 알려 주기만 하고, decoder 강제는 생성 중에 token을 제한한다. 그렇게 나온 답 문자열은 아직 검사 전이다.",
      mentions: ["prompt 설계", "decoder 강제", "답 문자열", "token"],
    },
    {
      label: "문법",
      title: "parse 다음에 필드와 타입을 본다",
      subtitle: "문법과 구조는 다른 질문이다",
      diagram: draw(["p", "d", "s", "pa", "sc"], ["pa", "sc"]),
      takeaway: "**parse**를 통과해도 **schema**에서 걸릴 수 있다",
      narration: "parse는 JSON 문법을 읽고, schema는 필드와 타입을 검사한다.",
      mentions: ["parse", "schema", "JSON 문법", "필드"],
    },
    {
      label: "업무",
      title: "domain 검사까지 지나야 record다",
      subtitle: "실제 ID와 근거를 따진다",
      diagram: draw(["p", "d", "s", "pa", "sc", "do", "r"], ["do", "r"]),
      takeaway: "**domain**을 통과한 record만 받는 쪽에 넘긴다",
      narration: "domain 검사는 상품 ID가 실제로 있는지, 근거가 원문에 있는지를 본다. 통과해야 record가 된다.",
      mentions: ["domain", "record", "근거"],
    },
  ],
};
