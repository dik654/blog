import type { MapCard } from "./types.ts";

/**
 * 칸: 주소와 ARP. IP 주소와 마스크가 같은 망인지를 정하고, ARP가 IP를 MAC으로 바꾸는 자리입니다.
 * 서브넷 계산과 ARP 동작을 정면으로 다룬 글이 블로그에 아직 없어 층을 채웠습니다.
 * 근거: RFC 826(ARP), RFC 4632(CIDR), RFC 3021(/31), RFC 5227(주소 충돌 감지), RFC 4291·4861(IPv6 주소·NDP),
 *       RFC 1918(사설 주소), RFC 5737(문서용 주소).
 */
export const ADDRESSING_CARDS: readonly MapCard[] = [
  {
    id: "wrong-mask-gateway",
    layer: "addressing",
    kind: "실무",
    concept: "마스크·게이트웨이 오설정",
    question: "새 서버에 IP는 맞게 넣었는데 마스크나 게이트웨이를 잘못 넣으면 어떤 증상이 나나?",
    aliases: ["게이트웨이를 틀리면 무엇이 안 돼?", "서브넷 마스크를 잘못 넣으면?", "같은 망은 되는데 밖으로 안 나가"],
    prereq: ["arp-resolve"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 마스크와 게이트웨이를 잘못 넣으면 일부만 안 됩니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#mask-gateway" }, { label: "패킷이 프로세스에 닿기까지: 라우팅 결정", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "게이트웨이가 틀리면 같은 망 안은 되고 망 밖은 모두 안 됩니다. 마스크가 실제보다 넓으면 남의 망 주소까지 같은 망으로 여겨 게이트웨이 대신 직접 ARP를 물어 그쪽이 안 되고, 좁으면 같은 망 이웃을 남으로 여겨 게이트웨이로 돌려 보냅니다. 그래서 '일부만 된다'가 대표 증상입니다.",
      },
      deep: {
        text: "`ip -br addr`로 주소/접두 길이, `ip route`로 default via와 연결된 망 경로를 봅니다. 마스크가 /24인데 /16으로 넣었다면 `ip route`에 10.0.0.0/16 dev eth0 같은 넓은 연결 경로가 생겨 그 범위 전체를 직접 찾으려 합니다. `ip route get <목적지>`는 실제로 고른 다음 장비와 인터페이스를 보여 주므로, 안 되는 목적지 하나로 바로 확인합니다.",
        source: { label: "ip-route(8) 설명서", href: "https://man7.org/linux/man-pages/man8/ip-route.8.html" },
      },
    },
  },
  {
    id: "arp-resolve",
    layer: "addressing",
    kind: "원리",
    concept: "ARP",
    question: "IP 주소만 아는 상대에게 프레임을 보내려면 ARP는 어떻게 MAC을 알아낼까? 다른 망의 주소면 누구의 MAC을 물을까?",
    aliases: ["ARP 요청은 브로드캐스트야?", "ARP 응답은 누구에게 가?", "다른 망으로 보낼 때 목적지 MAC은?", "ip neigh는 무엇을 보여 줘?"],
    prereq: ["mac-vs-arp-table"],
    deeper: [{ label: "주소·ARP·라우팅 기초: ARP는 IP 주소의 주인에게 MAC을 묻습니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#arp-resolve" }, { label: "패킷이 프로세스에 닿기까지: 인터페이스와 bridge", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" }],
    tiers: {
      basic: {
        text: "'이 IP 가진 장비는 MAC을 알려 달라'는 ARP 요청을 브로드캐스트로 망 전체에 묻고, 주인만 유니캐스트로 답합니다. 답은 ARP 테이블에 잠시 저장됩니다. 목적지가 다른 망이면 상대의 MAC이 아니라 게이트웨이의 MAC을 묻고, 프레임 목적지 MAC은 게이트웨이, IP 목적지는 원래 상대로 씁니다.",
        source: { label: "RFC 826: ARP", href: "https://www.rfc-editor.org/rfc/rfc826" },
      },
      zoom: {
        text: "같은 망의 10.0.1.20으로 보낼 때와 다른 망의 192.0.2.10으로 보낼 때, ARP가 묻는 주소가 다릅니다.",
        figure: {
          kind: "flow",
          caption: "서버 10.0.1.10(/24)이 192.0.2.10으로 보낼 때",
          steps: [
            { label: "같은 망인가?", note: "192.0.2.10은 10.0.1.0/24 밖 → 게이트웨이 10.0.1.1로", tone: "base" },
            { label: "ARP 요청(브로드캐스트)", note: "'10.0.1.1의 MAC은?' VLAN 전체에 묻기", tone: "warn" },
            { label: "ARP 응답(유니캐스트)", note: "게이트웨이가 자기 MAC을 서버에게만", tone: "store" },
            { label: "프레임 전송", note: "목적지 MAC = 게이트웨이, 목적지 IP = 192.0.2.10", tone: "accent" },
          ],
          links: ["경로표", "누구나 받음", "주인만 답함"],
        },
      },
    },
  },
  {
    id: "subnet-split",
    layer: "addressing",
    kind: "실무",
    concept: "서브넷 나누기",
    question: "10.0.1.0/24를 /26으로 나누면 망이 몇 개이고 각 망에 서버를 몇 대 둘 수 있나? /27이면?",
    aliases: ["/26은 호스트 몇 개야?", "서브넷 계산은 어떻게 해?", "네트워크 주소와 브로드캐스트 주소는?", "CIDR 표기는 무엇이야?"],
    prereq: ["wrong-mask-gateway"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 접두 길이가 1 늘면 망이 반으로 쪼개집니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#subnet-calc" }, { label: "패킷이 프로세스에 닿기까지: 라우팅", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "/26은 앞 26비트가 망, 뒤 6비트가 호스트라 망 하나에 주소 2⁶ = 64개, /24 안에 4개입니다. 첫 주소(망 주소)와 끝 주소(브로드캐스트)는 못 쓰므로 서버는 62대이고, 게이트웨이도 그중 하나를 씁니다. /27은 주소 32개 × 8개 망, 망마다 30대입니다.",
        source: { label: "RFC 4632: CIDR", href: "https://www.rfc-editor.org/rfc/rfc4632" },
      },
      easy: {
        text: "접두 길이가 1 늘 때마다 망 하나가 반으로 쪼개진다고 기억하면 됩니다. /24(256개) → /25(128개씩 2개) → /26(64개씩 4개) → /27(32개씩 8개). 각 조각에서 맨 앞과 맨 뒤 두 개를 빼면 쓸 수 있는 수입니다.",
      },
      zoom: {
        text: "10.0.1.0/24를 /26 네 조각으로 나누면 경계가 64 간격으로 떨어지고, 조각마다 망 주소와 브로드캐스트 주소가 생깁니다.",
        figure: {
          kind: "flow",
          caption: "10.0.1.0/24 → /26 네 조각 (각 64주소, 쓸 수 있는 62개)",
          steps: [
            { label: "10.0.1.0/26", note: "쓸 주소 .1~.62 · 브로드캐스트 .63", tone: "accent" },
            { label: "10.0.1.64/26", note: "쓸 주소 .65~.126 · 브로드캐스트 .127" },
            { label: "10.0.1.128/26", note: "쓸 주소 .129~.190 · 브로드캐스트 .191" },
            { label: "10.0.1.192/26", note: "쓸 주소 .193~.254 · 브로드캐스트 .255" },
          ],
          links: ["+64", "+64", "+64"],
        },
      },
    },
  },
  {
    id: "slash-31",
    layer: "addressing",
    kind: "원리",
    concept: "/31과 /32",
    question: "장비 두 대를 잇는 선 하나에 /30 대신 /31을 쓰면 무엇이 달라질까? /32는 어디에 쓸까?",
    aliases: ["/31은 호스트가 0개 아니야?", "점대점 링크 주소는 몇 비트?", "/32 경로는 무엇이야?"],
    prereq: ["subnet-split"],
    deeper: [{ label: "주소·ARP·라우팅 기초: 접두 길이가 1 늘면 망이 반으로 쪼개집니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#subnet-calc" }, { label: "B300 switchless: 물리 edge와 논리 서브넷", href: "/cs/gpu/b300-switchless-network#addressing" }],
    owners: ["point-to-point-subnet-manifest"],
    tiers: {
      basic: {
        text: "/30은 주소 4개 중 망·브로드캐스트를 빼 2개를 쓰고, /31은 주소 2개를 모두 씁니다. 두 장비만 있는 점대점 선에서는 브로드캐스트가 필요 없다는 규칙(RFC 3021) 덕분이라 주소가 절반으로 줍니다. /32는 주소 하나짜리 망으로, 장비 자신을 가리키는 루프백 주소나 호스트 하나로 가는 경로에 씁니다.",
        source: { label: "RFC 3021: 31비트 접두 점대점 링크", href: "https://www.rfc-editor.org/rfc/rfc3021" },
      },
    },
  },
  {
    id: "arp-spoofing",
    layer: "addressing",
    kind: "원리",
    concept: "ARP 스푸핑과 주소 충돌",
    question: "누군가 게이트웨이인 척 ARP 응답을 보내면 무슨 일이 생기고, 같은 IP가 두 대에 있으면 어떻게 알아챌까?",
    aliases: ["ARP 스푸핑은 무엇이야?", "gratuitous ARP는 무엇이야?", "IP 충돌은 어떻게 찾아?"],
    prereq: ["arp-resolve"],
    deeper: [{ label: "주소·ARP·라우팅 기초: ARP는 응답을 의심하지 않습니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#arp-spoofing" }, { label: "보안 인프라: 구역과 흐름 정책", href: "/cs/isms-aml/isms-security-infra#zone-flow-policy" }],
    tiers: {
      basic: {
        text: "ARP에는 응답이 진짜인지 확인하는 장치가 없어, 가짜 응답을 받은 호스트는 게이트웨이로 보낼 프레임을 공격자에게 보냅니다. 같은 IP가 두 대에 있으면 ARP 테이블의 MAC이 번갈아 바뀌어 연결이 끊겼다 이어집니다. 스위치의 ARP 검사 기능이나 정적 항목으로 막고, `arping`으로 같은 IP에 답하는 MAC이 둘인지 봅니다.",
        source: { label: "RFC 5227: IPv4 주소 충돌 감지", href: "https://www.rfc-editor.org/rfc/rfc5227" },
      },
      deep: {
        text: "요청 없이 보내는 ARP(gratuitous ARP)는 '이 IP는 이제 이 MAC'이라고 알리는 정상 용도로도 쓰입니다. 이중화 장비가 전환될 때 새 주인이 이를 보내 이웃의 ARP 테이블을 고칩니다. 그래서 이를 무조건 막을 수 없고, 스위치가 DHCP로 나간 주소와 MAC 짝을 기억해 맞지 않는 응답만 버리는 방식(일부 장비의 dynamic ARP inspection)을 씁니다.",
      },
    },
  },
  {
    id: "ipv6-ndp",
    layer: "addressing",
    kind: "원리",
    concept: "IPv6 주소와 NDP",
    question: "IPv6에는 ARP가 없다. 대신 무엇이 MAC을 찾고, 인터페이스마다 왜 주소가 여러 개 붙을까?",
    aliases: ["IPv6 NDP는 무엇이야?", "fe80 주소는 무엇이야?", "IPv6 서브넷은 왜 /64야?", "Neighbor Solicitation은 무엇이야?"],
    prereq: ["arp-resolve"],
    deeper: [{ label: "주소·ARP·라우팅 기초: IPv6는 ARP 대신 NDP로 이웃을 찾습니다", href: "/cs/cloud/ip-addressing-arp-routing-basics#ndp" }, { label: "패킷이 프로세스에 닿기까지: 인터페이스", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" }],
    tiers: {
      basic: {
        text: "IPv6는 NDP(이웃 발견)가 ARP 일을 합니다. 묻기(Neighbor Solicitation)를 브로드캐스트 대신 대상 주소로 계산한 멀티캐스트 그룹에 보내, 상관없는 기기는 깨우지 않습니다. 인터페이스에는 그 선 안에서만 쓰는 fe80::/10 링크 로컬 주소가 늘 붙고, 밖으로 가는 전역 주소가 따로 붙습니다.",
        source: { label: "RFC 4861: IPv6 이웃 발견", href: "https://www.rfc-editor.org/rfc/rfc4861" },
      },
      deep: {
        text: "보통 망 하나는 /64로 나누고 뒤 64비트를 장비가 스스로 정하는 자동 설정(SLAAC)에 씁니다. 라우터는 Router Advertisement로 망 접두와 기본 경로를 알리므로, 방화벽에서 ICMPv6를 통째로 막으면 이웃 발견과 경로 알림까지 끊겨 IPv6가 동작하지 않습니다. `ip -6 neigh`가 IPv6의 이웃 표이고, 브로드캐스트는 IPv6에 없습니다.",
        source: { label: "RFC 4291: IPv6 주소 구조", href: "https://www.rfc-editor.org/rfc/rfc4291" },
      },
    },
  },
];
