// 장면 1 overview, 장면 2 agent-loop, 장면 3 tool-effect
/**
 * 글 머리 큰 그림: ai/claude-code(3권 1장 사례). 장 흐름(chapter:agent-loop)의 '도구 루프' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이며 여기서는 로그인 실패 수정 요청이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 루프", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claude-code",
  tag: "1장 Claude Code",
  question: "제안은 어떻게 실행되나?",
  scenes: [
    {
      label: "갈라짐",
      title: "모델은 제안하고 harness가 실행한다",
      subtitle: "1장 도구 루프 칸에서 갈라짐",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "로그인 실패", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "도구 루프", role: "1장 칸", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "Claude Code", role: "권한·실행", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**Claude Code**가 제안을 실제 실행에 잇는다",
      narration: "1장 흐름의 도구 루프 칸에서 갈라지는 글이다. 로그인 실패를 고쳐 달라는 요청 하나에서 모델은 다음 행동을 제안하고 Claude Code가 권한을 적용해 실행한다.",
      mentions: ["도구 루프", "요청 하나", "Claude Code"],
    },
    {
      label: "세 연산",
      title: "제안, gate와 실행, 상태 반영",
      subtitle: "거절되면 파일은 그대로",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "현재 state", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "action 제안", role: "P(state)", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "gate·실행", role: "E(G(a))", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "다음 state", role: "관측 반영", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**gate·실행**을 지나야 파일이 바뀐다",
      narration: "요청 하나의 상태에서 action 제안이 나오면 gate·실행 단계가 권한을 판정한 뒤 실행하고, 관측이 다음 state에 들어간다.",
      mentions: ["action 제안", "gate·실행", "다음 state"],
    },
    {
      label: "효과 분류",
      title: "읽기와 바꾸기는 책임이 다르다",
      subtitle: "permission과 rollback",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "auth.ts", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "읽기 관측", role: "read-only", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "파일 변경", role: "mutation", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "명령·망", role: "process", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**파일 변경**에는 읽기와 다른 통제가 붙는다",
      narration: "요청 하나를 처리하는 도구는 읽기 관측, 파일 변경, 명령·망 효과로 나눠 보고 각각 permission과 복구 요구를 정한다.",
      mentions: ["읽기 관측", "파일 변경", "명령·망"],
    },
  ],
};
