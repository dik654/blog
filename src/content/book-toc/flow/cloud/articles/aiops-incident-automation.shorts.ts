// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace,
// 장면 7 source, 장면 8 operations, 장면 9 limits (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/aiops-incident-automation. 장 흐름의 "AI 장애 대응" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 알림 한 건(C0·R0)이고, 맡는 칸이 시계 방향으로 하나씩 붙는다.
 * 숫자(3일, 20건, 4건, 12건, 8건, 50회, 42%, 274건)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_devops-watch_contract.md
 */
const ZOOM = { path: ["Cloud", "감시와 대비", "AI 장애 대응"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "알림 한 건", role, C[0], R[0], tone);
const OWN = (role: string, tone: Tone = "base", label = "주인 찾기") => N("own", label, role, C[1], R[0], tone);
const CAUSE = (role: string, tone: Tone = "base", label = "원인 좁히기") => N("cause", label, role, C[1], R[1], tone);
const GATE = (role: string, tone: Tone = "base", label = "말할지 정함") => N("gate", label, role, C[0], R[1], tone);
const JUDGE = (role: string, tone: Tone = "base") => N("judge", "평가·검증", role, C[1], R[2], tone);
const ACT = (role: string, tone: Tone = "base", label = "조치") => N("act", label, role, C[0], R[2], tone);
const CLOSE = (role: string, tone: Tone = "store") => N("close", "닫기", role, C[0], R[3], tone);
const EVAL = (role: string, tone: Tone = "store") => N("eval", "평가셋", role, C[1], R[3], tone);

const E_OWN: ShortEdge = { from: "req", to: "own" };
const E_CAUSE: ShortEdge = { from: "own", to: "cause" };
const E_GATE: ShortEdge = { from: "cause", to: "gate" };
const E_JUDGE: ShortEdge = { from: "cause", to: "judge", dir: "both" };
const E_ACT: ShortEdge = { from: "gate", to: "act" };
const E_CLOSE: ShortEdge = { from: "act", to: "close" };
const E_EVAL: ShortEdge = { from: "close", to: "eval" };
const CORE: readonly ShortEdge[] = [E_OWN, E_CAUSE, E_GATE, E_JUDGE, E_ACT, E_CLOSE];
const ALL: readonly ShortEdge[] = [...CORE, E_EVAL];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const send = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-aiops",
  tag: "AI 장애 대응",
  question: "어느 칸을 AI에 맡길까?",
  scenes: [
    {
      label: "사고",
      title: "장애를 줄이려던 AI가 알림을 끊었다",
      subtitle: "1절 · 손댄 범위",
      diagram: { nodes: [REQ("3일 동안 안 옴", "warn"), OWN("설정 API 호출", "accent", "AI 에이전트")], edges: [{ from: "own", to: "req" }], pulses: [ask("own", "req")], marks: [{ x: 144, y: 110, text: "틀린 말보다 손댄 범위", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["req", "own"] },
      takeaway: "**AI 에이전트**의 손이 닿는 범위가 **알림 한 건**을 지웠다",
      narration: "AI 에이전트가 설정 API 호출 한 번으로 메신저 인증을 무효로 만들었고 알림 한 건도 3일 동안 안 옴 상태가 됐다(경험담).",
      mentions: ["AI 에이전트", "설정 API 호출", "알림 한 건", "3일 동안 안 옴"],
    },
    {
      label: "다섯 칸",
      title: "알림은 다섯 칸을 지나 닫힌다",
      subtitle: "2절 · 큰 흐름",
      diagram: { nodes: [REQ("울린다"), OWN("담당자"), CAUSE("AI가 먼저", "accent")], edges: [E_OWN, E_CAUSE], pulses: [ask("req", "own"), ask("own", "cause")], marks: [{ x: 66, y: 172, text: "뒤에 조치·닫기", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["own", "cause"] },
      takeaway: "**원인 좁히기**가 AI가 가장 먼저 들어오는 칸이다",
      narration: "알림 한 건은 울린다에서 시작해 주인 찾기, 원인 좁히기를 거친다. 뒤에 조치·닫기가 남는다.",
      mentions: ["알림 한 건", "울린다", "주인 찾기", "원인 좁히기", "뒤에 조치·닫기"],
    },
    {
      label: "임계",
      title: "열에 여덟이 맞아도 네 번은 헛짚는다",
      subtitle: "3절 · 하루 20건",
      diagram: { nodes: [REQ("하루 20건"), OWN("담당자"), CAUSE("80% 적중 가정"), GATE("12건만 말함", "accent")], edges: [E_OWN, E_CAUSE, E_GATE], pulses: [send("cause", "gate")], marks: [{ x: 66, y: 172, text: "사람 몫 8건", tone: "muted", anchor: "middle" }, { x: 144, y: 214, text: "틀림 4건 → 1건 (가정)", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["gate"] },
      takeaway: "**말할지 정함** 칸이 틀린 요약을 4건에서 1건으로 줄인다",
      narration: "하루 20건을 모두 말하면 4건이 틀린다. 말할지 정함 칸에서 12건만 말함으로 바꾸면 틀림 4건 → 1건 (가정), 사람 몫 8건이 된다.",
      mentions: ["하루 20건", "말할지 정함", "12건만 말함", "틀림 4건 → 1건", "사람 몫 8건"],
    },
    {
      label: "분리",
      title: "앞에는 주인, 안에는 서로 다른 역할",
      subtitle: "4절 · 구조로 강제",
      diagram: { nodes: [REQ("하루 20건"), OWN("코드가 호출"), CAUSE("조사자 셋", "accent"), GATE("12건만 말함"), JUDGE("최대 50회", "accent")], edges: [E_OWN, E_CAUSE, E_GATE, E_JUDGE], pulses: [ask("cause", "judge")], zoom: ZOOM, highlight: ["judge", "cause"] },
      takeaway: "**평가·검증**을 따로 두어야 가설을 실제로 비교한다",
      narration: "주인 찾기는 코드가 호출한다. 원인 좁히기는 조사자 셋이 맡고 평가·검증을 따로 두며, 도구 호출은 최대 50회다.",
      mentions: ["주인 찾기", "코드가 호출", "원인 좁히기", "조사자 셋", "평가·검증", "최대 50회"],
    },
    {
      label: "이름",
      title: "칸과 장치에 업계의 이름을 붙인다",
      subtitle: "5절 · 용어",
      diagram: { nodes: [REQ("AIOps"), OWN("에스컬레이션"), CAUSE("조사자·평가자"), GATE("정밀도↔범위"), JUDGE("검증자"), ACT("닫힌 집합", "accent")], edges: [E_OWN, E_CAUSE, E_GATE, E_JUDGE, E_ACT], zoom: ZOOM, highlight: ["act", "req"] },
      takeaway: "**조치**는 **닫힌 집합** 안에서만 고른다",
      narration: "AIOps 안에서 주인 찾기는 에스컬레이션, 원인 좁히기는 조사자·평가자와 검증자, 말할지 정함은 정밀도↔범위, 조치는 닫힌 집합이다.",
      mentions: ["AIOps", "에스컬레이션", "조사자·평가자", "검증자", "정밀도↔범위", "조치", "닫힌 집합"],
    },
    {
      label: "한 건",
      title: "새벽 알림은 사람이 닫는다",
      subtitle: "6절 · 끝까지 추적",
      diagram: { nodes: [REQ("5xx 증가 가정"), OWN("코드 오너"), CAUSE("가설 3개"), GATE("임계를 넘음"), JUDGE("50회 안에서"), ACT("사람이 확인"), CLOSE("확인 완료", "accent")], edges: CORE, pulses: [ask("gate", "act"), ask("act", "close")], zoom: ZOOM, highlight: ["close", "act"] },
      takeaway: "**닫기**는 조용해진 것이 아니라 **확인 완료**로 찍는다",
      narration: "주문 서비스의 5xx 증가 가정 알림이 코드 오너에게 간다. 임계를 넘음이면 요약이 나오고, 조치는 사람이 확인, 닫기는 확인 완료가 눌려야 끝난다.",
      mentions: ["5xx 증가", "코드 오너", "임계를 넘음", "조치", "사람이 확인", "닫기", "확인 완료"],
    },
    {
      label: "원문",
      title: "공개 사례가 따로 닿은 결론",
      subtitle: "7절 · 원문 대조",
      diagram: { nodes: [REQ("5xx 증가 가정"), OWN("코드 오너"), CAUSE("Meta 42%"), GATE("낮으면 침묵", "accent"), JUDGE("반박해 본다"), ACT("네 가지뿐", "accent"), CLOSE("확인 완료")], edges: CORE, zoom: ZOOM, highlight: ["gate", "act"] },
      takeaway: "**낮으면 침묵**하고 조치는 **네 가지뿐**으로 닫는다",
      narration: "Meta는 백테스트 상위 5건 적중이 Meta 42%였고 낮으면 침묵한다. Google은 조치를 네 가지뿐으로 닫고 실행 직전에 사람이 확인한다.",
      mentions: ["Meta 42%", "낮으면 침묵", "네 가지뿐"],
    },
    {
      label: "운영",
      title: "평가셋, 권한, 규칙, 서버를 따로 돌본다",
      subtitle: "8절 · 무너지는 네 자리",
      diagram: { nodes: [REQ("5xx 증가 가정"), OWN("코드 오너"), CAUSE("LLM 서버 지표"), GATE("낮으면 침묵"), JUDGE("규칙 재주입"), ACT("좁은 명령"), CLOSE("확인 완료"), EVAL("274건 골드셋", "accent")], edges: ALL, pulses: [send("close", "eval")], zoom: ZOOM, highlight: ["eval", "cause"] },
      takeaway: "**평가셋**, **좁은 명령**, **규칙 재주입**, **LLM 서버 지표**를 관리한다",
      narration: "평가셋은 274건 골드셋처럼 기준을 먼저 적는다. 조치는 좁은 명령, 규칙은 규칙 재주입, 분석 서버는 LLM 서버 지표로 본다.",
      mentions: ["평가셋", "274건 골드셋", "좁은 명령", "규칙 재주입", "LLM 서버 지표"],
    },
    {
      label: "한계",
      title: "범위는 되돌릴 수 있는지로 정한다",
      subtitle: "9절 · 누구의 책임인가",
      diagram: { nodes: [REQ("5xx 증가 가정"), OWN("서비스 주인"), CAUSE("LLM 서버 지표"), GATE("낮으면 침묵"), JUDGE("규칙 재주입"), ACT("마지막은 사람", "warn"), CLOSE("확인 완료"), EVAL("숫자는 가정", "warn")], edges: ALL, zoom: ZOOM, highlight: ["act", "eval"] },
      takeaway: "되돌리기 어려운 **조치**는 **마지막은 사람**이다",
      narration: "되돌리기 어려운 조치는 마지막은 사람이 원칙이고 책임은 서비스 주인에게 둔다. 적중률 숫자는 가정이라는 경계도 있다.",
      mentions: ["조치", "마지막은 사람", "서비스 주인", "숫자는 가정"],
    },
  ],
};
