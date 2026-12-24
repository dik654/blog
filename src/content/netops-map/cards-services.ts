import type { MapCard } from "./types.ts";

/**
 * 칸: 망의 기본 서비스. 주소를 나눠 주고(DHCP), 이름을 주소로 바꾸고(DNS), 시계를 맞추고(NTP),
 * 인증서로 상대를 확인하는 자리입니다. 지시서의 주제 목록에는 "도메인이 안 될 때"만 있었지만, 이 넷은
 * 고장 좁히기 칸과 부하 분산 칸이 기대는 선행 서비스라 한 칸으로 묶었습니다(범위표 근거 참고).
 * DNS 해석 과정은 /cs/cloud/linux-network-interface-route-netfilter-dns·/cs/cloud/cloud-networking-request-path에,
 * TLS handshake는 /cs/p2p/tls-fundamentals에, 인증서 만료는 /cs/cloud/expiry-certs-secrets-backup에 있어 짧게 둡니다.
 * 근거: RFC 2131(DHCP), RFC 1034·1035(DNS), RFC 2308(부정 응답 캐시), RFC 5905(NTPv4), RFC 5280(인증서 경로).
 */
export const SERVICES_CARDS: readonly MapCard[] = [
  {
    id: "dhcp-dora",
    layer: "services",
    kind: "실무",
    concept: "DHCP와 relay",
    question: "새 서버가 부팅하면서 주소를 못 받는다. DHCP는 어떤 네 단계로 주소를 주고, 다른 VLAN의 DHCP 서버에는 어떻게 닿을까?",
    aliases: ["DORA는 무엇이야?", "DHCP relay는 왜 필요해?", "169.254 주소가 붙었어", "ip helper-address는 무엇이야?"],
    prereq: ["arp-resolve", "portfast-bpduguard"],
    deeper: [{ label: "패킷이 프로세스에 닿기까지: 인터페이스", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" }],
    tiers: {
      basic: {
        text: "Discover(주소 줄 서버 있나요, 브로드캐스트) → Offer(이 주소 어때요) → Request(그 주소 쓸게요) → Ack(확정, 임대 기간)입니다. 브로드캐스트는 VLAN을 못 넘으므로, 서버가 다른 VLAN에 있으면 게이트웨이(L3 스위치·라우터)의 relay 설정이 요청을 받아 DHCP 서버에 유니캐스트로 전달합니다. 못 받으면 OS가 169.254.x.x 주소를 스스로 붙이기도 합니다.",
        source: { label: "RFC 2131: DHCP", href: "https://www.rfc-editor.org/rfc/rfc2131" },
      },
      deep: {
        text: "좁히는 순서는 포트가 바로 열리는지(STP 대기 중이면 첫 요청이 버려짐), 그 VLAN의 게이트웨이에 relay가 있는지, DHCP 서버에 그 망의 주소 범위와 남은 주소가 있는지입니다. 서버에서 `tcpdump -ni eth0 port 67 or port 68`로 Discover가 나가고 Offer가 오는지 봅니다. 서버는 보통 주소를 고정하되, 설치 단계(네트워크 부팅)에서는 DHCP가 필요합니다.",
      },
    },
  },
  {
    id: "dns-resolve",
    layer: "services",
    kind: "원리",
    concept: "재귀 해석과 권한 서버",
    question: "서버가 이름 하나를 물으면 재귀 해석기와 권한 서버는 각각 무엇을 하고, 캐시는 어디에 쌓일까?",
    aliases: ["recursive와 authoritative 차이는?", "resolv.conf의 nameserver는 무엇이야?", "DNS 캐시는 어디에 있어?"],
    prereq: ["tcp-vs-udp"],
    deeper: [
      { label: "패킷이 프로세스에 닿기까지: 이름 해석 추적", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#resolver-trace" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
    ],
    tiers: {
      basic: {
        text: "서버는 resolv.conf에 적힌 재귀 해석기에게 묻고, 해석기는 루트 → 최상위 도메인 → 그 도메인의 권한 서버 순으로 물어 답을 받아 옵니다. 권한 서버는 자기 영역의 정답을 들고 있고, 해석기는 받은 답을 TTL 동안 캐시합니다. 캐시는 해석기뿐 아니라 OS·앱 안에도 있어, 고친 기록이 늦게 보이는 이유가 됩니다.",
        source: { label: "RFC 1034: DNS 개념과 기능", href: "https://www.rfc-editor.org/rfc/rfc1034" },
      },
    },
  },
  {
    id: "dns-ttl-change",
    layer: "services",
    kind: "실무",
    concept: "TTL과 주소 이전",
    question: "서버 주소를 옮기고 DNS 기록을 바꿨는데 일부 사용자는 한참 옛 서버로 간다. 미리 무엇을 했어야 할까?",
    aliases: ["DNS TTL은 무엇이야?", "DNS 바꾼 게 왜 바로 안 퍼져?", "옛 서버는 언제 꺼도 돼?", "없는 이름 응답도 캐시돼?"],
    prereq: ["dns-resolve"],
    deeper: [
      { label: "날짜가 되면 터지는 것: 도메인과 TTL", href: "/cs/cloud/expiry-certs-secrets-backup" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
    ],
    tiers: {
      basic: {
        text: "해석기들은 이전 답을 TTL이 끝날 때까지 씁니다. 그래서 이전하기 최소 한 TTL 전에 TTL을 짧게 낮춰 두고, 바꾼 뒤에는 옛 TTL만큼 옛 서버를 살려 둔 채 접속이 끊기는지 기록으로 확인한 다음 끕니다. '없는 이름'이라는 응답도 따로 정한 시간만큼 캐시되므로, 새 이름을 만들기 전에 미리 조회하지 않습니다.",
        source: { label: "RFC 2308: DNS 부정 응답 캐시", href: "https://www.rfc-editor.org/rfc/rfc2308" },
      },
    },
  },
  {
    id: "ntp-sync",
    layer: "services",
    kind: "원리",
    concept: "NTP와 시간 동기",
    question: "서버 시계가 몇 분 틀리면 무엇이 깨질까? NTP는 시계를 어떻게 맞출까?",
    aliases: ["NTP는 왜 필요해?", "chrony와 ntpd는 무엇이야?", "시계가 틀리면 인증서 오류가 나?", "로그 시간이 서버마다 달라"],
    prereq: ["tcp-vs-udp"],
    deeper: [
      { label: "날짜가 되면 터지는 것: 인증서", href: "/cs/cloud/expiry-certs-secrets-backup" },
      { label: "관측과 온콜", href: "/cs/cloud/observability-oncall" },
    ],
    tiers: {
      basic: {
        text: "인증서의 유효 기간 검사, 시간에 묶인 로그인 토큰, 서버들의 로그를 시간순으로 맞춰 읽는 일이 모두 시계에 기댑니다. NTP는 기준 서버와 UDP 123으로 시간을 주고받아 왕복 지연의 절반을 보정한 뒤, 큰 차이는 한 번에 맞추고 작은 차이는 시계 속도를 조금씩 바꿔 천천히 맞춥니다.",
        source: { label: "RFC 5905: NTPv4", href: "https://www.rfc-editor.org/rfc/rfc5905" },
      },
      deep: {
        text: "기준 서버는 여러 개(보통 셋 이상)를 두어 하나가 틀린 시간을 줘도 다수결로 걸러냅니다. 확인은 `chronyc tracking`(현재 오차·기준 서버)이나 `timedatectl`의 동기화 여부로 하며, 도구 이름은 배포판마다 다릅니다. 시계가 뒤로 크게 튀면 일정 작업과 시간 순서에 기대는 프로그램이 오동작하므로, 운영 중인 서버는 천천히 맞추는 쪽을 씁니다.",
      },
    },
  },
  {
    id: "tls-chain",
    layer: "services",
    kind: "실무",
    concept: "인증서 체인",
    question: "브라우저에서는 되는데 서버끼리 호출하면 '인증서를 확인할 수 없음' 오류가 난다. 인증서 체인에서 무엇이 빠졌을까?",
    aliases: ["중간 인증서는 왜 필요해?", "인증서 체인은 무엇이야?", "openssl s_client로 무엇을 봐?", "인증서 이름이 안 맞아"],
    prereq: ["ntp-sync"],
    deeper: [
      { label: "TLS 1.3 기초: handshake", href: "/cs/p2p/tls-fundamentals#handshake" },
      { label: "날짜가 되면 터지는 것: 인증서", href: "/cs/cloud/expiry-certs-secrets-backup" },
    ],
    owners: ["tls13-transcript-authentication"],
    tiers: {
      basic: {
        text: "서버가 자기 인증서만 보내고 중간 인증서를 빠뜨렸을 가능성이 큽니다. 검증하는 쪽은 서버 인증서 → 중간 → 자기가 믿는 루트까지 이어야 하는데, 브라우저는 빠진 중간을 따로 받아 오거나 기억해 두지만 서버 프로그램은 대개 그러지 않습니다. 이름(SAN)·유효 기간·시계도 함께 확인합니다.",
        source: { label: "RFC 5280: X.509 인증서 경로 검증", href: "https://www.rfc-editor.org/rfc/rfc5280" },
      },
      deep: {
        text: "`openssl s_client -connect host:443 -servername host -showcerts`로 서버가 실제로 보낸 인증서 목록과 검증 결과를 봅니다. 목록에 서버 인증서 한 장뿐이면 서버 설정의 인증서 파일에 중간 인증서를 이어 붙입니다. 한 주소에 여러 이름을 쓰면 클라이언트가 보내는 이름(SNI)에 따라 다른 인증서가 나오므로 -servername을 꼭 줍니다.",
      },
    },
  },
];
