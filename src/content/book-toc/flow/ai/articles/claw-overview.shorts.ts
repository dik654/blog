// 장면 1 overview, 장면 2 crate-map, 장면 3 python-layer, 장면 4 parity-harness
/**
 * 글 머리 큰 그림: ai/claw-overview(3권 1장 곁가지). 장 흐름(chapter:agent-loop)의 '도구 루프' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이고, 여기서는 글의 로그인 401 수정 요청이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 루프", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-over",
  tag: "1장 사례",
  question: "누가 고치고 확인하나?",
  scenes: [
    {
      label: "갈라짐",
      title: "로그인 401 요청은 host를 거쳐야 파일이 바뀐다",
      subtitle: "1장 도구 루프 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "loop", label: "도구 루프", role: "1장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "h", label: "host", role: "권한·검증", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "loop", dashed: true }, { from: "loop", to: "h" }],
        pulses: [{ from: "loop", to: "h", kind: "request" }],
        highlight: ["h"], zoom: ZOOM,
      },
      takeaway: "**host**가 허용하고 확인해야 끝난다",
      narration: "1장 도구 루프 칸에서 갈라지는 글이다. 로그인 401을 고쳐 달라는 요청 하나는 host의 권한 확인과 test를 거쳐야 완료가 된다.",
      mentions: ["도구 루프", "요청 하나", "host"],
    },
    {
      label: "책임",
      title: "crate는 누가 상태를 갖는지로 읽는다",
      subtitle: "CLI·runtime·tools의 몫",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "CLI가 받음", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "runtime", role: "상태 소유", x: C[1], y: R[1], tone: "base" }, { id: "t", label: "tools", role: "허용분만 실행", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "a", to: "h" }, { from: "h", to: "t" }],
        pulses: [{ from: "h", to: "t", kind: "request" }],
        highlight: ["t"], zoom: ZOOM,
      },
      takeaway: "**runtime**이 상태를 갖고 **tools**는 실행만",
      narration: "runtime은 turn과 session을 갖고 tools는 허용된 file edit와 test만 수행해 결과를 돌려준다.",
      mentions: ["runtime", "tools"],
    },
    {
      label: "비교 기준",
      title: "Python 결과는 자동 정답이 아니다",
      subtitle: "관찰되는 계약만 비교",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "같은 fixture", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "Rust", role: "현재 정본", x: C[1], y: R[1], tone: "base" }, { id: "p", label: "Python", role: "비교 기준", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "h" }, { from: "a", to: "p" }],
        pulses: [{ from: "a", to: "p", kind: "request" }],
        highlight: ["p"], zoom: ZOOM,
      },
      takeaway: "**Python**은 **Rust**와 겉 동작만 견준다",
      narration: "같은 fixture를 Python과 Rust에 넣고 내부 class가 아니라 권한 결과, tool 결과, session 상태를 비교한다.",
      mentions: ["Python", "Rust"],
    },
    {
      label: "재현",
      title: "고정 응답으로 같은 길을 다시 돌린다",
      subtitle: "품질 전체는 아님",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "같은 fixture", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "Rust", role: "현재 정본", x: C[1], y: R[1], tone: "base" }, { id: "m", label: "mock 응답", role: "SSE 고정", x: C[1], y: R[0], tone: "store" }, { id: "v", label: "판정", role: "상태·효과", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "a", to: "h" }, { from: "m", to: "h" }, { from: "h", to: "v" }],
        pulses: [{ from: "h", to: "v", kind: "request" }],
        highlight: ["m", "v"], zoom: ZOOM,
      },
      takeaway: "**mock 응답**은 계약만 확인한다",
      narration: "mock 응답을 정해 둔 SSE frame으로 재생해 상태와 효과를 판정한다. patch의 의미가 옳은지는 따로 평가해야 한다.",
      mentions: ["mock 응답", "판정"],
    },
  ],
};
