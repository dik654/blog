// 본문 대응: #boundary — 증거 가르기, 힘과 중복·반론, 판단 이유, 남는 오류 가능성.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const gate = { id: "gate", label: "쓸 증거", role: "먼저 가른다", tone: "store", x: C[0], y: R[0] } as const;
const weigh = { id: "weigh", label: "힘과 중복", role: "H의 반론도", x: C[0], y: R[1] } as const;
const reason = { id: "reason", label: "판단 이유", role: "의심이 남나", tone: "accent", x: C[1], y: R[1] } as const;
const review = { id: "review", label: "항소·재심", role: "오류 가능성", tone: "warn", x: C[1], y: R[0] } as const;
const a = { from: "gate", to: "weigh" } as const;
const b = { from: "weigh", to: "reason" } as const;
const c = { from: "reason", to: "review" } as const;

export const PROOF_BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "pl-proof-end",
  tag: "판결까지",
  question: "판결에는 무엇이 남을까?",
  scenes: [
    {
      label: "가르기",
      title: "쓸 수 있는 증거부터",
      subtitle: "그다음 힘·중복·H의 설명",
      diagram: { nodes: [gate, weigh], edges: [a], pulses: [{ ...a, kind: "request" }], highlight: ["weigh"] },
      takeaway: "**쓸 증거**를 가른 뒤 **힘과 중복**을 본다.",
      narration: "먼저 법정에서 쓸 증거를 가른다. 이어 힘과 중복을 살피고 H의 반론을 검토한다.",
      mentions: ["쓸 증거", "힘과 중복", "H의 반론"],
    },
    {
      label: "이유",
      title: "의심이 남는지 적는다",
      subtitle: "숫자를 대입하지 않는다",
      diagram: { nodes: [gate, weigh, reason], edges: [a, b], pulses: [{ ...b, kind: "request" }], highlight: ["reason"] },
      takeaway: "**판단 이유**로 합리적 의심 없음을 설명한다.",
      narration: "국가가 범죄사실을 합리적 의심 없이 증명했는지는 공개하는 판단 이유로 답한다. 장난감 문턱 식이 이를 대신하지 않는다.",
      mentions: ["판단 이유"],
    },
    {
      label: "남는 것",
      title: "판결이 틀릴 수도 있다",
      subtitle: "유죄도 무죄도 100% 인증은 아니다",
      diagram: { nodes: [gate, weigh, reason, review], edges: [a, b, c], pulses: [{ ...c, kind: "request" }], highlight: ["review"] },
      takeaway: "**오류 가능성**이 있어 **항소·재심**이 중요하다.",
      narration: "무죄는 결백 100%의 인증이 아니고 유죄도 무오류가 아니다. 오류 가능성 때문에 항소·재심과 이유 제시가 중요하다.",
      mentions: ["오류 가능성", "항소·재심"],
    },
  ],
};
