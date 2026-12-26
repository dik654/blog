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
  "dc-ai-build-korea-map": {
    scenes: [{ target: "overview" }, { target: "gates" }, { target: "rack-overflow" }, { target: "korea-gates" }, { target: "responses" }, { target: "read-status" }, { target: "reading-order" }],
  },
  "dc-construction-commissioning": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "levels" }, { target: "cost" }, { target: "longlead" }, { target: "modular" }, { target: "boundary" }],
  },
  "dc-floor-load-structure": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "design-values" }, { target: "raised-floor" }, { target: "other-loads" }, { target: "routes" }, { target: "limits" }],
  },
  "dc-liquid-cooling-building-retrofit": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "methods" }, { target: "residual" }, { target: "retrofit" }, { target: "boundary" }, { target: "limits" }],
  },
  "dc-rack-hvdc-power": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "claims" }, { target: "sidecar" }, { target: "smoothing" }, { target: "boundary" }],
  },
  "dc-site-tier-telecom-entry": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "tier-names" }, { target: "telecom" }, { target: "mmr" }, { target: "landing" }],
  },
  "dc-water-use-cooling": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "wue" }, { target: "dry" }, { target: "closed-loop" }, { target: "tradeoff" }, { target: "korea" }],
  },
  "gpu-node-failure-triage-and-ettr": {
    scenes: [{ target: "overview" }, { target: "failure-classes" }, { target: "fast-isolation" }, { target: "ettr-and-history" }, { target: "limits" }],
  },
  "dc-colocation-due-diligence-ai": {
    scenes: [{ target: "overview" }, { target: "power-confirmed" }, { target: "rack-kw" }, { target: "floor-load" }, { target: "liquid-boundary" }, { target: "tier" }, { target: "telecom" }, { target: "battery-zone" }, { target: "checklist" }],
  },
  "dc-grid-impact-assessment-korea": {
    scenes: [{ target: "overview" }, { target: "paper-trail" }, { target: "calendar" }, { target: "load-rate" }, { target: "where-10mw" }, { target: "pass-rate" }, { target: "supply-refusal" }, { target: "hoarding" }, { target: "transmission" }, { target: "year-2027" }],
  },
  "dc-korea-power-price-ppa-selfgen": {
    scenes: [{ target: "overview" }, { target: "hikes" }, { target: "regional" }, { target: "ppa-24h" }, { target: "direct-buy" }, { target: "special-zone" }, { target: "selfgen" }, { target: "nonrenewable" }, { target: "supply-plan" }],
  },
  "dc-korea-siting-permits-opposition": {
    scenes: [{ target: "overview" }, { target: "permit-chain" }, { target: "emf-numbers" }, { target: "heat-noise-line" }, { target: "cases" }, { target: "small-sites" }, { target: "decentralization" }, { target: "checklist" }],
  },
  "dc-cooling-operations": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }],
  },
  "dc-incident-response": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }],
  },
  "dc-power-intake-path": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }],
  },
  "dc-power-usage-billing": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }],
  },
  "dc-rack-floor-practice": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }],
  },
};
