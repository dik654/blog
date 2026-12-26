import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: bypass(6절). 꺾인 패킷은 IOMMU를 지나지 않는다(VFIO 문서).
 * 변환 모드에서 생길 수 있는 세 경우는 문서가 기제를 적지 않은 이 글의 정리다.
 */
const NIC: ShortNode = { id: "nic", label: "NIC", role: "GPU 창에 씀", x: C[0], y: R[0], tone: "accent" };
const GATE: ShortNode = { id: "gate", label: "문지기", role: "지나지 않음", x: C[1], y: R[0], tone: "muted" };
const SW: ShortNode = { id: "sw", label: "스위치", role: "주소 보고 꺾음", x: C[0], y: R[1], tone: "accent" };
const GPU: ShortNode = { id: "gpu", label: "GPU", role: "창으로 받음", x: C[0], y: R[2] };
const BLOCK: ShortNode = { id: "block", label: "첫째 막힘", role: "표에 주소 없음", x: C[1], y: R[1], tone: "warn" };
const SKIP: ShortNode = { id: "skip", label: "둘째 통과", role: "검사·변환 없음", x: C[1], y: R[2], tone: "warn" };
const WRONG: ShortNode = { id: "wrong", label: "셋째 오배송", role: "RAM 다른 곳", x: C[1], y: R[3], tone: "warn" };
const BASE = { nodes: [NIC, GATE, SW, GPU], edges: [{ from: "nic", to: "sw" }, { from: "sw", to: "gpu" }] } as const;

export const IOMMU_BYPASS_SHORT: ShortExplainerSpec = {
  id: "iommu-bypass",
  tag: "IOMMU와 ACS",
  question: "꺾인 패킷은 누가 검사할까?",
  scenes: [
    {
      label: "꺾임",
      title: "스위치가 주소만 보고 GPU로 꺾는다",
      subtitle: "위로 올라가지 않는다",
      diagram: { ...BASE, pulses: [{ from: "nic", to: "sw", kind: "payload" }, { from: "sw", to: "gpu", kind: "payload", delay: 0.8 }], highlight: ["sw"] },
      takeaway: "꺾인 패킷은 **문지기**를 지나지 않는다",
      narration: "NIC가 GPU 창의 주소로 쓰면 스위치가 GPU 포트로 꺾는다. 루트 컴플렉스에 붙은 문지기는 이 패킷을 보지 못한다.",
      mentions: ["NIC", "GPU", "문지기", "스위치"],
    },
    {
      label: "막힘",
      title: "NIC의 표에 GPU 창 주소가 없다면",
      subtitle: "이 글이 정리한 첫째 가능성",
      diagram: { nodes: [NIC, GATE, SW, GPU, BLOCK], edges: [...BASE.edges, { from: "gate", to: "block", dashed: true }], highlight: ["block"] },
      takeaway: "**첫째 막힘**: 문지기가 표에 없다고 버린다",
      narration: "변환 모드에서 NIC의 표에 GPU 창의 주소가 없고 패킷이 문지기까지 올라가면, 첫째 막힘이 생긴다.",
      mentions: ["첫째 막힘", "문지기", "NIC"],
    },
    {
      label: "통과",
      title: "스위치가 올리지 않고 꺾어 버리면",
      subtitle: "둘째 가능성",
      diagram: { nodes: [NIC, GATE, SW, GPU, BLOCK, SKIP], edges: [...BASE.edges, { from: "gate", to: "block", dashed: true }], highlight: ["skip"] },
      takeaway: "**둘째 통과**: 검사도 변환도 없이 지나간다",
      narration: "스위치가 패킷을 IOMMU까지 올리지 않고 꺾으면 둘째 통과가 된다. 검사도 변환도 일어나지 않는다.",
      mentions: ["둘째 통과", "스위치"],
    },
    {
      label: "오배송",
      title: "숫자가 우연히 RAM의 다른 곳이라면",
      subtitle: "셋째 가능성",
      diagram: { nodes: [NIC, GATE, SW, GPU, BLOCK, SKIP, WRONG], edges: [...BASE.edges, { from: "gate", to: "block", dashed: true }], highlight: ["wrong"] },
      takeaway: "**셋째 오배송**: 엉뚱한 곳에 쓴다",
      narration: "NIC 표에서 그 숫자가 우연히 RAM의 다른 곳에 대응돼 있으면 셋째 오배송이다. 세 경우 모두 문서가 기제를 적지 않은 이 글의 정리다.",
      mentions: ["셋째 오배송", "NIC"],
    },
  ],
};
