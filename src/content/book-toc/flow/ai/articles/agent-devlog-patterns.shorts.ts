// 장면 1 overview, 장면 2 question-owner, 장면 3 promotion, 장면 4 agent-review
/**
 * 글 머리 큰 그림: ai/agent-devlog-patterns(3권 8장의 사례 글). 장 흐름(chapter-memory)의 "세션 너머" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"는 장 그림과 같은 C0·R0에 있고, 구체물 run-1842 사건이 원문 → 정본 → 승격 → 검토를 지난다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "세션 너머", "갈라짐"], origin: { x: 222, y: 25 } } as const;

const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "세션 너머", role: "8장의 본 흐름", x: C[1], y: R[0] },
  { id: "br", label: "관찰과 해석", role: "run-1842", x: C[1], y: R[1] },
  { id: "one", label: "정본 하나", role: "질문마다", x: C[0], y: R[1] },
  { id: "log", label: "Changelog", role: "검증된 변화", x: C[0], y: R[2] },
  { id: "more", label: "ADR·Lessons", role: "조건 맞을 때", x: C[1], y: R[2] },
  { id: "draft", label: "Agent 초안", role: "점검·승인", x: C[0], y: R[3] },
  { id: "pub", label: "publish", role: "승인 뒤 공개", x: C[1], y: R[3] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "one" },
  { from: "one", to: "log" },
  { from: "log", to: "more" },
  { from: "log", to: "draft" },
  { from: "draft", to: "pub" },
] as const;

function frame(show: readonly string[], hot: string) {
  const nodes = NODES.filter((n) => show.includes(n.id)).map((n): ShortNode => ({ ...n, tone: n.id === hot ? "accent" : "base" }));
  const edges = EDGES.filter((e) => show.includes(e.from) && show.includes(e.to));
  const into = edges.filter((e) => e.to === hot).map((e) => ({ from: e.from, to: e.to, kind: "request" as const }));
  return { nodes, edges, pulses: into, zoom: ZOOM, highlight: [hot] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-devlog",
  tag: "8장 갈라짐 · 기록",
  question: "어디에 적을까?",
  scenes: [
    {
      label: "원문",
      title: "세션 너머에서 갈라져 기록을 고른다",
      subtitle: "1절 · 관찰과 해석을 나눔",
      diagram: frame(["req", "main", "br"], "br"),
      takeaway: "**관찰과 해석**을 먼저 나눈다",
      narration: "요청 하나가 겪은 일을 다음 세션에 남기려 한다. run-1842의 원문을 먼저 고정하고 원인 해석은 따로 둔다.",
      mentions: ["요청 하나", "run-1842", "해석"],
    },
    {
      label: "정본",
      title: "질문 하나에 답할 문서는 하나",
      subtitle: "2절 · 복사하지 않고 연결",
      diagram: frame(["req", "main", "br", "one"], "one"),
      takeaway: "**정본 하나**를 고르고 나머지는 link한다",
      narration: "무엇을 봤는지, 언제 바뀌었는지, 왜 골랐는지, 지금 무엇을 적용하는지, 이렇게 질문마다 정본 하나를 정한다.",
      mentions: ["정본 하나", "질문마다"],
    },
    {
      label: "승격",
      title: "작은 수정은 Changelog에서 끝난다",
      subtitle: "3절 · 조건부로만 올림",
      diagram: frame(["req", "main", "br", "one", "log", "more"], "log"),
      takeaway: "**ADR·Lessons**는 조건이 맞을 때만 생긴다",
      narration: "검증된 변화는 Changelog에 남는다. 장기 선택이나 재사용할 원칙이 실제로 생겼을 때만 ADR·Lessons로 올린다.",
      mentions: ["Changelog", "ADR·Lessons"],
    },
    {
      label: "검토",
      title: "Agent 초안은 승인 뒤에 공개한다",
      subtitle: "4절 · 근거와 권한 확인",
      diagram: frame(["req", "main", "br", "one", "log", "more", "draft", "pub"], "draft"),
      takeaway: "**Agent 초안**은 점검과 승인을 거친다",
      narration: "Agent 초안은 link와 권한, 가림 처리, 검증 상태를 점검받고 담당자 승인을 거친 뒤에야 publish된다.",
      mentions: ["Agent 초안", "승인", "publish"],
    },
  ],
};
