import type { BookChapterSource, CategoryBook } from "./types";

function list(main: readonly string[], more: readonly string[] = []): BookChapterSource {
  return { kind: "list", main, more };
}

/**
 * Cloud 카테고리 책 목차.
 *
 * 권 순서는 category-reading-paths의 cloud 경로(공통 원리 → Linux → 네트워크·서버 → Kubernetes →
 * DevOps → AWS·Azure)를 그대로 따른다.
 */
export const CLOUD_BOOK: CategoryBook = {
  category: "cloud",
  title: "Cloud 목차",
  description:
    "네 권으로 나눴다. 요청 하나가 지나는 경계를 먼저 보고, 서버 한 대, 여러 대를 잇는 망, Kubernetes, 운영과 자격 순서로 넓혀 간다.",
  goals: [
    { goal: "서버 한 대의 장애를 좁히고 싶다", volume: "server" },
    { goal: "여러 대를 망으로 묶어 돌리고 싶다", volume: "network" },
    { goal: "Kubernetes를 운영하고 싶다", volume: "kubernetes" },
    { goal: "배포·관측을 운영하고 자격을 준비하고 싶다", volume: "operate" },
  ],
  volumes: [
    {
      id: "server",
      title: "공통 원리와 서버 한 대",
      question: "요청 하나는 어떤 경계를 지나고, 서버 한 대 안에서는 어디서 막히나?",
      howToRead: [
        "처음이면 1부부터 읽는다. 여기서 본 여섯 경계가 뒤의 세 권에서 계속 나온다.",
        "클라우드 용어를 이미 안다면 2부(Linux)로 바로 간다.",
      ],
      guides: [{ kind: "article", route: "cloud/cloud-networking-request-path", label: "큰 그림: DNS에서 사설 데이터까지" }],
      parts: [
        {
          id: "cloud-common",
          title: "요청 하나가 지나는 경계",
          summary: "공급자 이름보다 먼저 책임·권한·망·실행·저장·복구를 요청 하나에 붙여 본다.",
          chapters: [
            {
              id: "cloud-request-boundaries",
              title: "책임과 권한, 요청 경로",
              summary: "누가 책임지고, 누가 무엇을 할 수 있고, 요청이 어느 칸을 지나는가",
              opening: "big-picture",
              source: list([
                "cloud-certification-roadmap-2026",
                "cloud-foundations-responsibility-regions",
                "cloud-identity-access-hierarchy",
                "cloud-networking-request-path",
              ]),
            },
            {
              id: "cloud-run-store-recover",
              title: "실행, 저장, 복구",
              summary: "무엇을 운영 단위로 고르고, 어디에 저장하고, 무너지면 어떻게 되돌리는가",
              requires: ["cloud-request-boundaries"],
              source: list([
                "cloud-compute-selection",
                "cloud-storage-database-selection",
                "cloud-reliability-observability-iac",
              ]),
            },
          ],
        },
        {
          id: "cloud-linux-server",
          title: "Linux 서버 한 대",
          summary: "커널이 자원을 나누는 방식을 먼저 쌓고, 증상을 자원 하나로 좁힌다.",
          chapters: [
            {
              id: "linux-kernel-basics",
              title: "커널이 자원을 나눈다",
              summary: "프로세스, cgroup, 파일, 패킷, 관측, 안전한 변경",
              source: list([
                "linux-kernel-process-syscall-scheduler",
                "linux-containers-cgroup-namespace",
                "linux-vfs-mount-page-cache-fsync",
                "linux-network-interface-route-netfilter-dns",
                "linux-observability-proc-psi-perf-ebpf",
                "linux-sre-metrics-slo-safe-change",
              ]),
            },
            {
              id: "linux-incidents",
              title: "증상에서 원인까지",
              summary: "메모리, 디스크, 프로세스, 연결, 부팅 장애를 하나씩 좁힌다",
              requires: ["linux-kernel-basics"],
              source: list([
                "linux-server-interview-incident-map",
                "linux-memory-page-cache-oom",
                "linux-disk-full-inode-deleted-files",
                "linux-process-signals-pid1-fds",
                "linux-tcp-time-wait-ports-backlog",
                "linux-systemd-boot-change-incidents",
              ]),
            },
          ],
        },
      ],
    },
    {
      id: "network",
      title: "여러 대를 잇는 망",
      question: "서버 여러 대는 어떻게 서로를 찾고, 막고, 나눠 받나?",
      howToRead: [
        "1장에서 패킷이 길을 찾는 순서를 먼저 잡는다.",
        "망을 이미 안다면 2장에서 그 위의 서버를 올리고 지켜보는 일부터 읽는다.",
      ],
      guides: [{ kind: "article", route: "cloud/network-fault-isolation", label: "큰 그림: 망 고장 좁히기" }],
      parts: [
        {
          id: "cloud-netops-part",
          title: "망에 붙여 운영하기",
          summary: "스위치에서 부하 분산까지 길을 만들고, 서버를 올려 지켜보다 고장을 좁힌다.",
          chapters: [
            {
              id: "packet-finds-path",
              title: "패킷이 길을 찾는다",
              summary: "L2, 주소와 라우팅, 방화벽, 부하 분산",
              opening: "practice",
              source: list([
                "l2-switching-vlan-stp-lacp",
                "ip-addressing-arp-routing-basics",
                "firewall-policy-nat-ha",
                "l4-l7-load-balancing",
                "software-l4-balancer-internals",
              ]),
            },
            {
              id: "servers-into-operation",
              title: "서버를 올리고 지켜본다",
              summary: "입고, 자동화, 장비 감시, 고장 좁히기",
              requires: ["packet-finds-path"],
              source: list(
                [
                  "server-bringup-raid-lvm",
                  "ops-automation-partial-failure",
                  "network-device-monitoring-snmp-syslog",
                  "network-fault-isolation",
                ],
                ["dc-network-equipment-field-guide", "optics-cabling-field-guide"],
              ),
            },
          ],
        },
      ],
    },
    {
      id: "kubernetes",
      title: "Kubernetes",
      question: "Pod 하나는 어떻게 저장되고, 배치되고, 요청을 받나?",
      howToRead: [
        "1장의 전체 경로를 먼저 본다.",
        "2장과 3장은 그 경로의 칸을 하나씩 확대해 읽는다.",
      ],
      guides: [{ kind: "article", route: "cloud/kubernetes-concept-map", label: "큰 그림: Pod 하나가 요청을 받기까지" }],
      parts: [
        {
          id: "cloud-kubernetes-part",
          title: "Pod 하나의 일생",
          summary: "API에 저장된 Pod가 Node에서 돌고 요청을 받다가 교체되기까지를 따라간다.",
          chapters: [
            {
              id: "k8s-whole-path",
              title: "한 요청의 전체 경로",
              summary: "개념 지도, API에서 복구까지, 패킷 경로",
              opening: "big-picture",
              source: list([
                "kubernetes-concept-map",
                "kubernetes-request-path-and-cka",
                "kubernetes-network-packet-path",
              ]),
            },
            {
              id: "k8s-place-and-size",
              title: "배치와 자원",
              summary: "컨트롤러가 만들고, scheduler가 고르고, 커널이 제한한다",
              requires: ["k8s-whole-path"],
              source: list([
                "kubernetes-controllers-reconcile-deployment-job",
                "kubernetes-pod-to-node-scheduler-kubelet-notready",
                "kubernetes-requests-limits-allocatable-qos",
              ]),
            },
            {
              id: "k8s-run-and-change",
              title: "상태, 저장, 교체",
              summary: "멈춘 Pod 읽기, 볼륨, rollout과 SRE",
              requires: ["k8s-place-and-size"],
              source: list([
                "kubernetes-pod-states-crashloop-probes-events",
                "kubernetes-pvc-pv-storageclass-csi",
                "kubernetes-rollout-termination-pdb-drain-hpa",
                "kubernetes-sre-slo-burn-rate-upgrades",
              ]),
            },
          ],
        },
      ],
    },
    {
      id: "operate",
      title: "운영과 자격",
      question: "바꾼 코드는 어떻게 사용자에게 가고, 그동안 무엇을 지켜보나?",
      howToRead: [
        "1부는 실제 사고와 비용 계산을 따라 읽는다.",
        "2부의 자격 글은 목표로 정한 시험의 장만 읽어도 된다.",
      ],
      guides: [{ kind: "article", route: "cloud/cloud-certification-roadmap-2026", label: "직무에서 시험을 거꾸로 고르기" }],
      parts: [
        {
          id: "cloud-devops-part",
          title: "코드가 사용자에게 가는 길",
          summary: "바꾸고, 내보내고, 지켜보고, 만료와 사고에 대비한다.",
          chapters: [
            {
              id: "devops-change",
              title: "바꾸고 내보낸다",
              summary: "파이프라인, 배포와 되돌리기, IaC와 비용",
              opening: "practice",
              source: list(["devops-cicd-pipeline-operations", "deploy-change-management", "iac-cloud-cost"]),
            },
            {
              id: "devops-watch",
              title: "지켜보고 대비한다",
              summary: "관측과 온콜, 만료, AI 운영 자동화와 보안",
              requires: ["devops-change"],
              source: list([
                "observability-oncall",
                "expiry-certs-secrets-backup",
                "aiops-incident-automation",
                "ai-security-operations",
              ]),
            },
          ],
        },
        {
          id: "cloud-certs-part",
          title: "자격으로 빈칸 확인",
          summary: "공식 시험 범위를 앞에서 본 경로에 맞춰 빈칸을 찾는다.",
          chapters: [
            {
              id: "cert-aws",
              title: "AWS 자격",
              summary: "CLF-C02, SAA-C03, DVA-C03과 SOA-C03",
              source: list(["aws-clf-c02-fast-study", "aws-saa-c03-fast-study", "aws-developer-cloudops-paths"]),
            },
            {
              id: "cert-azure",
              title: "Azure 자격",
              summary: "AZ-900, AZ-104, AI-200, AZ-305와 AZ-400",
              source: list([
                "azure-az900-fast-study",
                "azure-az104-fast-study",
                "azure-ai200-fast-study",
                "azure-architect-devops-paths",
              ]),
            },
          ],
        },
      ],
    },
  ],
};
