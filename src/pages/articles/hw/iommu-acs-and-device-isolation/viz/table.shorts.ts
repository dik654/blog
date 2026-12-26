import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: per-device-table(2절). 같은 숫자 0x1000이 장치마다 다른 페이지를 가리키고, 표에 없으면 막힌다. */
const NIC: ShortNode = { id: "nic", label: "NIC", role: "0x1000에 씀", x: C[0], y: R[0], tone: "accent" };
const T1: ShortNode = { id: "t1", label: "NIC의 표", role: "0x1000 → 쪽 A", x: C[0], y: R[1] };
const PA: ShortNode = { id: "pa", label: "쪽 A", role: "NIC의 버퍼", x: C[0], y: R[2], tone: "store" };
const OTHER: ShortNode = { id: "other", label: "다른 장치", role: "0x1000에 씀", x: C[1], y: R[0], tone: "accent" };
const T2: ShortNode = { id: "t2", label: "다른 표", role: "0x1000 → 쪽 B", x: C[1], y: R[1] };
const GUEST: ShortNode = { id: "guest", label: "게스트", role: "진짜 주소가 아님", x: C[0], y: R[3], tone: "muted" };

export const IOMMU_TABLE_SHORT: ShortExplainerSpec = {
  id: "iommu-per-device",
  tag: "IOMMU와 ACS",
  question: "같은 주소는 어디를 가리킬까?",
  scenes: [
    {
      label: "표 하나",
      title: "NIC의 주소는 NIC의 표로 바꾼다",
      subtitle: "요청자 번호가 표를 고른다",
      diagram: { nodes: [NIC, T1, PA], edges: [{ from: "nic", to: "t1" }, { from: "t1", to: "pa" }], pulses: [{ from: "nic", to: "t1", kind: "request" }], highlight: ["t1"] },
      takeaway: "**NIC의 표**가 0x1000을 쪽 A로 바꾼다",
      narration: "NIC가 0x1000에 쓰면 IOMMU는 요청자 번호로 NIC의 표를 고르고, 그 표에 적힌 대로 쪽 A에 닿게 한다.",
      mentions: ["NIC의 표", "쪽 A"],
    },
    {
      label: "표 둘",
      title: "같은 0x1000이 다른 페이지가 된다",
      subtitle: "표가 장치마다 따로라서",
      diagram: { nodes: [NIC, T1, PA, OTHER, T2], edges: [{ from: "nic", to: "t1" }, { from: "t1", to: "pa" }, { from: "other", to: "t2" }], pulses: [{ from: "other", to: "t2", kind: "request" }], highlight: ["t2"] },
      takeaway: "한 장치는 **다른 장치**의 버퍼를 건드리지 못한다",
      narration: "다른 장치의 0x1000은 다른 표를 거쳐 쪽 B로 간다. NIC의 표에는 쪽 B로 가는 칸이 없으니 NIC는 그 버퍼에 닿지 못한다.",
      mentions: ["다른 장치", "다른 표", "쪽 B"],
    },
    {
      label: "가상 머신",
      title: "게스트에게 넘길 때도 이 표가 필요하다",
      subtitle: "게스트의 물리 주소는 가짜다",
      diagram: { nodes: [NIC, T1, PA, GUEST], edges: [{ from: "nic", to: "t1" }, { from: "t1", to: "pa" }, { from: "guest", to: "pa", dir: "none", dashed: true }], highlight: ["guest"] },
      takeaway: "장치를 통째로 넘기려면 **NIC의 표**가 있어야 한다",
      narration: "게스트가 아는 물리 주소는 진짜가 아니어서, 장치에게 넘긴 그 주소를 NIC의 표가 진짜 쪽으로 바꿔 줘야 한다.",
      mentions: ["게스트", "NIC의 표"],
    },
  ],
};
