import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: sidecar. 지금(랙 안 전력 선반, 50V) → 문제(선반이 랙 높이를 차지, 엔비디아 주장) → 옆 랙 → 전압 둘(구글·마이크로소프트·메타의 400V, 엔비디아의 800V).
 * 공급자 주장이며 독립 검증된 값이 아니다. 전환 단계의 개수는 확인하지 못해 그리지 않는다.
 */
export const SIDECAR_POWER_SHORT: ShortExplainerSpec = {
  id: "dc-sidecar",
  tag: "랙 직류 배전",
  question: "전력 부품을 랙 밖으로 빼면 무엇이 달라질까?",
  scenes: [
    {
      label: "지금",
      title: "지금은 변환 장치가 랙 안에 있습니다",
      subtitle: "교류를 50V 직류로 바꾸는 전력 선반",
      diagram: {
        nodes: [
          { id: "shelf", label: "전력 선반", role: "랙 안 변환", x: C[0], y: R[0], tone: "accent" },
          { id: "gpu", label: "GPU 트레이", role: "50V 받음", x: C[1], y: R[0] },
        ],
        edges: [{ from: "shelf", to: "gpu" }],
        pulses: [{ from: "shelf", to: "gpu", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "선반 8개, 개당 33kW", anchor: "middle", tone: "muted" }],
        highlight: ["shelf"],
      },
      takeaway: "지금은 **전력 선반**이 랙 안에서 50V를 만듭니다",
      narration: "엔비디아 NVL72 가이드에 따르면 랙 안 전력 선반 8개가 교류를 50V에서 51V의 직류로 바꿔 GPU 트레이에 줍니다.",
      mentions: ["전력 선반", "GPU 트레이", "50V"],
    },
    {
      label: "한계",
      title: "랙 전력이 오르면 선반이 자리를 먹습니다",
      subtitle: "엔비디아 주장, MW급 Kyber를 54V로 가정",
      diagram: {
        nodes: [
          { id: "shelf", label: "전력 선반", role: "랙 안 변환", x: C[0], y: R[0], tone: "muted" },
          { id: "space", label: "컴퓨트 자리", role: "64U 부족", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "shelf", to: "space", dir: "none" }],
        marks: [{ x: 144, y: 72, text: "54V면 MW급 선반이 64U", anchor: "middle" }, { x: 144, y: 96, text: "200kW 넘으면 한계 주장", anchor: "middle", tone: "muted" }],
        highlight: ["space"],
      },
      takeaway: "**컴퓨트 자리**를 선반이 가져간다고 엔비디아가 주장합니다",
      narration: "엔비디아는 54V 방식이 랙 200kW 부근에서 한계에 닿고, MW급 랙에서는 전력 선반이 64U를 차지해 컴퓨트를 넣을 자리가 없다고 주장합니다. 공급자의 전망이고 독립 검증은 아닙니다.",
      mentions: ["컴퓨트 자리", "64U", "200kW"],
    },
    {
      label: "옆 랙",
      title: "변환 장치를 옆 랙으로 뺍니다",
      subtitle: "구글은 이를 교류-직류 옆 랙이라 부릅니다",
      diagram: {
        nodes: [
          { id: "side", label: "옆 랙", role: "AC→DC", x: C[0], y: R[0], tone: "accent" },
          { id: "it", label: "IT 랙", role: "전부 GPU", x: C[1], y: R[0] },
        ],
        edges: [{ from: "side", to: "it" }],
        pulses: [{ from: "side", to: "it", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "구글 주장: 효율 약 3%", anchor: "middle" }],
        highlight: ["side"],
      },
      takeaway: "**옆 랙**이 변환을 맡아 **IT 랙**을 GPU로 채웁니다",
      narration: "교류를 직류로 바꾸는 부품을 IT 랙 옆의 별도 랙으로 빼면 IT 랙 전체를 가속기에 쓸 수 있다고 구글이 설명하고, 종단 효율이 약 3% 좋아진다고 주장합니다.",
      mentions: ["옆 랙", "IT 랙", "3%"],
    },
    {
      label: "전압",
      title: "고르는 전압은 세 곳이 다릅니다",
      subtitle: "400V 계열과 800V",
      diagram: {
        nodes: [
          { id: "v400", label: "±400V", role: "구글·MS·메타", x: C[0], y: R[0], tone: "accent" },
          { id: "v800", label: "800V", role: "엔비디아", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "v400", to: "v800", dir: "none" }],
        marks: [{ x: 144, y: 72, text: "구글은 전기차 공급망 이유", anchor: "middle" }, { x: 144, y: 96, text: "엔비디아는 2027년 800V", anchor: "middle", tone: "muted" }],
        highlight: ["v400", "v800"],
      },
      takeaway: "**±400V**와 **800V**를 각 공급자가 다르게 제시합니다",
      narration: "구글은 ±400V를 내세우며 전기차 부품 공급망을 쓸 수 있다는 점을 이유로 들고, 엔비디아는 800V 직류로 Kyber 랙을 2027년부터 지원한다고 말합니다. 아직 한 전압으로 정해진 것이 아닙니다.",
      mentions: ["±400V", "800V", "2027년"],
    },
    {
      label: "표준",
      title: "개방 단체에는 사양이 올라와 있습니다",
      subtitle: "문서 목록의 제목만 확인했습니다",
      diagram: {
        nodes: [
          { id: "ocp", label: "OCP 문서", role: "V1.0.0", x: C[0], y: R[0], tone: "accent" },
          { id: "read", label: "본문", role: "읽지 않음", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "ocp", to: "read", dir: "none" }],
        marks: [{ x: 144, y: 72, text: "Mt Diablo 전력 랙 사양", anchor: "middle" }, { x: 144, y: 96, text: "18kW PSU 사양도 목록에", anchor: "middle", tone: "muted" }],
        highlight: ["ocp"],
      },
      takeaway: "**OCP 문서**에 사양이 있지만 **본문**은 읽지 않았습니다",
      narration: "OCP의 Open Rack 문서 목록에는 Mt Diablo 분리형 전력 랙 사양 V1.0.0과 18kW 전원 장치 사양이 올라와 있습니다. 이 글은 목록의 제목만 확인했고 본문은 읽지 않았습니다.",
      mentions: ["OCP 문서", "V1.0.0", "본문"],
    },
  ],
};
