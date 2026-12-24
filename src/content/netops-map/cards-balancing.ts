import type { MapCard } from "./types.ts";

/**
 * 칸: 부하 분산. 주소 하나(VIP) 뒤에 서버 여러 대를 두는 자리입니다. 지시서의 주제 목록에는 없었지만,
 * 서버를 두 대 이상으로 늘리는 순간 방화벽·NAT 바로 다음에 만나는 장비라서 넣었습니다(범위표 근거 참고).
 * 블로그에는 앞문(부하 분산기)이 상태 검사를 통과한 앱으로 요청을 넘긴다는 설명이
 * /cs/cloud/cloud-networking-request-path에 있고, AI 추론 복제본 라우팅은 AI 지도의 cluster 칸에 있습니다.
 * 근거: RFC 7239(Forwarded 헤더), PROXY protocol 명세, Kubernetes Service 문서.
 * 제품 이름 대신 'L4 부하 분산기', 'L7 프록시'처럼 역할로 적습니다.
 */
export const BALANCING_CARDS: readonly MapCard[] = [
  {
    id: "lb-health-check",
    layer: "balancing",
    kind: "실무",
    concept: "상태 검사와 빼내기",
    question: "부하 분산기 뒤 서버 한 대를 점검하려고 뺀다. 상태 검사와 연결 비우기(drain)는 각각 무엇을 하나?",
    aliases: ["health check는 무엇을 봐?", "서버를 무중단으로 빼려면?", "connection draining은 무엇이야?", "상태 검사가 통과하는데 요청이 실패해"],
    prereq: ["tcp-handshake"],
    deeper: [
      { label: "L4·L7 부하 분산: 고장은 15초 뒤에 빠지고, 점검은 비우고 뺍니다", href: "/cs/cloud/l4-l7-load-balancing#health-drain" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
      { label: "Kubernetes 운영: Pod 종료와 drain", href: "/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa" },
      { label: "회로 차단기와 상태 검사", href: "/cs/ai/rate-limiting-and-reliability-patterns#circuit-breaker-health-check" },
    ],
    owners: ["circuit-breaker-and-health-check"],
    tiers: {
      basic: {
        text: "상태 검사는 부하 분산기가 서버마다 주기적으로 포트 연결이나 정해진 주소의 HTTP 응답을 확인해, 연속으로 실패한 서버에 새 요청을 보내지 않는 것입니다. 연결 비우기는 뺄 서버에 새 연결만 끊고 이미 열린 연결이 끝날 때까지 기다리는 시간입니다. 둘 다 거친 뒤에 서버를 내립니다.",
      },
      deep: {
        text: "포트만 확인하는 검사는 프로그램이 떠 있기만 하면 통과하므로, 데이터베이스 연결까지 확인하는 전용 주소를 두는 경우가 많습니다. 반대로 그 주소가 뒤쪽 공용 장치까지 깊게 확인하면 공용 장치 하나의 장애로 모든 서버가 동시에 빠집니다. 실패·복귀 판정 횟수와 간격이 곧 장애를 알아채는 시간이므로 숫자로 계산해 둡니다.",
      },
    },
  },
  {
    id: "l4-vs-l7",
    layer: "balancing",
    kind: "원리",
    concept: "L4 부하 분산과 L7 프록시",
    question: "L4 부하 분산과 L7 부하 분산(프록시)은 무엇을 보고 나누며, 각각 무엇을 할 수 없을까?",
    aliases: ["L4와 L7 로드밸런서 차이는?", "경로별로 다른 서버로 보내려면?", "VIP는 무엇이야?", "리버스 프록시는 무엇이야?"],
    prereq: ["lb-health-check", "snat-dnat-pat"],
    deeper: [
      { label: "L4·L7 부하 분산: L4는 연결을 넘기고 L7은 요청을 읽습니다", href: "/cs/cloud/l4-l7-load-balancing#l4-vs-l7" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
      { label: "Kubernetes 패킷 경로: Service와 Gateway", href: "/cs/cloud/kubernetes-network-packet-path#service-path" },
    ],
    owners: ["kubernetes-service-backend-translation"],
    tiers: {
      basic: {
        text: "L4는 VIP로 온 TCP·UDP 연결을 주소·포트만 보고 서버 하나에 넘기며, 연결 안의 내용은 보지 않습니다. L7은 연결을 직접 받아 HTTP 요청의 경로·헤더를 읽고 요청마다 서버를 고르므로, 경로별 분기·재시도·헤더 추가가 됩니다. 대신 L7은 연결을 끝까지 들고 있어 더 많은 자원을 쓰고, TLS를 풀어야 내용을 봅니다.",
      },
      zoom: {
        text: "같은 요청이 두 종류의 부하 분산기를 지날 때 연결이 몇 개 생기는지가 다릅니다.",
        figure: {
          kind: "compare",
          caption: "L4와 L7이 요청 하나를 다루는 방식",
          columns: [
            { title: "L4 (연결 전달)", tone: "base", items: ["보는 것: 주소·포트", "연결: 클라이언트 ↔ 서버 하나(중간에서 주소만 바꿈)", "가능: 빠른 전달, TCP 외 프로토콜", "불가: 경로별 분기, 요청 단위 재시도"] },
            { title: "L7 (프록시)", tone: "accent", items: ["보는 것: HTTP 경로·헤더·쿠키", "연결: 클라이언트 ↔ 프록시, 프록시 ↔ 서버 두 개", "가능: 경로 분기, 헤더 추가, 요청 재시도", "대가: TLS 해제 필요, 자원 더 씀"] },
          ],
        },
      },
    },
  },
  {
    id: "tls-termination",
    layer: "balancing",
    kind: "원리",
    concept: "TLS 종료와 원래 클라이언트 주소",
    question: "앞단 프록시에서 TLS를 풀면 무엇이 편해지고, 서버는 왜 클라이언트 주소를 잃을까?",
    aliases: ["TLS termination은 무엇이야?", "X-Forwarded-For는 무엇이야?", "서버 로그에 프록시 IP만 찍혀", "PROXY protocol은 무엇이야?"],
    prereq: ["l4-vs-l7", "tls-chain"],
    deeper: [
      { label: "L4·L7 부하 분산: TLS를 앞에서 풀면 서버는 클라이언트 주소를 잃습니다", href: "/cs/cloud/l4-l7-load-balancing#tls-client-address" },
      { label: "TLS 1.3 기초", href: "/cs/p2p/tls-fundamentals#overview" },
      { label: "날짜가 되면 터지는 것: 인증서", href: "/cs/cloud/expiry-certs-secrets-backup" },
    ],
    owners: ["tls13-secure-channel"],
    tiers: {
      basic: {
        text: "인증서와 암호화를 프록시 한곳에서 관리하고, 풀어 본 HTTP로 경로 분기와 기록을 할 수 있습니다. 대신 서버가 받는 연결은 프록시가 새로 연 것이라 출발지가 프록시 주소입니다. 그래서 프록시가 원래 주소를 HTTP 헤더(X-Forwarded-For·Forwarded)나 연결 맨 앞의 PROXY protocol로 넘기고, 서버는 믿을 수 있는 프록시가 붙인 값만 씁니다.",
        source: { label: "RFC 7239: Forwarded HTTP 확장", href: "https://www.rfc-editor.org/rfc/rfc7239" },
      },
      deep: {
        text: "클라이언트가 X-Forwarded-For를 직접 써 보낼 수 있으므로, 서버는 '마지막 믿는 프록시가 덧붙인 주소'만 원래 주소로 받습니다. 프록시와 서버 사이 구간을 다시 TLS로 감쌀지는 그 구간을 누가 볼 수 있는지로 정합니다. 서버가 인증서를 직접 들고 프록시는 L4로 그대로 넘기는 방식(TLS 통과)이면 경로 분기는 못 하지만 원래 주소는 PROXY protocol로 넘길 수 있습니다.",
        source: { label: "PROXY protocol 명세", href: "https://www.haproxy.org/download/2.9/doc/proxy-protocol.txt" },
      },
    },
  },
  {
    id: "session-persistence",
    layer: "balancing",
    kind: "원리",
    concept: "연결 유지(고정)",
    question: "로그인한 사용자가 매번 다른 서버로 가면 로그인이 풀린다. 연결 유지(sticky)는 무엇으로 같은 서버를 고르고, 무엇을 잃을까?",
    aliases: ["sticky session은 무엇이야?", "세션 고정은 IP로 해?", "서버를 늘렸는데 부하가 안 퍼져"],
    prereq: ["l4-vs-l7"],
    deeper: [{ label: "L4·L7 부하 분산: 같은 사용자를 같은 서버로: 얻는 것과 잃는 것", href: "/cs/cloud/l4-l7-load-balancing#sticky" }, { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" }],
    tiers: {
      basic: {
        text: "출발지 IP 해시나 쿠키로 같은 사용자를 같은 서버에 보냅니다. 서버 메모리에 세션을 두는 앱은 편하지만, 그 서버가 죽으면 세션이 사라지고, NAT 뒤 많은 사용자가 IP 하나로 오면 한 서버에 몰리며, 서버를 늘려도 기존 사용자는 옮겨 가지 않습니다. 세션을 공용 저장소에 두면 고정이 필요 없습니다.",
      },
    },
  },
  {
    id: "dsr",
    layer: "balancing",
    kind: "원리",
    concept: "DSR",
    question: "응답이 부하 분산기를 거치지 않고 서버에서 클라이언트로 바로 가는 DSR은 무엇을 아끼고 무엇을 포기할까?",
    aliases: ["Direct Server Return은 무엇이야?", "응답 트래픽이 로드밸런서를 지나지 않게 하려면?", "DSR에서 서버에 VIP를 왜 붙여?"],
    prereq: ["l4-vs-l7", "arp-resolve"],
    deeper: [{ label: "L4·L7 부하 분산: 응답이 분산기를 건너뛰는 DSR", href: "/cs/cloud/l4-l7-load-balancing#dsr" }, { label: "서버 네트워크 기초: 트래픽 모양", href: "/cs/gpu/hw-network#workload-contract" }],
    tiers: {
      basic: {
        text: "요청은 부하 분산기를 지나고 큰 응답은 서버가 직접 보내므로, 응답이 요청보다 훨씬 큰 서비스에서 부하 분산기의 대역을 크게 아낍니다. 서버는 VIP를 자기 루프백에 붙여 그 주소로 답하되, 같은 망에서 VIP의 ARP에는 답하지 않게 막아야 합니다. 응답을 못 보므로 L7 기능과 응답 기반 판단은 포기합니다.",
      },
    },
  },
  {
    id: "consistent-hash-lb",
    layer: "balancing",
    kind: "원리",
    concept: "Maglev 해시 표",
    question: "분산기를 여러 대로 늘려도 서버 하나가 빠질 때 연결이 거의 안 흔들리게 하려면?",
    aliases: ["Maglev 해시는 어떻게 표를 채워?", "consistent hashing과 Maglev는 무엇이 달라?", "분산기끼리 상태를 나누지 않고 같은 서버를 고르려면?"],
    prereq: ["l4-vs-l7"],
    deeper: [
      { label: "소프트웨어 L4 분산기 내부: 서버마다 선호하는 칸의 순서", href: "/cs/cloud/software-l4-balancer-internals#maglev-table" },
    ],
    owners: ["maglev-hash-lookup-table"],
    tiers: {
      basic: {
        text: "서버마다 선호하는 칸의 순서를 만들고, 서버들이 돌아가며 비어 있는 선호 칸 하나씩을 차지해 크기 소수 M짜리 표를 채웁니다. 서버별 칸 수가 최대 하나 차이라 고르고, 같은 서버 목록과 해시만 있으면 어느 분산기가 만들어도 표가 같아 상태를 나눌 필요가 없습니다.",
      },
      easy: {
        text: "M=7에 서버 A·B·C이면 표는 B, A, B, A, C, C, A(A 3칸, B 2칸, C 2칸)입니다. B를 빼면 A, A, A, A, C, C, C가 되어 B의 두 칸에 더해 한 칸이 더 바뀌어 7칸 중 3칸이 바뀌지만, 남은 서버의 칸 수는 4와 3으로 고릅니다.",
      },
      deep: {
        text: "링 위의 일관 해시나 서버별 점수 방식(Rendezvous)은 서버가 빠져도 남은 서버의 칸이 안 바뀌지만 칸 수가 고르지 않습니다. 논문의 서버 1,000대 실험(저자 평가)에서 표가 65,537칸이면 이 두 방식은 서버를 29.7%와 49.5% 더 확보해야 하고, 655,373칸이면 10.3%와 12.3%입니다. Maglev는 흔들림을 조금 내주고 고른 분산을 택하며, 이미 맺은 연결은 연결표가 지킵니다.",
      },
    },
  },
];
