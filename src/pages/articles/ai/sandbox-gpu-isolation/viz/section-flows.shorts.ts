/** 본문 대응: #ioctl-proxy, #vfio 절 머리 그림. */
import { sandboxFlow } from "../../shared/sandbox-flow.ts";

export const SBX_NVPROXY = {
  id: "sbx-nvproxy",
  ...sandboxFlow({
  tag: "ioctl 중개",
  question: "어떤 요청이 넘어가나?",
  nodes: {
    req: ["ioctl 요청", "CUDA 프로세스", 0, 0],
    nv: ["nvproxy", "해석·복사·검사", 0, 1],
    drv: ["호스트 드라이버", "NVIDIA", 1, 1],
    deny: ["모르는 명령", "거절될 수 있음", 0, 2, "warn"],
  },
  edges: [["req", "nv"], ["nv", "drv"], ["nv", "deny"]],
  scenes: [
    ["가로채기", "ioctl을 샌드박스가 먼저 읽는다", "장치 요청", "req nv",
      "**nvproxy**가 ioctl 구조를 해석한다",
      "CUDA 프로세스가 낸 ioctl 요청을 nvproxy가 받아 해석하고 인자와 메모리를 옮긴다.",
      ["ioctl 요청", "nvproxy"]],
    ["전달", "지원하는 요청만 넘긴다", "남는 의존", "req nv drv",
      "**호스트 드라이버**는 신뢰 경계에서 빠지지 않는다",
      "지원하는 요청은 호스트 드라이버로 전달된다. 그래서 드라이버는 여전히 신뢰해야 하는 부품이다.",
      ["호스트 드라이버"]],
    ["거절", "모르는 것은 통과시키지 않는다", "지원 범위 밖", "req nv drv deny",
      "**모르는 명령**은 시작이나 실행 중에 거절될 수 있다",
      "고정한 runsc 릴리스가 모르는 명령이나 드라이버는 거절될 수 있다. 공식 지원 목록 밖의 조합은 보장되지 않는다.",
      ["모르는 명령"]],
  ],
  }),
};

export const SBX_VFIO = {
  id: "sbx-vfio",
  ...sandboxFlow({
  tag: "장치 할당",
  question: "드라이버는 어디에 있나?",
  nodes: {
    guest: ["게스트 드라이버", "VM 안", 0, 0],
    vpci: ["가상 PCI", "VMM·VFIO", 0, 1],
    iommu: ["IOMMU", "DMA 주소 제한", 1, 1],
    gpu: ["GPU", "VM에 할당", 1, 2],
    rest: ["남는 조건", "리셋·공유", 0, 2, "warn"],
  },
  edges: [["guest", "vpci"], ["vpci", "iommu"], ["iommu", "gpu"]],
  scenes: [
    ["위치", "드라이버가 VM 안으로 들어간다", "게스트 쪽", "guest vpci",
      "**게스트 드라이버**가 가상 PCI 너머 장치를 쓴다",
      "이 경로에서는 NVIDIA 게스트 드라이버가 VM 안에 있고 가상 PCI를 통해 장치를 본다.",
      ["게스트 드라이버", "가상 PCI"]],
    ["제한", "장치의 메모리 접근을 묶는다", "IOMMU", "guest vpci iommu gpu",
      "**IOMMU**가 DMA가 닿는 범위를 제한한다",
      "VM에 할당한 GPU가 DMA로 메모리에 접근할 때 IOMMU가 주소를 변환하고 범위를 묶는다.",
      ["IOMMU", "GPU"]],
    ["남는 것", "할당만으로 끝나지 않는다", "별도 검증", "guest vpci iommu gpu rest",
      "**남는 조건**은 따로 확인해야 한다",
      "장치 리셋, 공유, 다중 GPU fabric, 중첩 가상화 같은 남는 조건은 passthrough가 자동으로 해결하지 않는다.",
      ["남는 조건"]],
  ],
  }),
};
