import { CLOUD_BOOK_FLOW_SHORT } from "./cloud/book.shorts.ts";
import { CLOUD_VOLUME_SERVER_FLOW_SHORT } from "./cloud/volume-server.shorts.ts";
import { CLOUD_VOLUME_NETWORK_FLOW_SHORT } from "./cloud/volume-network.shorts.ts";
import { CLOUD_VOLUME_KUBERNETES_FLOW_SHORT } from "./cloud/volume-kubernetes.shorts.ts";
import { CLOUD_VOLUME_OPERATE_FLOW_SHORT } from "./cloud/volume-operate.shorts.ts";
import { CLOUD_PART_COMMON_FLOW_SHORT } from "./cloud/part-cloud-common.shorts.ts";
import { CLOUD_PART_LINUX_SERVER_FLOW_SHORT } from "./cloud/part-cloud-linux-server.shorts.ts";
import { CLOUD_PART_NETOPS_PART_FLOW_SHORT } from "./cloud/part-cloud-netops-part.shorts.ts";
import { CLOUD_PART_KUBERNETES_PART_FLOW_SHORT } from "./cloud/part-cloud-kubernetes-part.shorts.ts";
import { CLOUD_PART_DEVOPS_PART_FLOW_SHORT } from "./cloud/part-cloud-devops-part.shorts.ts";
import { CLOUD_PART_CERTS_PART_FLOW_SHORT } from "./cloud/part-cloud-certs-part.shorts.ts";
import { CLOUD_CHAPTER_CLOUD_REQUEST_BOUNDARIES_FLOW_SHORT } from "./cloud/chapter-cloud-request-boundaries.shorts.ts";
import { CLOUD_CHAPTER_CLOUD_RUN_STORE_RECOVER_FLOW_SHORT } from "./cloud/chapter-cloud-run-store-recover.shorts.ts";
import { CLOUD_CHAPTER_LINUX_KERNEL_BASICS_FLOW_SHORT } from "./cloud/chapter-linux-kernel-basics.shorts.ts";
import { CLOUD_CHAPTER_LINUX_INCIDENTS_FLOW_SHORT } from "./cloud/chapter-linux-incidents.shorts.ts";
import { CLOUD_CHAPTER_PACKET_FINDS_PATH_FLOW_SHORT } from "./cloud/chapter-packet-finds-path.shorts.ts";
import { CLOUD_CHAPTER_SERVERS_INTO_OPERATION_FLOW_SHORT } from "./cloud/chapter-servers-into-operation.shorts.ts";
import { CLOUD_CHAPTER_K8S_WHOLE_PATH_FLOW_SHORT } from "./cloud/chapter-k8s-whole-path.shorts.ts";
import { CLOUD_CHAPTER_K8S_PLACE_AND_SIZE_FLOW_SHORT } from "./cloud/chapter-k8s-place-and-size.shorts.ts";
import { CLOUD_CHAPTER_K8S_RUN_AND_CHANGE_FLOW_SHORT } from "./cloud/chapter-k8s-run-and-change.shorts.ts";
import { CLOUD_CHAPTER_DEVOPS_CHANGE_FLOW_SHORT } from "./cloud/chapter-devops-change.shorts.ts";
import { CLOUD_CHAPTER_DEVOPS_WATCH_FLOW_SHORT } from "./cloud/chapter-devops-watch.shorts.ts";
import { CLOUD_CHAPTER_CERT_AWS_FLOW_SHORT } from "./cloud/chapter-cert-aws.shorts.ts";
import { CLOUD_CHAPTER_CERT_AZURE_FLOW_SHORT } from "./cloud/chapter-cert-azure.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** Cloud 책 목차의 층별 흐름 원장. 규칙은 flow/types.ts. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "cloud",
    spec: CLOUD_BOOK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "server" },
      { target: "network" },
      { target: "kubernetes" },
      { target: "operate" },
    ],
  },
  {
    layer: "volume",
    id: "server",
    spec: CLOUD_VOLUME_SERVER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-common" },
      { target: "cloud-linux-server" },
    ],
  },
  {
    layer: "volume",
    id: "network",
    spec: CLOUD_VOLUME_NETWORK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-netops-part" },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "kubernetes",
    spec: CLOUD_VOLUME_KUBERNETES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-kubernetes-part" },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "operate",
    spec: CLOUD_VOLUME_OPERATE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-devops-part" },
      { target: "cloud-certs-part" },
    ],
  },
  {
    layer: "part",
    id: "cloud-common",
    spec: CLOUD_PART_COMMON_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-request-boundaries" },
      { target: "cloud-run-store-recover" },
    ],
  },
  {
    layer: "part",
    id: "cloud-linux-server",
    spec: CLOUD_PART_LINUX_SERVER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "linux-kernel-basics" },
      { target: "linux-incidents" },
    ],
  },
  {
    layer: "part",
    id: "cloud-netops-part",
    spec: CLOUD_PART_NETOPS_PART_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "packet-finds-path" },
      { target: "servers-into-operation" },
    ],
  },
  {
    layer: "part",
    id: "cloud-kubernetes-part",
    spec: CLOUD_PART_KUBERNETES_PART_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "k8s-whole-path" },
      { target: "k8s-place-and-size" },
      { target: "k8s-run-and-change" },
    ],
  },
  {
    layer: "part",
    id: "cloud-devops-part",
    spec: CLOUD_PART_DEVOPS_PART_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "devops-change" },
      { target: "devops-watch" },
    ],
  },
  {
    layer: "part",
    id: "cloud-certs-part",
    spec: CLOUD_PART_CERTS_PART_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cert-aws" },
      { target: "cert-azure" },
    ],
  },
  {
    layer: "chapter",
    id: "cloud-request-boundaries",
    spec: CLOUD_CHAPTER_CLOUD_REQUEST_BOUNDARIES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-certification-roadmap-2026", position: { input: "사설 저장소 403 질문", label: "학습 순서", output: "공통 원리부터 10시간" } },
      { target: "cloud-foundations-responsibility-regions", position: { input: "공통 원리 학습 순서", label: "책임 나누기", output: "층별 담당과 2~6대" } },
      { target: "cloud-identity-access-hierarchy", position: { input: "담당이 정해진 자원", label: "권한 판정", output: "허용·거절과 감사 기록" } },
      { target: "cloud-networking-request-path", position: { input: "443으로 오는 요청", label: "경로 추적", output: "첫 실패 관문" } },
    ],
  },
  {
    layer: "chapter",
    id: "cloud-run-store-recover",
    spec: CLOUD_CHAPTER_CLOUD_RUN_STORE_RECOVER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cloud-compute-selection", position: { input: "경로를 지나온 요청", label: "실행 고르기", output: "상태를 밖에 둔 실행 단위" } },
      { target: "cloud-storage-database-selection", position: { input: "상태를 밖에 둔 실행 단위", label: "저장 고르기", output: "거래 DB와 객체 저장소의 기록" } },
      { target: "cloud-reliability-observability-iac", position: { input: "저장해 둔 주문 기록", label: "관측·복구", output: "목표를 지켰는지 확인한 운영 고리" } },
    ],
  },
  {
    layer: "chapter",
    id: "linux-kernel-basics",
    spec: CLOUD_CHAPTER_LINUX_KERNEL_BASICS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "linux-kernel-process-syscall-scheduler", position: { input: "서버에 도착한 요청", label: "CPU 나누기", output: "상태가 매겨진 task와 CPU 몫" } },
      { target: "linux-containers-cgroup-namespace", position: { input: "상태가 매겨진 task와 CPU 몫", label: "격리·한도", output: "cgroup 한도 안의 컨테이너" } },
      { target: "linux-vfs-mount-page-cache-fsync", position: { input: "컨테이너가 부른 write()", label: "파일 쓰기", output: "page cache를 거쳐 장치에 닿는 byte" } },
      { target: "linux-network-interface-route-netfilter-dns", position: { input: "이름으로 거는 바깥 호출", label: "패킷 경로", output: "route와 netfilter를 지난 패킷" } },
      { target: "linux-observability-proc-psi-perf-ebpf", position: { input: "네 자원이 남긴 누적 카운터", label: "관측", output: "사용률과 따로 센 대기 시간" } },
      { target: "linux-sre-metrics-slo-safe-change", position: { input: "증상을 보여 주는 지표", label: "안전한 변경", output: "오류 예산과 단계 배포의 문" } },
    ],
  },
  {
    layer: "chapter",
    id: "linux-incidents",
    spec: CLOUD_CHAPTER_LINUX_INCIDENTS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "linux-server-interview-incident-map", position: { input: "느리다는 신고", label: "첫 60초", output: "좁혀 볼 자원 하나" } },
      { target: "linux-memory-page-cache-oom", position: { input: "메모리를 의심하는 증상", label: "메모리·OOM", output: "한도와 OOM 증거" } },
      { target: "linux-disk-full-inode-deleted-files", position: { input: "No space left 오류", label: "디스크 계정", output: "바닥난 계정 하나" } },
      { target: "linux-process-signals-pid1-fds", position: { input: "배포 때 끊기는 요청", label: "신호·PID 1", output: "신호를 전하고 좀비를 거두는 구조" } },
      { target: "linux-tcp-time-wait-ports-backlog", position: { input: "Cannot assign 오류", label: "포트·대기열", output: "가득 찬 장부 하나" } },
      { target: "linux-systemd-boot-change-incidents", position: { input: "재시작 뒤 끊긴 노드", label: "부팅·재시작", output: "순서·요구와 변경 경로의 점검" } },
    ],
  },
  {
    layer: "chapter",
    id: "packet-finds-path",
    spec: CLOUD_CHAPTER_PACKET_FINDS_PATH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "l2-switching-vlan-stp-lacp", position: { input: "서버가 내보낸 프레임", label: "L2 스위칭", output: "같은 VLAN 안의 목적지 포트" } },
      { target: "ip-addressing-arp-routing-basics", position: { input: "다른 망을 향한 패킷", label: "주소·라우팅", output: "다음 홉의 MAC과 고른 경로" } },
      { target: "firewall-policy-nat-ha", position: { input: "443으로 가는 패킷", label: "방화벽", output: "허용되고 기억된 연결" } },
      { target: "l4-l7-load-balancing", position: { input: "VIP로 온 연결", label: "부하 분산", output: "상태 검사를 통과한 서버 한 대" } },
      { target: "software-l4-balancer-internals", position: { input: "라우터가 나눠 준 패킷", label: "분산기 늘리기", output: "어느 분산기든 같은 서버" } },
    ],
  },
  {
    layer: "chapter",
    id: "servers-into-operation",
    spec: CLOUD_CHAPTER_SERVERS_INTO_OPERATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "server-bringup-raid-lvm", position: { input: "도착한 서버 한 대", label: "서버 올리기", output: "서비스 망에 붙일 서버" } },
      { target: "ops-automation-partial-failure", position: { input: "설정을 맞출 서버 100대", label: "일괄 작업", output: "대상마다 남긴 실행 결과" } },
      { target: "network-device-monitoring-snmp-syslog", position: { input: "돌아가는 장비의 카운터", label: "장비 감시", output: "평소와 달라진 값과 시각" } },
      { target: "network-fault-isolation", position: { input: "안 된다는 신고", label: "고장 좁히기", output: "처음 실패한 칸과 남긴 기록" } },
    ],
  },
  {
    layer: "chapter",
    id: "k8s-whole-path",
    spec: CLOUD_CHAPTER_K8S_WHOLE_PATH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "kubernetes-concept-map", position: { input: "replicas: 3이라는 한 줄", label: "전체 지도", output: "단계별 담당과 성공 증거" } },
      { target: "kubernetes-request-path-and-cka", position: { input: "셋 중 둘만 Ready인 상태", label: "첫 실패 찾기", output: "멈춘 단계와 원인 증거" } },
      { target: "kubernetes-network-packet-path", position: { input: "Ready Pod의 주소", label: "패킷 경로", output: "client까지 오간 연결" } },
    ],
  },
  {
    layer: "chapter",
    id: "k8s-place-and-size",
    spec: CLOUD_CHAPTER_K8S_PLACE_AND_SIZE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "kubernetes-controllers-reconcile-deployment-job", position: { input: "목표 replicas 3", label: "만들고 맞춤", output: "Node 이름이 빈 Pod" } },
      { target: "kubernetes-pod-to-node-scheduler-kubelet-notready", position: { input: "Node 이름이 빈 Pod", label: "Node 고르기", output: "Node에 오른 Pod" } },
      { target: "kubernetes-requests-limits-allocatable-qos", position: { input: "requests와 limits", label: "자원 한도", output: "CPU·메모리 상한과 QoS" } },
    ],
  },
  {
    layer: "chapter",
    id: "k8s-run-and-change",
    spec: CLOUD_CHAPTER_K8S_RUN_AND_CHANGE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "kubernetes-pod-states-crashloop-probes-events", position: { input: "Node에 오른 Pod", label: "멈춘 곳 읽기", output: "멈춘 단계와 원인" } },
      { target: "kubernetes-pvc-pv-storageclass-csi", position: { input: "PVC 저장 요구", label: "볼륨 붙이기", output: "Node에 마운트된 디스크" } },
      { target: "kubernetes-rollout-termination-pdb-drain-hpa", position: { input: "바꿀 Pod template", label: "교체와 축출", output: "Ready를 지킨 교체" } },
      { target: "kubernetes-sre-slo-burn-rate-upgrades", position: { input: "요청의 성공과 실패", label: "SLO와 경보", output: "배포 허용 여부와 호출" } },
    ],
  },
  {
    layer: "chapter",
    id: "devops-change",
    spec: CLOUD_CHAPTER_DEVOPS_CHANGE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "devops-cicd-pipeline-operations", position: { input: "커밋 하나", label: "파이프라인", output: "배포할 수 있는 꾸러미" } },
      { target: "deploy-change-management", position: { input: "배포할 수 있는 꾸러미", label: "단계 배포", output: "넓힌 버전 또는 되돌림" } },
      { target: "iac-cloud-cost", position: { input: "운영 중인 인프라", label: "장부와 비용", output: "상태 장부와 청구 내역" } },
    ],
  },
  {
    layer: "chapter",
    id: "devops-watch",
    spec: CLOUD_CHAPTER_DEVOPS_WATCH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "observability-oncall", position: { input: "사용자에게 나간 변경", label: "감시와 호출", output: "복구를 맡은 사람과 조치" } },
      { target: "expiry-certs-secrets-backup", position: { input: "날짜가 박힌 부품", label: "만료 대비", output: "서빙 값을 재는 경고" } },
      { target: "aiops-incident-automation", position: { input: "장애 알림 한 건", label: "AI에게 맡기기", output: "사람이 확인해 닫은 기록" } },
      { target: "ai-security-operations", position: { input: "보안 알림", label: "보안 판정", output: "즉시·보류·자동 확인" } },
    ],
  },
  {
    layer: "chapter",
    id: "cert-aws",
    spec: CLOUD_CHAPTER_CERT_AWS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "aws-clf-c02-fast-study", position: { input: "서비스 이름 암기", label: "CLF 범위", output: "역할·시점 선택 규칙" } },
      { target: "aws-saa-c03-fast-study", position: { input: "책임과 서비스 역할", label: "SAA 설계", output: "제약을 채운 구조" } },
      { target: "aws-developer-cloudops-paths", position: { input: "설계와 배포 경험", label: "두 시험 선택", output: "첫 시험과 공통 실습" } },
    ],
  },
  {
    layer: "chapter",
    id: "cert-azure",
    spec: CLOUD_CHAPTER_CERT_AZURE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "azure-az900-fast-study", position: { input: "두 팀의 자원 20개", label: "AZ-900 범위", output: "관리 범위와 도구 선택" } },
      { target: "azure-az104-fast-study", position: { input: "관리 범위와 자원", label: "AZ-104 운영", output: "첫 실패 관문과 수정" } },
      { target: "azure-ai200-fast-study", position: { input: "배포하고 연결한 자원", label: "AI 백엔드", output: "실패 관문과 복구 기록" } },
      { target: "azure-architect-devops-paths", position: { input: "운영과 개발 경험", label: "설계·전달 선택", output: "AZ-305·400 시험 경로" } },
    ],
  },
];

export const CLOUD_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(entries.map((entry) => [flowKey(entry.layer, entry.id), entry]));
