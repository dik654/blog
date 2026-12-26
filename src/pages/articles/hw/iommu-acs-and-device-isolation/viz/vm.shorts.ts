import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: vm-vs-bare(9절). CUDA 프로그래밍 가이드·GPUDirect RDMA·NCCL 문제 해결 문서의 처방을 두 환경으로 나란히 놓은 것(본문 9절과 같다).
 * ATS는 본문이 "이 글의 해석"이라고 밝힌 부분이라 그림에 넣지 않는다.
 */
const BARE = (role: string): ShortNode => ({ id: "bare", label: "베어메탈", role, x: C[0], y: R[0], tone: "base" });
const VM = (role: string): ShortNode => ({ id: "vm", label: "가상 머신", role, x: C[1], y: R[0], tone: "base" });

export const IOMMU_BARE_VS_VM_SHORT: ShortExplainerSpec = {
  id: "iommu-bare-vs-vm",
  tag: "IOMMU와 ACS",
  question: "같은 NIC와 GPU인데 왜 설정이 정반대일까?",
  scenes: [
    {
      label: "두 환경",
      title: "혼자 쓰느냐 나눠 쓰느냐",
      subtitle: "문서가 두 경우를 따로 적는다",
      diagram: {
        nodes: [BARE("혼자 쓰는 서버"), VM("게스트를 받는 서버"),
          { id: "own1", label: "주인 한 명", role: "장치를 직접 씀", x: C[0], y: R[1], tone: "muted" },
          { id: "ownn", label: "주인 여럿", role: "장치를 나눠 가짐", x: C[1], y: R[1], tone: "muted" }],
        edges: [{ from: "bare", to: "own1", dir: "none" }, { from: "vm", to: "ownn", dir: "none" }],
        highlight: ["own1", "ownn"],
      },
      takeaway: "서버를 쓰는 **주인의 수**가 다르다",
      narration: "베어메탈 서버는 주인 한 명이 장치를 직접 쓰고, 가상 머신을 받는 서버는 주인 여럿인 게스트들이 장치를 나눠 갖는다.",
      mentions: ["베어메탈", "가상 머신", "주인 한 명", "주인 여럿"],
    },
    {
      label: "필요",
      title: "한쪽은 지름길, 다른 쪽은 격리를 원한다",
      subtitle: "둘을 한꺼번에 가질 수는 없다",
      diagram: {
        nodes: [BARE("혼자 쓰는 서버"), VM("게스트를 받는 서버"),
          { id: "own1", label: "주인 한 명", role: "장치를 직접 씀", x: C[0], y: R[1], tone: "muted" },
          { id: "ownn", label: "주인 여럿", role: "장치를 나눠 가짐", x: C[1], y: R[1], tone: "muted" },
          { id: "need-bare", label: "지름길", role: "P2P가 빨라야", x: C[0], y: R[2], tone: "accent" },
          { id: "need-vm", label: "격리", role: "게스트마다 따로", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "bare", to: "own1", dir: "none" }, { from: "vm", to: "ownn", dir: "none" }, { from: "own1", to: "need-bare" }, { from: "ownn", to: "need-vm" }],
        highlight: ["need-bare", "need-vm"],
      },
      takeaway: "지름길과 격리는 **함께 못 가진다**",
      narration: "혼자 쓰는 서버는 장치를 믿는 대신 P2P 지름길이 필요하고, 게스트를 받는 서버는 장치를 게스트마다 따로 떼어 줘야 해서 격리가 필요하다.",
      mentions: ["지름길", "격리"],
    },
    {
      label: "IOMMU",
      title: "IOMMU도 반대로 설정한다",
      subtitle: "CUDA 가이드와 GPUDirect RDMA 문서의 처방",
      diagram: {
        nodes: [BARE("혼자 쓰는 서버"), VM("게스트를 받는 서버"),
          { id: "need-bare", label: "지름길", role: "P2P가 빨라야", x: C[0], y: R[1], tone: "muted" },
          { id: "need-vm", label: "격리", role: "게스트마다 따로", x: C[1], y: R[1], tone: "muted" },
          { id: "io-bare", label: "끄거나 통과", role: "IOMMU 설정", x: C[0], y: R[2], tone: "accent" },
          { id: "io-vm", label: "켜고 VFIO", role: "IOMMU 설정", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "bare", to: "need-bare", dir: "none" }, { from: "vm", to: "need-vm", dir: "none" }, { from: "need-bare", to: "io-bare" }, { from: "need-vm", to: "io-vm" }],
        highlight: ["io-bare", "io-vm"],
      },
      takeaway: "베어메탈은 **끄거나 통과**, 가상 머신은 켠다",
      narration: "베어메탈에서 CUDA 가이드는 IOMMU를 끄라고 하고 GPUDirect RDMA 문서는 통과 설정도 허용한다. 가상 머신이라면 CUDA 가이드는 IOMMU를 켜고 VFIO를 쓰라고 한다.",
      mentions: ["끄거나 통과", "켜고 VFIO"],
    },
    {
      label: "ACS",
      title: "ACS는 한쪽에서만 끌 수 있다",
      subtitle: "끄는 것은 격리를 내려놓는 일",
      diagram: {
        nodes: [BARE("혼자 쓰는 서버"), VM("게스트를 받는 서버"),
          { id: "io-bare", label: "끄거나 통과", role: "IOMMU 설정", x: C[0], y: R[1], tone: "muted" },
          { id: "io-vm", label: "켜고 VFIO", role: "IOMMU 설정", x: C[1], y: R[1], tone: "muted" },
          { id: "acs-bare", label: "ACS 확인", role: "문서대로 판단", x: C[0], y: R[2], tone: "accent" },
          { id: "acs-vm", label: "ACS 필수", role: "끌 수 없음", x: C[1], y: R[2], tone: "warn" }],
        edges: [{ from: "bare", to: "io-bare", dir: "none" }, { from: "vm", to: "io-vm", dir: "none" }, { from: "io-bare", to: "acs-bare" }, { from: "io-vm", to: "acs-vm" }],
        highlight: ["acs-bare", "acs-vm"],
      },
      takeaway: "가상 머신에서는 ACS를 **끌 수 없다**",
      narration: "베어메탈은 문서가 말하는 대로 ACS 확인부터 하지만, NCCL 문서 표현대로 가상 머신은 ACS 필수여서 끄는 것이 선택지가 아니다.",
      mentions: ["ACS 확인", "ACS 필수"],
    },
  ],
};
