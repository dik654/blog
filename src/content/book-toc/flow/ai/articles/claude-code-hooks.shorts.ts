// 장면 1 overview, 2 resolution, 3 security
/**
 * 글 머리 큰 그림: ai/claude-code-hooks(3권 10장의 곁가지 글). 장 흐름(chapter-skills)의 "절차 꾸러미" 칸(C1·R0)에서 갈라진다. zoom.origin은 그 칸 가운데(222, 25)다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "절차 꾸러미", "갈라짐"], origin: { x: 222, y: 25 } } as const;

/** 뱀 모양으로 이어지는 칸. 순서대로 앞 칸과 선으로 잇는다. */
const SLOTS = [
  { id: "req", label: "요청 하나", role: "rm -rf 호출", x: C[0], y: R[0] },
  { id: "main", label: "절차 꾸러미", role: "10장의 본 흐름", x: C[1], y: R[0] },
  { id: "ev", label: "event", role: "PreToolUse", x: C[1], y: R[1] },
  { id: "match", label: "matcher", role: "Bash", x: C[0], y: R[1] },
  { id: "if", label: "if 조건", role: "Bash(rm *)", x: C[0], y: R[2] },
  { id: "run", label: "handler", role: "block-rm.sh", x: C[1], y: R[2] },
  { id: "trust", label: "신뢰 경계", role: "고정할 것", x: C[1], y: R[3] },
] as const;

/** count칸까지 켜고 나머지는 흐리게 둔다. focus 칸을 강조하며 roles는 이 장면에서 바뀌는 칸의 말이다. */
function view(count: number, focus: string, roles: Record<string, string> = {}) {
  const nodes: ShortNode[] = SLOTS.map((slot, i) => ({ ...slot, role: roles[slot.id] ?? slot.role, tone: slot.id === focus ? "accent" : i < count ? "base" : "muted" }));
  const shown = SLOTS.slice(0, count);
  const edges = shown.slice(1).map((slot, i) => ({ from: shown[i].id, to: slot.id, ...(i === 1 ? { label: "갈라짐", dashed: true } : {}) }));
  const into = edges.find((edge) => edge.to === focus);
  return { nodes, edges, pulses: into ? [{ from: into.from, to: into.to, kind: "request" as const }] : [], zoom: ZOOM, highlight: [focus] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cc-hooks",
  tag: "10장 갈라짐 · Hook",
  question: "hook은 언제 도나?",
  scenes: [
    { label: "계약", title: "절차 꾸러미에서 갈라져 Hook을 본다", subtitle: "1절 · event에 붙는 handler", diagram: view(4, "match"), takeaway: "**요청 하나**는 event와 matcher를 먼저 만난다", narration: "요청 하나가 도구를 부르려 한다. 절차 꾸러미에서 갈라져, event와 matcher로 대상을 고르는 Hook을 본다.", mentions: ["요청 하나", "절차 꾸러미", "event", "matcher"] },
    { label: "판정", title: "세 문이 모두 맞아야 handler가 돈다", subtitle: "2절 · event·matcher·if", diagram: view(6, "run"), takeaway: "**handler**는 세 조건이 모두 참일 때만 돈다", narration: "if 조건까지 맞으면 handler인 block-rm.sh가 실행된다. npm test는 여기서 멈춘다.", mentions: ["handler", "if 조건", "block-rm.sh"] },
    { label: "보안", title: "handler도 신뢰해야 하는 code다", subtitle: "3절 · path·권한·실패 방향", diagram: view(7, "trust"), takeaway: "**신뢰 경계** 안의 code라 조건을 고정한다", narration: "block-rm.sh도 code라서 신뢰 경계 안에서 path, 환경, 실패 방향을 고정한다.", mentions: ["신뢰 경계", "block-rm.sh"] },
  ],
};
