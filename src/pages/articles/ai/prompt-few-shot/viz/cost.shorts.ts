/** 본문 대응: #example-cost — 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = N("req", "request", "요청 하나마다", C[0], R[1]);
const DEMO = N("demo", "예시 token", "요청마다 다시", C[0], R[0]);
const PRE = N("pre", "prefill 비용", "반복해서 낸다", C[1], R[0]);
const ALT = N("alt", "다른 방법", "fine-tuning 등", C[1], R[1]);

export const FS_COST_SHORT: ShortExplainerSpec = {
  id: "fs-cost",
  tag: "반복 비용",
  question: "언제 방법을 바꾸나?",
  scenes: [
    {
      label: "반복",
      title: "예시 token은 요청마다 다시 처리된다",
      subtitle: "고치기 쉬운 대신 든다",
      diagram: {
        nodes: [DEMO, { ...PRE, tone: "accent" }, REQ],
        edges: [{ from: "demo", to: "pre" }, { from: "req", to: "demo" }],
        pulses: [{ from: "demo", to: "pre", kind: "payload" }],
        highlight: ["demo", "pre"],
      },
      takeaway: "**예시 token**은 **prefill 비용**으로 되풀이된다",
      narration: "예시 token은 request마다 다시 실려 prefill 비용이 반복된다.",
      mentions: ["예시 token", "prefill 비용", "request"],
    },
    {
      label: "비교",
      title: "많이 오래 쓴다면 다른 방법과 견준다",
      subtitle: "fine-tuning·classifier",
      diagram: {
        nodes: [DEMO, PRE, REQ, { ...ALT, tone: "accent" }],
        edges: [{ from: "req", to: "demo" }, { from: "demo", to: "pre" }, { from: "pre", to: "alt" }],
        pulses: [{ from: "pre", to: "alt", kind: "request" }],
        highlight: ["alt"],
      },
      takeaway: "요청량이 크고 오래 가면 **다른 방법**을 비교한다",
      narration: "요청량이 많고 같은 동작을 오래 유지하며 예시가 늘어나면 fine-tuning이나 별도 classifier 같은 다른 방법과 비교한다.",
      mentions: ["다른 방법", "fine-tuning"],
    },
    {
      label: "갈라 두기",
      title: "다듬은 사례는 새 자료의 출발점이 된다",
      subtitle: "학습과 평가는 갈라 둔다",
      diagram: {
        nodes: [DEMO, PRE, REQ, ALT, N("tr", "학습 데이터", "출발점", C[0], R[2], "accent"), N("ev", "평가 set", "겹치지 않게", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "demo" }, { from: "demo", to: "pre" }, { from: "pre", to: "alt" }, { from: "tr", to: "ev", dashed: true, dir: "none" }],
        highlight: ["tr", "ev"],
      },
      takeaway: "**학습 데이터**와 **평가 set**은 새지 않게 나눈다",
      narration: "prompt에서 다듬은 예시와 실패 사례는 학습 데이터와 평가 set의 출발점이 되지만 둘이 새지 않게 갈라 둔다.",
      mentions: ["학습 데이터", "평가 set"],
    },
  ],
};
