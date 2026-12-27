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
  "linux-server-interview-incident-map": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "interview" }, { target: "limits" }, { target: "review-questions" }],
  },
  "linux-memory-page-cache-oom": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "pressure" }, { target: "names" }, { target: "virtual-overcommit" }, { target: "oom-score" }, { target: "reclaim-path" }, { target: "kernel-source" }, { target: "exit-137" }, { target: "kubernetes-qos" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-disk-full-inode-deleted-files": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "deleted-open" }, { target: "names" }, { target: "free-rule" }, { target: "unlink-trace" }, { target: "reserved" }, { target: "inode-exhaustion" }, { target: "diagnose" }, { target: "read-only-latency" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-process-signals-pid1-fds": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "lifecycle" }, { target: "signals" }, { target: "names" }, { target: "pid1-trace" }, { target: "kernel-signal" }, { target: "reaper" }, { target: "fixes" }, { target: "fd-limits" }, { target: "evidence" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "linux-tcp-time-wait-ports-backlog": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "close-states" }, { target: "why-time-wait" }, { target: "names" }, { target: "port-search" }, { target: "kernel-timers" }, { target: "listen-queues" }, { target: "fixes" }, { target: "conntrack" }, { target: "triage" }, { target: "review-questions" }],
  },
  "linux-systemd-boot-change-incidents": {
    scenes: [{ target: "overview" }, { target: "boot-chain" }, { target: "rule-case" }, { target: "boot-vs-restart" }, { target: "ordering" }, { target: "restart-limit" }, { target: "timeline" }, { target: "networkd-source" }, { target: "unit-source" }, { target: "diagnose" }, { target: "change-path" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "dc-network-equipment-field-guide": {
    scenes: [{ target: "overview" }, { target: "slots" }, { target: "switch-specs" }, { target: "silicon" }, { target: "model-names" }, { target: "edge-router" }, { target: "firewall-numbers" }, { target: "adc" }, { target: "nic-dpu" }, { target: "optics" }, { target: "price-kinds" }, { target: "rack-math" }, { target: "scale-examples" }, { target: "checklist" }],
  },
  "firewall-policy-nat-ha": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "rule-order" }, { target: "stateful" }, { target: "session-table" }, { target: "asymmetric" }, { target: "nat" }, { target: "triage" }, { target: "ha" }, { target: "limits" }],
  },
  "ip-addressing-arp-routing-basics": {
    scenes: [{ target: "overview" }, { target: "arp-resolve" }, { target: "subnet-calc" }, { target: "mask-gateway" }, { target: "arp-spoofing" }, { target: "ndp" }, { target: "route-sources" }, { target: "ospf-bgp" }, { target: "route-choice" }, { target: "ecmp" }, { target: "field-check" }, { target: "limits" }],
  },
  "kubernetes-concept-map": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "map" }, { target: "questions" }, { target: "reading-order" }, { target: "failure-index" }, { target: "interview-index" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-controllers-reconcile-deployment-job": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "rollout-steps" }, { target: "names" }, { target: "edit-pod" }, { target: "job-backoff" }, { target: "source-replicaset" }, { target: "source-deployment" }, { target: "source-job" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-network-packet-path": {
    scenes: [{ target: "overview" }, { target: "map" }, { target: "case" }, { target: "pod-boundary" }, { target: "service-path" }, { target: "calico-path" }, { target: "mtu-egress" }, { target: "policy-dataplane" }, { target: "edge-mesh" }, { target: "evidence" }, { target: "source-map" }, { target: "limits" }],
  },
  "kubernetes-pod-states-crashloop-probes-events": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "backoff-clock" }, { target: "pending-two-kinds" }, { target: "names" }, { target: "backoff-mechanism" }, { target: "probes" }, { target: "restart-storm" }, { target: "events" }, { target: "source-trace" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-pod-to-node-scheduler-kubelet-notready": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "kubelet-watch" }, { target: "names" }, { target: "notready-clock" }, { target: "taints-eviction" }, { target: "source-scheduler" }, { target: "source-kubelet" }, { target: "source-nlc" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-pvc-pv-storageclass-csi": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "names" }, { target: "wffc" }, { target: "csi-path" }, { target: "controller-source" }, { target: "node-failure" }, { target: "reclaim-protection" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-request-path-and-cka": {
    scenes: [{ target: "overview" }, { target: "case" }, { target: "picture" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }, { target: "practice-decision" }],
  },
  "kubernetes-requests-limits-allocatable-qos": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "allocatable" }, { target: "scheduling-sum" }, { target: "names" }, { target: "cpu-throttle" }, { target: "memory-limit" }, { target: "eviction-order" }, { target: "admission" }, { target: "source-trace" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-rollout-termination-pdb-drain-hpa": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "termination-flow" }, { target: "race-and-budget" }, { target: "kubelet-source" }, { target: "rollout-progress" }, { target: "pdb-drain" }, { target: "hpa" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "kubernetes-sre-slo-burn-rate-upgrades": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "burn-rate" }, { target: "names" }, { target: "multiwindow" }, { target: "symptom-cause" }, { target: "budget-policy" }, { target: "upgrade-skew" }, { target: "toil" }, { target: "postmortem" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "l2-switching-vlan-stp-lacp": {
    scenes: [{ target: "overview" }, { target: "mac-learning" }, { target: "vlan-tag" }, { target: "vlan-config" }, { target: "trunk-mismatch" }, { target: "svi" }, { target: "loop-storm" }, { target: "stp" }, { target: "lacp" }, { target: "port-access" }, { target: "triage" }, { target: "limits" }],
  },
  "l4-l7-load-balancing": {
    scenes: [{ target: "overview" }, { target: "vip" }, { target: "health-drain" }, { target: "l4-vs-l7" }, { target: "tls-client-address" }, { target: "algorithms" }, { target: "sticky" }, { target: "dsr" }, { target: "healthy-but-failing" }, { target: "limits" }],
  },
  "network-device-monitoring-snmp-syslog": {
    scenes: [{ target: "overview" }, { target: "baseline" }, { target: "counter-rate" }, { target: "counter-wrap" }, { target: "snmp" }, { target: "snmp-versions" }, { target: "syslog" }, { target: "thresholds" }, { target: "microburst" }, { target: "four-numbers" }, { target: "commands" }, { target: "failure-trace" }, { target: "limits" }],
  },
  "network-fault-isolation": {
    scenes: [{ target: "overview" }, { target: "scope" }, { target: "small-case" }, { target: "reach-split" }, { target: "ping-limits" }, { target: "port-up" }, { target: "syn-rst" }, { target: "mtu" }, { target: "capture" }, { target: "traceroute" }, { target: "incident-record" }, { target: "limits" }],
  },
  "ops-automation-partial-failure": {
    scenes: [{ target: "overview" }, { target: "run-command" }, { target: "target-state" }, { target: "idempotent-rerun" }, { target: "rotation-order" }, { target: "concurrency" }, { target: "secret-leak" }, { target: "secure-random" }, { target: "schedule-lock" }, { target: "config-tool" }, { target: "diagnose" }, { target: "limits" }],
  },
  "optics-cabling-field-guide": {
    scenes: [{ target: "overview" }, { target: "reach-code" }, { target: "link-budget" }, { target: "copper-ladder" }, { target: "breakout" }, { target: "compat" }, { target: "price-distance" }, { target: "console-oob" }, { target: "checklist" }],
  },
  "server-bringup-raid-lvm": {
    scenes: [{ target: "overview" }, { target: "hardware-check" }, { target: "bmc" }, { target: "firmware-bios" }, { target: "raid-levels" }, { target: "raid-rebuild" }, { target: "hw-sw-raid" }, { target: "partition-lvm" }, { target: "hardening" }, { target: "diagnose" }, { target: "limits" }],
  },
  "software-l4-balancer-internals": {
    scenes: [{ target: "overview" }, { target: "ecmp-split" }, { target: "two-layers" }, { target: "maglev-table" }, { target: "forwarding" }, { target: "fast-path" }, { target: "limits" }],
  },
  "ai-security-operations": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
  "aiops-incident-automation": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
  "aws-clf-c02-fast-study": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "aws-developer-cloudops-paths": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "aws-saa-c03-fast-study": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "azure-ai200-fast-study": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "azure-architect-devops-paths": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "azure-az104-fast-study": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "azure-az900-fast-study": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }]},
  "deploy-change-management": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
  "devops-cicd-pipeline-operations": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
  "expiry-certs-secrets-backup": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
  "iac-cloud-cost": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
  "observability-oncall": {scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "operations" }, { target: "limits" }]},
};
