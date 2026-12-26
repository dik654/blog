// 장면 1 overview, 장면 2 team-lead-workers, 장면 3 agent-selection, 장면 4 guardrails
/**
 * 글 머리 큰 그림: ai/claw-subagent-orchestration(3권 곁가지). 장 흐름(chapter:delegation)의 '하위 에이전트' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이고, 이 글에서는 로그인 401 수정 요청이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-orch",
  tag: "위임 구조",
  question: "언제 나눠 맡길까?",
  scenes: [
    {
      label: "갈라짐",
      title: "로그인 401 작업을 경계대로 나눈다",
      subtitle: "11장 하위 에이전트 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "하위 에이전트", role: "11장 칸", x: C[1], y: R[0], tone: "base" }, { id: "plan", label: "작업 계약", role: "범위·완료", x: C[1], y: R[1], tone: "accent" }, { id: "role", label: "책임 분리", role: "main·worker", x: C[0], y: R[1], tone: "muted" }, { id: "pick", label: "agent 선택", role: "권한 먼저", x: C[0], y: R[2], tone: "muted" }, { id: "rail", label: "guardrail", role: "runtime 강제", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "plan" }],
        pulses: [{ from: "main", to: "plan", kind: "request" }],
        highlight: ["plan"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**작업 계약**이 분명해야 나눌 만하다",
      narration: "11장 하위 에이전트 칸에서 갈라지는 글이다. 요청 하나를 나누려면 worker마다 범위와 완료 조건을 적은 작업 계약이 먼저다.",
      mentions: ["요청 하나", "하위 에이전트", "작업 계약"],
    },
    {
      label: "책임",
      title: "main·coordinator·worker가 맡는 일이 다르다",
      subtitle: "쓰기 owner는 한 명",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "하위 에이전트", role: "11장 칸", x: C[1], y: R[0], tone: "base" }, { id: "plan", label: "작업 계약", role: "범위·완료", x: C[1], y: R[1], tone: "base" }, { id: "role", label: "책임 분리", role: "main·worker", x: C[0], y: R[1], tone: "accent" }, { id: "pick", label: "agent 선택", role: "권한 먼저", x: C[0], y: R[2], tone: "muted" }, { id: "rail", label: "guardrail", role: "runtime 강제", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "plan" }, { from: "plan", to: "role" }],
        pulses: [{ from: "plan", to: "role", kind: "request" }],
        highlight: ["role"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**책임 분리**로 같은 파일의 충돌을 막는다",
      narration: "main은 사용자 목표를, coordinator는 순서를, worker는 산출물 하나를 맡는다. 이 책임 분리에서 auth.ts의 쓰기 owner는 한 명이다.",
      mentions: ["책임 분리"],
    },
    {
      label: "선택",
      title: "조건을 못 맞춘 후보부터 뺀다",
      subtitle: "그다음 품질·시간·비용",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "하위 에이전트", role: "11장 칸", x: C[1], y: R[0], tone: "base" }, { id: "plan", label: "작업 계약", role: "범위·완료", x: C[1], y: R[1], tone: "base" }, { id: "role", label: "책임 분리", role: "main·worker", x: C[0], y: R[1], tone: "base" }, { id: "pick", label: "agent 선택", role: "권한 먼저", x: C[0], y: R[2], tone: "accent" }, { id: "rail", label: "guardrail", role: "runtime 강제", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "plan" }, { from: "plan", to: "role" }, { from: "role", to: "pick" }],
        pulses: [{ from: "role", to: "pick", kind: "request" }],
        highlight: ["pick"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**agent 선택**은 권한 조건이 먼저다",
      narration: "agent 선택은 도구와 경로 권한이 안 맞는 후보를 먼저 빼고, 남은 후보만 품질·latency·비용으로 비교한다.",
      mentions: ["agent 선택"],
    },
    {
      label: "제한",
      title: "예산과 권한은 runtime이 강제한다",
      subtitle: "prompt 주의만으로는 부족",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "하위 에이전트", role: "11장 칸", x: C[1], y: R[0], tone: "base" }, { id: "plan", label: "작업 계약", role: "범위·완료", x: C[1], y: R[1], tone: "base" }, { id: "role", label: "책임 분리", role: "main·worker", x: C[0], y: R[1], tone: "base" }, { id: "pick", label: "agent 선택", role: "권한 먼저", x: C[0], y: R[2], tone: "base" }, { id: "rail", label: "guardrail", role: "runtime 강제", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "plan" }, { from: "plan", to: "role" }, { from: "role", to: "pick" }, { from: "pick", to: "rail" }],
        pulses: [{ from: "pick", to: "rail", kind: "request" }],
        highlight: ["rail"], zoom: { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**guardrail**이 초과와 완료를 구분한다",
      narration: "마지막 guardrail은 token·시간·깊이의 상한과 도구 권한을 실행 쪽에서 강제하고, 산출물을 확인해 완료를 판정한다.",
      mentions: ["guardrail"],
    },
  ],
};
