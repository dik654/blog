import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview. auth-401-17 요청이 TaskPacket이 되어 worker에게 가기까지. */
export const TASK_PACKET_SHORT: ShortExplainerSpec = {
  id: "claw-packet",
  tag: "11장 작업 계약",
  question: "지시가 계약이 되려면?",
  scenes: [
    {
      label: "요청",
      title: "말 한 줄로는 범위와 끝을 알 수 없다",
      subtitle: "자연어 요청",
      diagram: {
        nodes: [
          { id: "req", label: "자연어 요청", role: "401 고쳐 줘", x: C[0], y: R[0], tone: "accent" },
          { id: "q", label: "빠진 것", role: "범위·완료 기준", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "req", to: "q", dashed: true }],
        highlight: ["req", "q"],
      },
      takeaway: "**자연어 요청**만으로는 완료를 판정하지 못한다",
      narration: "자연어 요청 하나가 401을 고쳐 달라고 한다. 어디까지 고쳐도 되는지, 무엇을 통과해야 끝인지는 적혀 있지 않다.",
      mentions: ["자연어 요청", "401"],
    },
    {
      label: "묶기",
      title: "TaskPacket이 목표와 범위와 기준을 묶는다",
      subtitle: "TaskPacket",
      diagram: {
        nodes: [
          { id: "req", label: "자연어 요청", role: "401 고쳐 줘", x: C[0], y: R[0] },
          { id: "p", label: "TaskPacket", role: "auth-401-17", x: C[1], y: R[0], tone: "accent" },
          { id: "s", label: "범위·기준", role: "auth.ts·exit 0", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "p" }, { from: "p", to: "s" }],
        pulses: [{ from: "req", to: "p", kind: "payload" }],
        highlight: ["p", "s"],
      },
      takeaway: "**TaskPacket**은 작업을 판정할 수 있게 적는다",
      narration: "TaskPacket은 목표, 범위, 제약, 완료 조건, 소유권을 한 명세로 묶는다. 예시의 범위는 src/auth.ts와 인증 테스트이고 완료는 exit 0이다.",
      mentions: ["TaskPacket", "exit 0"],
    },
    {
      label: "한계",
      title: "packet에 적었다고 권한이 생기지는 않는다",
      subtitle: "policy 판정",
      diagram: {
        nodes: [
          { id: "req", label: "자연어 요청", role: "401 고쳐 줘", x: C[0], y: R[0] },
          { id: "p", label: "TaskPacket", role: "auth-401-17", x: C[1], y: R[0] },
          { id: "s", label: "범위·기준", role: "auth.ts·exit 0", x: C[1], y: R[1] },
          { id: "w", label: "worker w-3", role: "attempt 2", x: C[0], y: R[2], tone: "accent" },
          { id: "pol", label: "policy", role: "network 거부", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "req", to: "p" }, { from: "p", to: "s" }, { from: "s", to: "w" }, { from: "w", to: "pol", dashed: true }],
        pulses: [{ from: "s", to: "w", kind: "request" }],
        highlight: ["w", "pol"],
      },
      takeaway: "**policy**가 실제 권한을 따로 판정한다",
      narration: "worker w-3은 attempt 2로 이 계약 안에서 움직인다. credential과 network 접근은 별도 policy가 거부한다.",
      mentions: ["worker w-3", "policy", "network"],
    },
  ],
};

/** 본문 대응: #registry. 생성 검증 → 조건부 배정 → 근거 있는 전이. v7·w-3은 본문 예시. */
export const TASK_REGISTRY_SHORT: ShortExplainerSpec = {
  id: "claw-registry",
  tag: "11장 작업 상태",
  question: "상태는 누가 바꾸나?",
  scenes: [
    {
      label: "생성",
      title: "create는 명세와 의존 관계를 먼저 본다",
      subtitle: "graph cycle 검사",
      diagram: {
        nodes: [
          { id: "c", label: "create", role: "key 포함", x: C[0], y: R[0], tone: "accent" },
          { id: "reg", label: "registry", role: "schema·cycle", x: C[1], y: R[0], tone: "accent" },
          { id: "p", label: "Pending", role: "배정 대기", x: C[1], y: R[1] },
        ],
        edges: [{ from: "c", to: "reg" }, { from: "reg", to: "p" }],
        pulses: [{ from: "c", to: "reg", kind: "request" }],
        highlight: ["c", "reg"],
      },
      takeaway: "**registry**는 graph 전체에서 cycle을 확인한다",
      narration: "create 요청은 idempotency key와 함께 온다. registry는 필수 field와 scope, 의존 관계를 확인한 뒤에 Pending 상태를 만든다.",
      mentions: ["registry", "create", "Pending"],
    },
    {
      label: "배정",
      title: "기대한 version일 때만 배정한다",
      subtitle: "owner와 lease",
      diagram: {
        nodes: [
          { id: "c", label: "create", role: "key 포함", x: C[0], y: R[0] },
          { id: "reg", label: "registry", role: "schema·cycle", x: C[1], y: R[0] },
          { id: "p", label: "Pending", role: "배정 대기", x: C[1], y: R[1] },
          { id: "a", label: "Assigned", role: "w-3·v7", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "c", to: "reg" }, { from: "reg", to: "p" }, { from: "p", to: "a" }],
        pulses: [{ from: "p", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**Assigned**는 owner와 lease를 한 번에 쓴다",
      narration: "조회와 갱신이 나뉘면 두 scheduler가 같은 task를 가져간다. status와 version이 읽은 그대로일 때만 Assigned로 바꾼다.",
      mentions: ["Assigned"],
    },
    {
      label: "전이",
      title: "완료에는 근거가 붙고 늦은 event는 거부한다",
      subtitle: "근거와 늦은 event",
      diagram: {
        nodes: [
          { id: "c", label: "create", role: "key 포함", x: C[0], y: R[0] },
          { id: "reg", label: "registry", role: "schema·cycle", x: C[1], y: R[0] },
          { id: "p", label: "Pending", role: "배정 대기", x: C[1], y: R[1] },
          { id: "a", label: "Assigned", role: "w-3·v7", x: C[0], y: R[1] },
          { id: "d", label: "Completed", role: "verifier 근거", x: C[0], y: R[2], tone: "accent" },
          { id: "old", label: "늦은 event", role: "version 불일치", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "c", to: "reg" }, { from: "reg", to: "p" }, { from: "p", to: "a" }, { from: "a", to: "d", label: "검증" }],
        pulses: [{ from: "a", to: "d", kind: "payload" }],
        highlight: ["d", "old"],
      },
      takeaway: "**Completed**에는 verifier ID와 artifact가 필요하다",
      narration: "Running을 거쳐 Completed가 되려면 verifier ID와 artifact reference가 있어야 한다. 이전 attempt의 늦은 event는 version이 다르면 거부한다.",
      mentions: ["Completed", "늦은 event", "verifier"],
    },
  ],
};
