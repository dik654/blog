export const GLM52_OFFICIAL_CONFIG = [
  ["전체 파라미터", "753B"],
  ["hidden layers", "78"],
  ["routed experts", "256"],
  ["token당 routed experts", "8"],
  ["shared experts", "1"],
  ["MTP layers", "1"],
  ["최대 context", "1,048,576"],
] as const;

export const B300_OFFICIAL_CONFIG = [
  ["HBM3e / GPU", "288 GB"],
  ["HBM bandwidth / GPU", "up to 8 TB/s"],
  ["B300 / HGX node", "8 GPUs"],
] as const;

// 설명용 가정: 공개 config와 사양으로 계산 방식을 보이려는 값이며 어떤 실행 환경의 측정값이 아니다.
export const GLM_B300_EXPLAINER_ASSUMPTIONS = {
  trafficAssumptionGbPerRank: 6.65,
  peakBandwidthTbPerSec: 8,
  assumedEfficiency: 0.6,
} as const;

export const GLM_B300_DERIVED = {
  peakFloorMs:
    (GLM_B300_EXPLAINER_ASSUMPTIONS.trafficAssumptionGbPerRank /
      (GLM_B300_EXPLAINER_ASSUMPTIONS.peakBandwidthTbPerSec * 1000)) *
    1000,
  practicalFloorMs:
    (GLM_B300_EXPLAINER_ASSUMPTIONS.trafficAssumptionGbPerRank /
      (GLM_B300_EXPLAINER_ASSUMPTIONS.peakBandwidthTbPerSec *
        GLM_B300_EXPLAINER_ASSUMPTIONS.assumedEfficiency *
        1000)) *
    1000,
} as const;

export const GLM_B300_OPTIMIZATION_LAYERS = [
  {
    id: "occupancy",
    label: "Occupancy·Split-K",
    goal: "작은 batch GEMM의 CTA 수를 늘려 더 많은 SM이 memory request를 낸다",
  },
  {
    id: "pipeline",
    label: "tcgen05·TMEM pipeline",
    goal: "accumulator register pressure를 줄이고 load·MMA·scale 경로를 겹친다",
  },
  {
    id: "fusion",
    label: "PQ-GEMM fusion",
    goal: "live activation quantization의 중간 HBM round trip과 launch를 줄인다",
  },
  {
    id: "runtime",
    label: "serving runtime",
    goal: "CUDA Graph·sampling·collective·CPU sync에서 새로 드러난 병목을 없앤다",
  },
  {
    id: "mtp",
    label: "MTP speculative decoding",
    goal: "한 번 읽은 main-model weight로 여러 future token을 검증한다",
  },
] as const;

export const GLM_B300_SOURCE_LINKS = {
  roofline: {
    label: "Williams et al. — Roofline model",
    href: "https://doi.org/10.1145/1498765.1498785",
  },
  mtpPaper: {
    label: "Better & Faster LLMs via Multi-token Prediction",
    href: "https://arxiv.org/abs/2404.19737",
  },
  model: {
    label: "Z.ai GLM-5.2 model card",
    href: "https://huggingface.co/zai-org/GLM-5.2",
  },
  config: {
    label: "GLM-5.2 official config.json",
    href: "https://huggingface.co/zai-org/GLM-5.2/blob/main/config.json",
  },
  b300: {
    label: "NVIDIA HGX B300 component specification",
    href: "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html",
  },
  tcgen05: {
    label: "NVIDIA CUTLASS tcgen05 programming guide",
    href: "https://docs.nvidia.com/cutlass/latest/media/docs/pythonDSL/mma_docs/tcgen05_programming.html",
  },
  ptx: {
    label: "NVIDIA PTX ISA: tcgen05 and Tensor Memory",
    href: "https://docs.nvidia.com/cuda/parallel-thread-execution/",
  },
  sglang: {
    label: "SGLang releases",
    href: "https://github.com/sgl-project/sglang/releases",
  },
} as const;
