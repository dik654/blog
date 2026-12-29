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
      title: "벨 쌍의 두 큐비트를 미리 나눠 갖는다",
      subtitle: "보낼 큐비트의 상태는 모른다",
      diagram: {
        nodes: [SEND("보낼 큐비트 + 반쪽"), RECV("벨 쌍의 반쪽"), { id: "bell", label: "벨 쌍", role: "미리 얽어 둔 두 큐비트", x: C[0], y: R[1], w: 284, tone: "store" }],
        edges: [{ from: "bell", to: "send", dir: "none" }, { from: "bell", to: "recv", dir: "none" }],
        highlight: ["bell"],
      },
      takeaway: "두 사람이 **벨 쌍**의 반쪽씩을 갖는다",
      narration: "보내는 쪽과 받는 쪽이 벨 쌍을 나눠 큐비트를 하나씩 갖는다. 보내는 쪽에는 옮길 큐비트가 하나 더 있다. 원래 상태를 몰라도 된다.",
      mentions: ["보내는 쪽", "받는 쪽", "벨 쌍"],
    },
    {
      label: "공동 측정",
      title: "보내는 쪽이 두 큐비트를 함께 잰다",
      subtitle: "CNOT과 H 뒤에 측정",
      diagram: {
        nodes: [SEND("보낼 큐비트 + 반쪽"), RECV("벨 쌍의 반쪽"), JOINT("두 큐비트를 함께")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }],
        pulses: [{ from: "send", to: "joint", kind: "payload" }],
        highlight: ["joint"],
      },
      takeaway: "**공동 측정**을 하면 원래 상태는 사라진다",
      narration: "보내는 쪽은 CNOT과 H를 차례로 건 뒤 두 큐비트를 함께 잰다. 이 공동 측정으로 보낼 큐비트는 원래 상태를 잃는다.",
      mentions: ["보내는 쪽", "공동 측정"],
    },
    {
      label: "2비트",
      title: "측정 결과 두 비트를 고전 채널로 보낸다",
      subtitle: "네 결과가 각각 ¼ 확률",
      diagram: {
        nodes: [SEND("측정을 마침", "muted"), RECV("벨 쌍의 반쪽"), JOINT("두 큐비트를 함께", "muted"), BITS(), FIX("muted")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }, { from: "joint", to: "bits" }, { from: "bits", to: "fix" }],
        pulses: [{ from: "bits", to: "fix", kind: "request" }],
        highlight: ["bits"],
      },
      takeaway: "받는 쪽으로 **고전 2비트**를 보낸다",
      narration: "00부터 11까지 네 결과가 각각 4분의 1 확률로 나온다. 옮기는 상태에 따라 확률이 달라지지 않는다. 이 고전 2비트로 받는 쪽이 보정 게이트를 고른다.",
      mentions: ["고전 2비트", "보정 게이트"],
    },
    {
      label: "보정",
      title: "두 비트에 맞춰 X와 Z를 고른다",
      subtitle: "두 비트가 와야 보정할 수 있다",
      diagram: {
        nodes: [SEND("측정을 마침", "muted"), RECV("보정을 받음", "accent"), JOINT("두 큐비트를 함께", "muted"), BITS("store"), FIX()],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }, { from: "joint", to: "bits" }, { from: "bits", to: "fix" }, { from: "fix", to: "recv" }],
        pulses: [{ from: "bits", to: "fix", kind: "request" }, { from: "fix", to: "recv", kind: "payload", delay: 0.8 }],
        highlight: ["fix"],
      },
      takeaway: "**보정 게이트**를 고를 때 두 비트의 순서가 중요하다",
      narration: "받는 쪽은 둘째 비트가 1이면 X를, 첫째 비트가 1이면 그 뒤에 Z를 건다. 보정 게이트를 고를 정보가 도착하기 전에는 어느 방향으로 재도 반반이다.",
      mentions: ["받는 쪽", "보정 게이트"],
    },
    {
      label: "결과",
      title: "받는 쪽에서 원래 상태를 얻는다",
      subtitle: "빛보다 빨리 전해지지는 않는다",
      diagram: {
        nodes: [SEND("원본은 사라짐", "muted"), RECV("원본과 같은 상태", "accent"), JOINT("두 큐비트를 함께", "muted"), BITS("store"), FIX("muted")],
        edges: [{ from: "send", to: "recv", dir: "none", dashed: true }, { from: "send", to: "joint" }, { from: "joint", to: "bits" }, { from: "bits", to: "fix" }, { from: "fix", to: "recv" }],
        highlight: ["send", "recv"],
      },
      takeaway: "**고전 2비트**가 도착해야 상태를 복원할 수 있다",
      narration: "보내는 쪽은 공동 측정 때 원래 상태를 잃고 받는 쪽은 고전 2비트에 맞춰 같은 상태를 얻는다. 복사본이 남지 않으며 두 비트를 기다려야 하므로 빛보다 빨리 전달할 수도 없다.",
      mentions: ["보내는 쪽", "받는 쪽", "고전 2비트"],
    },
  ],
};
