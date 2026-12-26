// 장면 1 overview, 2 event-protocol, 3 result-composition, 4 cancellation, 5 release-gate
/**
 * 글 머리 큰 그림: ai/claw-hooks(3권 10장의 곁가지 글). 장 흐름(chapter-skills)의 "절차 꾸러미" 칸(C1·R0)에서 갈라진다. zoom.origin은 그 칸 가운데(222, 25)다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "절차 꾸러미", "갈라짐"], origin: { x: 222, y: 25 } } as const;

/** 뱀 모양으로 이어지는 칸. 순서대로 앞 칸과 선으로 잇는다. */
const SLOTS = [
  { id: "req", label: "요청 하나", role: "git push main", x: C[0], y: R[0] },
  { id: "main", label: "절차 꾸러미", role: "10장의 본 흐름", x: C[1], y: R[0] },
  { id: "ev", label: "PreToolUse", role: "실행 전 검문", x: C[1], y: R[1] },
  { id: "proto", label: "JSON 전달", role: "sh -lc", x: C[0], y: R[1] },
  { id: "merge", label: "결과 합성", role: "Ask 뒤 Deny", x: C[0], y: R[2] },
  { id: "cancel", label: "취소", role: "child kill", x: C[1], y: R[2] },
  { id: "gate", label: "배포 검사", role: "base·candidate", x: C[1], y: R[3] },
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
  id: "flow-claw-hooks",
  tag: "10장 갈라짐 · 실행",
  question: "hook이 막으면?",
  scenes: [
    { label: "검문", title: "절차 꾸러미에서 갈라져 검문을 본다", subtitle: "1절 · tool 실행에 끼어든다", diagram: view(3, "ev"), takeaway: "**요청 하나**는 executor 전에 PreToolUse를 지난다", narration: "요청 하나가 git push를 하려 한다. 절차 꾸러미에서 갈라져 PreToolUse 검문을 본다.", mentions: ["요청 하나", "절차 꾸러미", "PreToolUse", "git push"] },
    { label: "전달", title: "command는 JSON을 받아 차례로 돈다", subtitle: "2절 · matcher와 순차 실행", diagram: view(4, "proto"), takeaway: "**JSON 전달** 뒤 exit와 stdout으로 답한다", narration: "맞는 command에 JSON 전달을 하고 sh -lc로 하나씩 실행한다.", mentions: ["JSON 전달", "sh -lc"] },
    { label: "합성", title: "뒤 값이 덮고 Deny에서 멈춘다", subtitle: "3절 · Ask 뒤 Deny", diagram: view(5, "merge"), takeaway: "**결과 합성**은 가장 엄격한 값 고르기가 아니다", narration: "첫 hook의 Ask 뒤에 Deny가 오면 결과 합성이 거기서 끝나고 executor는 불리지 않는다.", mentions: ["결과 합성", "Deny"] },
    { label: "취소", title: "child를 끝내도 자손은 남을 수 있다", subtitle: "4절 · kill과 wait의 범위", diagram: view(6, "cancel"), takeaway: "**취소**가 외부 effect까지 지우지는 않는다", narration: "취소하면 child kill 뒤 wait하지만 background 자손과 외부 변경은 따로 확인한다.", mentions: ["취소", "child kill"] },
    { label: "배포", title: "깨진 입력으로 먼저 시험한다", subtitle: "5절 · 호출 수와 정리", diagram: view(7, "gate"), takeaway: "**배포 검사**는 새는 실행이 없는지 센다", narration: "배포 검사는 같은 조건에서 base와 candidate의 executor 호출 수와 정리 상태를 견준다.", mentions: ["배포 검사", "base", "candidate"] },
  ],
};
