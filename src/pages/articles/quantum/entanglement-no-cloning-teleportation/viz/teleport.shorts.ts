import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: teleport. Alice가 CNOT(보낼 큐비트→자기 반쪽), H(보낼 큐비트), 두 큐비트 측정 → 2비트 → Bob이 비트에 따라 X, Z.
 * 네 결과는 각각 확률 ¼(보낼 상태의 진폭과 무관). 보정 전 받는 쪽 큐비트만으로는 어느 기저에서든 반반.
 */

const SEND = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "send", label: "보내는 쪽", role, x: C[0], y: R[0], tone });
const RECV = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "recv", label: "받는 쪽", role, x: C[1], y: R[0], tone });
const JOINT = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "joint", label: "공동 측정", role, x: C[0], y: R[1], tone });
const BITS = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "bits", label: "고전 2비트", role: "00, 01, 10, 11", x: C[0], y: R[2], tone });
const FIX = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "fix", label: "보정 게이트", role: "비트대로 X, Z", x: C[1], y: R[2], tone });

export const TELEPORT_SHORT: ShortExplainerSpec = {
  id: "teleportation-flow",
  tag: "큐비트 여러 개 · 텔레포테이션",
  question: "큐비트 하나를 어떻게 옮기나?",
  scenes: [
    {
      label: "준비",
      title: "벨 쌍의 반쪽씩을 미리 나눠 가집니다",
      subtitle: "보낼 큐비트의 값은 모릅니다",
      diagram: {
        nodes: [SEND("보낼 큐비트 + 반쪽"), RECV("벨 쌍의 반쪽"), { id: "bell", label: "벨 쌍", role: "미리 얽어 둔 두 큐비트", x: C[0], y: R[1], w: 284, tone: "store" }],
        edges: [{ from: "bell", to: "send", dir: "none" }, { from: "bell", to: "recv", dir: "none" }],
        highlight: ["bell"],
      },
      takeaway: "미리 **벨 쌍**을 나눠 가집니다",
      narration: "보내는 쪽과 받는 쪽이 벨 쌍의 반쪽씩을 미리 나눠 가집니다. 보내는 쪽은 옮길 큐비트를 하나 더 들고 있고 그 값은 모릅니다.",
      mentions: ["보내는 쪽", "받는 쪽", "벨 쌍"],
    },
    {
      label: "공동 측정",
      title: "보내는 쪽이 두 큐비트를 함께 잽니다",
      subtitle: "CNOT과 H 뒤에 측정",
      diagram: {
        nodes: [SEND("보낼 큐비트 + 반쪽"), RECV("벨 쌍의 반쪽"), JOINT("두 큐비트를 함께")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }],
        pulses: [{ from: "send", to: "joint", kind: "payload" }],
        highlight: ["joint"],
      },
      takeaway: "**공동 측정**이 보낼 큐비트를 소모합니다",
      narration: "보내는 쪽은 보낼 큐비트와 자기 반쪽을 함께 측정합니다. 이 공동 측정으로 보낼 큐비트의 원래 상태는 사라집니다.",
      mentions: ["보내는 쪽", "공동 측정"],
    },
    {
      label: "2비트",
      title: "결과 두 비트는 고전 채널로 보냅니다",
      subtitle: "네 결과가 각각 ¼ 확률",
      diagram: {
        nodes: [SEND("측정을 마침", "muted"), RECV("벨 쌍의 반쪽"), JOINT("두 큐비트를 함께", "muted"), BITS(), FIX("muted")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }, { from: "joint", to: "bits" }, { from: "bits", to: "fix" }],
        pulses: [{ from: "bits", to: "fix", kind: "request" }],
        highlight: ["bits"],
      },
      takeaway: "**고전 2비트**만 따로 건너갑니다",
      narration: "측정 결과는 00부터 11까지 네 개이고 각각 4분의 1 확률로, 보낼 상태와 무관하게 무작위입니다. 이 고전 2비트를 보정 게이트 쪽으로 보냅니다.",
      mentions: ["고전 2비트", "보정 게이트"],
    },
    {
      label: "보정",
      title: "받는 쪽이 비트대로 X와 Z를 겁니다",
      subtitle: "비트가 와야만 상태가 맞춰집니다",
      diagram: {
        nodes: [SEND("측정을 마침", "muted"), RECV("보정을 받음", "accent"), JOINT("두 큐비트를 함께", "muted"), BITS("store"), FIX()],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }, { from: "joint", to: "bits" }, { from: "bits", to: "fix" }, { from: "fix", to: "recv" }],
        pulses: [{ from: "bits", to: "fix", kind: "request" }, { from: "fix", to: "recv", kind: "payload", delay: 0.8 }],
        highlight: ["fix"],
      },
      takeaway: "**보정 게이트**를 걸어야 상태가 맞습니다",
      narration: "받는 쪽은 비트에 따라 X, Z를 걸거나 말아 큐비트를 원래 상태로 맞춥니다. 비트가 오기 전의 받는 쪽 큐비트는 어느 기저에서든 반반입니다.",
      mentions: ["받는 쪽", "보정 게이트"],
    },
    {
      label: "결과",
      title: "원본은 사라지고 같은 상태만 건너갑니다",
      subtitle: "빛보다 빠르지 않습니다",
      diagram: {
        nodes: [SEND("원본은 사라짐", "muted"), RECV("원본과 같은 상태", "accent"), JOINT("두 큐비트를 함께", "muted"), BITS("store"), FIX("muted")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }, { from: "joint", to: "bits" }, { from: "bits", to: "fix" }, { from: "fix", to: "recv" }],
        highlight: ["send", "recv"],
      },
      takeaway: "복제가 아니라 **이동**이고 비트가 와야 끝납니다",
      narration: "보내는 쪽의 원본은 공동 측정으로 사라지고 받는 쪽이 같은 상태를 갖게 되니 복제가 아니라 이동입니다. 고전 2비트가 도착해야 하므로 신호가 빛보다 빠르게 전해지지 않습니다.",
      mentions: ["보내는 쪽", "받는 쪽", "고전 2비트"],
    },
  ],
};
