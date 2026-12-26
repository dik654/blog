import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: iommu-acs. 왼쪽은 IOMMU 모드, 오른쪽은 ACS, 맨 아래는 환경에 따라 반대인 처방. */

export const GATE_MODE_SHORT: ShortExplainerSpec = {
  id: "devio-gate",
  tag: "장치 I/O 경로 진단",
  question: "문지기는 켜졌나?",
  scenes: [
    {
      label: "변환",
      title: "IOMMU가 변환이면 주소가 표를 거친다",
      subtitle: "베어메탈의 P2P는 지원 밖이다",
      diagram: {
        nodes: [
          { id: "dma", label: "장치", role: "주소를 냄", x: C[0], y: R[0], tone: "base" },
          { id: "mmu", label: "IOMMU", role: "변환 모드", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "dma", to: "mmu", dir: "forward" }],
        pulses: [{ from: "dma", to: "mmu", kind: "request" }],
        highlight: ["mmu"],
      },
      takeaway: "**IOMMU** 변환 모드는 느림으로 끝나지 않을 수 있다",
      narration: "장치가 낸 주소는 IOMMU가 변환 모드면 표를 거친다. NCCL 문서는 리눅스 베어메탈에서 이 상태의 PCIe P2P를 지원하지 않는다고 적는다.",
      mentions: ["장치", "IOMMU"],
      textOnly: ["베어메탈"],
    },
    {
      label: "부팅 로그",
      title: "기본 도메인 줄로 모드를 읽는다",
      subtitle: "Passthrough인가 Translated인가",
      diagram: {
        nodes: [
          { id: "dma", label: "장치", role: "주소를 냄", x: C[0], y: R[0], tone: "base" },
          { id: "mmu", label: "IOMMU", role: "변환 모드", x: C[0], y: R[1], tone: "base" },
          { id: "boot", label: "부팅 로그", role: "Translated", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "mmu", to: "boot", dir: "forward" }],
        pulses: [{ from: "mmu", to: "boot", kind: "request" }],
        highlight: ["boot"],
      },
      takeaway: "**Translated**면 문서가 걱정하는 값이다",
      narration: "부팅 로그의 기본 도메인 줄이 Translated면 문서가 걱정하는 상태다. Passthrough가 안전하다고 명시됐는지는 확인하지 못했다.",
      mentions: ["부팅 로그", "Translated"],
    },
    {
      label: "ACS",
      title: "ACS는 P2P를 루트로 돌린다",
      subtitle: "ACSCtl 줄의 SrcValid+",
      diagram: {
        nodes: [
          { id: "dma", label: "장치", role: "주소를 냄", x: C[0], y: R[0], tone: "base" },
          { id: "mmu", label: "IOMMU", role: "변환 모드", x: C[0], y: R[1], tone: "base" },
          { id: "boot", label: "부팅 로그", role: "Translated", x: C[0], y: R[2], tone: "warn" },
          { id: "acs", label: "ACS", role: "SrcValid+", x: C[1], y: R[1], tone: "accent" },
          { id: "root", label: "루트", role: "CPU 쪽 끝", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "acs", to: "root", dir: "forward" }],
        pulses: [{ from: "acs", to: "root", kind: "payload" }],
        highlight: ["acs", "root"],
      },
      takeaway: "**SrcValid+**가 보이면 켜진 것으로 의심한다",
      narration: "IO 가상화가 켜지면 P2P 트래픽이 ACS 때문에 루트로 돌려질 수 있다. lspci의 ACSCtl 줄에서 SrcValid+를 확인한다.",
      mentions: ["ACS", "루트", "SrcValid+"],
    },
    {
      label: "처방",
      title: "처방은 환경마다 반대다",
      subtitle: "읽는 것과 끄는 것은 다른 일이다",
      diagram: {
        nodes: [
          { id: "dma", label: "장치", role: "주소를 냄", x: C[0], y: R[0], tone: "base" },
          { id: "mmu", label: "IOMMU", role: "변환 모드", x: C[0], y: R[1], tone: "base" },
          { id: "boot", label: "부팅 로그", role: "Translated", x: C[0], y: R[2], tone: "warn" },
          { id: "acs", label: "ACS", role: "SrcValid+", x: C[1], y: R[1], tone: "base" },
          { id: "root", label: "루트", role: "CPU 쪽 끝", x: C[1], y: R[0], tone: "base" },
          { id: "bare", label: "베어메탈", role: "끄라고 안내", x: C[0], y: R[3], tone: "accent" },
          { id: "vm", label: "가상 머신", role: "NIC의 ATS", x: C[1], y: R[3], tone: "accent" },
        ],
        highlight: ["bare", "vm"],
      },
      takeaway: "**베어메탈**은 끄고, 가상 머신은 ATS를 켠다",
      narration: "베어메탈에서는 ACS를 끄라고 안내하지만, 가상 머신은 ACS가 꼭 필요해 끌 수 없으니 NIC의 ATS를 켜라고 한다. 끄는 것은 격리를 내려놓는 일이다.",
      mentions: ["베어메탈", "가상 머신", "ATS"],
    },
  ],
};
