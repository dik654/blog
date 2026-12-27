import type { ArticleFlowEntry } from "./ai-articles.ts";

/**
 * cloud 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고,
 * spec 파일은 `cloud/articles/<slug>.shorts.ts`에 둔다.
 */
export const CLOUD_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "cloud-certification-roadmap-2026": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-foundations-responsibility-regions": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-identity-access-hierarchy": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-networking-request-path": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-compute-selection": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-storage-database-selection": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-reliability-observability-iac": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "linux-kernel-process-syscall-scheduler": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "syscall-case" }, { target: "threads" }, { target: "states" }, { target: "weights" }, { target: "eevdf" }, { target: "kernel-source" }, { target: "observe" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-containers-cgroup-namespace": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "names" }, { target: "kubelet-translation" }, { target: "memory-high-max" }, { target: "psi" }, { target: "namespaces" }, { target: "capabilities" }, { target: "kernel-source" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-vfs-mount-page-cache-fsync": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "vfs-objects" }, { target: "mount" }, { target: "overlayfs" }, { target: "dirty-pages" }, { target: "fsync" }, { target: "kernel-source" }, { target: "block-iostat" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-network-interface-route-netfilter-dns": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "names" }, { target: "veth-bridge" }, { target: "routing" }, { target: "netfilter-hooks" }, { target: "conntrack" }, { target: "resolver-trace" }, { target: "kernel-source" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-observability-proc-psi-perf-ebpf": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "pressure-case" }, { target: "names" }, { target: "use-grid" }, { target: "psi-mechanism" }, { target: "kernel-source" }, { target: "tools-trace" }, { target: "node-exporter" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-sre-metrics-slo-safe-change": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "symptom-cause" }, { target: "names" }, { target: "change-path" }, { target: "staged-rollout" }, { target: "config-drift" }, { target: "source" }, { target: "toil" }, { target: "boundary" }, { target: "review-questions" }],
  },
};
