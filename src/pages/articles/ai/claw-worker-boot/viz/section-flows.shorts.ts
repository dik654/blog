/**
 * ai/claw-worker-boot의 절 머리 흐름 그림. overview·release-gate 절에 둔다(나머지 절은 기존 그림이 절 머리에 있다).
 * 구체물은 worker w-17에 맡길 작업 auth-401-17 하나다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const task = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "t", label: "작업 하나", role, x: C[0], y: R[0], tone });

export const WB_OVERVIEW: ShortExplainerSpec = {
  id: "wb-overview",
  tag: "작업 전달",
  question: "떠 있으면 준비일까?",
  scenes: [
    {
      label: "시작",
      title: "PID가 생겨도 작업은 아직 보내지 않는다",
      subtitle: "w-17 · Spawning",
      diagram: {
        nodes: [task("auth-401-17"), { id: "w", label: "w-17", role: "PID 생김", x: C[0], y: R[1], tone: "accent" }],
        highlight: ["w"],
      },
      takeaway: "**w-17**이 떠 있다고 준비가 끝난 것은 아니다",
      narration: "worker w-17의 process는 생겼지만 작업 하나, auth-401-17은 아직 보내지 않았다. 화면에 trust 질문이 남아 있을 수 있다.",
      mentions: ["w-17", "작업 하나"],
    },
    {
      label: "게이트",
      title: "ready cue와 trust·tool 게이트를 확인한다",
      subtitle: "하나라도 막히면 멈춤",
      diagram: {
        nodes: [
          task("auth-401-17"),
          { id: "w", label: "w-17", role: "PID 생김", x: C[0], y: R[1], tone: "base" },
          { id: "g", label: "게이트", role: "trust·tool", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "g" }],
        pulses: [{ from: "w", to: "g", kind: "request" }],
        highlight: ["g"],
      },
      takeaway: "**게이트**가 막혀 있으면 prompt를 보내지 않는다",
      narration: "ready cue와 함께 trust·tool 게이트를 확인한다. 승인 화면에 작업 prompt가 입력되면 안 된다.",
      mentions: ["게이트", "trust·tool"],
    },
    {
      label: "전달",
      title: "준비된 뒤에 보내고 receipt를 지켜본다",
      subtitle: "Ready → Running",
      diagram: {
        nodes: [
          task("prompt 전송", "accent"),
          { id: "w", label: "w-17", role: "PID 생김", x: C[0], y: R[1], tone: "base" },
          { id: "g", label: "게이트", role: "모두 통과", x: C[1], y: R[1], tone: "base" },
          { id: "r", label: "receipt", role: "받았다는 증거", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "w", to: "g" }, { from: "g", to: "r" }],
        pulses: [{ from: "g", to: "r", kind: "payload" }],
        highlight: ["r"],
      },
      takeaway: "보낸 뒤에도 **receipt**로 대상을 확인한다",
      narration: "네 조건이 맞으면 작업 하나를 보내고 task receipt를 관찰한다. 다시 보내려면 이전 attempt의 effect부터 조회한다.",
      mentions: ["receipt", "작업 하나"],
    },
  ],
};

export const WB_RELEASE: ShortExplainerSpec = {
  id: "wb-release",
  tag: "배포 검사",
  question: "무엇을 먼저 재생할까?",
  scenes: [
    {
      label: "같은 조건",
      title: "이전 빌드와 후보를 같은 입력으로 돌린다",
      subtitle: "commit·화면·cwd 고정",
      diagram: {
        nodes: [
          task("receipt 고정"),
          { id: "b", label: "base", role: "기준 빌드", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "candidate", role: "후보 빌드", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "b" }, { from: "b", to: "c", dir: "none", dashed: true }],
        highlight: ["c"],
      },
      takeaway: "**base**와 **candidate**를 같은 조건에서 비교한다",
      narration: "같은 commit, terminal fixture, cwd, task receipt를 고정하고 base와 candidate를 실행한다.",
      mentions: ["base", "candidate"],
    },
    {
      label: "주입",
      title: "gate 충돌과 늦은 응답을 일부러 넣는다",
      subtitle: "정상 boot만으로는 부족",
      diagram: {
        nodes: [
          task("receipt 고정"),
          { id: "c", label: "candidate", role: "후보 빌드", x: C[1], y: R[0], tone: "base" },
          { id: "f", label: "실패 주입", role: "gate·timeout", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "f", to: "c" }],
        pulses: [{ from: "f", to: "c", kind: "request" }],
        highlight: ["f"],
      },
      takeaway: "**실패 주입**으로 막아야 할 전송을 확인한다",
      narration: "실패 주입에는 trust·tool prompt, plain shell prompt, wrong cwd, wrong receipt, timeout, restart 뒤 늦은 event를 쓴다.",
      mentions: ["실패 주입", "timeout"],
    },
    {
      label: "판정",
      title: "네 가지가 모두 맞아야 배포한다",
      subtitle: "unauthorized send 0건",
      diagram: {
        nodes: [
          task("receipt 고정"),
          { id: "c", label: "candidate", role: "후보 빌드", x: C[1], y: R[0], tone: "base" },
          { id: "f", label: "실패 주입", role: "gate·timeout", x: C[1], y: R[1], tone: "base" },
          { id: "v", label: "판정", role: "무단 전송 0건", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "f", to: "c" }, { from: "f", to: "v" }],
        pulses: [{ from: "f", to: "v", kind: "payload" }],
        highlight: ["v"],
      },
      takeaway: "**판정**은 무단 전송 0건부터 본다",
      narration: "판정 조건은 unauthorized send 0건, terminal state 1개, attempt별 evidence 보존, stale result 반영 0건이다.",
      mentions: ["판정", "0건"],
    },
  ],
};
