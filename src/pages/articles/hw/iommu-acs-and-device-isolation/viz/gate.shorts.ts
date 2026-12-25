import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: no-gate → gate(장치별 표) → fault(표에 없으면) → bypass(스위치에서 꺾임) → acs(전부 위로).
 * 문지기=IOMMU. 장면 4~5의 "꺾인 패킷은 IOMMU를 지나지 않는다"는 PCIe 스위치의 일반 동작과 ACS의 목적에 근거한다
 * (커널 VFIO 문서: ACS가 없는 브리지는 IOMMU에 닿지 않는 되돌림을 허용한다, 2026-12-25 확인).
 */
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[0], tone });
const RAM = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ram", label: "RAM", role, x: C[1], y: R[0], tone: tone ?? "store" });
const GATE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gate", label: "문지기", role, x: C[1], y: R[1] + 0, tone: tone ?? "accent" });
const SW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sw", label: "스위치", role, x: C[0], y: R[2], tone });
const GPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gpu", label: "GPU", role, x: C[1], y: R[3], tone });

export const IOMMU_GATE_SHORT: ShortExplainerSpec = {
  id: "iommu-gate",
  tag: "IOMMU와 ACS",
  question: "장치가 낸 주소를 누가 검사하고, 그러면 P2P는 어떻게 되나?",
  scenes: [
    {
      label: "직행",
      title: "문지기가 없으면 장치는 어디든 씁니다",
      subtitle: "고장 난 장치도 같습니다",
      diagram: {
        nodes: [NIC("아무 주소", "warn"), RAM("전부 열림"), { id: "note", label: "검사 없음", role: "주소 그대로", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "nic", to: "ram", dir: "forward" }, { from: "nic", to: "note", dir: "none", dashed: true }],
        pulses: [{ from: "nic", to: "ram", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "검사가 없으면 장치 하나가 **RAM 전체**에 쓸 수 있습니다",
      narration: "NIC가 낸 쓰기 주소를 아무도 검사하지 않으면 그 주소가 곧 RAM의 물리 주소이고, 오작동한 장치가 엉뚱한 페이지를 덮어쓸 수 있습니다.",
      mentions: ["NIC", "RAM"],
    },
    {
      label: "문지기",
      title: "장치와 RAM 사이에 문지기를 둡니다",
      subtitle: "IOMMU가 주소를 바꾸고 검사합니다",
      diagram: {
        nodes: [NIC("주소 Z로 씀"), RAM("실제 주소 Y"), GATE("장치별 표")],
        edges: [{ from: "nic", to: "gate", dir: "forward" }, { from: "gate", to: "ram", label: "Y" }],
        pulses: [{ from: "nic", to: "gate", kind: "payload" }, { from: "gate", to: "ram", kind: "payload", delay: 0.8 }],
        highlight: ["gate"],
      },
      takeaway: "**문지기**가 장치마다 둔 표로 주소를 바꿉니다",
      narration: "IOMMU라는 문지기가 NIC의 요청자 번호로 그 장치의 표를 고르고, 장치가 낸 주소 Z를 실제 주소 Y로 바꿔 RAM에 전합니다.",
      mentions: ["문지기", "NIC"],
    },
    {
      label: "폴트",
      title: "표에 없는 주소는 막힙니다",
      subtitle: "버리고 기록을 남깁니다",
      diagram: {
        nodes: [NIC("표에 없음", "warn"), RAM("바뀌지 않음", "muted"), GATE("폴트 기록", "warn")],
        edges: [{ from: "nic", to: "gate", dir: "forward" }, { from: "gate", to: "ram", dir: "none", dashed: true }],
        pulses: [{ from: "nic", to: "gate", kind: "payload" }],
        highlight: ["gate"],
      },
      takeaway: "표에 없는 주소는 **폴트**로 기록되고 RAM에 닿지 않습니다",
      narration: "표에 없는 주소는 문지기에서 버려지고 폴트가 기록됩니다. 격리는 이 한 번의 표 조회에서 나옵니다.",
      mentions: ["폴트", "문지기"],
    },
    {
      label: "지름길",
      title: "같은 스위치 아래 GPU로 가는 길이 있습니다",
      subtitle: "P2P는 위로 올라가지 않고 꺾입니다",
      diagram: {
        nodes: [NIC("GPU 창 주소"), RAM("바뀌지 않음", "muted"), GATE("지나지 않음", "muted"), SW("주소 보고 꺾음", "accent"), GPU("창으로 받음", "accent")],
        edges: [{ from: "nic", to: "sw", dir: "forward" }, { from: "sw", to: "gpu", label: "꺾음" }],
        pulses: [{ from: "nic", to: "sw", kind: "payload" }, { from: "sw", to: "gpu", kind: "payload", delay: 0.8 }],
        highlight: ["sw", "gpu"],
      },
      takeaway: "스위치가 꺾은 패킷은 **문지기를 지나지 않습니다**",
      narration: "NIC가 GPU 창의 주소로 쓰면 같은 스위치가 주소만 보고 GPU로 꺾습니다. 이 길은 문지기에 닿지 않아 변환도 검사도 없습니다.",
      mentions: ["문지기", "스위치"],
    },
    {
      label: "ACS",
      title: "ACS를 켜면 전부 위로 올려 보냅니다",
      subtitle: "격리가 생기고 지름길이 사라집니다",
      diagram: {
        nodes: [NIC("GPU 창 주소"), RAM("바뀌지 않음", "muted"), GATE("위에서 검사", "accent"), SW("ACS 켬", "accent"), GPU("검사 뒤 받음")],
        edges: [{ from: "nic", to: "sw", dir: "forward" }, { from: "sw", to: "gate", dir: "forward" }, { from: "gate", to: "gpu", dashed: true, dir: "forward" }],
        pulses: [{ from: "sw", to: "gate", kind: "payload" }, { from: "gate", to: "gpu", kind: "payload", delay: 0.8 }],
        highlight: ["gate"],
      },
      takeaway: "격리와 지름길은 **같은 설정**의 양면입니다",
      narration: "ACS가 켜지면 스위치는 아래 포트끼리 꺾지 않고 모두 위로 올려 보냅니다. 문지기는 검사하지만 P2P는 위쪽 링크를 오르내리며 느려집니다.",
      mentions: ["ACS", "문지기"],
          },
  ],
};
