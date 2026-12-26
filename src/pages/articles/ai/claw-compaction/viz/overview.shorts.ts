/** 본문 대응: #overview. 로그인 401 작업 기록이 작은 context state로 바뀌는 흐름이다. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const COMPACT_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "claw-overview",
  tag: "5장 사례",
  question: "기록을 지우면 무엇이 사라질까?",
  scenes: [
    {
      label: "기록",
      title: "수정과 test가 반복되며 기록이 쌓인다",
      subtitle: "로그인 401 작업 하나",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "검색·수정·test", x: C[0], y: R[0], tone: "accent" },
          { id: "eff", label: "작업 폴더", role: "auth.ts 수정", x: C[0], y: R[1] },
        ],
        edges: [{ from: "hist", to: "eff", dir: "none", dashed: true }],
        highlight: ["hist", "eff"],
      },
      takeaway: "**message 기록**은 턴마다 빠르게 커진다",
      narration: "파일을 읽고 고치고 test를 돌릴수록 message 기록이 커진다. 앞부분을 그냥 지우면 왜 바꿨는지가 함께 사라진다.",
      mentions: ["message 기록"],
    },
    {
      label: "재구성",
      title: "작은 context state로 다시 짠다",
      subtitle: "weight도 장기 기억도 아니다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "검색·수정·test", x: C[0], y: R[0], tone: "muted" },
          { id: "eff", label: "작업 폴더", role: "auth.ts 수정", x: C[0], y: R[1], tone: "muted" },
          { id: "state", label: "context state", role: "다음 요청 입력", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "eff", dir: "none", dashed: true }, { from: "hist", to: "state" }],
        pulses: [{ from: "hist", to: "state", kind: "payload" }],
        highlight: ["state"],
      },
      takeaway: "**context state**는 다음 요청에 넣을 작은 판이다",
      narration: "compaction은 이 기록을 다음 요청에 넣을 더 작은 context state로 바꾼다. 원본을 빠짐없이 보관하는 기능은 아니다.",
      mentions: ["context state"],
    },
    {
      label: "남는 것",
      title: "파일 수정은 창 밖에 그대로 남는다",
      subtitle: "권한도 요약으로 생기지 않는다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "검색·수정·test", x: C[0], y: R[0], tone: "muted" },
          { id: "eff", label: "작업 폴더", role: "auth.ts 수정", x: C[0], y: R[1], tone: "warn" },
          { id: "state", label: "context state", role: "다음 요청 입력", x: C[1], y: R[0] },
        ],
        edges: [{ from: "hist", to: "eff", dir: "none", dashed: true }, { from: "hist", to: "state" }],
        highlight: ["eff"],
      },
      takeaway: "창을 바꿔도 **작업 폴더**는 되돌아가지 않는다",
      narration: "이미 실행한 auth.ts 수정은 작업 폴더에 남는다. 요약에 승인됨이라고 적어도 새 권한이 생기지는 않는다.",
      mentions: ["작업 폴더", "auth.ts"],
    },
    {
      label: "채택",
      title: "질문에 답할 수 있을 때만 새 상태를 쓴다",
      subtitle: "원하는 안전 계약이다",
      diagram: {
        nodes: [
          { id: "hist", label: "message 기록", role: "검색·수정·test", x: C[0], y: R[0], tone: "muted" },
          { id: "eff", label: "작업 폴더", role: "auth.ts 수정", x: C[0], y: R[1], tone: "muted" },
          { id: "state", label: "context state", role: "다음 요청 입력", x: C[1], y: R[0] },
          { id: "ask", label: "복원 질문", role: "401이 남았나", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "hist", to: "eff", dir: "none", dashed: true }, { from: "hist", to: "state" }, { from: "state", to: "ask" }],
        pulses: [{ from: "state", to: "ask", kind: "request" }],
        highlight: ["ask"],
      },
      takeaway: "**복원 질문**에 답하지 못하면 옛 창을 유지한다",
      narration: "goal, 근거, 권한, 수정, test, 401 실패를 새 context state만 보고 답하는 복원 질문을 통과해야 채택한다. 지금 구현이 보장하는 일은 아니다.",
      mentions: ["복원 질문", "context state", "401"],
    },
  ],
};
