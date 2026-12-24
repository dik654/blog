import type { MapCard } from "./types.ts";

/**
 * 칸: GPU 간 통신. 한 서버 안에서 모델을 여러 GPU에 나눌 때 생기는 이동입니다.
 * 근거: /cs/gpu/gpu-interconnects, /cs/gpu/consumer-gpu-moe-communication-gap, /cs/gpu/gpu-collective-network,
 *       /cs/ai/tensor-and-pipeline-parallel-inference, /cs/ai/expert-parallelism-moe-systems.
 */
export const GPU_LINK_CARDS: readonly MapCard[] = [
  {
    id: "topo-check",
    layer: "gpu-link",
    kind: "실무",
    concept: "GPU 연결 거리표",
    question: "nvidia-smi topo -m 에서 무엇을 보나?",
    aliases: ["topo -m 출력의 PIX, SYS는 무슨 뜻이야?", "GPU 쌍 하나만 느리면 무엇부터 봐?", "GPU와 NIC가 가까운지 어떻게 확인해?"],
    prereq: ["gpu-p2p-cpu"],
    deeper: [
      { label: "GPU Interconnects · PCIe peer 경로", href: "/cs/gpu/gpu-interconnects#pcie-topology-peer-path" },
      { label: "GPU Collective Network", href: "/cs/gpu/gpu-collective-network" },
    ],
    tiers: {
      basic: {
        text: "GPU와 NIC 쌍마다 데이터가 지나는 경로의 거리를 봅니다. NV#는 NVLink, PIX는 PCIe 스위치 하나, PXB는 스위치 여러 개, PHB는 PCIe host bridge, SYS는 NUMA 노드 사이 CPU 연결까지 지나는 경로입니다. 이 표는 거리표이지 대역폭 측정값이 아닙니다.",
        figure: {
          kind: "flow",
          caption: "가까운 순서 (아래로 갈수록 먼 길)",
          steps: [
            { label: "NV#", note: "NVLink로 직접", tone: "accent" },
            { label: "PIX · PXB", note: "PCIe 스위치 하나 · 여러 개" },
            { label: "PHB", note: "PCIe host bridge까지" },
            { label: "SYS", note: "CPU 소켓 사이까지", tone: "warn" },
          ],
        },
      },
      deep: {
        text: "표를 본 다음 두 단계를 더 합니다. nvidia-smi topo -p2p p와 -p2p n으로 PCIe·NVLink peer 접근이 실제로 허용되는지 나눠 확인하고, 같은 쌍의 복사 대역폭과 지연을 메시지 크기별로 잽니다. 일곱 쌍이 20µs여도 한 쌍이 100µs면 함께 끝나야 하는 단계는 그 쌍을 기다립니다.",
      },
    },
  },
  {
    id: "single-gpu-fit",
    layer: "gpu-link",
    kind: "실무",
    concept: "한 장에 들어갈 때",
    question: "모델과 KV 캐시가 GPU 한 장에 들어가면 GPU 간 통신 장비가 필요한가?",
    aliases: ["한 장에 들어가는 모델도 NVLink가 필요해?", "복제본을 여러 장 띄우면 GPU끼리 통신해?", "data parallel 추론은 통신이 있어?", "한 장에 들어가는 모델인데 GPU를 두 장으로 늘리면 처리량이 두 배가 되나?", "복제본 두 개 구성이 요청이 적을 때는 한 장과 거의 같고 몰릴 때만 차이가 나는 이유는?"],
    prereq: ["gpu-memory-contents"],
    deeper: [
      { label: "Tensor·pipeline·data·context parallel", href: "/cs/ai/tensor-and-pipeline-parallel-inference" },
      { label: "Parallelism 전략과 배치", href: "/cs/ai/parallelism-strategy-and-placement" },
    ],
    tiers: {
      basic: {
        text: "모델을 나눌 필요가 없으니 계산 중 GPU 사이 통신은 필요 없습니다. 처리량을 늘리려고 같은 모델을 장마다 하나씩 띄우는 방식(data parallel)은 계산 중 통신이 없고, 앞단 라우터가 요청을 복제본에 나눕니다. GPU 사이 고속 연결은 모델을 여러 장에 나눌 때 필요해집니다.",
        figure: {
          kind: "compare",
          caption: "GPU 두 장을 쓰는 두 방식",
          columns: [
            { title: "복제본 두 개", tone: "accent", items: ["장마다 모델 전체", "계산 중 통신 없음", "라우터가 요청 분배"] },
            { title: "모델 하나를 나눔", tone: "warn", items: ["장마다 모델 일부", "층·전문가마다 통신", "빠른 연결 필요"] },
          ],
        },
      },
      deep: {
        text: "복제본 두 개는 동시에 받는 요청 수를 늘릴 뿐 요청 하나의 속도는 한 장과 같습니다. 그래서 요청이 적을 때는 한 장과 거의 같고, 한 장이 포화될 만큼 몰릴 때만 처리량이 두 배에 가까워집니다. 한 사람의 속도를 올리려면 모델을 나눠 올리지만 층마다 통신이 생겨 이득이 장수에 비례하지 않습니다.",
      },
    },
  },
  {
    id: "gpu-p2p-cpu",
    layer: "gpu-link",
    kind: "원리",
    concept: "GPU 사이 데이터 경로",
    question: "같은 서버의 GPU끼리 데이터를 옮길 때 CPU를 거칠까?",
    aliases: ["같은 서버 GPU끼리 데이터가 CPU를 거칠까?", "GPU 간 통신에 CPU가 필요해?", "P2P가 안 되면 어떻게 돼?", "NVLink가 없으면 GPU 여러 장을 묶어 쓸 수 없을까?", "NVLink와 PCIe 차이는?", "모델이 한 장에 안 들어가 쪼개 올릴 수밖에 없다면 장비에서 먼저 확인할 것은?"],
    prereq: ["gpu-memory-contents"],
    deeper: [
      { label: "GPU Interconnects · PCIe peer 경로", href: "/cs/gpu/gpu-interconnects#pcie-topology-peer-path" },
      { label: "GPU Interconnects · NVLink", href: "/cs/gpu/gpu-interconnects#nvlink-device-fabric-boundary" },
      { label: "소비자 GPU 용량·통신 병목 가르기", href: "/cs/gpu/consumer-gpu-moe-communication-gap" },
      { label: "NVLink 없는 Blackwell 8장으로 MoE 노드 짜기", href: "/cs/gpu/pcie-blackwell-moe-node-build" },
    ],
    owners: ["pcie-topology-peer-path", "nvlink-device-fabric-boundary"],
    tiers: {
      basic: {
        text: "경로에 따라 다릅니다. NVLink나 PCIe P2P가 되는 GPU 쌍은 데이터가 GPU에서 GPU로 바로 가고, CPU는 작업을 시작하고 조정만 합니다. CUDA P2P를 지원하지 않는 카드(예: RTX 4090)는 host 메모리를 거쳐 옮길 수 있습니다.",
        figure: {
          kind: "compare",
          caption: "GPU 0 → GPU 1",
          columns: [
            { title: "P2P 가능", tone: "accent", items: ["GPU 0 → GPU 1 직접", "NVLink 또는 PCIe 스위치"] },
            { title: "P2P 불가", tone: "warn", items: ["GPU 0 → host 메모리", "host 메모리 → GPU 1"] },
          ],
        },
      },
      deep: {
        text: "NVLink가 없어도 여러 장을 묶을 수는 있지만 GPU 사이 길이 PCIe뿐이라 좁습니다. PCIe Gen4 x16 슬롯의 한 방향 raw rate는 16×16×128/130÷8, 약 31.5GB/s이고, P2P를 지원하지 않는 카드는 host를 거칠 수 있습니다. 층마다 합치는 병렬 방식처럼 통신이 잦을수록 손해가 커서, 어떻게 나눌지를 통신량부터 다시 계산합니다.",
      },
    },
  },
  {
    id: "tensor-parallel",
    layer: "gpu-link",
    kind: "원리",
    concept: "tensor parallel",
    question: "tensor parallel은 모델의 무엇을 나눌까?",
    aliases: ["TP와 PP의 차이는?", "왜 TP는 한 노드 안에 둘까?", "all-reduce는 언제 일어나?", "모델을 나눠 올리면 사용자 한 명의 속도도 빨라지나?"],
    prereq: ["gpu-p2p-cpu", "attention-ffn"],
    deeper: [
      { label: "Tensor·pipeline·data·context parallel", href: "/cs/ai/tensor-and-pipeline-parallel-inference" },
      { label: "Parallelism 전략과 배치", href: "/cs/ai/parallelism-strategy-and-placement" },
    ],
    tiers: {
      basic: {
        text: "층 하나의 가중치 행렬을 GPU 여러 장에 조각내 나눠 계산하고, 층마다 all-reduce로 부분 결과를 더합니다. 통신이 층마다 생기므로 빠른 연결 안에 둡니다. pipeline parallel은 층 묶음을 GPU마다 나눠 경계에서만 넘깁니다.",
        figure: {
          kind: "compare",
          caption: "자르는 축이 다르면 통신도 다름",
          columns: [
            { title: "tensor parallel", tone: "accent", items: ["한 층의 행렬을 조각냄", "층마다 all-reduce"] },
            { title: "pipeline parallel", tone: "base", items: ["층 묶음을 나눔", "경계에서 벡터만 전달"] },
          ],
        },
      },
      deep: {
        text: "본문 계산 예(70B·80층)에서 TP 16이 8-GPU 노드를 넘으면 all-reduce 한 hop이 NVLink 대신 노드 사이 네트워크를 지나 지연이 15µs로 오르고, 통신이 2.4ms가 되어 TPOT은 TP 8보다 20%밖에 줄지 않습니다. GPU를 두 배로 써도 통신이 이득을 먹습니다.",
      },
    },
  },
  {
    id: "nccl-role",
    layer: "gpu-link",
    kind: "원리",
    concept: "NCCL",
    question: "NCCL은 계산을 할까, 이동을 조정할까?",
    aliases: ["NCCL은 계산할까, 이동을 조정할까?", "NCCL은 무엇을 해?", "all-reduce는 누가 실행해?"],
    prereq: ["tensor-parallel"],
    deeper: [
      { label: "GPU Collective Network: Rank·Fabric·NCCL", href: "/cs/gpu/gpu-collective-network" },
      { label: "All-reduce·reduce-scatter·all-gather", href: "/cs/ai/tensor-and-pipeline-parallel-inference#collectives" },
    ],
    owners: ["allreduce-reducescatter-allgather"],
    tiers: {
      basic: {
        text: "모델 계산은 하지 않습니다. GPU topology에 맞춰 all-reduce 같은 공동 통신(collective)을 실행하는 라이브러리입니다. 조각을 이웃과 주고받고, all-reduce라면 부분 결과를 더해 모두에게 돌려줍니다. 프로세스 실행이나 네트워크 설정은 대신하지 않습니다.",
      },
      deep: {
        text: "공동 통신은 큰 파일 전송과 다릅니다. 모든 참여자(rank)가 같은 연산·개수·자료형·순서로 들어와야 끝나고, 16개 중 하나가 2초 늦으면 전체도 최소 2초 늦습니다. 한 rank만 buffer 크기가 달라도 나머지가 기다리다 timeout이 날 수 있습니다.",
        figure: {
          kind: "flow",
          caption: "all-reduce 한 번",
          steps: [
            { label: "rank마다 부분 결과", note: "같은 계약으로 입장" },
            { label: "이웃과 교환하며 합산", note: "경로는 topology가 정함", tone: "accent" },
            { label: "모두가 같은 합계", note: "가장 느린 rank가 완료 시점" },
          ],
          links: ["조각 이동", "결과 배포"],
        },
      },
    },
  },
  {
    id: "expert-parallel",
    layer: "gpu-link",
    kind: "원리",
    concept: "expert parallel",
    question: "expert parallel은 왜 통신이 많을까?",
    aliases: ["MoE를 GPU 여러 장에 나누면?", "all-to-all은 무엇이야?", "전문가가 다른 GPU에 있으면?"],
    prereq: ["moe-router", "gpu-p2p-cpu"],
    deeper: [
      { label: "Expert parallelism과 all-to-all", href: "/cs/ai/expert-parallelism-moe-systems" },
      { label: "Mixture-of-Experts · 시스템 비용", href: "/cs/ai/mixture-of-experts#system-cost" },
    ],
    owners: ["expert-parallel-dispatch-cost"],
    tiers: {
      basic: {
        text: "전문가를 GPU마다 나눠 두면, 토큰이 고른 전문가가 다른 GPU에 있을 때 토큰 벡터를 보내고 결과를 받아 와야 합니다. 목적지마다 다른 데이터를 보내는 이 교환을 all-to-all이라 부르고, MoE 층마다 생깁니다.",
      },
    },
  },
];
