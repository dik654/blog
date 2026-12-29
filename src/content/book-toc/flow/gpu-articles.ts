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
  "ai-fabric-ecmp-skew-and-placement": {
    scenes: [{ target: "overview" }, { target: "few-big-flows" }, { target: "worked-example" }, { target: "wiring-and-placement" }, { target: "hash-tricks" }, { target: "host-side-pfc-causes" }, { target: "link-flaps-and-config-drift" }, { target: "small-cluster-checklist" }, { target: "unverified" }],
  },
  "b300-switchless-network": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "ports" }, { target: "topology" }, { target: "addressing" }, { target: "nccl" }, { target: "measurement" }, { target: "operations" }, { target: "field-lab" }],
  },
  "consumer-gpu-moe-communication-gap": {
    scenes: [{ target: "incident" }, { target: "path" }, { target: "number" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mechanism" }, { target: "overview" }, { target: "capacity-mod" }, { target: "nvlink-gap-quantified" }, { target: "moe-communication-sensitivity" }, { target: "engineering-recovery" }, { target: "release-gate" }, { target: "field-lab" }],
  },
  "dc-korea-project-status-2026": {
    scenes: [{ target: "overview" }, { target: "ladder" }, { target: "ulsan" }, { target: "haenam" }, { target: "saemangeum" }, { target: "donghae" }, { target: "stalled" }, { target: "capital" }, { target: "calendar-2027" }],
  },
  "dc-overseas-grid-rules": {
    scenes: [{ target: "overview" }, { target: "korea-baseline" }, { target: "texas" }, { target: "pjm" }, { target: "ireland" }, { target: "singapore" }, { target: "japan" }, { target: "compare" }],
  },
  "ethernet-ai-fabric-cases": {
    scenes: [{ target: "overview" }, { target: "spray-who-reorders" }, { target: "scheduled-fabric" }, { target: "same-diagnosis-opposite-answers" }, { target: "which-layer-open" }, { target: "inference-and-limits" }],
  },
  "gpu-fragmentation-bin-packing-and-scale-in": {
    scenes: [{ target: "overview" }, { target: "why-fragments" }, { target: "bin-packing-scoring" }, { target: "scale-in-order" }, { target: "limits" }],
  },
  "multi-cluster-gpu-queues": {
    scenes: [{ target: "overview" }, { target: "borrow-vs-dispatch" }, { target: "roles" }, { target: "trace" }, { target: "modes" }, { target: "data" }, { target: "limits" }],
  },
  "nvidia-nca-aiio-study-guide": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "pcie-blackwell-moe-node-build": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "node-trace" }, { target: "network" }, { target: "kubernetes" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "rdma-congestion-signals": {
    scenes: [{ target: "overview" }, { target: "signal-kinds" }, { target: "ecn-signal" }, { target: "rtt-signal" }, { target: "int-signal" }, { target: "lossy-recovery" }, { target: "spray-and-reorder" }, { target: "choosing-signal" }, { target: "unverified" }],
  },
  "hw-gpu-comparison": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "workload-envelope" },
      { target: "consumer" },
      { target: "datacenter" },
      { target: "blockchain" },
      { target: "release-gate" },
      { target: "field-lab" },
    ],
  },
  "ai-accelerator-vendor-comparison": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "memory-axis" },
      { target: "link-axis" },
      { target: "form-factor" },
      { target: "software-axis" },
      { target: "snapshot-gate" },
      { target: "field-lab" },
    ],
  },
  "hw-server-vs-desktop": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "workload-envelope" },
      { target: "platform-topology" },
      { target: "serviceability" },
      { target: "release-gate" },
      { target: "field-lab" },
    ],
  },
  "server-cpu-lineup-comparison": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "lane-budget" },
      { target: "memory-channels" },
      { target: "core-character" },
      { target: "product-tiers" },
      { target: "selection-gate" },
      { target: "field-lab" },
    ],
  },
  "hw-memory": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "ddr" },
      { target: "ecc" },
      { target: "rdimm" },
      { target: "field-lab" },
    ],
  },
  "hw-nvme-storage": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "protocol-form-factor" },
      { target: "path-budget" },
      { target: "thermal-serviceability" },
      { target: "release-gate" },
      { target: "field-lab" },
    ],
  },
  "hw-storage-comparison": {
    scenes: [
      { target: "incident" },
      { target: "path" },
      { target: "number" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "mechanism" },
      { target: "overview" },
      { target: "io-path" },
      { target: "endurance-reserve" },
      { target: "workload-placement" },
      { target: "release-gate" },
      { target: "field-lab" },
    ],
  },
  "cuda-basics": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "cuda-perf-analysis": {
    scenes: [
      { target: "overview" },
      { target: "measurement-protocol" },
      { target: "throughput-ledger" },
      { target: "profiling" },
      { target: "release-gate" },
    ],
  },
  "cuda-thread-hierarchy": {
    scenes: [
      { target: "overview" },
      { target: "outside" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "trace" },
      { target: "builtin-vars" },
      { target: "source-1d" },
      { target: "indexing-1d" },
      { target: "indexing-2d" },
      { target: "warp-runtime" },
      { target: "placement" },
      { target: "limits" },
    ],
  },
  "cuda-shared-memory": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "trace" },
      { target: "source-naive" },
      { target: "source-exchange" },
      { target: "coalescing" },
      { target: "bank-conflict" },
      { target: "padding" },
      { target: "reuse" },
      { target: "boundary" },
      { target: "aos-soa" },
      { target: "limits" },
    ],
  },
  "gpu-architecture": {
    scenes: [
      { target: "overview" },
      { target: "memory-hierarchy" },
      { target: "warp" },
      { target: "optimization" },
    ],
  },
  "amd-gpu-execution-and-hip": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "sm-warp-scheduling-and-issue": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "trace" },
      { target: "sm-structure" },
      { target: "issue-scoreboard" },
      { target: "profiler-states" },
      { target: "latency-hiding" },
      { target: "memory-and-bubbles" },
      { target: "divergence" },
      { target: "thread-scheduling" },
      { target: "evidence" },
      { target: "limits" },
    ],
  },
  "gpu-memory-hierarchy-and-roofline": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "hbm-stack-and-memory-requests": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "cuda-sync-streams": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "streams" },
      { target: "source-pipeline" },
      { target: "host-memory" },
      { target: "default-stream" },
      { target: "events" },
      { target: "event-time" },
      { target: "block-sync" },
      { target: "warp-sync" },
      { target: "memory-fence" },
      { target: "named-async-barrier" },
      { target: "sync-overhead-divergence" },
      { target: "multi-gpu" },
      { target: "peer-copy" },
      { target: "limits" },
      { target: "evidence" },
      { target: "review" },
    ],
  },
  "cuda-register-pressure": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "trace" },
      { target: "register-file" },
      { target: "live-range" },
      { target: "residency" },
      { target: "occupancy-wave" },
      { target: "spill-path" },
      { target: "shared-spill" },
      { target: "implementation" },
      { target: "release-gate" },
      { target: "evidence" },
      { target: "review" },
    ],
  },
  "gpu-arch-hopper": {
    scenes: [
      { target: "overview" },
      { target: "sm-structure" },
      { target: "tma" },
      { target: "cluster" },
      { target: "transformer-engine" },
      { target: "release-gate" },
    ],
  },
  "warp-stall-reasons-and-issue-utilization": {
    scenes: [
      { target: "sampling" },
      { target: "stall-taxonomy" },
      { target: "scoreboard-barrier" },
      { target: "eligible-issue-slot" },
      { target: "sm-utilization" },
      { target: "reading-procedure" },
      { target: "evidence" },
    ],
  },
  "cuda-compilation-and-isa-analysis": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "trace" },
      { target: "pipeline" },
      { target: "ptx-and-sass" },
      { target: "sass-trace" },
      { target: "ptxas-optimizations" },
      { target: "fatbin-and-jit" },
      { target: "capabilities" },
      { target: "unrolling" },
      { target: "classic-optimizations" },
      { target: "floating-options" },
      { target: "isa-analysis" },
      { target: "evidence" },
      { target: "limits" },
    ],
  },
  "cuda-matrix-multiply": {
    scenes: [
      { target: "overview" },
      { target: "naive" },
      { target: "tiled" },
      { target: "performance" },
      { target: "release-gate" },
    ],
  },
  "cutlass-gemm-hierarchy-and-cute-layouts": {
    scenes: [
      { target: "overview" },
      { target: "tile-hierarchy" },
      { target: "mainloop-epilogue" },
      { target: "cute-layout" },
      { target: "tv-partition" },
      { target: "swizzle" },
      { target: "evidence" },
    ],
  },
  "cutlass-collectives-and-tile-schedulers": {
    scenes: [
      { target: "overview" },
      { target: "collectives" },
      { target: "pipeline-stages" },
      { target: "tile-scheduler" },
      { target: "stream-k" },
      { target: "cluster-multicast" },
      { target: "autotuning" },
      { target: "evidence" },
    ],
  },
  "warp-specialization-and-async-pipelines": {
    scenes: [
      { target: "warp-specialization" },
      { target: "async-copy" },
      { target: "warpgroup-wgmma" },
      { target: "stage-pipeline" },
      { target: "mbarrier-handshake" },
      { target: "software-pipelining" },
      { target: "evidence" },
    ],
  },
  "cuda-kernel-fusion": {
    scenes: [
      { target: "overview" },
      { target: "small-fusion" },
      { target: "megakernel" },
      { target: "flash-attention" },
      { target: "kernel-stack" },
      { target: "release-gate" },
    ],
  },
  "gpu-data-movement-optimization": {
    scenes: [
      { target: "data-movement" },
      { target: "global-to-shared" },
      { target: "shared-to-register" },
      { target: "round-trip" },
      { target: "prefetching" },
      { target: "overlap" },
      { target: "evidence" },
    ],
  },
  "triton-kernel-programming-and-compiler": {
    scenes: [
      { target: "block-program" },
      { target: "launch-and-autotune" },
      { target: "jit-specialization" },
      { target: "compiler-pipeline" },
      { target: "tradeoff" },
      { target: "evidence" },
    ],
  },
  "cuda-persistent-kernels": {
    scenes: [
      { target: "overview" },
      { target: "worker-residency" },
      { target: "queue-progress" },
      { target: "work-assignment" },
      { target: "shutdown" },
      { target: "release-gate" },
    ],
  },
  "megakernel-design-tradeoffs": {
    scenes: [
      { target: "problem" },
      { target: "global-scheduling" },
      { target: "task-loop" },
      { target: "resource-sharing" },
      { target: "code-footprint" },
      { target: "graph-vs-megakernel" },
      { target: "evidence" },
    ],
  },
  "cfd-finite-volume-gpu": {
    scenes: [
      { target: "conservation" },
      { target: "finite-volume" },
      { target: "time-step" },
      { target: "gpu-mapping" },
      { target: "verification" },
    ],
  },
  "msm-ntt": {
    scenes: [
      { target: "overview" },
      { target: "workload-contract" },
      { target: "parallel-frontier" },
      { target: "residency-budget" },
      { target: "release-gate" },
    ],
  },
  "filecoin-gpu-proofs": {
    scenes: [
      { target: "overview" },
      { target: "phase-chain" },
      { target: "parameter-binding" },
      { target: "accelerator-split" },
      { target: "release-gate" },
    ],
  },
  "ec-gpu-ops": {
    scenes: [
      { target: "overview" },
      { target: "field-layout" },
      { target: "fp-montgomery" },
      { target: "point-ops" },
      { target: "msm-mapping" },
      { target: "release-gate" },
    ],
  },
  "msm-gpu-impl": {
    scenes: [
      { target: "overview" },
      { target: "work-plan" },
      { target: "bucket-ownership" },
      { target: "reduction" },
      { target: "release-gate" },
    ],
  },
  "ntt-gpu-impl": {
    scenes: [
      { target: "overview" },
      { target: "stage-tile" },
      { target: "twiddle-contract" },
      { target: "permutation-plan" },
      { target: "release-gate" },
    ],
  },
  "gpu-proof-pipeline": {
    scenes: [
      { target: "overview" },
      { target: "stage-dag" },
      { target: "buffer-liveness" },
      { target: "overlap" },
      { target: "release-gate" },
    ],
  },
  "icicle-framework": {
    scenes: [
      { target: "overview" },
      { target: "backend-dispatch" },
      { target: "memory-stream" },
      { target: "primitive-config" },
      { target: "release-gate" },
    ],
  },
  "poseidon-gpu": {
    scenes: [
      { target: "overview" },
      { target: "parameter-artifact" },
      { target: "round-kernel" },
      { target: "batch-tree" },
      { target: "release-gate" },
    ],
  },
  "poly-ops-gpu": {
    scenes: [
      { target: "overview" },
      { target: "form-domain" },
      { target: "coset-plan" },
      { target: "recurrence-map" },
      { target: "release-gate" },
    ],
  },
  "kzg-gpu": {
    scenes: [
      { target: "overview" },
      { target: "srs-residency" },
      { target: "commit-job" },
      { target: "opening-dag" },
      { target: "release-gate" },
    ],
  },
  "ec-gpu-gen": {
    scenes: [
      { target: "overview" },
      { target: "parameter-contract" },
      { target: "codegen" },
      { target: "artifact-lifecycle" },
      { target: "runtime-dispatch" },
      { target: "release-gate" },
    ],
  },
  "rapidsnark-gpu": {
    scenes: [
      { target: "overview" },
      { target: "input-contract" },
      { target: "cpu-stage-map" },
      { target: "gpu-boundary" },
      { target: "release-gate" },
    ],
  },
  "gpu-witness-gen": {
    scenes: [
      { target: "overview" },
      { target: "dataflow-dag" },
      { target: "frontier-schedule" },
      { target: "residency-plan" },
      { target: "release-gate" },
    ],
  },
  "gemmini-pe-mac-dataflow": {
    scenes: [
      { target: "problem" },
      { target: "mac-unit" },
      { target: "dataflow" },
      { target: "double-buffer" },
      { target: "build" },
      { target: "boundary" },
      { target: "paper-gemmini" },
    ],
  },
};
