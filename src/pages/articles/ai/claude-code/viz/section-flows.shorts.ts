/** claude-code 의 effect 분류 절 머리 흐름 그림. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const CC_EFFECT: ShortExplainerSpec = {
  id: "cc-effect",
  tag: "1장 Claude Code",
  question: "도구가 남기는 효과는?",
  scenes: [
    {
      label: "읽기",
      title: "읽기는 관측만 남긴다",
      subtitle: "read-only observation",
      diagram: {
        nodes: [
          { id: "a", label: "도구 호출", role: "검색·읽기", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "읽기 관측", role: "파일 그대로", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**읽기 관측**은 파일을 바꾸지 않는다",
      narration: "검색과 읽기 도구 호출은 읽기 관측을 남긴다.",
      mentions: ["도구 호출", "읽기 관측"],
    },
    {
      label: "변경",
      title: "쓰기는 workspace를 바꾼다",
      subtitle: "workspace mutation",
      diagram: {
        nodes: [
          { id: "a", label: "도구 호출", role: "Edit·Write", x: C[0], y: R[0], tone: "base" },
          { id: "c", label: "파일 변경", role: "rollback 필요", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**파일 변경**에는 되돌릴 방법이 필요하다",
      narration: "Edit와 Write 도구 호출은 파일 변경을 남긴다.",
      mentions: ["도구 호출", "파일 변경"],
    },
    {
      label: "명령·망",
      title: "shell과 web은 밖까지 닿는다",
      subtitle: "process·network effect",
      diagram: {
        nodes: [
          { id: "a", label: "도구 호출", role: "shell·web", x: C[0], y: R[0], tone: "base" },
          { id: "d", label: "명령·망", role: "밖의 효과", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "d" }],
        pulses: [{ from: "a", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**명령·망** 효과는 workspace 밖에 남는다",
      narration: "shell과 web 도구 호출은 명령·망 효과를 만든다.",
      mentions: ["도구 호출", "명령·망"],
    },
    {
      label: "위임",
      title: "일을 넘기면 책임도 적는다",
      subtitle: "delegation",
      diagram: {
        nodes: [
          { id: "a", label: "도구 호출", role: "delegation", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "위임", role: "다른 agent", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**위임**도 effect의 한 갈래다",
      narration: "delegation 도구 호출은 일을 다른 agent에게 위임한다.",
      mentions: ["도구 호출", "위임"],
    },
  ],
};
