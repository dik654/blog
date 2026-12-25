import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: modes(4절). 꺼짐·통과(identity)·변환 세 상태에서 장치 주소 Z와 물리 주소 Y의 관계.
 * 꺼짐과 통과는 Z = Y라서 "모든 물리 주소가 PCI 장치들 관점에서 같다"는 GPUDirect RDMA 문서의 전제가 지켜진다(본문 4절).
 */
const NIC = (role: string): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[0], tone: "base" });
const GATE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gate", label: "IOMMU", role, x: C[0], y: R[1], tone: tone ?? "accent" });
const RAM = (role: string): ShortNode => ({ id: "ram", label: "RAM", role, x: C[0], y: R[2], tone: "store" });
const PREM = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "prem", label: "P2P 전제", role, x: C[1], y: R[1], tone });

export const IOMMU_MODES_SHORT: ShortExplainerSpec = {
  id: "iommu-three-states",
  tag: "IOMMU와 ACS",
  question: "IOMMU가 꺼짐·통과·변환일 때 장치가 낸 주소는 어디로 갈까?",
  scenes: [
    {
      label: "꺼짐",
      title: "꺼져 있으면 주소가 그대로 물리 주소입니다",
      subtitle: "중간에 거치는 것이 없습니다",
      diagram: {
        nodes: [NIC("주소 Z를 냄"), RAM("Z가 곧 물리 주소 Y")],
        edges: [{ from: "nic", to: "ram", label: "Z = Y" }],
        pulses: [{ from: "nic", to: "ram", kind: "payload" }],
        highlight: ["ram"],
      },
      takeaway: "꺼짐에서는 장치 주소가 **그대로** 물리 주소입니다",
      narration: "IOMMU가 아예 꺼져 있으면 NIC가 낸 버스 주소 Z가 곧 물리 주소 Y여서 어떤 검사도 번역도 없이 RAM에 닿습니다.",
      mentions: ["NIC", "RAM"],
      textOnly: ["IOMMU"], // 이 장면의 요점이 IOMMU가 없다는 것이라 상자로 그리지 않는다
    },
    {
      label: "통과",
      title: "켜져 있어도 identity면 변환하지 않습니다",
      subtitle: "문지기는 있지만 주소는 그대로입니다",
      diagram: {
        nodes: [NIC("주소 Z를 냄"), GATE("켜짐, 변환은 안 함"), RAM("Z가 곧 물리 주소 Y")],
        edges: [{ from: "nic", to: "gate" }, { from: "gate", to: "ram", label: "Z = Y" }],
        pulses: [{ from: "nic", to: "gate", kind: "payload" }],
        highlight: ["gate"],
      },
      takeaway: "통과 상태에서도 **주소는 같습니다**",
      narration: "IOMMU가 켜져 있어도 기본 영역이 identity이면 변환을 하지 않으므로 장치가 보는 주소와 RAM의 물리 주소가 같습니다.",
      mentions: ["IOMMU", "RAM"],
    },
    {
      label: "전제",
      title: "앞의 두 상태는 P2P의 전제를 지킵니다",
      subtitle: "모든 장치에게 물리 주소가 같아야 합니다",
      diagram: {
        nodes: [NIC("주소 Z를 냄"), GATE("변환은 안 함", "muted"), RAM("Z가 곧 물리 주소 Y"), PREM("모두 같아 지켜짐", "accent")],
        edges: [{ from: "nic", to: "gate" }, { from: "gate", to: "ram", label: "Z = Y" }, { from: "gate", to: "prem" }],
        highlight: ["prem"],
      },
      takeaway: "꺼짐과 통과는 **P2P 전제**를 지킵니다",
      narration: "GPUDirect RDMA 문서는 모든 물리 주소가 PCI 장치들 관점에서 같다는 P2P 전제에 서 있고, 꺼짐과 통과에서는 주소가 그대로라 그 전제가 성립합니다.",
      mentions: ["P2P 전제"],
    },
    {
      label: "변환",
      title: "변환 모드는 장치마다 표로 번역합니다",
      subtitle: "같은 숫자가 장치마다 다른 곳을 가리킵니다",
      diagram: {
        nodes: [NIC("주소 Z를 냄"), GATE("장치 표로 번역", "warn"), RAM("번역된 물리 주소 Y"), PREM("달라져 깨짐", "warn")],
        edges: [{ from: "nic", to: "gate" }, { from: "gate", to: "ram", label: "Z → Y" }, { from: "gate", to: "prem" }],
        pulses: [{ from: "gate", to: "ram", kind: "payload" }],
        highlight: ["gate", "prem"],
      },
      takeaway: "변환 모드에서는 **P2P 전제**가 깨집니다",
      narration: "변환 모드에서는 IOMMU가 장치마다 따로 둔 표로 Z를 Y로 번역하므로 같은 숫자가 장치마다 다른 곳을 가리키고, 문서가 말한 전제가 성립하지 않습니다.",
      mentions: ["P2P 전제", "IOMMU"],
    },
  ],
};
