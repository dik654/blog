import type { MapCard } from "./types.ts";

/**
 * 칸: 방화벽·NAT. 규칙으로 통과를 정하고, 지나간 연결을 기억하고, 주소를 바꾸는 자리입니다.
 * 연결 기억(conntrack)·NAT 위치는 /cs/cloud/linux-network-interface-route-netfilter-dns에, 상태 기반과 비상태 규칙의
 * 차이는 /cs/cloud/cloud-networking-request-path에 있어 짧게 두었습니다. 정책 순서·이중화·좁히는 순서는 층을 채웠습니다.
 * 근거: NIST SP 800-41 Rev.1(방화벽 정책 지침), RFC 3022(NAT·NAPT), RFC 4787(UDP NAT 동작),
 *       Linux conntrack 문서, RFC 7296(IKEv2), RFC 4301(IPsec 구조). VPN은 블로그 글이 원격 접속의 MFA만 다뤄
 *       터널이 오르는 단계와 원격 접속의 경로 선택을 층으로 채웠습니다. 특정 방화벽 제품 이름은 쓰지 않고, 제품마다 다른 동작은 그렇다고 밝힙니다.
 */
export const FIREWALL_CARDS: readonly MapCard[] = [
  // ── 정책 읽기 ───────────────────────────────────────────────────
  {
    id: "fw-rule-fields",
    layer: "firewall",
    part: "policy",
    kind: "실무",
    concept: "방화벽 규칙 한 줄",
    question: "방화벽 규칙 한 줄을 새로 요청받았다. 반드시 채워야 하는 칸은 무엇일까?",
    aliases: ["방화벽 정책은 무엇으로 이뤄져?", "출발지·목적지·포트만 적으면 돼?", "정책 요청서에 무엇을 적어?"],
    prereq: ["tcp-vs-udp"],
    deeper: [
      { label: "방화벽 정책·NAT·이중화: 규칙 한 줄의 칸과 읽는 순서", href: "/cs/cloud/firewall-policy-nat-ha#rule-order" },
      { label: "보안 인프라: 구역과 흐름 정책", href: "/cs/isms-aml/isms-security-infra#zone-flow-policy" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
    ],
    tiers: {
      basic: {
        text: "출발지(주소·구역), 목적지(주소·구역), 프로토콜(TCP·UDP·ICMP), 목적지 포트, 방향(들어옴·나감), 동작(허용·거부)입니다. 여기에 기록 여부, 요청자와 목적, 만료일을 함께 적어 두어야 나중에 이 규칙을 지워도 되는지 판단할 수 있습니다.",
        source: { label: "NIST SP 800-41 Rev.1: 방화벽과 정책 지침", href: "https://csrc.nist.gov/pubs/sp/800/41/r1/final" },
      },
      deep: {
        text: "출발지 포트는 보통 임시 포트라 비워 두고 목적지 포트를 적습니다. 주소는 낱개보다 이름 붙인 묶음(객체·그룹)으로 적으면 서버가 늘어도 규칙을 덜 고칩니다. 방향은 '연결을 먼저 여는 쪽'을 기준으로 적고, 연결을 기억하는 방화벽에서는 응답 방향 규칙을 따로 만들지 않습니다.",
      },
    },
  },
  {
    id: "rule-order",
    layer: "firewall",
    part: "policy",
    kind: "원리",
    concept: "규칙 순서와 any-any",
    question: "규칙은 어떤 순서로 맞춰 보고, 겹친 규칙과 any-any 허용은 왜 위험할까?",
    aliases: ["방화벽 규칙은 위에서부터 봐?", "any any 허용은 왜 안 돼?", "가려진 규칙은 무엇이야?", "기본 정책은 거부야?"],
    prereq: ["fw-rule-fields"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 규칙 한 줄의 칸과 읽는 순서", href: "/cs/cloud/firewall-policy-nat-ha#rule-order" }, { label: "보안 인프라: 구역과 흐름 정책", href: "/cs/isms-aml/isms-security-infra#zone-flow-policy" }],
    tiers: {
      basic: {
        text: "대부분의 방화벽은 위에서부터 맞춰 보다 처음 맞는 규칙 하나를 적용하고, 끝까지 안 맞으면 기본 정책(보통 거부)을 씁니다. 그래서 넓은 허용이 위에 있으면 아래의 좁은 거부는 영영 쓰이지 않습니다. any-any 허용은 모든 출발지·목적지·포트를 여는 규칙이라 임시로 넣어도 남기 쉽고 그 구역의 경계를 없앱니다.",
      },
      deep: {
        text: "점검할 때는 한 번도 맞지 않은 규칙(맞은 횟수 0), 위 규칙에 완전히 가려진 규칙, 같은 내용의 중복 규칙을 찾아 지웁니다. 순서를 바꾸는 작업은 규칙 하나를 더하는 것보다 영향이 크므로 변경 작업으로 다룹니다. 맞춰 보는 방식(처음 맞는 규칙, 가장 구체적인 규칙 등)은 제품마다 다를 수 있어 그 장비의 설명서로 확인합니다.",
      },
    },
  },

  // ── 연결을 기억하는 방화벽 ───────────────────────────────────────
  {
    id: "stateful-return",
    layer: "firewall",
    part: "state",
    kind: "실무",
    concept: "상태 기반 방화벽의 응답",
    question: "들어오는 443만 허용했는데 응답은 따로 열지 않아도 나간다. 왜일까? 비상태 규칙이면 무엇을 더 열어야 할까?",
    aliases: ["stateful과 stateless 차이는?", "응답 포트도 열어야 해?", "보안 그룹과 네트워크 ACL 차이는?"],
    prereq: ["fw-rule-fields", "tcp-handshake"],
    deeper: [
      { label: "방화벽 정책·NAT·이중화: 응답 규칙이 없어도 응답이 나가는 이유", href: "/cs/cloud/firewall-policy-nat-ha#stateful" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
      { label: "패킷이 프로세스에 닿기까지: conntrack", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#conntrack" },
    ],
    tiers: {
      basic: {
        text: "상태 기반 방화벽은 허용한 연결을 세션 표에 기억하고 그 연결의 응답을 자동으로 통과시킵니다. 비상태 규칙은 패킷 하나하나를 규칙과만 맞추므로, 응답이 돌아가는 임시 포트 범위까지 반대 방향 규칙으로 열어야 합니다. 자세한 비교는 링크한 글에 있습니다.",
      },
    },
  },
  {
    id: "session-table-full",
    layer: "firewall",
    part: "state",
    kind: "실무",
    concept: "세션 표 가득 참",
    question: "방화벽이나 서버의 세션 표가 가득 차면 어떤 증상이 나고 무엇을 볼까?",
    aliases: ["conntrack table full은 무엇이야?", "nf_conntrack_max는 무엇이야?", "새 연결만 랜덤하게 실패해"],
    prereq: ["stateful-return"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 세션 표의 줄은 시간이 지우고, 가득 차면 새 연결만 버립니다", href: "/cs/cloud/firewall-policy-nat-ha#session-table" }, { label: "패킷이 프로세스에 닿기까지: conntrack 표", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#conntrack" }],
    tiers: {
      basic: {
        text: "이미 열린 연결은 계속 되는데 새 연결이 무작위로 실패하거나 SYN이 버려집니다. Linux에서는 커널 로그의 'table full, dropping packet'과 현재 항목 수·상한(nf_conntrack_count·max)을 보고, 방화벽 장비는 세션 수·생성 속도 지표를 봅니다. 상한을 올리기 전에 무엇이 세션을 쏟아 내는지(스캔, 짧은 연결 폭주, 긴 유휴 시간)를 먼저 찾습니다.",
      },
    },
  },
  {
    id: "asymmetric-path",
    layer: "firewall",
    part: "state",
    kind: "원리",
    concept: "비대칭 경로",
    question: "가는 길과 오는 길이 서로 다른 방화벽을 지나면 왜 연결이 끊길까?",
    aliases: ["asymmetric routing은 무엇이야?", "방화벽 두 대를 나눠 지나가면?", "SYN-ACK만 보이고 연결이 안 돼"],
    prereq: ["stateful-return", "ecmp"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 가는 길과 오는 길이 다르면 끊깁니다", href: "/cs/cloud/firewall-policy-nat-ha#asymmetric" }, { label: "패킷이 프로세스에 닿기까지: conntrack", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#conntrack" }],
    tiers: {
      basic: {
        text: "상태 기반 방화벽은 SYN을 본 연결만 세션 표에 올립니다. SYN은 방화벽 A로 나가고 SYN-ACK가 방화벽 B로 돌아오면, B는 처음 보는 연결의 중간 패킷이라 버립니다. 경로 이중화·ECMP·두 회선이 섞인 곳에서 생기며, 오가는 길을 같은 방화벽으로 묶거나 두 방화벽이 세션을 나눠 갖게 합니다.",
      },
      deep: {
        text: "확인은 양쪽 방화벽의 기록에서 같은 연결이 한쪽에만 있는지, 버린 이유가 '세션 없음'인지로 합니다. 서버 쪽에서는 `ip route get <클라이언트>`로 응답이 들어온 인터페이스로 나가는지 봅니다. Linux의 출발지 검사(rp_filter)도 '들어온 인터페이스로 돌아가지 않는' 패킷을 버리므로 다중 인터페이스 서버에서 같은 증상을 냅니다.",
      },
    },
  },
  {
    id: "udp-session",
    layer: "firewall",
    part: "state",
    kind: "원리",
    concept: "UDP 세션",
    question: "연결이 없는 UDP를 방화벽·NAT는 어떻게 '세션'으로 기억하고, 언제 잊을까?",
    aliases: ["UDP도 stateful 방화벽을 지나?", "UDP 응답이 한참 뒤에 오면 버려져?", "UDP 세션 타임아웃은?"],
    prereq: ["stateful-return", "tcp-vs-udp"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 세션 표의 줄은 시간이 지우고, 가득 차면 새 연결만 버립니다", href: "/cs/cloud/firewall-policy-nat-ha#session-table" }, { label: "NAT 통과: 매핑과 필터링", href: "/cs/p2p/nat-traversal#overview" }],
    owners: ["nat-mapping-filtering-separation"],
    tiers: {
      basic: {
        text: "UDP에는 시작·끝 표시가 없어서 처음 나간 패킷으로 '주소·포트 짝' 항목을 만들고, 그 짝으로 돌아오는 패킷을 응답으로 통과시킵니다. 끝은 마지막 패킷 이후 정해진 시간이 지나면 지우는 것으로 대신합니다. 그래서 오래 조용한 UDP 흐름은 응답이 버려지고, 앱이 주기적으로 작은 패킷을 보내 항목을 살려 둡니다.",
        source: { label: "RFC 4787: UDP NAT 동작 요구 사항", href: "https://www.rfc-editor.org/rfc/rfc4787" },
      },
    },
  },

  // ── 주소 바꾸기 ─────────────────────────────────────────────────
  {
    id: "nat-port-forward",
    layer: "firewall",
    part: "nat",
    kind: "실무",
    concept: "공개 주소를 안쪽 서버로",
    question: "밖의 203.0.113.10:443을 안쪽 10.0.0.5:8443으로 보내려면 NAT와 허용 정책을 각각 어떻게 적어야 할까?",
    aliases: ["포트 포워딩은 어떻게 해?", "NAT만 만들면 열려?", "정책은 바뀐 주소로 적어, 원래 주소로 적어?"],
    prereq: ["snat-dnat-pat", "fw-rule-fields"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 주소 변환 세 가지와 포트 한도", href: "/cs/cloud/firewall-policy-nat-ha#nat" }, { label: "패킷이 프로세스에 닿기까지: netfilter와 DNAT 위치", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks" }],
    tiers: {
      basic: {
        text: "두 가지를 따로 만듭니다. 목적지를 바꾸는 DNAT 규칙(203.0.113.10:443 → 10.0.0.5:8443)과, 그 연결을 통과시키는 허용 정책입니다. NAT는 주소를 바꿀 뿐 통과를 허락하지 않습니다. 정책에 바뀌기 전 주소를 적는지 바뀐 뒤 주소를 적는지는 제품마다 달라, 그 장비의 처리 순서를 먼저 확인합니다.",
      },
      zoom: {
        text: "들어오는 패킷은 경로를 정하기 전에 목적지가 바뀌고, 응답은 세션 기억으로 출발지가 원래 공개 주소로 되돌아갑니다.",
        figure: {
          kind: "flow",
          caption: "203.0.113.10:443 → 10.0.0.5:8443 한 연결",
          steps: [
            { label: "인터넷 → 203.0.113.10:443", note: "클라이언트가 아는 주소", tone: "base" },
            { label: "DNAT", note: "목적지를 10.0.0.5:8443으로 바꾸고 세션에 기억", tone: "accent" },
            { label: "허용 정책 확인", note: "통과 여부는 정책이 정함", tone: "warn" },
            { label: "서버 10.0.0.5:8443", note: "응답은 세션 기억으로 출발지를 203.0.113.10:443으로 되돌림", tone: "store" },
          ],
          links: ["경로 결정 전", "따로", "전달"],
        },
      },
    },
  },
  {
    id: "snat-dnat-pat",
    layer: "firewall",
    part: "nat",
    kind: "원리",
    concept: "SNAT·DNAT·PAT",
    question: "SNAT, DNAT, PAT(NAPT)는 각각 무엇을 바꾸고 어디에 쓸까?",
    aliases: ["SNAT와 DNAT 차이는?", "PAT는 무엇이야?", "masquerade는 무엇이야?", "여러 서버가 공인 IP 하나로 나가려면?"],
    prereq: ["subnet-split"],
    deeper: [
      { label: "방화벽 정책·NAT·이중화: 주소 변환 세 가지와 포트 한도", href: "/cs/cloud/firewall-policy-nat-ha#nat" },
      { label: "패킷이 프로세스에 닿기까지: SNAT·DNAT 위치", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks" },
      { label: "NAT 통과: 매핑과 필터링", href: "/cs/p2p/nat-traversal#overview" },
    ],
    tiers: {
      basic: {
        text: "SNAT는 출발지 주소를 바꿔 안쪽 서버가 밖으로 나가게 하고, DNAT는 목적지 주소를 바꿔 밖에서 안쪽 서버로 들어오게 합니다. PAT(NAPT)는 출발지 포트까지 바꿔 여러 서버가 공인 주소 하나를 나눠 씁니다. Linux의 MASQUERADE는 나가는 인터페이스의 현재 주소로 바꾸는 SNAT입니다.",
        source: { label: "RFC 3022: 전통적 NAT와 NAPT", href: "https://www.rfc-editor.org/rfc/rfc3022" },
      },
      deep: {
        text: "PAT는 '공인 주소:포트 → 안쪽 주소:포트' 짝을 세션마다 만들므로, 한 목적지로 가는 동시 연결 수가 출발지 포트 수(최대 약 6만 개)에 묶입니다. 짧은 연결이 몰리면 포트가 바닥나 새 연결이 실패하고, 이때는 공인 주소를 늘리거나 연결을 재사용합니다. 서버 쪽에서는 모든 요청이 NAT 장비 주소에서 온 것처럼 보여 출발지 기반 차단·기록이 흐려집니다.",
      },
    },
  },

  // ── 열었는데 안 될 때 ────────────────────────────────────────────
  {
    id: "allowed-but-fails",
    layer: "firewall",
    part: "narrow",
    kind: "실무",
    concept: "허용했는데 안 될 때",
    question: "443 허용 규칙이 분명히 있는데 연결이 안 된다. 어떤 순서로 좁혀 갈까?",
    aliases: ["방화벽 열었는데도 안 돼", "정책은 있는데 접속이 안 돼", "어디서 막혔는지 순서대로 보려면?"],
    prereq: ["nat-port-forward", "syn-retry-vs-rst"],
    deeper: [
      { label: "방화벽 정책·NAT·이중화: 443 허용인데 안 될 때 좁히는 순서", href: "/cs/cloud/firewall-policy-nat-ha#triage" },
      { label: "TIME_WAIT·출발 포트·listen 대기열: 좁히는 순서", href: "/cs/cloud/linux-tcp-time-wait-ports-backlog#triage" },
      { label: "TLS 1.3 기초: handshake", href: "/cs/p2p/tls-fundamentals#handshake" },
    ],
    owners: ["tls13-transcript-authentication"],
    tiers: {
      basic: {
        text: "방화벽 기록 → NAT → 경로와 돌아오는 길 → 서버의 listen → TLS 순서로 봅니다. 기록에 연결이 없으면 다른 규칙이나 다른 장비에서 막힌 것이고, 허용 기록이 있으면 NAT 변환이 맞는지, 응답이 같은 길로 돌아오는지, 서버가 그 포트를 듣는지, 인증서가 맞는지를 차례로 확인합니다.",
      },
      zoom: {
        text: "한 칸씩 통과를 확인하고 넘어갑니다. 앞 칸이 통과하지 않았는데 뒤 칸을 고치면 원인을 지나칩니다.",
        figure: {
          kind: "flow",
          caption: "443 허용인데 안 될 때 좁히는 순서",
          steps: [
            { label: "1 방화벽 기록", note: "이 연결이 어느 규칙에 맞았나, 거부였나", tone: "accent" },
            { label: "2 NAT", note: "변환 규칙이 맞았나, 바뀐 주소·포트가 맞나" },
            { label: "3 경로·돌아오는 길", note: "응답이 같은 방화벽으로 돌아오나" },
            { label: "4 서버 listen", note: "ss -ltnp로 그 포트를 듣는 프로그램" },
            { label: "5 TLS", note: "인증서 체인·이름·시간", tone: "store" },
          ],
          links: ["허용 기록 있음", "변환 맞음", "길 맞음", "듣고 있음"],
        },
      },
    },
  },

  // ── 방화벽 이중화 ───────────────────────────────────────────────
  {
    id: "fw-ha-failover",
    layer: "firewall",
    part: "ha",
    kind: "실무",
    concept: "방화벽 이중화 전환",
    question: "active-standby 방화벽에서 active가 죽으면 standby는 무엇을 이어받고, 이미 열린 연결은 어떻게 될까?",
    aliases: ["방화벽 HA는 어떻게 동작해?", "하트비트는 무엇이야?", "failover 때 세션이 끊겨?", "세션 동기화는 왜 켜?"],
    prereq: ["stateful-return"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 이중화: 넘겨받는 시간과 이미 열린 연결", href: "/cs/cloud/firewall-policy-nat-ha#ha" }, { label: "데이터센터 장애 대응", href: "/cs/gpu/dc-incident-response" }],
    tiers: {
      basic: {
        text: "두 대가 하트비트로 서로의 생존을 확인하다 active의 응답이 끊기면 standby가 공유 주소(가상 IP·MAC)를 넘겨받고 이웃에게 새 위치를 알립니다. 세션 표를 평소에 동기화해 두었다면 열린 연결이 그대로 이어지고, 아니면 standby가 모르는 연결이라 버려져 클라이언트가 다시 연결해야 합니다.",
      },
      deep: {
        text: "설정과 규칙도 동기화해야 전환 뒤 정책이 같습니다. 전환 시험은 '선 뽑기·전원 끄기·프로세스 장애'처럼 실제 장애 모양별로 하고, 전환에 걸린 시간과 끊긴 세션 수를 잽니다. 원래 장비가 돌아왔을 때 주인을 되찾게 할지(선점)도 정해야 하며, 선점하면 전환이 한 번 더 일어납니다. 동기화 범위(UDP·NAT 항목 포함 여부)는 제품마다 다릅니다.",
      },
    },
  },
  {
    id: "split-brain",
    layer: "firewall",
    part: "ha",
    kind: "원리",
    concept: "split brain",
    question: "이중화한 두 장비가 서로를 못 보게 되면 왜 둘 다 active가 되고, 무엇이 망가질까?",
    aliases: ["split brain은 무엇이야?", "하트비트 선이 끊기면?", "두 대 다 마스터가 됐어"],
    prereq: ["fw-ha-failover"],
    deeper: [{ label: "방화벽 정책·NAT·이중화: 이중화: 넘겨받는 시간과 이미 열린 연결", href: "/cs/cloud/firewall-policy-nat-ha#ha" }, { label: "데이터센터 장애 대응", href: "/cs/gpu/dc-incident-response" }],
    tiers: {
      basic: {
        text: "하트비트만 끊기고 두 장비는 살아 있으면, 각자 상대가 죽었다고 보고 둘 다 공유 주소를 차지합니다. 같은 IP·MAC이 두 곳에서 응답해 스위치의 MAC 테이블과 이웃의 ARP 테이블이 흔들리고 연결이 무작위로 끊깁니다. 하트비트 선을 두 갈래 이상 두고, 제3의 판단 기준(감시 대상 주소 등)을 함께 씁니다.",
      },
    },
  },
  // ── VPN으로 잇기 ────────────────────────────────────────────────
  {
    id: "ipsec-tunnel-down",
    layer: "firewall",
    part: "vpn",
    kind: "실무",
    concept: "IPsec 터널이 안 오를 때",
    question: "본사와 지점을 잇는 IPsec 터널이 올라오지 않거나, 올라왔는데 일부 망끼리만 통신된다. 어느 단계부터 볼까?",
    aliases: ["IPsec phase 1과 phase 2는?", "IKE는 무엇이야?", "사이트 간 VPN이 안 붙어", "터널은 떴는데 일부 서버만 안 돼", "IPsec은 어떤 포트를 열어?"],
    prereq: ["fw-rule-fields", "snat-dnat-pat"],
    deeper: [{ label: "접근 통제: 망 분리와 원격 접속", href: "/cs/isms-aml/isms-access-control#network-segmentation" }],
    tiers: {
      basic: {
        text: "첫 단계에서 두 장비가 서로를 인증하고(사전 공유 키나 인증서) 암호 방식을 합의해 관리용 연결을 만듭니다. UDP 500을 쓰고 중간에 NAT가 있으면 UDP 4500으로 옮깁니다. 두 번째 단계에서 '어느 망과 어느 망 사이를 보호할지'를 합의해 실제 트래픽용 연결을 만들고, 데이터는 ESP(IP 프로토콜 50, NAT 뒤면 UDP 4500 안)로 지나갑니다. 첫 단계가 안 되면 키·암호 제안·포트를, 일부만 안 되면 양쪽의 보호 대상 망 목록을 대조합니다.",
        source: { label: "RFC 7296: IKEv2", href: "https://www.rfc-editor.org/rfc/rfc7296" },
      },
      deep: {
        text: "보호 대상 망 목록은 양쪽이 거울처럼 맞아야 해서, 한쪽에만 새 망을 더하면 그 망만 안 됩니다. 터널로 보낼 트래픽이 출구 NAT 규칙에 먼저 걸려 주소가 바뀌면 보호 대상과 어긋나므로 NAT 예외를 둡니다. 암호화 헤더만큼 실을 자리가 줄어 큰 패킷이 막히면 MTU 칸처럼 MSS를 낮춥니다. 정해진 시간마다 끊기면 양쪽 수명(lifetime)과 재협상 설정을 맞춥니다. 단계 이름은 IKEv1(Main·Quick mode)과 IKEv2가 다르고, 설정 화면의 용어는 장비마다 다릅니다.",
        source: { label: "RFC 4301: IPsec 보안 구조", href: "https://www.rfc-editor.org/rfc/rfc4301" },
      },
      zoom: {
        text: "어느 단계에서 멈췄는지에 따라 볼 곳이 갈립니다. 장비의 터널 상태 화면도 이 두 단계를 나눠 보여 줍니다.",
        figure: {
          kind: "flow",
          caption: "IPsec 터널이 오르는 두 단계",
          steps: [
            { label: "1단계: 서로 인증·암호 합의", note: "UDP 500 (NAT 뒤면 4500)", tone: "accent" },
            { label: "2단계: 보호할 망 합의", note: "본사 망 ↔ 지점 망 목록이 거울처럼 같아야", tone: "warn" },
            { label: "데이터: ESP로 암호화", note: "NAT 예외, 줄어든 MTU", tone: "store" },
          ],
          links: ["키·인증서·제안이 맞으면", "목록이 맞으면"],
        },
      },
    },
  },
  {
    id: "vpn-remote-split",
    layer: "firewall",
    part: "vpn",
    kind: "원리",
    concept: "원격 접속 VPN과 분할 터널",
    question: "집에서 붙는 원격 접속 VPN은 사이트 간 VPN과 무엇이 다르고, 모든 트래픽을 터널로 보낼지 회사 망 트래픽만 보낼지는 어떻게 정할까?",
    aliases: ["SSL VPN은 무엇이야?", "split tunnel과 full tunnel 차이는?", "VPN 붙으면 인터넷이 느려져", "VPN에서 내부 이름이 안 풀려"],
    prereq: ["ipsec-tunnel-down", "dns-resolve"],
    deeper: [{ label: "접근 통제: 망 분리와 원격 접속", href: "/cs/isms-aml/isms-access-control#network-segmentation" }],
    tiers: {
      basic: {
        text: "사이트 간 VPN은 장비 두 대가 늘 터널을 열어 망과 망을 잇고, 원격 접속 VPN은 사람의 단말이 그때그때 게이트웨이에 붙어 사용자 인증(흔히 MFA)을 받고 터널 안 주소를 받습니다. IPsec 말고 TLS 위에서 도는 방식(흔히 SSL VPN, 443 포트)도 많습니다. 전체 터널은 모든 트래픽을 회사로 보내 회사 보안 장비의 검사를 받게 하고, 분할 터널은 회사 망 경로만 터널로 보내 대역을 아끼는 대신 나머지는 그 검사를 거치지 않습니다.",
      },
      deep: {
        text: "분할 터널에서는 단말의 경로표에 회사 망 경로만 터널 쪽으로 들어가므로, 집 공유기 망과 회사 망 대역이 겹치면 가장 긴 접두 일치 규칙대로 엉뚱한 쪽으로 갑니다. 내부 이름을 풀려면 DNS 질의도 회사 쪽 해석기로 보내도록 정해야 하고, 그러지 않으면 '주소로는 되는데 이름으로는 안 된다'가 됩니다. 터널 안 주소 풀이 모자라면 새 사용자만 못 붙습니다.",
      },
    },
  },
];
