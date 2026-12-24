import type { MapCard } from "./types.ts";

/**
 * 칸: 라우팅. 다른 망으로 가는 패킷이 경로표에서 다음 장비를 고르는 자리입니다.
 * 가장 긴 접두 일치는 /cs/cloud/linux-network-interface-route-netfilter-dns에 있어 짧게 두고 그림만 더했습니다.
 * OSPF·BGP·관리 거리는 블로그에 정면으로 다룬 글이 없어 층을 채웠습니다.
 * 근거: RFC 1812(라우터 요구 사항, 가장 긴 접두 일치), RFC 2328(OSPFv2), RFC 4271(BGP-4), RFC 2992(ECMP),
 *       ip-route(8) 설명서. 관리 거리 값은 Cisco IOS 계열의 예시 값이며 장비마다 다릅니다.
 */
export const ROUTING_CARDS: readonly MapCard[] = [
  {
    id: "lpm-pick",
    layer: "routing",
    kind: "실무",
    concept: "가장 긴 접두 일치",
    question: "경로표에 192.168.1.0/24, 192.168.1.128/25, 0.0.0.0/0이 있다. 192.168.1.130으로 가는 패킷은 어느 경로를 탈까?",
    aliases: ["가장 긴 접두 일치(LPM)는 무엇이야?", "경로가 여러 개 겹치면 어느 것을 골라?", "ip route get은 무엇을 보여 줘?"],
    prereq: ["subnet-split"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 경로가 겹치면 가장 길게 맞는 것부터 고릅니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#route-choice" }, { label: "패킷이 프로세스에 닿기까지: 라우팅 결정", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "/25 경로입니다. 세 경로 모두 192.168.1.130을 포함하지만, 라우터는 목적지와 일치하는 비트가 가장 긴(접두가 가장 긴) 경로를 고릅니다. 192.168.1.128/25는 .128~.255이므로 .130이 들어가고 25비트가 일치해 /24(24비트)와 기본 경로(0비트)를 이깁니다. Linux에서는 `ip route get 192.168.1.130`으로 확인합니다.",
        source: { label: "RFC 1812: 라우터 요구 사항(5.2.4.3)", href: "https://www.rfc-editor.org/rfc/rfc1812" },
      },
      zoom: {
        text: "목적지 주소를 경로마다 접두 길이만큼 비교하고, 일치하는 것 가운데 가장 긴 것 하나만 씁니다.",
        figure: {
          kind: "flow",
          caption: "목적지 192.168.1.130을 경로표와 맞춰 보기",
          steps: [
            { label: "0.0.0.0/0 (기본 경로)", note: "0비트 일치 → 후보", tone: "muted" },
            { label: "192.168.1.0/24", note: "앞 24비트 일치 → 후보", tone: "base" },
            { label: "192.168.1.128/25", note: ".128~.255 범위, 25비트 일치 → 가장 김", tone: "accent" },
            { label: "선택: /25 경로의 다음 장비", note: "일치한 것 중 가장 긴 접두 하나", tone: "store" },
          ],
          links: ["더 긴 일치", "더 긴 일치", "결정"],
        },
      },
    },
  },
  {
    id: "static-dynamic",
    layer: "routing",
    kind: "원리",
    concept: "정적 경로와 동적 경로",
    question: "정적 경로와 동적 라우팅은 언제 각각 쓰고, 기본 경로는 무엇일까?",
    aliases: ["static route는 언제 써?", "default route는 무엇이야?", "동적 라우팅이 필요한 때는?"],
    prereq: ["lpm-pick"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 경로는 사람이 적거나 장비끼리 주고받습니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#route-sources" }, { label: "패킷이 프로세스에 닿기까지: 라우팅", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "정적 경로는 사람이 적어 넣은 경로라 단순하고 예측 가능하지만, 다음 장비가 죽어도 스스로 바뀌지 않습니다. 동적 라우팅은 장비끼리 경로를 알려 주고받아 길이 끊기면 다른 길로 바꿉니다. 기본 경로(0.0.0.0/0)는 더 구체적인 경로가 없을 때 쓰는 마지막 경로로, 보통 인터넷 쪽 게이트웨이를 가리킵니다.",
      },
      deep: {
        text: "작은 지점이나 서버는 기본 경로 하나와 정적 경로 몇 개로 충분하고, 망이 여러 갈래로 이중화되면 동적 라우팅이 필요합니다. 정적 경로도 다음 장비가 살아 있는지 확인해 끊기면 빼는 기능을 장비들이 두지만, 이름과 동작은 장비마다 다릅니다. Linux 서버의 경로는 `ip route`로 보고, 재부팅 뒤 남기려면 배포판의 망 설정 파일에 적어야 합니다.",
      },
    },
  },
  {
    id: "ospf-bgp",
    layer: "routing",
    kind: "원리",
    concept: "OSPF와 BGP",
    question: "OSPF와 BGP는 각각 어디서 쓰고 경로를 어떻게 고를까?",
    aliases: ["OSPF는 무엇이야?", "BGP는 인터넷에서만 써?", "IGP와 EGP 차이는?", "링크 상태와 경로 벡터 차이는?"],
    prereq: ["static-dynamic"],
    deeper: [
      { label: "주소·ARP·라우팅 기초: OSPF는 지도를 나누고 BGP는 지나온 길을 알립니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#ospf-bgp" },
      { label: "Kubernetes 패킷 경로: Calico 라우팅(BGP)", href: "/cs/cloud/kubernetes-network-packet-path#calico-path" },
    ],
    owners: ["calico-routing-encapsulation-decision"],
    tiers: {
      basic: {
        text: "OSPF는 한 조직 망 안(IGP)에서 쓰며, 모든 라우터가 링크 지도를 나눠 갖고 각자 최단 경로를 계산합니다. BGP는 조직(AS) 사이에서 쓰며, 경로마다 지나온 AS 목록과 속성을 붙여 알리고 정책으로 고릅니다. OSPF는 빠른 수렴과 최단 길, BGP는 규모와 정책 조절이 강점입니다.",
      },
      deep: {
        text: "OSPF의 비용은 보통 링크 대역에서 나오고, 큰 망은 영역(area)으로 나눠 계산량을 줄입니다. BGP는 TCP 179로 이웃과 세션을 맺고, 이웃이 안 맺어지면 경로도 없습니다. 데이터센터 안에서도 랙 스위치마다 AS를 두고 BGP만으로 망을 짜는 설계가 있으며(RFC 7938), Kubernetes 망 플러그인 일부도 BGP로 Pod 주소를 알립니다.",
        source: { label: "RFC 4271: BGP-4", href: "https://www.rfc-editor.org/rfc/rfc4271" },
      },
    },
  },
  {
    id: "ad-metric",
    layer: "routing",
    kind: "원리",
    concept: "관리 거리와 메트릭",
    question: "같은 목적지로 가는 경로를 정적 경로와 OSPF가 함께 알려 주면 어느 것을 쓸까? 관리 거리와 메트릭은 무엇이 다를까?",
    aliases: ["administrative distance는 무엇이야?", "metric과 AD 차이는?", "경로 선택 순서는?"],
    prereq: ["lpm-pick", "ospf-bgp"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 경로가 겹치면 가장 길게 맞는 것부터 고릅니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#route-choice" }, { label: "패킷이 프로세스에 닿기까지: 라우팅", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "먼저 접두가 가장 긴 경로를 고르고, 접두 길이가 같을 때만 다음 기준을 씁니다. 출처(정적·OSPF·BGP)가 다르면 관리 거리로 어느 출처를 더 믿을지 정하고, 같은 출처 안에서는 그 프로토콜의 메트릭(비용)으로 고릅니다. 관리 거리는 출처 사이, 메트릭은 출처 안의 비교입니다.",
      },
      deep: {
        text: "Cisco IOS 계열의 기본 관리 거리 예시: 직접 연결 0, 정적 1, 외부 BGP 20, OSPF 110, 내부 BGP 200(작을수록 우선). 그래서 정적 경로에 관리 거리를 일부러 크게 주면 OSPF가 죽었을 때만 쓰는 예비 경로가 됩니다. Linux는 이 개념 대신 같은 경로의 metric 값으로 우선순위를 정하므로, 장비마다 기준 이름과 값을 확인합니다.",
      },
    },
  },
  {
    id: "ecmp",
    layer: "routing",
    kind: "원리",
    concept: "ECMP",
    question: "비용이 같은 경로가 두 개면 라우터는 어떻게 나눠 쓸까?",
    aliases: ["ECMP는 무엇이야?", "같은 비용 경로는 반씩 나눠?", "ECMP 해시는 무엇을 봐?"],
    prereq: ["ad-metric", "lacp-single-flow"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 비용이 같은 길은 흐름 단위로 나눠 씁니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#ecmp" }, { label: "서버 네트워크 기초: leaf-spine과 ECMP", href: "/cs/gpu/hw-network#fabric-oversubscription" }, { label: "AI 망의 ECMP 쏠림: 흐름이 적고 크면 해시가 한쪽으로 쏠립니다", href: "/cs/gpu/ai-fabric-ecmp-skew-and-placement#few-big-flows" }],
    tiers: {
      basic: {
        text: "ECMP는 비용이 같은 다음 장비 여러 개를 모두 경로표에 올리고, 흐름마다 주소·포트 해시로 하나를 고릅니다. 링크 묶음과 같은 이유로 한 흐름은 한 길만 타서 순서가 지켜지고, 흐름이 많을수록 고르게 퍼집니다. 길 하나가 죽으면 남은 길로 해시가 다시 나뉩니다.",
        source: { label: "RFC 2992: ECMP 알고리즘 분석", href: "https://www.rfc-editor.org/rfc/rfc2992" },
      },
      deep: {
        text: "고르게 퍼진다는 말은 흐름이 아주 많을 때의 이야기입니다. 흐름이 적고 하나하나가 크면 고르게 퍼지지 않고, AI 학습 망이 그 경우입니다. 링크 총량이 남아도 한 링크가 넘칠 수 있어 올라가는 링크별 송신 바이트의 최대÷평균을 잽니다.",
      },
    },
  },
];
