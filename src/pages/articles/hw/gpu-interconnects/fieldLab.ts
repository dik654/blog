import type { EngineeringDepthData } from "../../cloud/EngineeringDepthBlocks";

/** ../hardwareFieldLabs의 interconnectFieldLab 평서체 사본이다. */
const checkedAt = "2026-10-08";

type HardwareLabSpec = {
  title: string;
  question: string;
  rows: readonly (readonly string[])[];
  conclusion: string;
  evidenceTitle: string;
  evidenceQuestion: string;
  body: string;
  command: string;
  normal: string;
  normalReading: string;
  failure: string;
  failureReading: string;
  sources: EngineeringDepthData["sources"];
};

function hardwareLab(spec: HardwareLabSpec): EngineeringDepthData {
  return {
    ledgers: [{
      section: "mechanism",
      title: spec.title,
      question: spec.question,
      columns: ["층", "실물에서 확인할 것", "증거", "판정"],
      rows: spec.rows,
      conclusion: spec.conclusion,
    }],
    evidence: [{
      section: "source",
      eyebrow: "실물 확인",
      title: spec.evidenceTitle,
      question: spec.evidenceQuestion,
      body: spec.body,
      language: "shell",
      command: spec.command,
      normal: { label: "정상 판독 · 예시 출력", output: `(예시 출력 — 실측 아님)\n${spec.normal}`, reading: spec.normalReading },
      failure: { label: "실패 판독 · 예시 출력", output: `(예시 출력 — 실측 아님)\n${spec.failure}`, reading: spec.failureReading },
    }],
    sources: spec.sources,
  };
}

const linuxPci = { label: "Linux kernel · PCI sysfs", href: "https://docs.kernel.org/PCI/sysfs-pci.html", claim: "PCI device·resource·NUMA 정보를 sysfs에서 읽는 공식 interface를 확인했다.", checkedAt };
const nvidiaSmi = { label: "NVIDIA · nvidia-smi", href: "https://docs.nvidia.com/deploy/nvidia-smi/index.html", claim: "GPU inventory·power·temperature·ECC·topology 관련 query 범위를 확인했다.", checkedAt };
const dcgm = { label: "NVIDIA DCGM diagnostics", href: "https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html", claim: "deployment 전후의 GPU 진단 수준과 failure reporting 범위를 확인했다.", checkedAt };

export const interconnectFieldLab = hardwareLab({
  title: "GPU 내부·노드 내부·노드 밖 경로를 분리하는 원장",
  question: "NVLink가 있다는 사실과 실제 랭크가 그 경로를 쓰는지를 구분할 수 있는가?",
  rows: [["GPU topology", "GPU↔GPU NVLink/PCIe 경로", "nvidia-smi topo", "rank 배치"], ["CPU/NUMA", "GPU↔CPU affinity", "topo/numactl", "host staging 비용"], ["NIC", "GPU↔NIC proximity", "topo/lspci", "GPUDirect path"], ["transfer", "pair별 bandwidth·latency", "P2P test", "비정상 pair 격리"]],
  conclusion: "interconnect 이름이 말해 주는 것은 연결 가능성이고, 실제 배치와 성능은 topology와 pairwise transfer 결과가 말해 준다.",
  evidenceTitle: "GPU pair별 경로와 전송 결과를 함께 본다",
  evidenceQuestion: "한 쌍만 느린 현상을 GPU 세대 전체의 한계로 오해하지 않으려면?",
  body: "topology matrix의 NV#·PIX·PXB·PHB·SYS 표기를 실제 pairwise test와 대조한다. expected matrix는 server vendor의 설계에서 가져온다.",
  command: "nvidia-smi topo -m\nnvidia-smi nvlink --status\n./p2pBandwidthLatencyTest\nlspci -tv",
  normal: "GPU0↔GPU1=NV18, P2P enabled\npair bandwidth within baseline\nGPU0↔NIC0=PIX",
  normalReading: "예상한 scale-up path와 NIC proximity가 일치하면 scheduler의 topology label에 연결한다.",
  failure: "GPU4↔GPU5=SYS expected=NV18\nP2P disabled\npair latency 5x baseline",
  failureReading: "CUDA/NVLink 상태, slot/baseboard inventory, fabric manager와 hardware health를 확인한 뒤 해당 pair를 격리한다.",
  sources: [nvidiaSmi, { label: "NVIDIA CUDA Samples · P2P", href: "https://github.com/NVIDIA/cuda-samples/tree/master/Samples/5_Domain_Specific/p2pBandwidthLatencyTest", claim: "GPU pair의 peer access와 bandwidth/latency를 확인하는 sample을 검토했다.", checkedAt }, { label: "NVIDIA NVLink", href: "https://docs.nvidia.com/dgx/dgxb300-user-guide/introduction-to-dgxb300.html", claim: "DGX B300의 NVLink/NVSwitch scale-up 구성과 공개 사양을 확인했다.", checkedAt }, linuxPci, dcgm],
});
