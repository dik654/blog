// 장면 1 overview, 장면 2 load-order, 장면 3 memory-compaction
/**
 * 글 머리 큰 그림: ai/claude-code-instructions-memory(3권 8장의 사례 글). 장 흐름(chapter-memory)의 "세션 너머" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 아래로 src/auth/token.ts를 열 때 모이는 글을 한 칸씩 더한다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "세션 너머", "갈라짐"], origin: { x: 222, y: 25 } } as const;

const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "token.ts 열기", x: C[0], y: R[0] },
  { id: "main", label: "세션 너머", role: "8장의 본 흐름", x: C[1], y: R[0] },
  { id: "br", label: "지시와 메모", role: "참고하는 글", x: C[1], y: R[1] },
  { id: "wide", label: "넓은 source", role: "조직·개인·팀", x: C[0], y: R[1] },
  { id: "path", label: "auth rule", role: "파일 읽을 때", x: C[0], y: R[2] },
  { id: "auto", label: "auto memory", role: "Claude의 note", x: C[1], y: R[2] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "wide" },
  { from: "wide", to: "path" },
  { from: "path", to: "auto" },
] as const;

function frame(show: readonly string[], hot: string, roles: Record<string, string> = {}) {
  const nodes = NODES.filter((n) => show.includes(n.id)).map((n): ShortNode => ({ ...n, role: roles[n.id] ?? n.role, tone: n.id === hot ? "accent" : "base" }));
  const edges = EDGES.filter((e) => show.includes(e.from) && show.includes(e.to));
  const into = edges.filter((e) => e.to === hot).map((e) => ({ from: e.from, to: e.to, kind: "request" as const }));
  return { nodes, edges, pulses: into, zoom: ZOOM, highlight: [hot] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cc-memory",
  tag: "8장 갈라짐 · 지시",
  question: "무엇을 참고하나?",
  scenes: [
    {
      label: "글의 자리",
      title: "세션 너머에서 갈라져 지시 글을 본다",
      subtitle: "1절 · 참고이지 강제가 아님",
      diagram: frame(["req", "main", "br"], "br"),
      takeaway: "**지시와 메모**는 참고하는 글이다",
      narration: "요청 하나가 token.ts를 열면 model은 지시와 메모를 참고한다. 이 글은 누가 썼고 언제 실리는지를 나눠 보며, 그 글이 실행을 막지는 않는다.",
      mentions: ["요청 하나", "token.ts", "지시와 메모"],
    },
    {
      label: "싣는 순서",
      title: "넓은 글부터, 파일 규칙은 읽을 때",
      subtitle: "2절 · 순서대로 이어 붙임",
      diagram: frame(["req", "main", "br", "wide", "path"], "path"),
      takeaway: "**auth rule**은 그 파일을 읽어야 붙는다",
      narration: "조직·개인·팀의 넓은 source가 먼저 이어지고, src/auth의 auth rule은 그 파일을 읽을 때 뒤에 붙는다.",
      mentions: ["넓은 source", "auth rule", "조직"],
    },
    {
      label: "남는 것",
      title: "규칙과 배운 note는 주인이 다르다",
      subtitle: "3절 · compaction 경계",
      diagram: frame(["req", "main", "br", "wide", "path", "auto"], "auto"),
      takeaway: "**auto memory**는 검토한 정본이 아니다",
      narration: "auto memory는 Claude가 쓴 note이고 첫 200줄 또는 25KB만 실린다. 꼭 지킬 규칙은 auto memory가 아니라 짧은 지시에 둔다.",
      mentions: ["auto memory", "Claude"],
      textOnly: ["200줄"],
    },
  ],
};
