/**
 * ai/claw-permissions의 절 머리 흐름 그림(네 절 모두). 구체물은 '로그인 401 수정' 작업 하나다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const CP_OVERVIEW: ShortExplainerSpec = {
  id: "cp-overview",
  tag: "제안과 결정",
  question: "누가 실행을 정할까?",
  scenes: [
    {
      label: "제안",
      title: "model은 고치자고 제안할 뿐이다",
      subtitle: "401 원인 수정 요청",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" },
          { id: "m", label: "model", role: "edit 제안", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "m" }],
        pulses: [{ from: "t", to: "m", kind: "request" }],
        highlight: ["m"],
      },
      takeaway: "**model**의 tool call은 실행 제안일 뿐이다",
      narration: "로그인 401을 고쳐 달라는 작업 하나에 model이 auth.ts edit을 제안한다. 그 제안이 쓰기 권한을 만들지는 않는다.",
      mentions: ["작업 하나", "model"],
    },
    {
      label: "결정",
      title: "host가 executor 앞에서 판정한다",
      subtitle: "허용·거부·확인 요청",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" },
          { id: "m", label: "model", role: "edit 제안", x: C[0], y: R[1], tone: "base" },
          { id: "h", label: "host", role: "권한 판정", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "m" }, { from: "m", to: "h" }],
        pulses: [{ from: "m", to: "h", kind: "request" }],
        highlight: ["h"],
      },
      takeaway: "**host**가 effect 전에 결정을 내린다",
      narration: "안전한 설계의 host는 최대 권한, mode, rule, 승인 순서로 확인하고 Denied면 file handle이나 process를 만들지 않는다.",
      mentions: ["host"],
    },
    {
      label: "결과",
      title: "허용해도 실행이 성공한 것은 아니다",
      subtitle: "결과와 test는 따로",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" },
          { id: "m", label: "model", role: "edit 제안", x: C[0], y: R[1], tone: "base" },
          { id: "h", label: "host", role: "Allow", x: C[1], y: R[1], tone: "base" },
          { id: "e", label: "executor", role: "실패 가능", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "t", to: "m" }, { from: "m", to: "h" }, { from: "h", to: "e" }],
        pulses: [{ from: "h", to: "e", kind: "payload" }],
        highlight: ["e"],
      },
      takeaway: "**Allow**와 **executor**의 성공은 다르다",
      narration: "Allow는 실행을 시도해도 된다는 뜻이다. 파일이 read-only이거나 sandbox가 network를 막으면 executor는 실패할 수 있다.",
      mentions: ["Allow", "executor"],
    },
  ],
};

export const CP_POLICY: ShortExplainerSpec = {
  id: "cp-policy",
  tag: "판정 순서",
  question: "무엇이 먼저일까?",
  scenes: [
    {
      label: "금지",
      title: "금지 목록과 deny rule부터 본다",
      subtitle: "여기서 맞으면 끝",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "d", label: "deny 검사", role: "목록·rule", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "d" }],
        pulses: [{ from: "t", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**deny 검사**가 가장 먼저다",
      narration: "작업 하나의 edit_file 제안은 denied_tools와 deny rule을 먼저 지난다. 여기서 맞으면 mode와 상관없이 Deny다.",
      mentions: ["deny 검사", "작업 하나"],
    },
    {
      label: "의견",
      title: "hook 의견과 ask rule을 본다",
      subtitle: "Allow 의견도 못 건너뜀",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "d", label: "deny 검사", role: "목록·rule", x: C[0], y: R[1], tone: "base" },
          { id: "o", label: "override", role: "hook 의견", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "d" }, { from: "d", to: "o" }],
        pulses: [{ from: "d", to: "o", kind: "request" }],
        highlight: ["o"],
      },
      takeaway: "**override**의 Allow도 ask rule을 못 넘는다",
      narration: "hook이 낸 override가 Allow여도 ask rule이 있으면 사용자에게 묻고, prompter가 없으면 Deny다.",
      mentions: ["override"],
    },
    {
      label: "mode",
      title: "allow rule이나 mode가 맞으면 허용한다",
      subtitle: "WorkspaceWrite 필요",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "d", label: "deny 검사", role: "목록·rule", x: C[0], y: R[1], tone: "base" },
          { id: "o", label: "override", role: "hook 의견", x: C[1], y: R[1], tone: "base" },
          { id: "a", label: "mode 비교", role: "통과면 Allow", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "t", to: "d" }, { from: "d", to: "o" }, { from: "o", to: "a" }],
        pulses: [{ from: "o", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**mode 비교**까지 통과해야 Allow가 된다",
      narration: "edit_file은 WorkspaceWrite가 필요하다. allow rule도 없고 mode 비교도 못 채우면 올려 달라 묻거나 거부한다.",
      mentions: ["mode 비교", "Allow"],
    },
  ],
};

export const CP_ENFORCER: ShortExplainerSpec = {
  id: "cp-enforcer",
  tag: "실행 직전",
  question: "판정은 어디서 쓰일까?",
  scenes: [
    {
      label: "분류",
      title: "dispatch가 실제 경로를 읽는다",
      subtitle: "필요한 mode 계산",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "auth.ts edit", x: C[0], y: R[0], tone: "base" },
          { id: "p", label: "경로 분석", role: "필요 mode", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "p" }],
        pulses: [{ from: "t", to: "p", kind: "request" }],
        highlight: ["p"],
      },
      takeaway: "**경로 분석**이 필요한 mode를 정한다",
      narration: "작업 하나의 edit은 tool 이름만 보지 않고 실제 path를 읽는 경로 분석을 거쳐 required mode를 정한다.",
      mentions: ["경로 분석", "작업 하나"],
    },
    {
      label: "소비",
      title: "Denied면 executor를 열지 않는다",
      subtitle: "enforcer는 선택 사항",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "auth.ts edit", x: C[0], y: R[0], tone: "base" },
          { id: "p", label: "경로 분석", role: "필요 mode", x: C[0], y: R[1], tone: "base" },
          { id: "f", label: "enforcer", role: "executor 앞", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "p" }, { from: "p", to: "f" }],
        pulses: [{ from: "p", to: "f", kind: "request" }],
        highlight: ["f"],
      },
      takeaway: "**enforcer**가 없으면 검사가 생략된다",
      narration: "enforcer는 판정 결과를 executor 호출 여부로 바꾼다. pinned 경로에서는 주입되지 않으면 이 검사가 빠진다.",
      mentions: ["enforcer", "executor"],
    },
    {
      label: "승인 표",
      title: "승인은 범위와 횟수가 있는 기록이다",
      subtitle: "연결 경로는 미확인",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "auth.ts edit", x: C[0], y: R[0], tone: "base" },
          { id: "p", label: "경로 분석", role: "필요 mode", x: C[0], y: R[1], tone: "base" },
          { id: "f", label: "enforcer", role: "executor 앞", x: C[1], y: R[1], tone: "base" },
          { id: "k", label: "승인 token", role: "한 번 사용", x: C[1], y: R[0], tone: "store" },
        ],
        edges: [{ from: "t", to: "p" }, { from: "p", to: "f" }],
        highlight: ["k"],
      },
      takeaway: "**승인 token**은 별도 ledger에만 있다",
      narration: "승인 token은 action, executor, 만료, 사용 횟수에 묶인다. 다만 pinned source에서 실행 경로에 연결된 소비처는 확인되지 않는다.",
      mentions: ["승인 token"],
    },
  ],
};

export const CP_OVERRIDE: ShortExplainerSpec = {
  id: "cp-override",
  tag: "임시 의견",
  question: "hook이 풀 수 있을까?",
  scenes: [
    {
      label: "의견",
      title: "hook은 이번 판정에 의견을 낸다",
      subtitle: "Deny·Ask·Allow",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hook 의견", role: "이유 포함", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "h" }],
        pulses: [{ from: "t", to: "h", kind: "request" }],
        highlight: ["h"],
      },
      takeaway: "**hook 의견**은 임시 context다",
      narration: "작업 하나의 edit에 hook 의견이 Deny, Ask, Allow 가운데 하나와 이유를 전한다.",
      mentions: ["작업 하나", "hook 의견"],
    },
    {
      label: "우선",
      title: "상위 deny는 의견보다 먼저다",
      subtitle: "Allow로 못 지움",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hook 의견", role: "Allow", x: C[0], y: R[1], tone: "base" },
          { id: "d", label: "deny rule", role: "먼저 적용", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "t", to: "h" }, { from: "h", to: "d", dashed: true }],
        highlight: ["d"],
      },
      takeaway: "**deny rule**은 Allow 의견으로 안 지워진다",
      narration: "hook이 Allow를 내도 denied_tools와 deny rule이 먼저 적용되고 ask rule도 건너뛰지 않는다.",
      mentions: ["deny rule", "Allow"],
    },
    {
      label: "확인",
      title: "실패를 넣어 금지된 실행이 없는지 본다",
      subtitle: "로그인 fixture 고정",
      diagram: {
        nodes: [
          { id: "t", label: "작업 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hook 의견", role: "Allow", x: C[0], y: R[1], tone: "base" },
          { id: "d", label: "deny rule", role: "먼저 적용", x: C[1], y: R[1], tone: "base" },
          { id: "x", label: "실패 주입", role: "무단 실행 0", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "t", to: "h" }, { from: "h", to: "d", dashed: true }, { from: "d", to: "x" }],
        pulses: [{ from: "d", to: "x", kind: "payload" }],
        highlight: ["x"],
      },
      takeaway: "**실패 주입**으로 무단 실행 0을 확인한다",
      narration: "충돌, 만료된 승인, 빠진 검사를 넣는 실패 주입에서 unauthorized execution이 0이어야 한다.",
      mentions: ["실패 주입"],
    },
  ],
};
