import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: raised-floor. 1,500kg 랙의 네 발이 375kg(3.68kN)씩 이중마루 패널 한 장 → 받침대 → 슬래브로 내려가고,
 * 이중마루를 걷으면 슬래브가 직접 받는다. 패널 등급 수치는 확인하지 못해 그림에도 쓰지 않는다.
 */
export const RAISED_FLOOR_SLAB_SHORT: ShortExplainerSpec = {
  id: "dc-raised-floor-slab",
  tag: "바닥 하중과 구조",
  question: "이중마루에서 랙의 무게는 어디로 내려갈까?",
  scenes: [
    {
      label: "네 발",
      title: "랙은 네 발에 나눠 섭니다",
      subtitle: "1,500kg ÷ 4 = 375kg(가정)",
      diagram: {
        nodes: [
          { id: "rack", label: "AI 랙", role: "1,500kg", x: C[0], y: R[0] },
          { id: "foot", label: "네 발", role: "발마다 375kg", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "foot", label: "무게" }],
        pulses: [{ from: "rack", to: "foot", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "375kg = 약 3.7kN", anchor: "middle", tone: "accent" }, { x: 144, y: 124, text: "레벨러 네 개 기준", anchor: "middle", tone: "muted" }],
        highlight: ["foot"],
      },
      takeaway: "랙은 네 발에 **375kg**씩 얹습니다",
      narration: "1,500킬로그램 랙이 네 발로 서면 발 하나가 375킬로그램, 힘으로는 약 3.7킬로뉴턴을 받습니다.",
      mentions: ["네 발", "375kg"],
      textOnly: ["킬로뉴턴"],
    },
    {
      label: "패널",
      title: "이중마루에서는 패널 한 장이 먼저 받습니다",
      subtitle: "패널마다 점하중 등급이 있습니다",
      diagram: {
        nodes: [
          { id: "foot", label: "네 발", role: "발마다 375kg", x: C[1], y: R[0] },
          { id: "panel", label: "패널", role: "이중마루 한 장", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "foot", to: "panel", label: "점하중" }],
        pulses: [{ from: "foot", to: "panel", kind: "payload" }],
        highlight: ["panel"],
      },
      takeaway: "**패널 한 장**의 점하중 등급이 먼저 걸립니다",
      narration: "발 아래에 이중마루 패널이 있으면 그 한 장이 점하중을 받습니다. 패널의 점하중 등급은 제품마다 달라 제조사 표로 확인해야 합니다.",
      mentions: ["패널", "점하중"],
    },
    {
      label: "받침대",
      title: "힘은 받침대를 타고 내려갑니다",
      subtitle: "패널 모서리 아래 기둥",
      diagram: {
        nodes: [
          { id: "panel", label: "패널", role: "이중마루 한 장", x: C[1], y: R[0] },
          { id: "post", label: "받침대", role: "패널 아래 기둥", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "panel", to: "post", label: "힘" }],
        pulses: [{ from: "panel", to: "post", kind: "payload" }],
        highlight: ["post"],
      },
      takeaway: "힘은 **받침대**를 타고 내려갑니다",
      narration: "패널이 받은 힘은 모서리 아래 받침대로 내려갑니다. 받침대가 힘을 한 점씩 아래로 내려보냅니다.",
      mentions: ["받침대", "패널"],
    },
    {
      label: "슬래브",
      title: "끝에서 콘크리트 슬래브가 받습니다",
      subtitle: "받침대 발자국만큼의 점",
      diagram: {
        nodes: [
          { id: "post", label: "받침대", role: "패널 아래 기둥", x: C[1], y: R[0] },
          { id: "slab", label: "슬래브", role: "콘크리트 바닥", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "post", to: "slab", label: "점하중" }],
        pulses: [{ from: "post", to: "slab", kind: "payload" }],
        highlight: ["slab"],
      },
      takeaway: "끝에서 **슬래브**가 받습니다",
      narration: "받침대를 거친 힘은 콘크리트 슬래브가 받습니다. 슬래브와 보가 이 힘을 견디는지는 구조 검토가 정합니다.",
      mentions: ["슬래브", "받침대"],
    },
    {
      label: "직접",
      title: "이중마루를 걷으면 슬래브가 바로 받습니다",
      subtitle: "패널 등급은 사라지고 슬래브만 남습니다",
      diagram: {
        nodes: [
          { id: "rack", label: "AI 랙", role: "1,500kg", x: C[0], y: R[0] },
          { id: "slab", label: "슬래브", role: "콘크리트 바닥", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "slab", label: "직접" }],
        pulses: [{ from: "rack", to: "slab", kind: "payload" }],
        marks: [{ x: C[1], y: 100, text: "패널·받침대", tone: "muted" }, { x: C[1], y: 120, text: "없음", tone: "muted" }],
        highlight: ["slab"],
      },
      takeaway: "이중마루가 없으면 **슬래브**만 판정 대상입니다",
      narration: "AI 랙을 이중마루 없이 슬래브 위에 바로 놓으면 패널 등급은 사라지고 슬래브와 보의 구조 검토만 남습니다.",
      mentions: ["슬래브", "AI 랙"],
    },
  ],
};
