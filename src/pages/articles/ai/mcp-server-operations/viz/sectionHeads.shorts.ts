/**
 * 절 머리 그림(본문 대응: #authorization, #release). #overview와 #retry-receipt는 절 전체를 보이는 Viz를 h2 바로 아래에 둔다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const GATES_HEAD_SHORT: ShortExplainerSpec = {
  id: "mcp-gates",
  tag: "실행 전 네 판단",
  question: "effect 전에 무엇을?",
  scenes: [
    {
      label: "발견",
      title: "목록을 읽었다고 믿은 것은 아니다",
      subtitle: "Discovery",
      diagram: {
        nodes: [
          { id: "disc", label: "도구 발견", role: "광고를 읽음", x: C[0], y: R[0], tone: "accent" },
          { id: "prop", label: "model 제안", role: "실행 후보", x: C[1], y: R[0], tone: "muted" },
          { id: "consent", label: "host 승인", role: "의도·위험도", x: C[1], y: R[1], tone: "muted" },
          { id: "auth", label: "서버 권한", role: "실행 직전", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "disc", to: "prop" }],
        pulses: [{ from: "disc", to: "prop", kind: "request" }],
        highlight: ["disc"],
      },
      takeaway: "**도구 발견**은 존재를 알게 할 뿐이다",
      narration: "host가 server가 광고한 tool과 schema를 읽는다. 이 도구 발견 단계에서 server의 자기 설명은 신뢰의 증거가 아니다. 다음은 model 제안이다.",
      mentions: ["도구 발견", "model 제안"],
    },
    {
      label: "제안",
      title: "model의 제안은 권한 결정이 아니다",
      subtitle: "Model proposal",
      diagram: {
        nodes: [
          { id: "disc", label: "도구 발견", role: "광고를 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "prop", label: "model 제안", role: "실행 후보", x: C[1], y: R[0], tone: "accent" },
          { id: "consent", label: "host 승인", role: "의도·위험도", x: C[1], y: R[1], tone: "muted" },
          { id: "auth", label: "서버 권한", role: "실행 직전", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "disc", to: "prop" }],
        pulses: [{ from: "disc", to: "prop", kind: "request" }],
        highlight: ["prop"],
      },
      takeaway: "**model 제안**은 실행 후보일 뿐이다",
      narration: "지금 문맥에서 이 tool과 인자를 쓰자는 model 제안이 나온다. model의 추론은 authorization 판정이 아니다.",
      mentions: ["model 제안", "실행 후보"],
    },
    {
      label: "승인",
      title: "host가 의도와 위험도를 확인한다",
      subtitle: "User consent · host policy",
      diagram: {
        nodes: [
          { id: "disc", label: "도구 발견", role: "광고를 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "prop", label: "model 제안", role: "실행 후보", x: C[1], y: R[0], tone: "base" },
          { id: "consent", label: "host 승인", role: "의도·위험도", x: C[1], y: R[1], tone: "accent" },
          { id: "auth", label: "서버 권한", role: "실행 직전", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "disc", to: "prop" }, { from: "prop", to: "consent" }],
        pulses: [{ from: "prop", to: "consent", kind: "request" }],
        highlight: ["consent"],
      },
      takeaway: "**host 승인**이 server의 ACL을 대신하지 않는다",
      narration: "host 승인은 사용자 의도와 위험 수준을 본다. 예를 들어 읽기는 자동으로 허용하고 삭제는 확인 창을 띄울 수 있다.",
      mentions: ["host 승인", "의도", "위험"],
    },
    {
      label: "서버 권한",
      title: "server가 실행 직전에 다시 검사한다",
      subtitle: "Server authorization",
      diagram: {
        nodes: [
          { id: "disc", label: "도구 발견", role: "광고를 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "prop", label: "model 제안", role: "실행 후보", x: C[1], y: R[0], tone: "base" },
          { id: "consent", label: "host 승인", role: "의도·위험도", x: C[1], y: R[1], tone: "base" },
          { id: "auth", label: "서버 권한", role: "실행 직전", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "disc", to: "prop" }, { from: "prop", to: "consent" }, { from: "consent", to: "auth" }],
        pulses: [{ from: "consent", to: "auth", kind: "request" }],
        highlight: ["auth"],
      },
      takeaway: "**서버 권한**은 token과 resource를 실행 직전에 본다",
      narration: "서버 권한 검사는 issuer·audience·scope·tenant와 대상 resource를 확인한다. Bearer token은 prompt나 일반 log에 복사하지 않는다.",
      mentions: ["서버 권한", "실행 직전"],
    },
  ],
};

export const RELEASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "mcp-release",
  tag: "배포 기록",
  question: "배포 때 무엇을 남기나?",
  scenes: [
    {
      label: "버전",
      title: "무엇을 배포했는지부터 고정한다",
      subtitle: "Pinned revisions",
      diagram: {
        nodes: [
          { id: "pin", label: "버전 고정", role: "네 revision", x: C[0], y: R[0], tone: "accent" },
          { id: "matrix", label: "실패 시험", role: "timeout·취소", x: C[1], y: R[0], tone: "muted" },
          { id: "inv", label: "effect 불변식", role: "중복 0", x: C[1], y: R[1], tone: "muted" },
          { id: "back", label: "되돌릴 기준", role: "수치를 미리", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [],
        highlight: ["pin"],
      },
      takeaway: "**버전 고정**은 네 revision을 함께 적는 일이다",
      narration: "버전 고정은 protocol·SDK·server·schema의 네 revision을 함께 기록한다. 문서 최신판과 배포된 binary가 같다고 추정하지 않는다.",
      mentions: ["버전 고정", "네 revision"],
    },
    {
      label: "실패",
      title: "정상 경로 밖을 재현한다",
      subtitle: "Failure matrix",
      diagram: {
        nodes: [
          { id: "pin", label: "버전 고정", role: "네 revision", x: C[0], y: R[0], tone: "base" },
          { id: "matrix", label: "실패 시험", role: "timeout·취소", x: C[1], y: R[0], tone: "accent" },
          { id: "inv", label: "effect 불변식", role: "중복 0", x: C[1], y: R[1], tone: "muted" },
          { id: "back", label: "되돌릴 기준", role: "수치를 미리", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "pin", to: "matrix" }],
        pulses: [{ from: "pin", to: "matrix", kind: "request" }],
        highlight: ["matrix"],
      },
      takeaway: "**실패 시험**은 demo 한 번의 성공과 다르다",
      narration: "실패 시험에서는 timeout, 늦은 응답, 취소, 권한 변경을 재현한다. demo가 한 번 성공한 것은 production 근거가 아니다.",
      mentions: ["실패 시험", "timeout", "취소"],
    },
    {
      label: "불변식",
      title: "쓰기 재시도 뒤 중복을 센다",
      subtitle: "Effect invariant",
      diagram: {
        nodes: [
          { id: "pin", label: "버전 고정", role: "네 revision", x: C[0], y: R[0], tone: "base" },
          { id: "matrix", label: "실패 시험", role: "timeout·취소", x: C[1], y: R[0], tone: "base" },
          { id: "inv", label: "effect 불변식", role: "중복 0", x: C[1], y: R[1], tone: "accent" },
          { id: "back", label: "되돌릴 기준", role: "수치를 미리", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "pin", to: "matrix" }, { from: "matrix", to: "inv" }],
        pulses: [{ from: "matrix", to: "inv", kind: "request" }],
        highlight: ["inv"],
      },
      takeaway: "**effect 불변식**은 중복 effect 0이다",
      narration: "쓰기 재시도 fixture에서 effect 불변식, 곧 중복 0을 확인한다. 읽기 tool의 재시도 성공률로 쓰기 안전을 추론하지 않는다.",
      mentions: ["effect 불변식", "중복 0"],
    },
    {
      label: "기준",
      title: "되돌릴 수치를 먼저 정한다",
      subtitle: "Rollback trigger",
      diagram: {
        nodes: [
          { id: "pin", label: "버전 고정", role: "네 revision", x: C[0], y: R[0], tone: "base" },
          { id: "matrix", label: "실패 시험", role: "timeout·취소", x: C[1], y: R[0], tone: "base" },
          { id: "inv", label: "effect 불변식", role: "중복 0", x: C[1], y: R[1], tone: "base" },
          { id: "back", label: "되돌릴 기준", role: "수치를 미리", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pin", to: "matrix" }, { from: "matrix", to: "inv" }, { from: "inv", to: "back" }],
        pulses: [{ from: "inv", to: "back", kind: "request" }],
        highlight: ["back"],
      },
      takeaway: "**되돌릴 기준**은 배포 전에 수치로 정한다",
      narration: "오류율, 영수증 누락, legacy 사용량 같은 되돌릴 기준을 미리 정한다. Deprecated는 곧 제거됐다는 뜻이 아니다.",
      mentions: ["되돌릴 기준"],
    },
  ],
};
