import type { MapCard } from "./types.ts";

/**
 * 칸: 서버 간 통신. 데이터가 서버 밖으로 나가 NIC·케이블·스위치를 지나는 자리입니다.
 * 근거: /cs/gpu/hw-network, /cs/gpu/rdma-roce, /cs/gpu/pcie-blackwell-moe-node-build,
 *       NVIDIA GPUDirect RDMA 문서, DCQCN 논문(SIGCOMM 2015).
 */
export const NETWORK_CARDS: readonly MapCard[] = [
  {
    id: "rdma-check",
    layer: "network",
    kind: "실무",
    concept: "노드 사이 전송 점검",
    question: "포트는 ACTIVE인데 두 노드 사이 전송이 안 되거나 느리면 무엇부터 볼까?",
    aliases: ["링크는 400G로 떴는데 NCCL이 느려", "NCCL이 socket으로 떨어지는 이유는?", "ib_write_bw는 왜 먼저 돌려?"],
    prereq: ["rdma"],
    deeper: [
      { label: "RDMA · RoCE GID와 경로 선택", href: "/cs/gpu/rdma-roce#roce-gid-routing" },
      { label: "GPU Collective Network", href: "/cs/gpu/gpu-collective-network" },
    ],
    owners: ["roce-v2-gid-routing"],
    tiers: {
      basic: {
        text: "포트 상태가 아니라 실제 전송을 봅니다. 링크가 400Gb/s로 올라와도 두 끝이 고른 주소 종류(GID)나 경로 설정이 다르면 연결이 만들어지지 않고, 상위 라이브러리는 느린 socket 경로로 물러날 수 있습니다. 그래서 두 노드 사이 ib_write_bw가 같은 장치·포트·주소로 통과한 뒤에만 NCCL로 올라갑니다.",
        figure: {
          kind: "flow",
          caption: "아래 단계가 통과해야 위를 봅니다",
          steps: [
            { label: "포트 ACTIVE", note: "링크가 올라왔다는 뜻뿐", tone: "muted" },
            { label: "두 노드 ib_write_bw", note: "같은 장치·포트·주소로 실제 전송", tone: "accent" },
            { label: "NCCL 공동 통신", note: "실제로 고른 경로와 rank별 시간" },
          ],
          links: ["주소·경로 확인", "통과한 뒤"],
        },
      },
    },
  },
  {
    id: "nic",
    layer: "network",
    kind: "원리",
    concept: "NIC",
    question: "NIC는 랜선을 꽂는 그 카드일까?",
    aliases: ["NIC는 랜선 꽂는 거야?", "NIC는 무엇이야?", "서버 네트워크 카드는 어디에 붙어?"],
    prereq: [],
    deeper: [
      { label: "서버 네트워크 기초", href: "/cs/gpu/hw-network" },
      { label: "RDMA · RoCE", href: "/cs/gpu/rdma-roce" },
    ],
    tiers: {
      basic: {
        text: "맞습니다. NIC는 서버를 네트워크에 잇는 카드이고, 사무실 PC의 랜선(RJ45) 포트도 NIC입니다. 다만 GPU 서버의 고속 NIC는 보통 구리 직결 케이블(DAC)·능동 광케이블(AOC)·광 모듈과 광섬유를 꽂고, 서버 안에서는 PCIe로 붙습니다.",
      },
      zoom: {
        text: "GPU 서버에서 NIC 하나를 따라가면 PCIe 슬롯에서 시작해 케이블을 지나 스위치에 닿습니다. RDMA를 지원하는 NIC는 CPU가 미리 등록한 메모리 범위를 직접 읽고 씁니다.",
        figure: {
          kind: "nest",
          caption: "서버 밖으로 나가는 길",
          path: ["서버 간 통신", "NIC 주변"],
          title: "GPU 서버 한 대",
          parts: [
            { label: "GPU 메모리", note: "보낼 데이터가 있는 곳", tone: "store" },
            { label: "PCIe", note: "GPU와 NIC를 잇는 서버 안 통로" },
            { label: "NIC", note: "패킷을 만들고 받음", tone: "accent" },
            { label: "DAC·AOC·광 모듈", note: "스위치까지의 케이블", tone: "muted" },
          ],
        },
      },
    },
  },
  {
    id: "rdma",
    layer: "network",
    kind: "원리",
    concept: "RDMA",
    question: "RDMA는 무엇을 건너뛸까?",
    aliases: ["RDMA는 CPU를 안 쓰는 거야?", "memory registration은 왜 필요해?", "RoCE는 무엇이야?"],
    prereq: ["nic"],
    deeper: [
      { label: "RDMA · RoCE · control과 data path", href: "/cs/gpu/rdma-roce#rdma-control-data-path" },
      { label: "RDMA · memory registration", href: "/cs/gpu/rdma-roce#rdma-memory-registration" },
    ],
    owners: ["rdma-control-data-path", "rdma-memory-registration-capability"],
    tiers: {
      basic: {
        text: "반복되는 데이터 이동에서 CPU 복사를 건너뜁니다. CPU는 메모리 범위 등록·권한 키·작업 큐를 준비하고 완료를 처리하며, NIC가 그 계약 안에서 데이터를 직접 DMA합니다. CPU가 사라지는 것이 아니라 제어와 데이터 이동이 나뉩니다.",
        figure: {
          kind: "compare",
          caption: "누가 무엇을 맡나",
          columns: [
            { title: "CPU (제어)", tone: "base", items: ["메모리 범위·키 등록", "큐 준비, 완료 처리", "오류 복구"] },
            { title: "NIC (데이터)", tone: "accent", items: ["등록된 범위만 DMA", "payload 반복 이동"] },
          ],
        },
      },
    },
  },
  {
    id: "gpudirect-consumer",
    layer: "network",
    kind: "원리",
    concept: "GPUDirect RDMA 지원",
    question: "소비자용 GPU도 GPU 메모리를 NIC가 직접 읽는 RDMA가 될까?",
    aliases: ["소비자용 GPU도 GPU 직접 RDMA가 돼?", "GPUDirect RDMA 조건은?", "아무 GPU나 GPUDirect가 돼?"],
    prereq: ["rdma"],
    deeper: [
      { label: "RDMA · GPUDirect topology", href: "/cs/gpu/rdma-roce#gpudirect-topology" },
      { label: "NVLink 없는 Blackwell 8장 노드 · 네트워크", href: "/cs/gpu/pcie-blackwell-moe-node-build#network" },
    ],
    owners: ["gpudirect-rdma-topology"],
    tiers: {
      basic: {
        text: "되리라 가정하면 안 됩니다. NVIDIA GPUDirect RDMA 문서는 지원 대상을 'Tesla and Quadro' GPU로 적습니다. 이름이 없는 카드는 ib_write_bw --use_cuda로 GPU 메모리를 직접 등록해 보내 보고, 대역폭이 host 메모리로 보낸 값과 비슷한지부터 확인합니다.",
        source: { label: "NVIDIA GPUDirect RDMA 문서", href: "https://docs.nvidia.com/cuda/gpudirect-rdma/index.html" },
      },
      deep: {
        text: "지원돼도 GPU와 NIC가 같은 PCIe root complex 아래 있어야 하고, 스위치만 거치는 길이 가장 좋으며 CPU 사이를 건너는 길은 매우 느리거나 불안정할 수 있습니다. NCCL은 2.4.2부터 NVLink가 없는 플랫폼에서 보내는 데이터를 기본으로 CPU 메모리를 거쳐 NIC에 넘기므로 설정까지 확인합니다.",
      },
    },
  },
  {
    id: "pfc-dcqcn",
    layer: "network",
    kind: "원리",
    concept: "PFC와 DCQCN",
    question: "PFC와 DCQCN 중 보내는 속도를 낮추는 것은?",
    aliases: ["PFC와 DCQCN 중 속도를 낮추는 건?", "PFC와 DCQCN의 차이는?", "RoCE 혼잡 제어는 어떻게 동작해?"],
    prereq: ["rdma"],
    deeper: [{ label: "RDMA · RoCE (손실·혼잡 정책 맞추기)", href: "/cs/gpu/rdma-roce" }],
    tiers: {
      basic: {
        text: "DCQCN입니다. PFC는 받는 쪽 큐가 기준을 넘으면 바로 앞 링크에 우선순위별 PAUSE를 보내 잠시 멈추게 하는 구간별 장치라 속도를 고르지 않고 멈춤과 재개만 합니다. DCQCN은 혼잡 표시를 받은 송신 NIC가 전송률을 낮추는 종단 간 혼잡 제어입니다.",
        source: { label: "Zhu et al., Congestion Control for Large-Scale RDMA Deployments (SIGCOMM 2015)", href: "https://conferences.sigcomm.org/sigcomm/2015/pdf/papers/p523.pdf" },
        figure: {
          kind: "flow",
          caption: "DCQCN의 되먹임 고리",
          steps: [
            { label: "스위치", note: "큐가 차면 패킷에 ECN 표시" },
            { label: "받는 NIC", note: "표시를 보면 CNP 회신", tone: "muted" },
            { label: "보내는 NIC", note: "전송률을 낮춤", tone: "accent" },
          ],
          links: ["ECN 표시 패킷", "CNP"],
        },
      },
      deep: {
        text: "PAUSE는 우선순위 단위로 걸려서, 같은 링크를 쓰는 다른 흐름도 함께 멈추고 앞 스위치로 연쇄해 퍼질 수 있습니다(head-of-line blocking, 불공정). DCQCN은 이 문제를 줄이려고 제안됐고, 그래서 두 장치는 대개 같이 맞춰 씁니다. 실제 임계값과 동작은 NIC·스위치의 모드마다 다릅니다.",
        source: { label: "Zhu et al., SIGCOMM 2015 (1~3절)", href: "https://conferences.sigcomm.org/sigcomm/2015/pdf/papers/p523.pdf" },
      },
    },
  },
];
