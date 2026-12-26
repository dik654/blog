// 장면 1 overview, 2 predict, 3 map, 4 hook, 5 skill, 6 guardrail, 7 verifier, 8 trace, 9 code, 10 failure-matrix, 11 official-docs, 12 limits (복습 절 prediction-questions 제외)
/**
 * 글 머리 큰 그림: ai/agent-extension-boundaries(3권 10장의 더 읽기 글). 장 흐름(chapter-skills)의 "절차 꾸러미" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 운영 DB에 열을 더하는 요청이 네 판정을 지나 세 결과로 갈리는 모습을 한 칸씩 채운다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "절차 꾸러미", "갈라짐"], origin: { x: 222, y: 25 } } as const;

/** 뱀 모양으로 이어지는 칸. 순서대로 앞 칸과 선으로 잇는다. */
const SLOTS = [
  { id: "req", label: "요청 하나", role: "status 열 추가", x: C[0], y: R[0] },
  { id: "main", label: "절차 꾸러미", role: "10장의 본 흐름", x: C[1], y: R[0] },
  { id: "hook", label: "Hook", role: "사건에 반응", x: C[1], y: R[1] },
  { id: "skill", label: "Skill", role: "작업 순서", x: C[0], y: R[1] },
  { id: "guard", label: "Guardrail", role: "허용·거부", x: C[0], y: R[2] },
  { id: "exec", label: "executor", role: "fx-9001", x: C[1], y: R[2] },
  { id: "ver", label: "Verifier", role: "1,200행", x: C[1], y: R[3] },
  { id: "out", label: "세 결과", role: "상태 이름", x: C[0], y: R[3] },
] as const;

/** count칸까지 켜고 나머지는 흐리게 둔다. focus 칸을 강조하며 roles는 이 장면에서 바뀌는 칸의 말이다. */
function view(count: number, focus: string, roles: Record<string, string> = {}) {
  const nodes: ShortNode[] = SLOTS.map((slot, i) => ({ ...slot, role: roles[slot.id] ?? slot.role, tone: slot.id === focus ? "accent" : i < count ? "base" : "muted" }));
  const shown = SLOTS.slice(0, count);
  const edges = shown.slice(1).map((slot, i) => ({ from: shown[i].id, to: slot.id, ...(slot.id === "hook" ? { label: "갈라짐", dashed: true } : {}) }));
  const into = edges.find((edge) => edge.to === focus);
  return { nodes, edges, pulses: into ? [{ from: into.from, to: into.to, kind: "request" as const }] : [], zoom: ZOOM, highlight: [focus] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ext-bound",
  tag: "10장 갈라짐 · 경계",
  question: "누가 무엇을 정하나?",
  scenes: [
    { label: "요청", title: "절차 꾸러미에서 갈라져 책임을 본다", subtitle: "1절 · 운영 DB 변경", diagram: view(2, "req"), takeaway: "**요청 하나**에는 절차 말고도 정할 것이 있다", narration: "요청 하나가 운영 DB에 열을 더해 달라고 한다. 절차 꾸러미에서 갈라져, 읽는 것과 허락하는 것을 따로 본다.", mentions: ["요청 하나", "절차 꾸러미"] },
    { label: "예측", title: "실행 전에 세 결과를 맞혀 본다", subtitle: "2절 · 거부·불합격·그대로", diagram: view(2, "main", { main: "세 결과 예측" }), takeaway: "**요청 하나**의 운명을 먼저 적어 둔다", narration: "요청 하나를 두고 승인이 없을 때, 1,199행일 때, 허용 문장이 있을 때 어떻게 되는지 세 결과 예측을 해 본다.", mentions: ["요청 하나", "세 결과 예측"] },
    { label: "네 장치", title: "네 장치는 질문이 다르다", subtitle: "3절 · 반응·방법·허용·합격", diagram: view(4, "hook"), takeaway: "**Hook**과 **Skill**은 반응과 방법을 맡는다", narration: "갈라진 길에 Hook과 Skill이 먼저 놓인다. 뒤의 두 장치는 허용과 합격을 따로 판정한다.", mentions: ["Hook", "Skill"] },
    { label: "Hook", title: "Hook이 문자열을 먼저 맞춘다", subtitle: "4절 · 권한은 만들지 않는다", diagram: view(4, "hook", { hook: "문자열 정규화" }), takeaway: "**Hook**의 반응은 권한이 아니다", narration: "Hook은 resource 문자열을 정규화한다. 이 자동 반응만으로 쓰기 권한이 생기지는 않는다.", mentions: ["Hook", "정규화"] },
    { label: "Skill", title: "Skill이 절차를 펼친다", subtitle: "5절 · 필요할 때 읽기", diagram: view(4, "skill", { skill: "backup→count" }), takeaway: "**Skill**은 순서를 알려 줄 뿐이다", narration: "Skill은 backup에서 count를 거치는 작업 순서를 필요할 때 펼친다. 지침 문장은 승인을 대신하지 않는다.", mentions: ["Skill", "count"] },
    { label: "Guardrail", title: "Guardrail이 실행 전에 확인한다", subtitle: "6절 · APR-42", diagram: view(5, "guard", { guard: "APR-42 확인" }), takeaway: "**Guardrail**은 없으면 거부하고 멈춘다", narration: "Guardrail은 executor를 부르기 전에 APR-42 확인을 한다. 다르면 effect가 시작되지 않는다.", mentions: ["Guardrail", "APR-42 확인"] },
    { label: "Verifier", title: "실행 뒤 상태를 확인한다", subtitle: "7절 · 행 수와 rollback", diagram: view(7, "ver"), takeaway: "**Verifier**는 1,200행이 남았는지 본다", narration: "executor가 fx-9001을 남기면 Verifier가 1,200행과 rollback 시험을 확인한다.", mentions: ["executor", "Verifier", "1,200행"] },
    { label: "세 경로", title: "같은 요청이 세 결과로 갈린다", subtitle: "8절 · 합격·거부·불합격", diagram: view(8, "out", { out: "합격·거부·탈락" }), takeaway: "**세 결과**는 멈춘 자리가 다르다", narration: "승인과 행 수에 따라 세 결과가 나온다. 거부는 effect 전이고 불합격은 effect 뒤다.", mentions: ["세 결과"], textOnly: ["불합격"] },
    { label: "코드", title: "작은 TypeScript로 실행했다", subtitle: "9절 · return 위치", diagram: view(8, "guard", { guard: "앞에서 return" }), takeaway: "**Guardrail**의 return이 executor 앞에 있다", narration: "reference model에서 Guardrail은 앞에서 return한다. 거부 경로에는 executor가 trace에 생기지 않는다.", mentions: ["Guardrail", "return", "executor"] },
    { label: "섞임", title: "네 책임을 섞으면 위치를 잃는다", subtitle: "10절 · 단계별로 남긴다", diagram: view(8, "out", { out: "“성공” 하나" }), takeaway: "**세 결과**가 성공 한 단어로 뭉치면 안 된다", narration: "callback 하나가 모두 맡으면 세 결과가 “성공” 하나로 보인다. 단계별 판정을 남겨야 한다.", mentions: ["세 결과", "성공"] },
    { label: "원문", title: "공식 문서의 경계에 대 본다", subtitle: "11절 · 문서와 자체 사례", diagram: view(8, "skill", { skill: "공식 문서 대조" }), takeaway: "**Skill**의 로딩과 검사 시점은 문서로 확인했다", narration: "Skill 로딩, Guardrail 시점, 평가 방식은 공식 문서 대조로 확인했다. APR-42 값은 이 글의 fixture다.", mentions: ["Skill", "Guardrail", "공식 문서 대조"] },
    { label: "한계", title: "이 분류가 보장하지 않는 것", subtitle: "12절 · 제품 차이와 위협", diagram: view(8, "ver", { ver: "모두는 못 잡음" }), takeaway: "**Verifier**도 모든 손상을 잡는다고 증명하지 않는다", narration: "Verifier가 모두는 못 잡음을 인정한다. 정책의 옳음과 TOCTOU는 별도 문제다.", mentions: ["Verifier", "모두는 못 잡음"] },
  ],
};
