/**
 * 절 머리 그림(본문 대응: #overview, #agent-review). #question-owner는 RecordRoutingViz를, #promotion은 PromotionGateViz를 h2 바로 아래에 둔다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const raw = { id: "raw", label: "관찰 원문", role: "run-1842", x: C[0], y: R[0] };
const out = { id: "out", label: "빈 결과", role: "덮어쓴 흔적", x: C[0], y: R[1] };
const claim = { id: "claim", label: "해석", role: "원인·완료", x: C[1], y: R[0] };
const doc = { id: "doc", label: "문서", role: "그 뒤에 생김", x: C[1], y: R[1] };
const draft = { id: "draft", label: "Agent 초안", role: "후보 문장", x: C[0], y: R[0] };
const src = { id: "src", label: "diff·log", role: "test 결과", x: C[0], y: R[1] };
const gate = { id: "gate", label: "gate 점검", role: "link·권한·가림", x: C[1], y: R[0] };
const owner = { id: "owner", label: "담당자", role: "해석·공개 승인", x: C[1], y: R[1] };
const pub = { id: "pub", label: "publish", role: "승인 뒤 공개", x: C[1], y: R[2] };

export const EVIDENCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "devlog-evidence",
  tag: "원문과 해석",
  question: "본 것은 무엇인가?",
  scenes: [
    {
      label: "원문",
      title: "먼저 관찰한 것을 그대로 묶는다",
      subtitle: "빈 결과가 덮어쓴 사건",
      diagram: { nodes: [{ ...raw, tone: "accent" }, { ...out, tone: "base" }], edges: [{ from: "raw", to: "out" }], highlight: ["raw"] },
      takeaway: "**관찰 원문**은 다시 검사할 수 있는 기록이다",
      narration: "run-1842에는 비어 있는 결과와 기존 profile의 checksum, 실패한 검사를 함께 묶는다. 이것이 관찰 원문이다.",
      mentions: ["run-1842", "관찰 원문"],
    },
    {
      label: "해석",
      title: "해석은 원문이 지지하는 만큼만",
      subtitle: "원인은 따로 적는다",
      diagram: { nodes: [{ ...raw, tone: "base" }, { ...out, tone: "base" }, { ...claim, tone: "accent" }], edges: [{ from: "raw", to: "out" }, { from: "raw", to: "claim", label: "근거" }], pulses: [{ from: "raw", to: "claim", kind: "payload" }], highlight: ["claim"] },
      takeaway: "**해석**은 원문 범위를 넘지 않는다",
      narration: "원인과 완료 상태 같은 해석은 원문을 근거로 따로 적는다. 같은 때 보였다는 것만으로 유일한 원인이라고 하지 않는다.",
      mentions: ["해석", "원인"],
    },
    {
      label: "문서",
      title: "문서는 원문을 고정한 뒤에 생긴다",
      subtitle: "양식부터 고르지 않는다",
      diagram: { nodes: [{ ...raw, tone: "base" }, { ...out, tone: "base" }, { ...claim, tone: "base" }, { ...doc, tone: "accent" }], edges: [{ from: "raw", to: "out" }, { from: "raw", to: "claim", label: "근거" }, { from: "claim", to: "doc" }], pulses: [{ from: "claim", to: "doc", kind: "payload" }], highlight: ["doc"] },
      takeaway: "**문서**는 원문에서 출발한다",
      narration: "어느 문서에 쓸지는 원문을 고정한 다음에 정한다. 문서 양식을 먼저 고르면 원문에 없는 말이 칸을 채우기 쉽다.",
      mentions: ["문서", "원문"],
    },
  ],
};

export const REVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "devlog-review",
  tag: "초안의 관문",
  question: "초안이 곧 사실인가?",
  scenes: [
    {
      label: "초안",
      title: "Agent는 후보 문장을 만든다",
      subtitle: "아직 사실이 아니다",
      diagram: { nodes: [{ ...draft, tone: "accent" }, { ...src, tone: "base" }], edges: [{ from: "src", to: "draft" }], highlight: ["draft"] },
      takeaway: "**Agent 초안**은 후보일 뿐이다",
      narration: "Agent는 diff·log·test에서 기록 초안을 만든다. 원문에 없는 수치나 원인을 채울 수는 없다.",
      mentions: ["Agent 초안", "diff"],
    },
    {
      label: "점검",
      title: "출처와 권한을 먼저 확인한다",
      subtitle: "link·권한·가림·검증",
      diagram: { nodes: [{ ...draft, tone: "base" }, { ...src, tone: "base" }, { ...gate, tone: "accent" }], edges: [{ from: "src", to: "draft" }, { from: "draft", to: "gate" }], pulses: [{ from: "draft", to: "gate", kind: "payload" }], highlight: ["gate"] },
      takeaway: "**gate 점검**을 못 넘으면 쓰지 않는다",
      narration: "gate 점검은 link가 존재하는지, 권한이 있는지, 개인정보와 secret을 가렸는지, 검증 상태가 있는지를 본다.",
      mentions: ["gate 점검", "권한"],
    },
    {
      label: "승인",
      title: "공개는 담당자가 승인한다",
      subtitle: "그 뒤에 publish",
      diagram: { nodes: [{ ...draft, tone: "base" }, { ...src, tone: "base" }, { ...gate, tone: "base" }, { ...owner, tone: "accent" }, { ...pub, tone: "accent" }], edges: [{ from: "src", to: "draft" }, { from: "draft", to: "gate" }, { from: "gate", to: "owner" }, { from: "owner", to: "pub" }], pulses: [{ from: "owner", to: "pub", kind: "request" }], highlight: ["pub"] },
      takeaway: "**담당자**가 승인해야 publish된다",
      narration: "담당자가 해석과 공개 범위를 승인한 뒤에야 publish한다. 문장을 잘 쓴다고 승인 권한이 생기지는 않는다.",
      mentions: ["담당자", "publish"],
    },
  ],
};
