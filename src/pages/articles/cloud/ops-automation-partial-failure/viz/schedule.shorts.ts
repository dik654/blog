import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: schedule-lock(cron, systemd timer, flock) → config-tool(구성 관리 도구).
 * 숫자: 5분마다 도는 스크립트가 7분 걸림(가정) → 2분 겹침. 도구의 재실행 결과 바뀜 3 · 그대로 97(가정).
 * 분홍 원(request)은 "켜라"·"잠금 줘"·"읽어 줘" 같은 요청, 하늘색 네모(payload)는 출력·설정 값이다.
 */

type Tone = ShortNode["tone"];
const node = (id: string, label: string, role: string, x: number, y: number, tone?: Tone): ShortNode => ({
  id,
  label,
  role,
  x,
  y,
  ...(tone ? { tone } : {}),
});

// ── h. 예약 실행과 잠금: 왼쪽 줄은 cron, 오른쪽 줄은 systemd timer ──────────────────────
const CRON = node("cron", "cron", "5분마다 무조건", C[0], R[0]);
const RUN1 = node("run1", "실행 1", "7분 걸림(가정)", C[0], R[1]);
const run2 = (role: string, tone: Tone = "warn"): ShortNode => node("run2", "실행 2", role, C[0], R[2], tone);
const FLOCK = node("flock", "flock -n", "쥔 쪽만 실행", C[0], R[3], "accent");
const timer = (role: string): ShortNode => node("timer", "systemd timer", role, C[1], R[0], "accent");
const UNIT = node("unit", "서비스 유닛", "도는 중엔 안 켬", C[1], R[1]);
const JOURNAL = node("journal", "journal", "출력이 남음", C[1], R[2], "store");
const E_CRON: readonly ShortEdge[] = [
  { from: "cron", to: "run1" },
  { from: "run1", to: "run2", dir: "none", label: "2분 겹침" },
];

export const SCHEDULE_LOCK_SHORT: ShortExplainerSpec = {
  id: "cron-timer-flock",
  tag: "h · 예약 실행",
  question: "5분마다 도는 스크립트가 5분을 넘기면 왜 겹치고, 어떻게 막을까?",
  scenes: [
    {
      label: "cron",
      title: "cron은 시각이 되면 시작합니다",
      subtitle: "앞의 실행이 끝났는지는 보지 않습니다",
      diagram: {
        nodes: [CRON, RUN1],
        edges: E_CRON.slice(0, 1),
        pulses: [{ from: "cron", to: "run1", kind: "request", label: "시작", labelSide: "flip" }],
        highlight: ["run1"],
      },
      takeaway: "**cron**은 5분마다 무조건 시작합니다. 실행 1은 7분 걸립니다(가정)",
      narration: "cron은 5분마다 무조건 시작 신호를 보냅니다. 평소 1분이면 끝나던 스크립트가 오늘은 느려서 실행 1이 7분 걸림(가정)입니다.",
      mentions: ["cron", "5분마다 무조건", "시작", "실행 1", "7분 걸림(가정)"],
    },
    {
      label: "겹침",
      title: "5분에 두 번째가 또 시작됩니다",
      subtitle: "둘이 같은 파일과 같은 장비를 만집니다",
      diagram: {
        nodes: [CRON, RUN1, run2("5분에 또 시작")],
        edges: E_CRON,
        highlight: ["run2"],
      },
      takeaway: "실행 1이 끝나기 전에 **실행 2**가 시작되어 2분 겹칩니다",
      narration: "cron은 앞의 것을 보지 않으므로 실행 2가 5분에 또 시작합니다. 실행 1이 아직 도는 중이라 2분 겹침이 생기고, 둘이 같은 상태 파일을 번갈아 씁니다.",
      mentions: ["cron", "실행 1", "실행 2", "2분 겹침", "5분에 또 시작"],
    },
    {
      label: "flock",
      title: "잠금을 쥔 쪽만 돌게 합니다",
      subtitle: "못 쥐면 기다리지 않고 바로 끝냅니다",
      diagram: {
        nodes: [CRON, RUN1, run2("잠금 못 얻어 종료", "muted"), FLOCK],
        edges: [...E_CRON.slice(0, 1), { from: "run1", to: "run2", dir: "none" }, { from: "run2", to: "flock" }],
        pulses: [{ from: "run2", to: "flock", kind: "request", label: "잠금 줘", labelSide: "flip" }],
        highlight: ["flock"],
      },
      takeaway: "**flock -n**: 실행 2는 잠금을 못 얻어 바로 종료합니다",
      footnote: "flock의 잠금은 커널이 관리해, 쥐고 있던 프로세스가 죽으면 저절로 풀립니다.",
      narration: "스크립트를 flock -n으로 감싸면 쥔 쪽만 실행됩니다. 실행 2는 잠금 줘 하고 요청했다가 잠금 못 얻어 종료하고, 실행 1은 방해 없이 끝납니다.",
      mentions: ["flock -n", "쥔 쪽만 실행", "실행 2", "잠금 줘", "잠금 못 얻어 종료", "실행 1"],
    },
    {
      label: "timer",
      title: "systemd timer는 서비스를 켭니다",
      subtitle: "프로그램을 직접 띄우는 것이 아닙니다",
      diagram: {
        nodes: [CRON, RUN1, run2("잠금 못 얻어 종료", "muted"), FLOCK, timer("서비스 유닛을 켬"), UNIT],
        edges: [...E_CRON.slice(0, 1), { from: "run1", to: "run2", dir: "none" }, { from: "run2", to: "flock" }, { from: "timer", to: "unit" }],
        pulses: [{ from: "timer", to: "unit", kind: "request", label: "켜라" }],
        highlight: ["timer", "unit"],
      },
      takeaway: "**systemd timer**: 서비스 유닛이 도는 중이면 새로 켜지 않습니다",
      narration: "systemd timer는 시각이 되면 서비스 유닛을 켬, 곧 켜라는 요청만 보냅니다. 그 서비스 유닛이 아직 도는 중엔 안 켬이라 겹침이 구조적으로 없습니다.",
      mentions: ["systemd timer", "서비스 유닛을 켬", "켜라", "서비스 유닛", "도는 중엔 안 켬"],
    },
    {
      label: "journal",
      title: "출력과 결과가 한곳에 남습니다",
      subtitle: "cron은 출력을 메일로 보내거나 버립니다",
      diagram: {
        nodes: [CRON, RUN1, run2("잠금 못 얻어 종료", "muted"), FLOCK, timer("서비스 유닛을 켬"), UNIT, JOURNAL],
        edges: [
          ...E_CRON.slice(0, 1),
          { from: "run1", to: "run2", dir: "none" },
          { from: "run2", to: "flock" },
          { from: "timer", to: "unit" },
          { from: "unit", to: "journal" },
        ],
        pulses: [{ from: "unit", to: "journal", kind: "payload", label: "출력" }],
        highlight: ["journal"],
      },
      takeaway: "서비스 유닛의 출력은 **journal**에 남아 언제 실패했는지 보입니다",
      narration: "서비스 유닛의 출력은 journal로 가서 출력이 남음입니다. 지난 실행이 언제 시작해 어떤 종료 코드로 끝났는지도 같은 곳에서 읽습니다.",
      mentions: ["서비스 유닛", "출력", "journal", "출력이 남음"],
    },
    {
      label: "놓친 실행",
      title: "꺼져 있던 동안 놓친 실행",
      subtitle: "cron은 지나간 시각을 다시 보지 않습니다",
      diagram: {
        nodes: [CRON, RUN1, run2("잠금 못 얻어 종료", "muted"), FLOCK, timer("Persistent=true"), UNIT, JOURNAL],
        edges: [
          ...E_CRON.slice(0, 1),
          { from: "run1", to: "run2", dir: "none" },
          { from: "run2", to: "flock" },
          { from: "timer", to: "unit" },
          { from: "unit", to: "journal" },
        ],
        pulses: [{ from: "timer", to: "unit", kind: "request", label: "부팅 뒤 1번" }],
        highlight: ["timer"],
      },
      takeaway: "**Persistent=true**면 놓친 실행을 부팅 뒤 1번 합니다",
      narration: "systemd timer에 Persistent=true를 주면, 서버가 꺼져 있던 동안 놓친 실행을 부팅 뒤 1번 합니다. cron은 지나간 시각을 그냥 건너뜁니다.",
      mentions: ["systemd timer", "Persistent=true", "부팅 뒤 1번", "cron"],
    },
  ],
};

// ── i. 구성 관리 도구 ───────────────────────────────────────────────────
const WANT = node("want", "원하는 상태", "파일·서비스 선언", C[0], R[0], "store");
const TOOL = node("tool", "구성 관리 도구", "읽고 비교해 적용", C[1], R[0], "accent");
const HOSTS = node("hosts", "장비들", "실제 상태", C[1], R[1]);
const PREVIEW = node("preview", "미리 보기", "check·diff 모드", C[0], R[1]);
const RESULT = node("result", "결과 요약", "바뀜 3 · 그대로 97", C[0], R[2], "store");
const SHELL_STEP = node("shellstep", "셸 명령 단계", "조건을 직접 붙임", C[1], R[2], "warn");
const REVIEW: ShortNode = { id: "review", label: "저장소·검토·정기 점검", role: "누가 바꿨나, 손으로 바뀐 서버 찾기", x: 2, y: R[3], w: 284, tone: "store" };
const E_TOOL: readonly ShortEdge[] = [
  { from: "want", to: "tool" },
  { from: "tool", to: "hosts", dir: "both" },
  { from: "tool", to: "preview" },
  { from: "hosts", to: "result" },
  { from: "hosts", to: "shellstep", dashed: true },
  { from: "result", to: "review" },
];

export const CONFIG_TOOL_SHORT: ShortExplainerSpec = {
  id: "config-tool-desired-state",
  tag: "i · 구성 관리 도구",
  question: "같은 일을 직접 짠 스크립트 대신 구성 관리 도구로 하면 무엇이 달라질까?",
  scenes: [
    {
      label: "선언",
      title: "순서 대신 결과를 적습니다",
      subtitle: "'이렇게 해라'가 아니라 '이래야 한다'",
      diagram: {
        nodes: [WANT, TOOL],
        edges: E_TOOL.slice(0, 1),
        pulses: [{ from: "want", to: "tool", kind: "payload" }],
        marks: [
          { x: 2, y: 62, text: "이 파일은 이 내용이어야 한다", anchor: "start" },
          { x: 2, y: 84, text: "이 서비스는 켜져 있어야 한다", anchor: "start" },
        ],
        highlight: ["want"],
      },
      takeaway: "명령 순서가 아니라 **원하는 상태**를 적어 도구에 줍니다",
      narration: "구성 관리 도구에는 명령 순서 대신 원하는 상태를 줍니다. 파일·서비스 선언, 곧 이 파일은 이 내용이어야 하고 이 서비스는 켜져 있어야 한다는 문장들입니다.",
      mentions: ["구성 관리 도구", "원하는 상태", "파일·서비스 선언"],
    },
    {
      label: "읽고 비교",
      title: "장비마다 읽고, 다른 것만 바꿉니다",
      subtitle: "앞에서 손으로 짠 순서를 도구가 대신합니다",
      diagram: {
        nodes: [WANT, TOOL, HOSTS],
        edges: E_TOOL.slice(0, 2),
        pulses: [
          { from: "tool", to: "hosts", kind: "request", label: "읽어 줘" },
          { from: "hosts", to: "tool", kind: "payload", delay: 0.8 },
        ],
        highlight: ["hosts"],
      },
      takeaway: "도구가 장비들의 **실제 상태**를 읽고 비교해 다른 것만 적용합니다",
      narration: "구성 관리 도구는 장비들에 읽어 줘 하고 요청해 실제 상태를 받습니다. 원하는 상태와 읽고 비교해 적용하므로, 이미 맞는 장비는 건드리지 않습니다.",
      mentions: ["구성 관리 도구", "장비들", "읽어 줘", "실제 상태", "읽고 비교해 적용", "원하는 상태"],
    },
    {
      label: "미리 보기",
      title: "바꾸기 전에 무엇이 바뀔지 봅니다",
      subtitle: "장비에는 아무것도 쓰지 않는 실행",
      diagram: {
        nodes: [WANT, TOOL, HOSTS, PREVIEW],
        edges: E_TOOL.slice(0, 3),
        pulses: [{ from: "tool", to: "preview", kind: "payload" }],
        highlight: ["preview"],
      },
      takeaway: "**미리 보기**(check·diff 모드)로 바뀔 내용을 사람이 먼저 검토합니다",
      narration: "미리 보기는 check·diff 모드로 돌립니다. 구성 관리 도구가 장비들을 읽기만 하고, 무엇이 어떻게 바뀔지를 줄 단위로 보여 줍니다.",
      mentions: ["미리 보기", "check·diff 모드", "구성 관리 도구", "장비들"],
    },
    {
      label: "결과",
      title: "바꿨는지 아닌지를 알려 줍니다",
      subtitle: "다시 돌렸을 때 0이어야 정상입니다",
      diagram: {
        nodes: [WANT, TOOL, HOSTS, PREVIEW, RESULT],
        edges: E_TOOL.slice(0, 4),
        pulses: [{ from: "hosts", to: "result", kind: "payload" }],
        highlight: ["result"],
      },
      takeaway: "**결과 요약**: 100대 중 바뀜 3, 그대로 97(가정)",
      narration: "실행이 끝나면 결과 요약이 나옵니다. 장비들 100대 가운데 바뀜 3 · 그대로 97이라면(가정), 손으로 바뀌어 있던 서버가 세 대였다는 뜻입니다.",
      mentions: ["결과 요약", "바뀜 3 · 그대로 97", "장비들"],
    },
    {
      label: "셸 단계",
      title: "도구를 써도 남는 구멍",
      subtitle: "명령을 그대로 실행하는 단계는 매번 돕니다",
      diagram: {
        nodes: [WANT, TOOL, HOSTS, PREVIEW, RESULT, SHELL_STEP],
        edges: E_TOOL.slice(0, 5),
        pulses: [{ from: "hosts", to: "shellstep", kind: "request" }],
        highlight: ["shellstep"],
      },
      takeaway: "**셸 명령 단계**는 멱등이 아닙니다: 건너뛸 조건을 직접 붙입니다",
      narration: "셸 명령 단계는 도구가 결과를 읽어 비교하지 못합니다. 그래서 '이 파일이 있으면 건너뜀' 같은 조건을 직접 붙임이 필요합니다.",
      mentions: ["셸 명령 단계", "조건을 직접 붙임"],
    },
    {
      label: "검토와 점검",
      title: "원하는 상태도 코드처럼 다룹니다",
      subtitle: "저장소에 두고, 검토하고, 주기적으로 다시 돌립니다",
      diagram: {
        nodes: [WANT, TOOL, HOSTS, PREVIEW, RESULT, SHELL_STEP, REVIEW],
        edges: E_TOOL,
        pulses: [{ from: "result", to: "review", kind: "payload" }],
        highlight: ["review"],
      },
      takeaway: "**저장소·검토·정기 점검**: 누가 바꿨는지 남고, 표류한 서버가 보입니다",
      narration: "원하는 상태를 저장소·검토·정기 점검 흐름에 올립니다. 누가 바꿨나 기록이 남고, 미리 보기를 주기적으로 돌리면 손으로 바뀐 서버 찾기가 됩니다.",
      mentions: ["원하는 상태", "저장소·검토·정기 점검", "누가 바꿨나", "미리 보기", "손으로 바뀐 서버 찾기"],
    },
  ],
};
