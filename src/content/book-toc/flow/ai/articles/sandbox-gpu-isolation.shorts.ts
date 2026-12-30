// 장면 1 overview, 장면 2 ioctl-proxy, 장면 3 vfio, 장면 4 compatibility
// 12장 흐름의 "승인·격리" 칸에서 갈라지는 글. 구체물은 GPU 0을 배정받은 CUDA 작업 하나다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { sandboxFlow } from "../../../../../pages/articles/ai/shared/sandbox-flow.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sbx-gpu",
  ...sandboxFlow({
  tag: "12장 갈라짐",
  question: "GPU를 열면 무엇이 늘까?",
  path: ["3권 에이전트", "12장 승인·격리", "갈라진 글"],
  nodes: {
    ch: ["승인·격리", "12장 흐름의 칸", 0, 0, "muted"],
    cuda: ["CUDA 작업", "GPU 0 배정", 0, 1],
    nv: ["nvproxy", "ioctl 검사", 1, 0],
    drv: ["호스트 드라이버", "신뢰에 남음", 1, 1],
    guest: ["게스트 드라이버", "VM에 장치 할당", 0, 2],
    iommu: ["IOMMU", "DMA 범위 제한", 1, 2],
    comb: ["한 조합", "다섯 조건 확인", 1, 3],
  },
  edges: [["ch", "cuda", true], ["nv", "drv"], ["guest", "iommu"], ["iommu", "comb"]],
  scenes: [
    ["새 경로", "GPU를 열면 장치 경로가 하나 더 생긴다", "00절 · CPU 경계 밖", "ch cuda",
      "**CUDA 작업**이 장치를 여는 순간 새 경계가 생긴다",
      "12장 흐름의 승인·격리 칸에서 갈라진 글이다. GPU 0을 받은 CUDA 작업이 /dev/nvidia0을 열면 CPU 시스템 호출 경계 바깥에 ioctl·드라이버·DMA 경로가 붙는다.",
      ["승인·격리", "CUDA 작업"]],
    ["중개", "nvproxy는 아는 요청만 넘긴다", "01절 · 호스트 드라이버 앞", "ch cuda nv drv",
      "**nvproxy**를 둬도 호스트 드라이버는 신뢰에 남는다",
      "첫 번째 길은 중개다. nvproxy가 지원하는 ioctl을 해석하고 검사한 뒤 호스트 드라이버로 전달하며, 모르는 명령이나 드라이버는 거절될 수 있다.",
      ["nvproxy", "호스트 드라이버"]],
    ["할당", "VFIO는 장치를 VM에 통째로 준다", "02절 · passthrough", "ch cuda nv drv guest iommu",
      "**IOMMU**가 장치 DMA가 닿는 범위를 제한한다",
      "두 번째 길에서는 GPU를 VFIO 장치로 분리해 VM에 연결하고 게스트 드라이버가 쓴다. 장치의 메모리 접근 범위는 IOMMU가 묶는다.",
      ["게스트 드라이버", "IOMMU"]],
    ["조합", "결과는 검증한 조합에만 붙는다", "03절 · 한 조합의 근거", "ch cuda nv drv guest iommu comb",
      "**한 조합**의 통과는 다른 조합의 근거가 되지 않는다",
      "GPU 모델, 드라이버, 샌드박스 경로, 격리, 리셋의 다섯 조건을 한 조합으로 기록한다. 하나라도 실패하면 그 조합은 검증 완료가 아니다.",
      ["한 조합", "다섯 조건"]],
  ],
  }),
};
