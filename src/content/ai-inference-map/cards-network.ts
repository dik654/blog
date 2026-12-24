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
    part: "basics",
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
    part: "basics",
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
    part: "basics",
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
    part: "basics",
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
    id: "pfc-storm-watchdog",
    layer: "network",
    part: "congestion",
    kind: "실무",
    concept: "PFC storm과 watchdog",
    question: "NIC 한 장이 고장 났는데 왜 랙 전체가 멈췄을까?",
    aliases: ["PAUSE 프레임이 계속 와서 포트가 멈춰", "PFC storm은 어떻게 막아?", "PFC watchdog은 무엇을 해?", "RoCE 망이 통째로 굳는 이유는?"],
    prereq: ["pfc-dcqcn"],
    deeper: [{ label: "RoCE 혼잡 제어 · PFC 사고", href: "/cs/gpu/roce-congestion-host-vs-switch#pfc-incidents" }],
    owners: ["roce-pfc-incident-watchdog"],
    tiers: {
      basic: {
        text: "고장 난 NIC가 PAUSE를 계속 내보내면 앞 스위치의 큐가 서고, 그 스위치가 다시 PAUSE를 뒤로 보내 멈춤이 홉마다 번집니다. 그래서 포트별 PAUSE 수신 수와 지속 시간을 보고, 스위치와 NIC의 watchdog으로 멈춘 포트의 무손실 동작을 끊습니다.",
        figure: {
          kind: "flow",
          caption: "멈춤이 거슬러 올라가는 길",
          steps: [
            { label: "고장 난 NIC", note: "PAUSE를 계속 보냄", tone: "warn" },
            { label: "ToR 스위치", note: "큐가 서고 위로 PAUSE 전달", tone: "muted" },
            { label: "스파인·다른 랙", note: "관계없는 흐름까지 굳음" },
          ],
          links: ["PAUSE", "PAUSE 연쇄"],
        },
      },
      easy: {
        text: "한 사람이 계속 '잠깐!'을 외치면 줄 전체가 그 자리에서 못 움직이는 것과 같습니다. watchdog은 외침이 너무 길면 그 사람만 줄에서 빼는 안전 장치입니다.",
      },
      deep: {
        text: "Clos 망은 위아래 경로만 써서 순환이 없다고 믿었지만 PFC deadlock도 실제로 났습니다. 죽은 서버의 MAC 항목은 만료되고 ARP 항목은 남아, 목적지를 모르는 무손실 패킷이 뿌려지며 버퍼 의존 고리가 생겼습니다. 감지해서 끊는 watchdog과 고리를 애초에 막는 경로 제한은 다른 층의 대책입니다.",
      },
    },
  },
  {
    id: "pfc-dcqcn",
    layer: "network",
    part: "congestion",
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
        text: "PAUSE는 우선순위 단위로 걸려서, 같은 링크를 쓰는 다른 흐름도 함께 멈추고 앞 스위치로 연쇄해 퍼질 수 있습니다(head-of-line blocking, 불공정). DCQCN은 이 문제를 줄이려고 제안됐고, 그래서 두 장치는 대개 같이 맞춰 씁니다. ECN 표시 임계값은 PFC 임계값보다 먼저 걸리게 둡니다. 실제 임계값과 동작은 NIC·스위치의 모드마다 다릅니다.",
        source: { label: "Zhu et al., SIGCOMM 2015 (1~3절)", href: "https://conferences.sigcomm.org/sigcomm/2015/pdf/papers/p523.pdf" },
      },
    },
  },
  {
    id: "roce-without-pfc",
    layer: "network",
    part: "congestion",
    kind: "원리",
    concept: "PFC 없는 RoCE",
    question: "PFC 없이도 RDMA가 될까?",
    aliases: ["lossy RoCE는 가능해?", "RDMA가 패킷 손실을 견딜 수 있어?", "PFC를 꺼도 되는 전송은?", "go-back-N 때문에 PFC가 필요하다는 게 무슨 뜻이야?"],
    prereq: ["pfc-dcqcn"],
    deeper: [
      { label: "혼잡 신호 · 손실을 견디는 전송", href: "/cs/gpu/rdma-congestion-signals#lossy-recovery" },
      { label: "RoCE 혼잡 제어 · 누가 제어하나", href: "/cs/gpu/roce-congestion-host-vs-switch#who-controls" },
    ],
    owners: ["selective-retransmit-bdp-cap"],
    tiers: {
      basic: {
        text: "전송이 손실을 견디게 바꾸면 됩니다. 기존 RoCE NIC는 하나가 빠지면 그 뒤를 전부 다시 보내(go-back-N) PFC 없이는 느려집니다. 선택 재전송(SACK)과 미확인 바이트 상한을 NIC에 넣으면 빠진 패킷만 다시 보내므로 PFC를 꺼도 됩니다.",
        figure: {
          kind: "compare",
          caption: "패킷 하나가 빠지면",
          columns: [
            { title: "기존 RoCE NIC", tone: "warn", items: ["빠진 뒤 패킷을 전부 재전송", "그래서 손실을 막으려 PFC가 필요"] },
            { title: "손실 허용 전송", tone: "accent", items: ["빠진 패킷만 선택 재전송", "미확인 바이트에 상한", "PFC 없이 동작"] },
          ],
        },
      },
      deep: {
        text: "기존 NIC에서 PFC만 끄면 오히려 크게 나빠지고, 선택 재전송과 흐름 제어를 둘 다 넣어야 PFC 있는 RoCE를 앞선다는 것이 시뮬레이션 결과입니다. 순서 보장을 버려 패킷을 여러 경로로 흩뿌리는 전송도 같은 방향이지만, 받는 NIC가 뒤섞인 순서를 받아야 성립합니다.",
      },
    },
  },
  {
    id: "congestion-host-vs-switch",
    layer: "network",
    part: "congestion",
    kind: "원리",
    concept: "혼잡 제어 주체",
    question: "혼잡은 스위치가 풀까, 서버가 풀까?",
    aliases: ["스위치 쪽 RoCE와 서버 쪽 RoCE는 뭐가 달라?", "혼잡 신호는 어디서 만들어?", "InfiniBand 크레딧과 PFC는 뭐가 달라?", "RoCE 스위치를 고를 때 무엇을 봐?"],
    prereq: ["pfc-dcqcn"],
    deeper: [
      { label: "RoCE 혼잡 제어 · 누가 제어하나", href: "/cs/gpu/roce-congestion-host-vs-switch#who-controls" },
      { label: "혼잡 신호의 종류", href: "/cs/gpu/rdma-congestion-signals#signal-kinds" },
    ],
    owners: ["roce-congestion-control-location"],
    tiers: {
      basic: {
        text: "접근이 둘로 갈립니다. 스위치 쪽은 PFC와 ECN으로 무손실을 만들고 명령 한 줄로 켜는 쉬움을 내세웁니다. 서버 쪽은 NIC 전송을 바꿔 RTT 같은 신호로 속도를 줄이고 손실을 견디므로 스위치를 가리지 않습니다. 각 공급자가 어느 층을 주장하는지 먼저 구분합니다.",
        figure: {
          kind: "compare",
          caption: "신호를 누가 만들고 누가 줄이나",
          columns: [
            { title: "스위치 쪽 접근", tone: "base", items: ["스위치가 ECN 표시·PAUSE", "NIC는 DCQCN으로 반응", "스위치 설정이 성패를 가름"] },
            { title: "서버 쪽 접근", tone: "accent", items: ["NIC가 RTT 등을 직접 측정", "송신 NIC가 속도·재전송을 정함", "스위치는 그대로 둠"] },
          ],
        },
      },
      deep: {
        text: "혼잡 신호를 기준으로도 나눕니다. ECN은 1비트 표시, TIMELY류는 왕복 시간, HPCC류는 스위치가 패킷에 적는 큐 길이입니다. 신호가 거칠수록 보내는 쪽이 적정 속도를 더듬느라 큐가 쌓입니다. InfiniBand는 수신 버퍼 크레딧이 있을 때만 보내 손실이 구조적으로 없습니다.",
      },
    },
  },
  {
    id: "slow-receiver-inside-host",
    layer: "network",
    part: "congestion",
    kind: "실무",
    concept: "서버 안에서 시작되는 PFC",
    question: "망은 멀쩡한데 왜 서버가 '멈춰'를 보낼까?",
    aliases: ["PFC 카운터가 오르는데 스위치는 정상이야", "같은 서버 안 RDMA 루프백이 왜 문제야?", "RDMA와 TCP를 한 NIC에 섞으면?", "PCIe 구성이 PFC를 만들어?"],
    prereq: ["pfc-storm-watchdog"],
    deeper: [{ label: "AI 망의 ECMP 쏠림과 배선·배치 · 서버 안의 멈춤", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#host-side-pfc-causes" }],
    owners: ["pcie-originated-pfc-slow-receiver"],
    tiers: {
      basic: {
        text: "PFC가 오르면 스위치 그림을 보기 전에 어느 호스트가 신호를 보내는지부터 찾습니다. 받는 서버가 느려지는 원인이 서버 안 PCIe 고장, 같은 서버 안 RDMA 루프백, 같은 NIC의 TCP 혼합일 수 있기 때문입니다. 스위치를 빼고 직결해 보면 호스트 문제인지 가려집니다.",
        figure: {
          kind: "flow",
          caption: "멈춤 신호가 서버 안에서 시작되는 길",
          steps: [
            { label: "서버 안 PCIe가 느려짐", note: "고장·루프백·TCP 혼합", tone: "warn" },
            { label: "NIC 수신 버퍼가 참", note: "ECN을 못 찍고 PFC로만 조절" },
            { label: "ToR가 멈춤을 받음", note: "이웃 흐름까지 번짐", tone: "muted" },
          ],
          links: ["수신이 밀림", "PAUSE"],
        },
      },
      deep: {
        text: "공개 사례가 모입니다. Azure는 루프백 RDMA와 바깥 트래픽이 NIC의 PCIe 레인에서 겹쳐 워치독이 안 발동했고, Tencent는 PCIe 고장으로 학습 효율이 절반이 되어 원인을 가리는 데 몇 시간이 걸렸습니다. Alibaba는 TCP 비중이 50% 근처일 때 정지가 가장 길었다고 적습니다(각자 자체 측정).",
      },
    },
  },
  {
    id: "rail-optimized-wiring",
    layer: "network",
    part: "path",
    kind: "실무",
    concept: "레일 배선",
    question: "GPU 8개짜리 서버를 스위치 여러 대에 어떻게 꽂을까?",
    aliases: ["같은 번호의 NIC를 같은 리프에 꽂는 이유는?", "rail-optimized 배선이 뭐야?", "올라가는 링크를 줄이려면 배선을 어떻게 해?", "NIC 두 포트를 다른 스위치에 꽂으면 되나?"],
    prereq: ["spine-leaf"],
    deeper: [{ label: "AI 망의 ECMP 쏠림과 배선·배치 · 올라갈 일부터 줄이기", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#wiring-and-placement" }],
    owners: ["rail-optimized-same-number-leaf-wiring"],
    tiers: {
      basic: {
        text: "모든 서버의 N번째 NIC를 N번째 리프에 꽂으면 번호가 같은 GPU끼리의 통신은 리프 하나 안에서 끝납니다. 앞 글의 두 서버 사례에서 올라가는 흐름이 8개에서 0개가 되고, 바뀐 것은 케이블뿐입니다. 레일을 넘는 통신만 올라가므로 서버 안 NVLink로 번호를 먼저 맞추는 최적화가 함께 필요합니다.",
        figure: {
          kind: "compare",
          caption: "같은 흐름 8개, 배선만 다름",
          columns: [
            { title: "NIC를 한 리프에 몰아 꽂음", tone: "warn", items: ["흐름 8개가 모두 올라감", "해시가 링크 4개에 던짐"] },
            { title: "번호별로 리프를 나눔", tone: "accent", items: ["번호가 같은 쌍은 리프 안", "올라가는 흐름 0개"] },
          ],
        },
      },
      deep: {
        text: "Alibaba는 이 배선으로 GPU 1,024개를 올라가는 링크 없이 스위치 한 홉에 묶었고 작업의 96.3%가 1,000 GPU 미만이라고 적습니다. NIC 두 포트를 서로 다른 리프에 꽂는 이중화는 두 리프를 직결 링크로 맞추는 스택형이면 그 링크가 공통 장애점이 되어 랙 전체가 끊긴 사례가 있습니다.",
      },
    },
  },
  {
    id: "placement-before-transport",
    layer: "network",
    part: "path",
    kind: "실무",
    concept: "전송보다 먼저 배치",
    question: "전송 방식을 바꾸기 전에 먼저 할 일은?",
    aliases: ["작업을 같은 리프 아래에 모아야 하는 이유는?", "GPU를 흩어 배정하면 얼마나 느려져?", "스케줄러가 망 위치를 알아야 해?", "전송을 새로 만들기 전에 무엇을 봐?"],
    prereq: ["rail-optimized-wiring"],
    deeper: [
      { label: "AI 망의 ECMP 쏠림과 배선·배치 · 배치", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#wiring-and-placement" },
      { label: "이더넷 AI 망 사례 · 같은 진단, 반대 결론", href: "/cs/gpu/ethernet-ai-fabric-cases#same-diagnosis-opposite-answers" },
    ],
    owners: ["job-placement-under-one-leaf"],
    tiers: {
      basic: {
        text: "배선이 올라갈 일을 줄여도 스케줄러가 한 작업의 GPU를 리프 여러 곳에 흩으면 올라가는 흐름이 되살아납니다. 통신하는 GPU를 한 리프 아래로 모으는 것이 전송을 바꾸는 것보다 먼저입니다. 배치는 스케줄러의 손잡이라 망 쪽에서만 풀 수 없습니다.",
        figure: {
          kind: "flow",
          caption: "배치가 망 부담을 정하는 순서",
          steps: [
            { label: "스케줄러가 GPU를 배정", note: "서버의 망 위치를 아는가", tone: "accent" },
            { label: "한 리프 아래에 모임", note: "올라가는 흐름이 적음" },
            { label: "전송 방식 차이가 작아짐", note: "어떤 전송이든 비슷", tone: "muted" },
          ],
          links: ["위치를 반영", "덜 막힘"],
        },
      },
      deep: {
        text: "Tencent는 GPU 1,000개의 전체-대-전체 통신이 포드 하나일 때보다 32개 포드에 흩을 때 19~37% 낮았다고 측정했습니다. Alibaba는 가깝게 모으면 자사 전송과 상용 NIC의 차이가 평균 0.72%, 뒤섞으면 평균 6%·최대 14%였다고 적습니다(자체 시험이라 다른 망에 그대로 옮길 수 없음).",
      },
    },
  },
  {
    id: "ecmp-few-big-flows",
    layer: "network",
    part: "path",
    kind: "원리",
    concept: "적고 큰 흐름의 해시 쏠림",
    question: "링크는 남는데 왜 한 줄만 넘칠까?",
    aliases: ["ECMP가 AI 학습 트래픽에서 고르게 안 퍼지는 이유는?", "최대-평균 비는 어떻게 재?", "QP를 늘렸는데 효과가 없어", "출발 포트로 경로를 고를 수 있어?"],
    prereq: ["ecmp", "rail-optimized-wiring"],
    deeper: [
      { label: "AI 망의 ECMP 쏠림과 배선·배치 · 흐름 8개를 링크 4개에", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#worked-example" },
      { label: "AI 망의 ECMP 쏠림과 배선·배치 · 해시 입력 바꾸기", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#hash-tricks" },
    ],
    owners: ["few-big-flows-hash-skew"],
    tiers: {
      basic: {
        text: "해시는 흐름마다 던지는 주사위라 흐름이 아주 많아야 길마다 비슷하게 걸립니다. 학습 트래픽은 400G를 순간적으로 채우는 큰 흐름 몇 개뿐이라, 링크 4개에 8개를 던지면 정확히 둘씩 갈릴 확률이 약 3.85%입니다. 올라가는 링크별 송신 바이트의 최대÷평균으로 쏠림을 잽니다.",
        figure: {
          kind: "compare",
          caption: "같은 3,200G, 흐름 수만 다름(가장 붐비는 링크 ÷ 평균)",
          columns: [
            { title: "8개 × 400G", tone: "warn", items: ["1.77", "흐름 없는 링크가 생길 확률 37.7%"] },
            { title: "128개 × 25G", tone: "accent", items: ["1.19", "흐름이 많을수록 평탄"] },
          ],
        },
      },
      deep: {
        text: "연결(QP)을 늘려도 스위치가 보는 헤더 칸이 같으면 여전히 한 흐름입니다. Meta는 해시 입력에 QP 번호를 더해 AllReduce가 최대 40% 좋아졌다고, Tencent는 출발 UDP 포트를 골라 ECN으로 재배정한다고, Alibaba는 호스트가 겹치지 않는 경로마다 연결을 맺는다고 적습니다. 모두 흐름이 시작될 때의 선택이라 이미 시작된 흐름은 못 옮깁니다.",
      },
    },
  },
  {
    id: "link-flap-kills-training",
    layer: "network",
    part: "path",
    kind: "실무",
    concept: "링크 깜빡임과 설정 어긋남",
    question: "링크가 1초 깜빡였는데 학습이 왜 죽을까?",
    aliases: ["링크 플랩 디바운스는 무엇이야?", "재전송 타임아웃을 길게 할까 짧게 할까?", "재부팅 뒤 PFC 설정이 풀릴 수 있어?", "혼잡 지표는 정상인데 성능만 떨어져"],
    prereq: ["pfc-storm-watchdog"],
    deeper: [{ label: "AI 망의 ECMP 쏠림과 배선·배치 · 링크 깜빡임", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#link-flaps-and-config-drift" }],
    owners: ["link-flap-debounce-and-retransmit-timeout"],
    tiers: {
      basic: {
        text: "링크가 순간 끊겼다 돌아오는 사이 전송 중인 패킷은 버려지고, 라이브러리의 기본 타임아웃이 짧으면 링크가 돌아오기 전에 완료 오류가 나서 학습이 섭니다. 순간 끊김에 상위 계층을 내리지 않는 디바운스를 두고, 타임아웃은 깜빡임 길이와 갈아탈 다른 길의 유무를 보고 정합니다.",
      },
      deep: {
        text: "Oracle은 광 계층이 밀리초에 돌아와도 층마다 재학습을 거쳐 10~15초 사건이 된다고 적습니다. 타임아웃은 한쪽으로만 조이지 않습니다. 깜빡임에는 길게, 이중화된 길이 있으면 짧게 둬야 하고(Alibaba는 약 16초 고정값을 줄여 재연결을 4분의 1로), 재부팅·업그레이드가 PFC·DCQCN 설정을 초기화할 수 있어 자동 점검이 필요합니다.",
      },
    },
  },
  {
    id: "ethernet-which-layer-open",
    layer: "network",
    part: "fabric",
    kind: "실무",
    concept: "이더넷 기반이라는 말",
    question: "'이더넷 기반'이라는 제품에서 무엇을 물어야 할까?",
    aliases: ["범용 이더넷 AI 망이라는 말은 무엇이 범용이야?", "다른 회사 스위치와 NIC를 섞으면 기능이 남아?", "적응 라우팅은 스위치만 사면 돼?", "공급자 성능 수치를 어떻게 읽어?"],
    prereq: ["congestion-host-vs-switch"],
    deeper: [{ label: "이더넷 AI 망 사례 · 어느 층이 열려 있나", href: "/cs/gpu/ethernet-ai-fabric-cases#which-layer-open" }],
    owners: ["ethernet-open-layer-three-readings"],
    tiers: {
      basic: {
        text: "이더넷이라는 말은 세 가지로 갈립니다. 스위치만 범용이고 NIC와 전송은 자기 것, 살 수 있는 RoCE NIC까지 전부 표준, 바깥 포트만 이더넷이고 안쪽 데이터 평면은 한 공급자 것입니다. 다른 회사 장비를 섞으면 어떤 기능이 남는지, 순서를 누가 맞추는지, 수치가 실측인지 먼저 묻습니다.",
        figure: {
          kind: "compare",
          caption: "범용이 가리키는 층",
          columns: [
            { title: "스위치만 범용", items: ["NIC·전송은 그 회사 것", "AWS·Google·Alibaba"] },
            { title: "전부 표준 부품", tone: "accent", items: ["RoCE·PFC·ECN 그대로", "Meta RoCE 망·Oracle·Tencent"] },
            { title: "포트만 이더넷", tone: "warn", items: ["안쪽은 한 공급자", "스케줄드 패브릭·Spectrum-X"] },
          ],
        },
      },
      deep: {
        text: "Spectrum-X 문서는 적응 라우팅이 그 플랫폼에서만 지원되고 800G 링크와 3계층 하위 인터페이스에서는 안 된다고 적습니다. 스위치는 적응 라우팅이 소진돼 큐가 자랄 때만 ECN을 찍어 NIC와 맞물립니다(NVIDIA 주장). 직접 짓는 쪽이 가져갈 것은 대부분 둘째 갈래의 배선·배치·설정입니다.",
      },
    },
  },
  {
    id: "spray-who-reorders",
    layer: "network",
    part: "fabric",
    kind: "원리",
    concept: "살포 뒤 순서 복원",
    question: "패킷을 여러 길로 뿌리면 순서는 누가 맞출까?",
    aliases: ["패킷 스프레이는 순서를 어떻게 처리해?", "RoCE NIC는 순서가 어긋나면?", "적응 라우팅을 켜면 NIC도 바꿔야 해?", "Alibaba는 왜 블록 하나를 패킷 하나로 만들었어?"],
    prereq: ["roce-without-pfc"],
    deeper: [{ label: "이더넷 AI 망 사례 · 순서는 누가 맞추나", href: "/cs/gpu/ethernet-ai-fabric-cases#spray-who-reorders" }],
    owners: ["spray-reorder-location"],
    tiers: {
      basic: {
        text: "패킷마다 길을 고르면 길이 고르게 차지만 도착 순서가 섞입니다. 표준 RoCE NIC는 순서가 어긋난 패킷을 버리고 다시 받으므로 정리하는 곳이 따로 필요합니다. 응용을 고칠 수 있으면 위층 라이브러리, 못 고치면 수신 NIC나 스위치, 스토리지처럼 조각 단위면 순서 자체를 없앱니다.",
        figure: {
          kind: "flow",
          caption: "순서를 맞추는 자리",
          steps: [
            { label: "패킷을 여러 길로 살포", note: "도착 순서가 섞임", tone: "warn" },
            { label: "누가 정리하나", note: "위층·수신 NIC·출구 스위치", tone: "accent" },
            { label: "응용에는 순서대로", note: "또는 순서가 필요 없게" },
          ],
          links: ["길마다 지연이 다름", "정리"],
        },
      },
      deep: {
        text: "AWS는 순서를 전송에서 떼고 메시지를 아는 라이브러리가 맞추게 했고, Falcon은 수신 NIC의 칩 안 버퍼(200Gbps·왕복 50µs면 1.2MB)에서, NVIDIA는 스위치 경로 선택과 BlueField의 순서 정리를 짝으로 맞춥니다. Tencent는 진단 도구가 고정 경로를 전제해 일부러 흐름 단위 ECMP를 지켰습니다. 살포는 incast를 풀지 못합니다.",
      },
    },
  },
  {
    id: "scheduled-fabric-credit",
    layer: "network",
    part: "fabric",
    kind: "원리",
    concept: "스케줄드 패브릭",
    question: "보내기 전에 허락을 받는 스위치는 무엇이 다를까?",
    aliases: ["스케줄드 패브릭은 PFC 없이 어떻게 무손실이야?", "가상 출력 큐와 크레딧은 무엇이야?", "셀로 쪼개 뿌리면 순서는 누가 맞춰?", "DSF는 일반 리프·스파인과 뭐가 달라?"],
    prereq: ["congestion-host-vs-switch", "spray-who-reorders"],
    deeper: [{ label: "이더넷 AI 망 사례 · 보내기 전에 허락받기", href: "/cs/gpu/ethernet-ai-fabric-cases#scheduled-fabric" }],
    owners: ["scheduled-fabric-voq-credit-cells"],
    tiers: {
      basic: {
        text: "입구 스위치는 패킷을 목적지별 가상 출력 큐에 세우고 출구에 크레딧을 요청해, 받은 만큼만 패브릭에 내보냅니다. 패킷은 셀로 쪼개져 모든 링크에 뿌려지고 출구에서 순서대로 다시 조립됩니다. 출구가 받을 양만 허락하므로 한 수신자로 몰려도 초과분은 입구 줄에서 기다립니다.",
        figure: {
          kind: "flow",
          caption: "허락이 먼저고 전송은 그다음",
          steps: [
            { label: "입구 큐에 대기", note: "목적지·등급별 줄", tone: "muted" },
            { label: "출구가 크레딧을 줌", note: "받을 수 있는 속도만큼", tone: "accent" },
            { label: "셀로 뿌려 출구에서 재조립", note: "NIC는 순서 어긋남을 못 봄" },
          ],
          links: ["요청", "허락된 만큼"],
        },
      },
      deep: {
        text: "대가는 둘입니다. 허락을 기다리는 왕복 때문에 빈 망에서도 지연이 늘고(Meta는 22µs를 적음), 셀과 크레딧 규약이 이더넷 표준이 아니라 한 공급자의 칩 계열 안에서만 섞입니다. 규모가 커지면 장애 때 도달성 광고를 철회해 용량을 줄이고, 그 위 IP 층에서는 큰 흐름 문제가 다시 생깁니다.",
      },
    },
  },
  {
    id: "inference-needs-rdma",
    layer: "network",
    part: "inference",
    kind: "실무",
    concept: "추론의 RDMA 필요",
    question: "추론 서버에도 RDMA 망이 필요할까?",
    aliases: ["추론에도 InfiniBand나 RoCE를 깔아야 해?", "한 서버에 들어가는 모델은 백엔드 망이 필요해?", "KV 전달이 TCP로 떨어지는지 어떻게 알아?", "NIXL이 오류 없이 느려지는 이유는?"],
    prereq: ["rdma", "pd-disagg"],
    deeper: [
      { label: "RoCE 혼잡 제어 · 추론에서 필요한 곳", href: "/cs/gpu/roce-congestion-host-vs-switch#inference-need" },
      { label: "prefill·decode 분리 서빙", href: "/cs/ai/disaggregated-prefill-decode-serving" },
    ],
    owners: ["inference-rdma-need-boundary"],
    tiers: {
      basic: {
        text: "모델이 한 서버에 들어가면 필요 없습니다. 트래픽은 사용자와 게이트웨이를 오가는 남북 방향뿐입니다. 모델을 여러 서버에 쪼개거나 prefill·decode가 서버를 넘어 KV를 옮기면 필요하고, 패브릭이 없으면 KV가 오류 없이 TCP로 떨어질 수 있습니다.",
        figure: {
          kind: "flow",
          caption: "추론이 망을 쓰는 세 경우",
          steps: [
            { label: "한 서버에서 끝", note: "백엔드 망 불필요", tone: "muted" },
            { label: "모델이 여러 서버에 걸침", note: "토큰마다 노드 간 전송", tone: "accent" },
            { label: "분리 서빙의 KV 전달", note: "도착해야 첫 토큰이 나옴", tone: "accent" },
          ],
          links: ["서버를 넘으면", "KV 이동"],
        },
      },
      deep: {
        text: "전송 종류는 배포 뒤에 확인합니다. NCCL 로그가 NET/Socket이면 TCP 경로이고 NET/IB가 정상이며, NIXL도 느린 전송으로 물러설 때 오류를 남기지 않습니다. 공급자가 보여 주는 서버 2대·스위치 1대짜리 추론 수치는 대규모 혼잡에서의 성능을 말해 주지 않습니다.",
      },
    },
  },
];
