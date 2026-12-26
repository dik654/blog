import type { ArticleFlowEntry } from "./ai-articles.ts";

/**
 * gpu 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고,
 * spec 파일은 `gpu/articles/<slug>.shorts.ts`에 둔다.
 */
export const GPU_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "gpu-interconnects": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "interconnect" }, { target: "field-lab" }],
  },
  "device-addresses-and-pinning": {
    scenes: [{ target: "overview" }, { target: "virtual-physical" }, { target: "bus-address" }, { target: "movement" }, { target: "pinning" }, { target: "count" }, { target: "huge-pages" }, { target: "check" }, { target: "misconceptions" }],
  },
  "device-io-path-diagnostics": {
    scenes: [{ target: "overview" }, { target: "order" }, { target: "link-width" }, { target: "link-errors" }, { target: "placement" }, { target: "iommu-acs" }, { target: "gpu-p2p" }, { target: "nic-gpu" }, { target: "library" }, { target: "trace" }, { target: "check-table" }],
  },
  "gpu-collective-network": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "infiniband" }, { target: "field-lab" }],
  },
  "gpudirect-rdma-address-path": {
    scenes: [{ target: "overview" }, { target: "address-table" }, { target: "legacy-chain" }, { target: "dmabuf-path" }, { target: "two-paths" }, { target: "worked-example" }, { target: "lifetime" }, { target: "direction-order" }, { target: "check-path" }, { target: "support-scope" }, { target: "breaks" }],
  },
  "iommu-acs-and-device-isolation": {
    scenes: [{ target: "overview" }, { target: "per-device-table" }, { target: "walk" }, { target: "modes" }, { target: "fault" }, { target: "bypass" }, { target: "acs" }, { target: "groups" }, { target: "vm-vs-bare" }, { target: "verify" }],
  },
  "hw-network": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "ethernet" }, { target: "field-lab" }],
  },
  "pcie-bar-mmio-dma": {
    scenes: [{ target: "overview" }, { target: "config-space" }, { target: "sizing" }, { target: "mmio" }, { target: "gpu-window" }, { target: "resizable" }, { target: "dma-direction" }, { target: "interrupts" }, { target: "polling" }, { target: "verify" }],
  },
  "pcie-packets-and-links": {
    scenes: [{ target: "overview" }, { target: "tree" }, { target: "layers" }, { target: "write-packet" }, { target: "read" }, { target: "routing" }, { target: "rate-table" }, { target: "overhead" }, { target: "diagnose" }],
  },
  "rdma-roce": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "rdma" }, { target: "field-lab" }],
  },
  "rdma-verbs-queues-and-doorbells": {
    scenes: [{ target: "overview" }, { target: "queue-layout" }, { target: "doorbell" }, { target: "worked-example" }, { target: "receiver-silent" }, { target: "kernel-boundary" }, { target: "register-cost" }, { target: "same-shape" }, { target: "polling-cost" }, { target: "breaks" }],
  },
  "roce-congestion-host-vs-switch": {
    scenes: [{ target: "overview" }, { target: "incast" }, { target: "worked-example" }, { target: "pfc-pause" }, { target: "ecn-dcqcn" }, { target: "pfc-incidents" }, { target: "who-controls" }, { target: "inference-need" }, { target: "reading-vendor-numbers" }],
  },
  "ai-cluster-software-compatibility": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "ai-infrastructure-b300-128-blueprint": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "datacenter-site-readiness": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "floor-load" }, { target: "seismic" }, { target: "power-sizing" }, { target: "cooling-type" }, { target: "readiness-gate" }, { target: "field-lab" }],
  },
  "hw-power-cooling": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "power-heat" }, { target: "rack-power" }, { target: "cooling-path" }, { target: "release-gate" }, { target: "field-lab" }],
  },
  "ai-cluster-storage-io": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "ai-infrastructure-commissioning-acceptance": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "b300-rack-power-cooling": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "kubernetes-vs-slurm-gpu-scheduling": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
};
