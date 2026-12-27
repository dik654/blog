// 본문 대응: #burden — 무죄 추정(출발), 증명 책임(누가), 증명 기준(얼마나).
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const start = { id: "start", label: "무죄 추정", role: "출발 상태", tone: "store", x: C[0], y: R[0] } as const;
const who = { id: "who", label: "증명 책임", role: "국가가 증거를", x: C[1], y: R[0] } as const;
const much = { id: "much", label: "증명 기준", role: "합리적 의심", x: C[1], y: R[1] } as const;
const h = { id: "h", label: "피고인 H", role: "확정 전", tone: "accent", x: C[0], y: R[1] } as const;
const first = { from: "start", to: "who" } as const;
const second = { from: "who", to: "much" } as const;

export const PROOF_BURDEN_SHORT: ShortExplainerSpec = {
  id: "pl-proof-burden",
  tag: "세 규칙",
  question: "세 규칙은 무엇이 다를까?",
  scenes: [
    {
      label: "출발",
      title: "확정 전에는 무죄로 본다",
      subtitle: "헌법 제27조 제4항",
      diagram: { nodes: [start, h], edges: [{ from: "start", to: "h" }], highlight: ["start"] },
      takeaway: "**무죄 추정**은 H가 서는 **출발 상태**다.",
      narration: "피고인 H는 유죄 판결 확정 전까지 무죄로 추정된다. 무죄 추정은 출발 상태이지 H가 하지 않았다는 사실 선언이 아니다.",
      mentions: ["무죄 추정", "출발 상태", "피고인 H"],
    },
    {
      label: "책임",
      title: "증거는 누가 내는가",
      subtitle: "H가 먼저 결백을 증명하지 않는다",
      diagram: { nodes: [start, h, who], edges: [first], pulses: [{ ...first, kind: "request" }], highlight: ["who"] },
      takeaway: "**증명 책임**은 유죄를 주장하는 **국가**에 있다.",
      narration: "증명 책임은 국가가 증거를 내야 한다는 배치다. 다만 제한된 추정이나 설명 요구까지 모두 금지된다는 뜻은 아니다.",
      mentions: ["증명 책임", "국가"],
    },
    {
      label: "기준",
      title: "어느 정도까지 내야 하나",
      subtitle: "특정 백분율이 아니다",
      diagram: { nodes: [start, h, who, much], edges: [first, second], pulses: [{ ...second, kind: "request" }], highlight: ["much"] },
      takeaway: "**증명 기준**은 **합리적 의심** 없는 정도다.",
      narration: "증명 기준은 낸 증거가 범죄사실을 합리적 의심 없이 뒷받침하는지 가르는 문턱이다. 상상할 수 있는 모든 의심을 뜻하지는 않는다.",
      mentions: ["증명 기준", "합리적 의심"],
    },
  ],
};
