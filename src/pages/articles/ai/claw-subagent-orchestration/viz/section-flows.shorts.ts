/**
 * ai/claw-subagent-orchestration의 절 머리 흐름 그림 4개(overview·team-lead-workers·agent-selection·guardrails).
 * 구체물은 로그인 401 수정 요청 하나다. 내용은 각 절 본문에 있는 것만 쓴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ORCH_OVERVIEW: ShortExplainerSpec = {
  id: "orch-overview",
  tag: "나눠 맡기기",
  question: "무엇을 넘기고 받을까?",
  scenes: [
    {
      label: "분해",
      title: "읽기 조사와 수정 작업을 나눈다",
      subtitle: "소유 파일을 먼저 정함",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "401 수정", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "순서·소유", x: C[1], y: R[0], tone: "accent" }, { id: "w", label: "worker", role: "좁은 범위", x: C[1], y: R[1], tone: "muted" }, { id: "a", label: "산출물", role: "diff·test", x: C[0], y: R[1], tone: "muted" }, { id: "m", label: "main 통합", role: "확인 뒤 합침", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "c" }],
        pulses: [{ from: "req", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**coordinator**가 순서와 소유를 정한다",
      narration: "로그인 401 요청 하나를 원인 추적과 patch·test로 나누고, coordinator가 의존 관계와 auth.ts 소유를 정한다.",
      mentions: ["요청 하나", "coordinator"],
    },
    {
      label: "위임",
      title: "worker는 좁은 계약만 받는다",
      subtitle: "별도 문맥에서 실행",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "401 수정", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "순서·소유", x: C[1], y: R[0], tone: "base" }, { id: "w", label: "worker", role: "좁은 범위", x: C[1], y: R[1], tone: "accent" }, { id: "a", label: "산출물", role: "diff·test", x: C[0], y: R[1], tone: "muted" }, { id: "m", label: "main 통합", role: "확인 뒤 합침", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "w" }],
        pulses: [{ from: "c", to: "w", kind: "request" }],
        highlight: ["w"],
      },
      takeaway: "**worker**는 정해진 범위만 본다",
      narration: "worker는 도구, 읽기 범위, 반환 형식이 정해진 계약을 받는다. 원래 session의 secret은 그대로 물려주지 않아야 한다.",
      mentions: ["worker"],
    },
    {
      label: "반환",
      title: "완료라는 말 대신 산출물을 받는다",
      subtitle: "file·line 근거",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "401 수정", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "순서·소유", x: C[1], y: R[0], tone: "base" }, { id: "w", label: "worker", role: "좁은 범위", x: C[1], y: R[1], tone: "base" }, { id: "a", label: "산출물", role: "diff·test", x: C[0], y: R[1], tone: "accent" }, { id: "m", label: "main 통합", role: "확인 뒤 합침", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "w" }, { from: "w", to: "a" }],
        pulses: [{ from: "w", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**산출물**이 있어야 다시 판단할 수 있다",
      narration: "조사는 근거 위치를, 구현은 diff와 test 결과를 산출물로 반환한다.",
      mentions: ["산출물"],
    },
    {
      label: "통합",
      title: "main이 확인한 뒤에만 합친다",
      subtitle: "자기 보고는 근거가 아님",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "401 수정", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "순서·소유", x: C[1], y: R[0], tone: "base" }, { id: "w", label: "worker", role: "좁은 범위", x: C[1], y: R[1], tone: "base" }, { id: "a", label: "산출물", role: "diff·test", x: C[0], y: R[1], tone: "base" }, { id: "m", label: "main 통합", role: "확인 뒤 합침", x: C[0], y: R[2], tone: "accent" }],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "w" }, { from: "w", to: "a" }, { from: "a", to: "m" }],
        pulses: [{ from: "a", to: "m", kind: "request" }],
        highlight: ["m"],
      },
      takeaway: "**main 통합**은 검증을 거친다",
      narration: "main 통합은 파일과 test 결과가 실제로 있는지 확인한 뒤에 한다.",
      mentions: ["main 통합"],
    },
  ],
};

export const ORCH_ROLES: ShortExplainerSpec = {
  id: "orch-roles",
  tag: "책임 나눔",
  question: "누가 무엇을 맡나?",
  scenes: [
    {
      label: "약속",
      title: "main은 사용자와의 약속을 맡는다",
      subtitle: "coordinator는 필요할 때만",
      diagram: {
        nodes: [{ id: "m", label: "main", role: "사용자 약속", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "의존 관리", x: C[1], y: R[0], tone: "accent" }, { id: "w", label: "worker", role: "산출물 하나", x: C[1], y: R[1], tone: "muted" }, { id: "x", label: "취소 전파", role: "자원 회수", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "m", to: "c" }],
        pulses: [{ from: "m", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**main**과 **coordinator**의 일은 다르다",
      narration: "main은 목표와 최종 승인을 맡고, coordinator는 작업 단위와 의존 관계를 관리한다. 작업이 두세 개면 coordinator 없이도 된다.",
      mentions: ["main", "coordinator"],
    },
    {
      label: "실행",
      title: "worker는 준비된 작업만 시작한다",
      subtitle: "같은 파일은 한 owner",
      diagram: {
        nodes: [{ id: "m", label: "main", role: "사용자 약속", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "의존 관리", x: C[1], y: R[0], tone: "base" }, { id: "w", label: "worker", role: "산출물 하나", x: C[1], y: R[1], tone: "accent" }, { id: "x", label: "취소 전파", role: "자원 회수", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "m", to: "c" }, { from: "c", to: "w" }],
        pulses: [{ from: "c", to: "w", kind: "request" }],
        highlight: ["w"],
      },
      takeaway: "**worker**는 산출물 하나에 집중한다",
      narration: "선행 결과가 필요한 worker는 기다리고, 같은 파일을 고치는 작업은 순서를 정하거나 한 owner가 합친다.",
      mentions: ["worker"],
    },
    {
      label: "취소",
      title: "취소는 process와 권한까지 닿아야 한다",
      subtitle: "늦은 결과는 섞지 않음",
      diagram: {
        nodes: [{ id: "m", label: "main", role: "사용자 약속", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "coordinator", role: "의존 관리", x: C[1], y: R[0], tone: "base" }, { id: "w", label: "worker", role: "산출물 하나", x: C[1], y: R[1], tone: "base" }, { id: "x", label: "취소 전파", role: "자원 회수", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "m", to: "c" }, { from: "c", to: "w" }, { from: "w", to: "x" }],
        pulses: [{ from: "w", to: "x", kind: "request" }],
        highlight: ["x"],
      },
      takeaway: "**취소 전파**는 대기열 비우기로 끝나지 않는다",
      narration: "취소 전파는 실행 중인 process, 임시 credential, 쓰기 workspace까지 회수하고 늦게 온 결과를 걸러낸다.",
      mentions: ["취소 전파"],
    },
  ],
};

export const ORCH_SELECT: ShortExplainerSpec = {
  id: "orch-select",
  tag: "agent 선택",
  question: "어느 후보에 맡길까?",
  scenes: [
    {
      label: "계약",
      title: "역할 이름보다 작업 계약이 먼저다",
      subtitle: "탐색에는 쓰기 도구 없음",
      diagram: {
        nodes: [{ id: "t", label: "작업 계약", role: "독립 산출물", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "필수 조건", role: "권한·격리", x: C[1], y: R[0], tone: "accent" }, { id: "s", label: "점수 비교", role: "품질·비용", x: C[1], y: R[1], tone: "muted" }, { id: "d", label: "dispatch", role: "session 생성", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "t", to: "h" }],
        pulses: [{ from: "t", to: "h", kind: "request" }],
        highlight: ["h"],
      },
      takeaway: "**필수 조건**을 못 맞춘 후보는 뺀다",
      narration: "작업 계약에 맞춰 도구·경로·격리의 필수 조건을 먼저 보고, 맞지 않는 후보를 뺀다.",
      mentions: ["작업 계약", "필수 조건"],
    },
    {
      label: "비교",
      title: "남은 후보만 점수로 비교한다",
      subtitle: "권한 위험은 상쇄 안 됨",
      diagram: {
        nodes: [{ id: "t", label: "작업 계약", role: "독립 산출물", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "필수 조건", role: "권한·격리", x: C[1], y: R[0], tone: "base" }, { id: "s", label: "점수 비교", role: "품질·비용", x: C[1], y: R[1], tone: "accent" }, { id: "d", label: "dispatch", role: "session 생성", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "t", to: "h" }, { from: "h", to: "s" }],
        pulses: [{ from: "h", to: "s", kind: "request" }],
        highlight: ["s"],
      },
      takeaway: "**점수 비교**는 통과한 후보끼리 한다",
      narration: "점수 비교는 검증된 품질에 가중치를 주고 latency와 비용을 뺀다. 점수는 안전을 증명하지 않는다.",
      mentions: ["점수 비교"],
    },
    {
      label: "실행",
      title: "고른 계약과 도구를 고정해 시작한다",
      subtitle: "간단하면 main이 직접",
      diagram: {
        nodes: [{ id: "t", label: "작업 계약", role: "독립 산출물", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "필수 조건", role: "권한·격리", x: C[1], y: R[0], tone: "base" }, { id: "s", label: "점수 비교", role: "품질·비용", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "dispatch", role: "session 생성", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "t", to: "h" }, { from: "h", to: "s" }, { from: "s", to: "d" }],
        pulses: [{ from: "s", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**dispatch** 뒤에는 계약을 바꾸지 않는다",
      narration: "dispatch하면 진행 중인 worker는 같은 계약과 도구를 유지한다. 간단한 작업은 main이 직접 처리한다.",
      mentions: ["dispatch"],
    },
  ],
};

export const ORCH_RAILS: ShortExplainerSpec = {
  id: "orch-rails",
  tag: "guardrail",
  question: "무엇을 강제해야 할까?",
  scenes: [
    {
      label: "예산",
      title: "상한을 넘으면 완료와 구분해 멈춘다",
      subtitle: "partial은 완료 아님",
      diagram: {
        nodes: [{ id: "w", label: "worker", role: "범위 밖 drift", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "예산 상한", role: "시간·token", x: C[1], y: R[0], tone: "accent" }, { id: "a", label: "권한 범위", role: "도구·경로", x: C[1], y: R[1], tone: "muted" }, { id: "d", label: "깊이 제한", role: "동시 실행", x: C[0], y: R[1], tone: "muted" }, { id: "v", label: "산출물 검증", role: "완료 판정", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "w", to: "b" }],
        pulses: [{ from: "w", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**예산 상한**이 끝없는 탐색을 끊는다",
      narration: "worker의 탐색이 늘어지면 token·turn·시간·비용의 예산 상한에서 명시적 상태로 끝낸다.",
      mentions: ["worker", "예산 상한"],
    },
    {
      label: "권한",
      title: "도구 목록에 자원 범위를 더한다",
      subtitle: "설명은 보안 경계가 아님",
      diagram: {
        nodes: [{ id: "w", label: "worker", role: "범위 밖 drift", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "예산 상한", role: "시간·token", x: C[1], y: R[0], tone: "base" }, { id: "a", label: "권한 범위", role: "도구·경로", x: C[1], y: R[1], tone: "accent" }, { id: "d", label: "깊이 제한", role: "동시 실행", x: C[0], y: R[1], tone: "muted" }, { id: "v", label: "산출물 검증", role: "완료 판정", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "w", to: "b" }, { from: "b", to: "a" }],
        pulses: [{ from: "b", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**권한 범위**는 executor가 거부해야 한다",
      narration: "권한 범위는 도구 이름에 경로, network, secret을 함께 묶고, 벗어난 요청은 runtime이 거부한다.",
      mentions: ["권한 범위"],
    },
    {
      label: "깊이",
      title: "worker가 worker를 늘리지 못하게 한다",
      subtitle: "spawn 시점에 거부",
      diagram: {
        nodes: [{ id: "w", label: "worker", role: "범위 밖 drift", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "예산 상한", role: "시간·token", x: C[1], y: R[0], tone: "base" }, { id: "a", label: "권한 범위", role: "도구·경로", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "깊이 제한", role: "동시 실행", x: C[0], y: R[1], tone: "accent" }, { id: "v", label: "산출물 검증", role: "완료 판정", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "w", to: "b" }, { from: "b", to: "a" }, { from: "a", to: "d" }],
        pulses: [{ from: "a", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**깊이 제한**은 만들 때 건다",
      narration: "깊이 제한과 동시 실행 수는 parent와 child에 걸쳐 추적한다.",
      mentions: ["깊이 제한"],
    },
    {
      label: "완료",
      title: "문장 길이가 아니라 산출물을 확인한다",
      subtitle: "실패하면 제한 재시도",
      diagram: {
        nodes: [{ id: "w", label: "worker", role: "범위 밖 drift", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "예산 상한", role: "시간·token", x: C[1], y: R[0], tone: "base" }, { id: "a", label: "권한 범위", role: "도구·경로", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "깊이 제한", role: "동시 실행", x: C[0], y: R[1], tone: "base" }, { id: "v", label: "산출물 검증", role: "완료 판정", x: C[0], y: R[2], tone: "accent" }],
        edges: [{ from: "w", to: "b" }, { from: "b", to: "a" }, { from: "a", to: "d" }, { from: "d", to: "v" }],
        pulses: [{ from: "d", to: "v", kind: "request" }],
        highlight: ["v"],
      },
      takeaway: "**산출물 검증**으로 종료를 판정한다",
      narration: "schema, 근거, 바뀐 파일, test를 보는 산출물 검증을 통과해야 완료다.",
      mentions: ["산출물 검증"],
    },
  ],
};
