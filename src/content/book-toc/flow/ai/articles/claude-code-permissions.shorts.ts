// 장면 1 overview, 장면 2 precedence, 장면 3 sandbox-boundary
/**
 * 글 머리 큰 그림: ai/claude-code-permissions(3권 곁가지). 장 흐름(chapter:approval-sandbox)의 '승인·격리' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 명령과 rule은 모두 글에 있는 예시다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const req = (role: string): ShortNode => ({ id: "a", label: "요청 하나", role, x: C[0], y: R[0], tone: "base" });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cc-perm",
  tag: "12장 권한",
  question: "이 명령은 실행될까?",
  scenes: [
    {
      label: "갈라짐",
      title: "도구가 보여도 호출마다 판정을 받는다",
      subtitle: "12장 승인·격리 칸에서 갈라짐",
      diagram: {
        nodes: [
          req("Bash 호출"),
          { id: "b", label: "승인·격리", role: "12장 칸", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "권한 판정", role: "호출마다", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
        zoom: ZOOM,
      },
      takeaway: "**요청 하나**의 호출마다 **권한 판정**을 거친다",
      narration: "12장 승인·격리 칸에서 갈라지는 글이다. 요청 하나를 처리하던 model이 rm -rf build && npm test를 제안하면, 도구 목록에 Bash가 있어도 권한 판정을 따로 받는다.",
      mentions: ["요청 하나", "승인·격리", "권한 판정"],
    },
    {
      label: "순서",
      title: "deny, ask, allow 순서로 먼저 맞은 것이 이긴다",
      subtitle: "rm 조각이 deny에 맞는다",
      diagram: {
        nodes: [
          req("rm -rf build"),
          { id: "b", label: "deny", role: "Bash(rm *)", x: C[1], y: R[0], tone: "warn" },
          { id: "c", label: "ask·allow", role: "보지 않음", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c", dashed: true }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
        zoom: ZOOM,
      },
      takeaway: "**deny**가 맞으면 뒤의 **ask·allow**는 보지 않는다",
      narration: "compound command를 나눠 보면 rm -rf build가 deny의 Bash(rm *)에 맞는다. npm test가 allow에 맞아도 요청 하나의 이 호출 전체가 막히고 ask·allow는 결과를 바꾸지 못한다.",
      mentions: ["deny", "ask·allow", "요청 하나"],
    },
    {
      label: "경계",
      title: "허용 판정 밖에도 지켜야 할 층이 남는다",
      subtitle: "sandbox는 별도 층",
      diagram: {
        nodes: [
          req("허용된 호출"),
          { id: "b", label: "권한 rule", role: "도구 판정", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "격리 층", role: "파일·network", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
        zoom: ZOOM,
      },
      takeaway: "**권한 rule**은 **격리 층**을 대신하지 않는다",
      narration: "요청 하나의 호출이 권한 rule을 통과해도 Bash subprocess가 닿는 파일과 network까지 막은 것은 아니다. filesystem sandbox, network policy 같은 격리 층을 따로 둔다.",
      mentions: ["요청 하나", "권한 rule", "격리 층"],
    },
  ],
};
