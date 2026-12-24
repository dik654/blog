import type { MapCard } from "./types.ts";

/**
 * 칸(옆 갈래): 데이터센터·AI로 이어지는 길. 랙이 많아진 망 구조와, GPU 서버·컨테이너 플랫폼이 그 위에 두는 망입니다.
 * leaf-spine·oversubscription·ECMP는 /cs/gpu/hw-network에, Kubernetes 망은 cloud 카테고리의 Kubernetes 글들에 있어
 * 짧게 둡니다. RDMA·RoCE·혼잡 제어·노드 사이 전송 점검은 AI 추론 지도의 '서버 간 통신' 칸이 카드를 갖고 있으므로
 * 여기서는 카드로 다시 쓰지 않고 이 칸의 alsoSee 링크로만 보입니다.
 * 가상 서버의 망과 자원 과할당은 블로그 글이 없어 층을 채웠고, 컨테이너와 메모리 회수는 cloud의 linux-* 글로 링크합니다.
 * 근거: RFC 7938(대규모 데이터센터의 BGP), RFC 7348(VXLAN), RFC 8365(EVPN 기반 overlay), Kubernetes 서비스·네트워킹 문서,
 *       Linux 커널 KVM·TUN/TAP 문서.
 */
export const DC_PATH_CARDS: readonly MapCard[] = [
  // ── 패브릭 구조 ─────────────────────────────────────────────────
  {
    id: "spine-leaf",
    layer: "dc-path",
    part: "fabric",
    kind: "실무",
    concept: "spine-leaf와 3계층 구조",
    question: "랙이 늘어 스위치를 더 들여야 한다. 3계층(접속·집선·코어) 대신 spine-leaf로 짜면 무엇이 달라질까?",
    aliases: ["leaf-spine은 무엇이야?", "3-tier 구조의 한계는?", "Clos 구조는 무엇이야?", "랙 스위치(ToR)는 무엇이야?"],
    prereq: ["ecmp", "stp-root"],
    deeper: [{ label: "서버 네트워크 기초: 이더넷 링크와 leaf-spine", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "모든 leaf(랙 스위치)가 모든 spine에 한 선씩 붙어, 어느 랙에서 어느 랙으로 가든 leaf → spine → leaf 두 단계로 같습니다. 길이 여러 개라 STP로 막지 않고 L3 라우팅과 ECMP로 모두 씁니다. 3계층은 위로 갈수록 몰리고 STP가 선을 막아, 서버끼리 주고받는 양이 많아지면 집선·코어가 병목이 됩니다.",
        source: { label: "RFC 7938: 대규모 데이터센터의 BGP 라우팅(Clos)", href: "https://www.rfc-editor.org/rfc/rfc7938" },
      },
      zoom: {
        text: "spine이 4대면 leaf 사이에는 길이 4개 있고, 흐름마다 해시로 하나를 탑니다. 랙을 늘리면 leaf를, 랙 사이 대역을 늘리면 spine을 더합니다.",
        figure: {
          kind: "compare",
          caption: "두 구조에서 랙 A → 랙 B 한 흐름",
          columns: [
            { title: "3계층", tone: "muted", items: ["접속 → 집선 → (코어) → 집선 → 접속", "이중 선 중 하나는 STP가 막음", "위로 갈수록 몰림", "남북 방향(밖으로 나가는) 트래픽에 맞춤"] },
            { title: "spine-leaf", tone: "accent", items: ["leaf → spine 하나 → leaf, 항상 2단계", "spine 수만큼 길, ECMP로 모두 씀", "랙 추가 = leaf, 대역 추가 = spine", "동서 방향(서버끼리) 트래픽에 맞춤"] },
          ],
        },
      },
    },
  },
  {
    id: "east-west",
    layer: "dc-path",
    part: "fabric",
    kind: "원리",
    concept: "동서 트래픽과 남북 트래픽",
    question: "east-west 트래픽과 north-south 트래픽은 무엇이고, 왜 요즘 데이터센터는 east-west에 맞춰 설계할까?",
    aliases: ["east-west traffic은 무엇이야?", "north-south는 무엇이야?", "서버끼리 트래픽이 왜 늘었어?"],
    prereq: ["spine-leaf"],
    deeper: [{ label: "서버 네트워크 기초: 트래픽 모양", href: "/cs/gpu/hw-network#workload-contract" }],
    tiers: {
      basic: {
        text: "north-south는 데이터센터 밖(사용자·인터넷)과 안 사이, east-west는 안의 서버끼리 오가는 트래픽입니다. 서비스가 여러 작은 서비스·분산 저장소·분산 학습으로 쪼개지면서 요청 하나가 안에서 여러 번 오가 east-west가 훨씬 커졌습니다. 그래서 랙 사이 대역과 균일한 지연을 주는 spine-leaf가 기본이 됐습니다.",
      },
    },
  },
  {
    id: "oversubscription",
    layer: "dc-path",
    part: "fabric",
    kind: "원리",
    concept: "oversubscription과 spine 고장",
    question: "leaf 하나에 25G 서버 48대, 위로 100G 6개면 비율은 얼마이고, spine 한 대가 죽으면 무엇이 줄까?",
    aliases: ["오버서브스크립션 비율은 어떻게 계산해?", "spine이 죽으면?", "non-blocking은 무엇이야?"],
    prereq: ["spine-leaf"],
    deeper: [{ label: "서버 네트워크 기초: oversubscription", href: "/cs/gpu/hw-network#fabric-oversubscription" }],
    tiers: {
      basic: {
        text: "아래 1200G(25G × 48) ÷ 위 600G(100G × 6) = 2:1이라, 모든 서버가 동시에 랙 밖으로 최대로 보내면 절반만 지나갑니다. spine이 6대이고 그중 한 대가 죽으면 연결이 끊기지는 않지만 랙 사이 대역이 1/6 줄고 흐름이 남은 길로 다시 나뉩니다. 계산 방법은 링크한 글에 있습니다.",
      },
    },
  },

  // ── 패브릭 위의 경로 ─────────────────────────────────────────────
  {
    id: "vxlan-evpn",
    layer: "dc-path",
    part: "overlay",
    kind: "실무",
    concept: "VXLAN과 EVPN",
    question: "L3로 짠 spine-leaf 위에서 서로 다른 랙의 서버를 같은 L2 망(같은 VLAN)처럼 묶으려면 무엇을 쓸까?",
    aliases: ["VXLAN은 무엇이야?", "EVPN은 무엇이야?", "overlay와 underlay는 무엇이야?", "VNI는 몇 개까지야?"],
    prereq: ["spine-leaf", "access-trunk", "mtu-blackhole"],
    deeper: [
      { label: "Kubernetes 패킷 경로: 캡슐화 결정", href: "/cs/cloud/kubernetes-network-packet-path#calico-path" },
    ],
    tiers: {
      basic: {
        text: "VXLAN은 이더넷 프레임을 UDP 패킷 안에 넣어 L3 망(underlay) 위로 나르고, 24비트 번호(VNI)로 약 1,600만 개의 망을 나눕니다(VLAN은 4094개). EVPN은 그 위에서 'MAC·IP가 어느 leaf 뒤에 있는지'를 BGP로 알려 주어, flooding으로 배우는 대신 제어 평면으로 배웁니다. 감싼 만큼 패킷이 커져 underlay MTU를 키웁니다.",
        source: { label: "RFC 7348: VXLAN", href: "https://www.rfc-editor.org/rfc/rfc7348" },
      },
      deep: {
        text: "VXLAN 헤더 8바이트에 바깥 UDP·IP·이더넷 헤더가 더해져 약 50바이트가 늘어나므로, underlay를 1500보다 크게(흔히 점보) 잡거나 안쪽 MTU를 줄입니다. 감싸고 푸는 지점(VTEP)은 leaf 스위치일 수도, 서버의 가상 스위치일 수도 있습니다. EVPN은 원래 다른 용도로 정의된 BGP 확장을 데이터센터 overlay에 쓰는 방식입니다.",
        source: { label: "RFC 8365: EVPN을 쓰는 네트워크 가상화 overlay", href: "https://www.rfc-editor.org/rfc/rfc8365" },
      },
    },
  },
  {
    id: "dc-bgp",
    layer: "dc-path",
    part: "overlay",
    kind: "원리",
    concept: "데이터센터 안의 BGP",
    question: "인터넷용이라던 BGP를 왜 데이터센터 안 스위치 사이에서도 쓸까?",
    aliases: ["데이터센터에서 BGP를 왜 써?", "eBGP 패브릭은 무엇이야?", "OSPF 대신 BGP를 쓰는 이유는?"],
    prereq: ["spine-leaf", "ospf-bgp"],
    deeper: [{ label: "Kubernetes 패킷 경로: Calico 라우팅(BGP)", href: "/cs/cloud/kubernetes-network-packet-path#calico-path" }],
    tiers: {
      basic: {
        text: "spine-leaf에서 leaf마다(또는 층마다) AS 번호를 주고 이웃끼리 BGP만 맺으면, 프로토콜 하나로 패브릭 전체를 움직이고 정책으로 경로를 세밀하게 조절할 수 있습니다. 장애가 난 곳의 변화가 이웃 단위로만 퍼져 규모가 커도 안정적이라는 것이 큰 망 운영자들이 정리한 이유입니다. 서버(Kubernetes 노드)까지 BGP로 주소를 알리기도 합니다.",
        source: { label: "RFC 7938: 대규모 데이터센터의 BGP 라우팅", href: "https://www.rfc-editor.org/rfc/rfc7938" },
      },
    },
  },

  // ── 가상 서버의 망 ─────────────────────────────────────────────
  {
    id: "vm-vlan-trunk",
    layer: "dc-path",
    part: "virt",
    kind: "실무",
    concept: "가상 머신의 VLAN과 가상 스위치",
    question: "새로 만든 가상 머신이 같은 호스트의 다른 가상 머신과는 통신되는데 밖으로는 안 나간다. 호스트의 가상 스위치와 물리 스위치 포트에서 무엇을 맞춰야 할까?",
    aliases: ["가상 스위치는 무엇이야?", "VM이 같은 호스트끼리만 통신돼", "하이퍼바이저 호스트 포트는 trunk여야 해?", "VM을 옮기면 망은 어떻게 돼?"],
    prereq: ["access-trunk", "linux-bond-bridge"],
    deeper: [
      { label: "패킷이 프로세스에 닿기까지: veth와 bridge", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" },
    ],
    tiers: {
      basic: {
        text: "가상 머신의 가상 NIC는 호스트 안의 가상 스위치(Linux bridge 같은 소프트웨어 스위치) 포트에 꽂히고, 가상 스위치는 그 포트에 정한 VLAN 태그를 붙여 물리 NIC로 내보냅니다. 같은 호스트 안의 가상 머신끼리는 물리 스위치를 거치지 않아 되니, 밖으로만 안 되면 물리 스위치 포트가 trunk인지, 그 VLAN이 허용 목록에 있는지, 그 VLAN의 게이트웨이가 있는지를 봅니다.",
        source: { label: "Linux 커널 문서: TUN/TAP(가상 머신의 가상 NIC)", href: "https://docs.kernel.org/networking/tuntap.html" },
      },
      deep: {
        text: "호스트에서 `bridge vlan show`로 가상 스위치 포트마다 VLAN을, `ip -d link`로 bond·VLAN 하위 인터페이스 관계를 봅니다. 가상 머신을 다른 호스트로 옮기면 그 MAC이 다른 스위치 포트에서 나타나므로, 포트당 MAC 수를 묶는 포트 보안이 걸려 있으면 막힙니다. 같은 호스트 안의 가상 머신끼리 오간 트래픽은 물리 스위치 지표나 캡처에 잡히지 않는다는 점도 감시 설계에 넣습니다.",
      },
      zoom: {
        text: "호스트 한 대 안에도 스위치가 하나 있다고 보면, 태그가 어디서 붙고 어디서 허용돼야 하는지 보입니다.",
        figure: {
          kind: "nest",
          caption: "가상 머신 프레임이 물리 망으로 나가는 길",
          path: ["데이터센터·AI", "가상 서버의 망", "하이퍼바이저 호스트"],
          title: "호스트 한 대",
          parts: [
            { label: "가상 머신의 가상 NIC", note: "태그 없는 프레임", tone: "muted" },
            { label: "가상 스위치 포트: VLAN 20", note: "여기서 태그 20을 붙임", tone: "accent" },
            { label: "bond0 (물리 NIC 두 개)", note: "태그 20 그대로 나감", tone: "base" },
            { label: "물리 스위치 포트: trunk", note: "허용 목록에 20이 없으면 버림", tone: "warn" },
          ],
        },
      },
    },
  },
  {
    id: "hypervisor-overcommit",
    layer: "dc-path",
    part: "virt",
    kind: "원리",
    concept: "하이퍼바이저와 자원 과할당",
    question: "하이퍼바이저는 CPU와 메모리를 가상 머신에 어떻게 나눠 주고, 실제보다 많이 나눠 주면(과할당) 어디서 먼저 느려질까?",
    aliases: ["하이퍼바이저는 무엇이야?", "1형과 2형 하이퍼바이저 차이는?", "steal 시간은 무엇이야?", "vCPU를 코어보다 많이 줘도 돼?", "VM과 컨테이너 차이는?"],
    prereq: ["loadavg-vs-cpu", "free-available"],
    deeper: [
      { label: "메모리와 OOM: 가상 메모리 과할당", href: "/cs/cloud/linux-memory-page-cache-oom#virtual-overcommit" },
      { label: "컨테이너: cgroup과 namespace", href: "/cs/cloud/linux-containers-cgroup-namespace" },
    ],
    tiers: {
      basic: {
        text: "하이퍼바이저는 물리 서버 위에서 가상 머신마다 가상 CPU·메모리·디스크·NIC를 만들어 줍니다. 하드웨어 위에 바로 도는 1형이 서버 가상화의 기본이고, 일반 OS 위 프로그램으로 도는 2형은 주로 개인 PC용입니다. Linux의 KVM은 커널이 하이퍼바이저 역할을 하고, 가상 머신은 호스트에서 프로세스로, 가상 CPU는 그 스레드로 보입니다. 컨테이너는 이와 달리 커널 하나를 나눠 쓰는 격리입니다.",
        source: { label: "Linux 커널 문서: KVM", href: "https://docs.kernel.org/virt/kvm/index.html" },
      },
      deep: {
        text: "가상 CPU 합이 물리 코어보다 많아도 다들 대부분 쉬고 있으면 괜찮지만, 동시에 바쁘면 차례를 기다리고 그 시간이 가상 머신 안 top의 st(steal)로 보입니다. 메모리 과할당은 더 위험해서, 가상 머신들이 받은 만큼 실제로 쓰면 호스트가 회수·스왑에 들어가 모두 느려지거나 OOM으로 가상 머신 하나가 통째로 죽습니다. 그래서 CPU는 업무에 맞춰 몇 배까지 허용하고 메모리는 과할당하지 않거나 작게 두는 경우가 많습니다.",
      },
      zoom: {
        text: "같은 과할당이라도 CPU는 기다리면 되지만 메모리는 비켜 줄 곳이 없습니다.",
        figure: {
          kind: "compare",
          caption: "과할당이 넘쳤을 때",
          columns: [
            { title: "CPU 과할당", tone: "base", items: ["가상 CPU가 차례를 기다림", "가상 머신 안에서 steal(st)로 보임", "느려지지만 죽지는 않음"] },
            { title: "메모리 과할당", tone: "warn", items: ["호스트가 회수·스왑에 들어감", "모든 가상 머신이 함께 느려짐", "OOM이면 가상 머신 하나가 통째로 죽음"] },
          ],
        },
      },
    },
  },
  // ── 망 나누기 ───────────────────────────────────────────────────
  {
    id: "gpu-net-planes",
    layer: "dc-path",
    part: "separate",
    kind: "실무",
    concept: "GPU 서버의 망 갈래",
    question: "GPU 서버 한 대에는 보통 망이 몇 갈래 붙고, 사무실 망과는 무엇이 다를까?",
    aliases: ["관리망과 서비스망을 왜 나눠?", "GPU 망은 사무실 망과 뭐가 달라?", "백엔드 망과 프런트엔드 망은 무엇이야?"],
    prereq: ["bmc-oob", "oversubscription"],
    deeper: [
      { label: "GPU Collective Network", href: "/cs/gpu/gpu-collective-network" },
      { label: "서버 네트워크 기초", href: "/cs/gpu/hw-network" },
    ],
    tiers: {
      basic: {
        text: "흔히 세 갈래입니다. BMC를 잇는 관리망(느리지만 늘 살아 있어야 함), 사용자 요청·저장소·OS를 잇는 프런트엔드 망, GPU끼리 학습·추론 데이터를 주고받는 백엔드(계산) 망입니다. 백엔드는 GPU마다 고속 NIC를 붙이고 손실과 혼잡에 민감한 RDMA를 쓰므로, 사무실 망처럼 '대충 나눠 쓰는' 설계가 아니라 막힘 없는 대역을 목표로 따로 짭니다.",
      },
      deep: {
        text: "망을 나누는 이유는 성능만이 아닙니다. 계산 망의 폭주가 관리 접속을 막지 않게 하고, 관리망 장애가 서비스를 멈추지 않게 하며, 보안 구역을 나눕니다. RDMA·RoCE·혼잡 제어와 노드 사이 전송 점검은 AI 추론 지도의 '서버 간 통신' 칸 카드가 다룹니다(아래 '함께 볼 카드').",
      },
    },
  },
  {
    id: "k8s-net-objects",
    layer: "dc-path",
    part: "separate",
    kind: "원리",
    concept: "Kubernetes 망의 이름들",
    question: "Kubernetes에서 Pod, Node, CNI, Service는 망에서 각각 무엇이고, 노드 하나가 죽으면 그 위 Pod의 주소는 어떻게 될까?",
    aliases: ["CNI는 무엇이야?", "Service IP는 어디에 있어?", "Pod IP는 바뀌어?", "노드가 죽으면 Pod는 언제 옮겨 가?"],
    prereq: ["gpu-net-planes", "snat-dnat-pat"],
    deeper: [
      { label: "Kubernetes 개념 지도", href: "/cs/cloud/kubernetes-concept-map" },
      { label: "Kubernetes 패킷 경로", href: "/cs/cloud/kubernetes-network-packet-path#service-path" },
      { label: "Pod가 Node에 가는 길과 NotReady", href: "/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready" },
    ],
    owners: ["kubernetes-service-backend-translation"],
    tiers: {
      basic: {
        text: "Node는 서버, Pod는 자기 IP를 가진 컨테이너 묶음이고, CNI 플러그인이 Pod에 주소와 경로를 붙입니다. Service는 바뀌는 Pod들 앞의 고정 주소로, 노드마다의 규칙(DNAT)이 실제 Pod로 바꿔 보냅니다. 노드가 죽으면 그 Pod들은 정해진 시간 뒤 다른 노드에서 새 IP로 다시 뜨므로, 클라이언트는 Pod IP가 아니라 Service로 접속합니다.",
        source: { label: "Kubernetes 문서: 서비스·로드 밸런싱·네트워킹", href: "https://kubernetes.io/docs/concepts/services-networking/" },
      },
    },
  },
];
