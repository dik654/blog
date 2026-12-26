// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-rule, 장면 5 why-exceptions,
// 장면 6 lesson-terms, 장면 7 scope-test, 장면 8 postmortem, 장면 9 provisional, 장면 10 lesson-limits
/**
 * 글 머리 큰 그림: ai/engineering-lessons-ledger(3권 8장의 사례 글). 장 흐름(chapter-memory)의 "세션 너머" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"는 장 그림과 같은 C0·R0에 있고, 구체물 "기록 12개"가 규칙으로 바뀌어 간다. 숫자는 글의 가정 사례 값이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "세션 너머", "갈라짐"], origin: { x: 222, y: 25 } } as const;

const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "세션 너머", role: "8장의 본 흐름", x: C[1], y: R[0] },
  { id: "br", label: "기록 12개", role: "빈 결과에 덮임", x: C[1], y: R[1] },
  { id: "rule", label: "좁은 규칙", role: "교체 경로만", x: C[0], y: R[1] },
  { id: "fail", label: "실패 0개", role: "12개 유지", x: C[0], y: R[2] },
  { id: "del", label: "삭제 0개", role: "0개 기록", x: C[1], y: R[2] },
  { id: "pm", label: "postmortem", role: "과거 사실", x: C[0], y: R[3] },
  { id: "lesson", label: "lesson", role: "지금 규칙", x: C[1], y: R[3] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "rule" },
  { from: "rule", to: "fail" },
  { from: "br", to: "del" },
  { from: "fail", to: "pm" },
  { from: "del", to: "lesson" },
] as const;

function frame(show: readonly string[], hot: readonly string[], roles: Record<string, string> = {}) {
  const nodes = NODES.filter((n) => show.includes(n.id)).map((n): ShortNode => ({ ...n, role: roles[n.id] ?? n.role, tone: hot.includes(n.id) ? "accent" : "base" }));
  const edges = EDGES.filter((e) => show.includes(e.from) && show.includes(e.to));
  const pulses = edges.filter((e) => e.to === hot[0]).map((e) => ({ from: e.from, to: e.to, kind: "request" as const }));
  return { nodes, edges, pulses, zoom: ZOOM, highlight: hot };
}

const HEAD = ["req", "main", "br"];
const WITH_RULE = [...HEAD, "rule"];
const WITH_CASES = [...WITH_RULE, "fail", "del"];
const ALL = [...WITH_CASES, "pm", "lesson"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lessons",
  tag: "8장 갈라짐 · 교훈",
  question: "다음엔 안 잃을까?",
  scenes: [
    { label: "손실", title: "세션 너머에서 갈라져 손실을 본다", subtitle: "1절 · 복구로는 부족", diagram: frame(HEAD, ["br"]), takeaway: "**기록 12개**가 빈 결과에 덮였다", narration: "요청 하나가 남긴 기록 12개를 빈 정리 결과가 지웠다. 복구만으로는 다음 담당자를 지키지 못한다(가정).", mentions: ["요청 하나", "기록 12개"] },
    { label: "좁히기", title: "근거를 좁은 규칙으로 바꾼다", subtitle: "2절 · 경로를 좁힌다", diagram: frame(WITH_RULE, ["rule"]), takeaway: "**좁은 규칙**부터 쓴다", narration: "손실이 난 교체 경로만 막는 좁은 규칙을 정하고 예외와 검사를 붙일 준비를 한다.", mentions: ["좁은 규칙", "교체 경로"] },
    { label: "두 상황", title: "같은 0개가 서로 다른 뜻이다", subtitle: "3절 · 실패와 삭제", diagram: frame(WITH_CASES, ["fail", "del"]), takeaway: "**실패 0개**와 **삭제 0개**는 다르다", narration: "실패 0개는 12개 유지가 맞고, 요청하고 권한을 확인한 삭제 0개는 0개 기록이 맞다.", mentions: ["실패 0개", "삭제 0개", "12개 유지"] },
    { label: "세 정보", title: "경로·의도·결과를 함께 본다", subtitle: "4절 · 숫자만으로 부족", diagram: frame(WITH_CASES, ["rule"], { rule: "경로·의도·결과" }), takeaway: "**경로·의도·결과**를 같이 확인한다", narration: "좁은 규칙은 교체 경로인지 삭제 경로인지, 누가 무엇을 바꿀 권한이 있는지를 함께 확인한다.", mentions: ["좁은 규칙", "경로·의도·결과"] },
    { label: "예외", title: "빈 결과를 다 막아도 틀린다", subtitle: "5절 · 정상 삭제가 막힘", diagram: { ...frame(WITH_CASES, ["del"], { rule: "경로·의도·결과" }), marks: [{ x: 144, y: 240, text: "양수 5개도 통과하면 안 됨", tone: "warn", anchor: "middle" }] }, takeaway: "**삭제 0개**까지 막으면 안 된다", narration: "0을 모두 막으면 삭제 0개가 실패하고, 양수면 통과시키면 불완전한 5개가 들어온다.", mentions: ["삭제 0개", "5개"] },
    { label: "이름", title: "과거 기록과 지금 규칙을 나눈다", subtitle: "6절 · 두 이름", diagram: frame(ALL, ["pm", "lesson"], { rule: "경로·의도·결과" }), takeaway: "**postmortem**과 **lesson**은 질문이 다르다", narration: "사건의 영향과 조치는 postmortem에, 앞으로 쓸 행동 규칙은 lesson에 둔다.", mentions: ["postmortem", "lesson"] },
    { label: "검사", title: "4가지 검사로 보존·교체·삭제", subtitle: "7절 · 개수만 보지 않음", diagram: frame(ALL, ["fail"], { fail: "부분 5도 유지", rule: "내용·버전 검증" }), takeaway: "**내용·버전 검증** 뒤에만 교체한다", narration: "실패 0개와 부분 5개는 12개를 유지하고, 전체 12개도 내용·버전 검증을 거쳐야 교체한다.", mentions: ["실패 0개", "부분 5", "내용·버전 검증"] },
    { label: "조치", title: "조치에는 담당자와 결과를 둔다", subtitle: "8절 · 원문 항목 적용", diagram: frame(ALL, ["pm"], { rule: "내용·버전 검증", pm: "담당·완료 기준" }), takeaway: "**담당·완료 기준**이 조치를 닫는다", narration: "postmortem의 후속 조치에는 담당·완료 기준을 두고, 4가지 검사를 lesson에 연결한다.", mentions: ["postmortem", "담당·완료 기준", "lesson"] },
    { label: "잠정", title: "한 사건이면 잠정 규칙이다", subtitle: "9절 · 갱신 조건 둠", diagram: frame(ALL, ["lesson"], { lesson: "잠정 규칙", pm: "담당·완료 기준", rule: "내용·버전 검증" }), takeaway: "**잠정 규칙**은 새 계약에서 다시 본다", narration: "한 사건의 근거면 잠정 규칙으로 두고, 저장소나 삭제 계약이 바뀌면 다시 본다. postmortem의 과거 사실은 고치지 않는다.", mentions: ["잠정 규칙", "postmortem"] },
    { label: "한계", title: "검사 통과가 보편성은 아니다", subtitle: "10절 · 동시 쓰기는 남음", diagram: { ...frame(ALL, ["rule"], { lesson: "잠정 규칙", pm: "담당·완료 기준", rule: "범위는 교체만" }), marks: [{ x: 144, y: 214, text: "동시 쓰기는 미검증", tone: "warn", anchor: "middle" }] }, takeaway: "**범위는 교체만**, 넓히면 검사도 넓힌다", narration: "4가지 검사를 통과해도 동시 쓰기는 검증하지 않았다. 범위는 교체만이고, 넓히려면 근거와 검사를 더한다.", mentions: ["동시 쓰기", "범위는 교체만"] },
  ],
};
