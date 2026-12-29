import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(같은 확률, 다른 상태) → phase(상대 위상이 다음 게이트 뒤에 보인다).
 * 숫자: 상태 A=(1/√2, +1/√2), 상태 B=(1/√2, −1/√2). H는 (α, β)를 ((α+β)/√2, (α−β)/√2)로 바꾼다. 모두 손으로 검산한 값.
 */

const A = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "a", label: "상태 A", role, x: C[0], y: R[0], tone });
const B = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "b", label: "상태 B", role, x: C[1], y: R[0], tone });
const RA = (label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "ra", label, role, x: C[0], y: R[2], tone });
const RB = (label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "rb", label, role, x: C[1], y: R[2], tone });
const HA: ShortNode = { id: "ha", label: "H 게이트", role: "더하고 빼기", x: C[0], y: R[1], tone: "accent" };
const HB: ShortNode = { id: "hb", label: "H 게이트", role: "더하고 빼기", x: C[1], y: R[1], tone: "accent" };

export const QUBIT_PHASE_SHORT: ShortExplainerSpec = {
  id: "qubit-phase-visibility",
  tag: "큐비트 하나 · 진폭과 위상",
  question: "위상은 어디서 보이나?",
  scenes: [
    {
      label: "같은 확률",
      title: "두 상태를 바로 재면 구별할 수 없다",
      subtitle: "A는 (+, +), B는 (+, −)",
      diagram: {
        nodes: [A("진폭 +0.71, +0.71"), B("진폭 +0.71, −0.71"), RA("측정 A", "0과 1이 반반", "muted"), RB("측정 B", "0과 1이 반반", "muted")],
        edges: [{ from: "a", to: "ra", label: "바로 재기" }, { from: "b", to: "rb", label: "바로 재기" }],
        pulses: [{ from: "a", to: "ra", kind: "payload" }, { from: "b", to: "rb", kind: "payload" }],
        highlight: ["ra", "rb"],
      },
      takeaway: "바로 재면 둘 다 **0과 1이 반반**이다",
      narration: "상태 A와 상태 B는 진폭의 크기가 같고 부호만 다르다. 바로 재면 측정 A도 측정 B도 0과 1이 반반이라 구별할 수 없다.",
      mentions: ["상태 A", "상태 B", "측정 A", "측정 B"],
    },
    {
      label: "H 넣기",
      title: "측정 앞에 H 게이트를 넣는다",
      subtitle: "두 진폭을 더하고 빼는 연산",
      diagram: {
        nodes: [A("진폭 +0.71, +0.71"), B("진폭 +0.71, −0.71"), HA, HB, RA("측정 A", "H 뒤에 재기", "muted"), RB("측정 B", "H 뒤에 재기", "muted")],
        edges: [{ from: "a", to: "ha" }, { from: "b", to: "hb" }, { from: "ha", to: "ra" }, { from: "hb", to: "rb" }],
        pulses: [{ from: "a", to: "ha", kind: "payload" }, { from: "b", to: "hb", kind: "payload" }],
        highlight: ["ha", "hb"],
      },
      takeaway: "**H 게이트**는 두 진폭을 더하고 뺀다",
      narration: "상태 A와 상태 B 모두 측정 앞에 H 게이트를 넣는다. H는 두 진폭의 합과 차를 루트 2로 나눈 값을 새 진폭으로 삼는다.",
      mentions: ["H 게이트", "상태 A", "상태 B"],
    },
    {
      label: "A는 0",
      title: "A는 더하면 커지고 빼면 사라진다",
      subtitle: "(0.71+0.71)÷1.41 = 1",
      diagram: {
        nodes: [A("진폭 +0.71, +0.71"), B("진폭 +0.71, −0.71"), HA, HB, RA("측정 A", "항상 0", "accent"), RB("측정 B", "H 뒤에 재기", "muted")],
        edges: [{ from: "a", to: "ha" }, { from: "b", to: "hb" }, { from: "ha", to: "ra" }, { from: "hb", to: "rb" }],
        pulses: [{ from: "ha", to: "ra", kind: "payload" }],
        highlight: ["ra"],
      },
      takeaway: "A는 H 뒤에 **항상 0**이 나온다",
      narration: "상태 A의 두 진폭을 더하면 √2, 즉 약 1.41이고 차는 0이다. H 게이트를 거치면 0의 진폭만 1로 남아 측정 A에서는 항상 0이 나온다.",
      mentions: ["상태 A", "H 게이트", "측정 A"],
    },
    {
      label: "B는 1",
      title: "B는 반대로 빼면 커진다",
      subtitle: "(0.71−(−0.71))÷1.41 = 1",
      diagram: {
        nodes: [A("진폭 +0.71, +0.71"), B("진폭 +0.71, −0.71"), HA, HB, RA("측정 A", "항상 0", "muted"), RB("측정 B", "항상 1", "accent")],
        edges: [{ from: "a", to: "ha" }, { from: "b", to: "hb" }, { from: "ha", to: "ra" }, { from: "hb", to: "rb" }],
        pulses: [{ from: "hb", to: "rb", kind: "payload" }],
        highlight: ["rb"],
      },
      takeaway: "B는 H 뒤에 **항상 1**이 나온다",
      narration: "상태 B는 합이 0이고 차는 √2, 즉 약 1.41이다. H 게이트를 거치면 1의 진폭만 남아 측정 B에서는 항상 1이 나온다.",
      mentions: ["상태 B", "H 게이트", "측정 B"],
    },
    {
      label: "맺음",
      title: "확률이 같아도 상태는 다르다",
      subtitle: "다른 점은 두 진폭 사이의 각도",
      diagram: {
        nodes: [A("진폭 +0.71, +0.71", "muted"), B("진폭 +0.71, −0.71", "muted"), HA, HB, RA("측정 A", "항상 0", "muted"), RB("측정 B", "항상 1", "muted"), { id: "end", label: "같은 확률, 다른 상태", role: "다른 점은 상대 위상", x: C[0], y: R[3], w: 284, tone: "warn" }],
        edges: [{ from: "a", to: "ha" }, { from: "b", to: "hb" }, { from: "ha", to: "ra" }, { from: "hb", to: "rb" }],
        highlight: ["end"],
      },
      takeaway: "바로 잴 때 확률이 같아도 **상대 위상**으로 두 상태를 구별할 수 있다",
      narration: "같은 확률, 다른 상태다. 둘 다 바로 재면 반반이다. 두 진폭 사이의 각도인 상대 위상이 달라 H 게이트를 거치면 0과 1로 갈린다.",
      mentions: ["상대 위상", "같은 확률, 다른 상태"],
    },
  ],
};
