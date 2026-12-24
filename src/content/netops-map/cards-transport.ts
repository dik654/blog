import type { MapCard } from "./types.ts";

/**
 * 칸: 전송과 패킷 크기. TCP 연결이 열리고 패킷 크기가 경로 전체에서 맞아야 하는 자리입니다.
 * 3-way handshake와 listen 대기열은 /cs/cloud/linux-tcp-time-wait-ports-backlog에 있어 짧게 두고 그림만 더했습니다.
 * 근거: RFC 9293(TCP), RFC 768(UDP), RFC 1191(Path MTU Discovery), RFC 2923(PMTUD 블랙홀), ss(8) 설명서.
 */
export const TRANSPORT_CARDS: readonly MapCard[] = [
  {
    id: "ping-ok-https-fail",
    layer: "transport",
    kind: "실무",
    concept: "ping은 되는데 HTTPS가 안 될 때",
    question: "서버로 ping은 되는데 HTTPS 접속이 안 된다. ping이 확인해 준 것과 안 해 준 것은?",
    aliases: ["ping 되면 네트워크는 정상이야?", "포트 443만 안 열려", "curl은 멈추는데 ping은 돼"],
    prereq: ["tcp-handshake"],
    deeper: [
      { label: "망 고장 좁히기: ping 성공은 작은 ICMP가 한 번 오갔다만 뜻합니다", href: "/cs/cloud/network-fault-isolation#ping-limits" },
      { label: "TIME_WAIT·출발 포트·listen 대기열: 좁히는 순서", href: "/cs/cloud/linux-tcp-time-wait-ports-backlog#triage" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
    ],
    tiers: {
      basic: {
        text: "ping은 ICMP 작은 패킷이 IP로 오갔다는 것만 확인합니다. TCP 443이 방화벽에서 막혔는지, 서버 프로그램이 443을 듣고 있는지, TLS 인증서가 맞는지, 큰 패킷이 지나가는지는 모릅니다. `curl -v https://…`로 연결·TLS·응답 중 어디서 멈추는지 보고, 서버에서는 `ss -ltnp`로 443을 듣는 프로그램을 봅니다.",
      },
      zoom: {
        text: "HTTPS 요청 하나는 ping이 지나는 층보다 위의 단계 넷을 더 지나야 합니다. 멈춘 단계가 곧 다음에 볼 곳입니다.",
        figure: {
          kind: "flow",
          caption: "ping 다음에 남은 단계",
          steps: [
            { label: "ICMP 왕복 (ping)", note: "IP 경로가 있다는 것만", tone: "muted" },
            { label: "TCP 443 연결", note: "방화벽·NAT·listen 여부", tone: "accent" },
            { label: "TLS handshake", note: "인증서 체인·이름·시간", tone: "base" },
            { label: "큰 응답 전송", note: "MTU가 경로 전체에서 맞나", tone: "warn" },
            { label: "HTTP 응답 코드", note: "앱 자체의 오류" },
          ],
          links: ["그다음", "연결 뒤", "암호화 뒤", "전송 뒤"],
        },
      },
    },
  },
  {
    id: "tcp-handshake",
    layer: "transport",
    kind: "원리",
    concept: "TCP 3-way handshake",
    question: "TCP 연결은 무엇을 세 번 주고받아 열릴까?",
    aliases: ["3-way handshake는 무엇이야?", "SYN·SYN-ACK·ACK는 무엇이야?", "연결이 열리는 순서는?"],
    prereq: [],
    deeper: [{ label: "TIME_WAIT·출발 포트·listen 대기열", href: "/cs/cloud/linux-tcp-time-wait-ports-backlog#listen-queues" }],
    tiers: {
      basic: {
        text: "클라이언트가 SYN(내 시작 번호), 서버가 SYN-ACK(받았다 + 내 시작 번호), 클라이언트가 ACK(받았다)를 보내면 연결이 열립니다. 양쪽이 서로의 시작 번호를 확인해야 이후 데이터의 순서와 재전송을 맞출 수 있기 때문입니다. 서버는 이 과정의 연결을 listen 대기열에 두며, 대기열이 차면 SYN을 버립니다.",
        source: { label: "RFC 9293: TCP", href: "https://www.rfc-editor.org/rfc/rfc9293" },
      },
      zoom: {
        text: "세 번의 교환이 끝나야 서버 프로그램의 accept()가 연결을 받고, 그 뒤에 HTTP나 TLS 데이터가 오갑니다.",
        figure: {
          kind: "flow",
          caption: "클라이언트 ↔ 서버 443",
          steps: [
            { label: "클라이언트 → SYN", note: "시작 번호 x", tone: "accent" },
            { label: "서버 → SYN-ACK", note: "x+1 받았음 · 서버 시작 번호 y", tone: "store" },
            { label: "클라이언트 → ACK", note: "y+1 받았음 → 연결 열림", tone: "accent" },
            { label: "서버 accept()", note: "listen 대기열에서 꺼냄 → 데이터 시작" },
          ],
          links: ["→ 서버", "→ 클라이언트", "→ 서버"],
        },
      },
    },
  },
  {
    id: "syn-retry-vs-rst",
    layer: "transport",
    kind: "실무",
    concept: "SYN 반복과 RST",
    question: "클라이언트가 SYN만 계속 다시 보내는 경우와 RST를 바로 받는 경우는 각각 무엇을 뜻할까?",
    aliases: ["connection refused와 timed out 차이는?", "RST가 오면 무엇이 문제야?", "SYN_SENT에서 멈춰 있어"],
    prereq: ["tcp-handshake"],
    deeper: [{ label: "망 고장 좁히기: 바로 거절당하는 것과 한참 뒤에 포기하는 것은 다른 고장입니다", href: "/cs/cloud/network-fault-isolation#syn-rst" }, { label: "TIME_WAIT·출발 포트·listen 대기열: 좁히는 순서", href: "/cs/cloud/linux-tcp-time-wait-ports-backlog#triage" }],
    tiers: {
      basic: {
        text: "RST를 바로 받으면 상대 호스트까지는 닿았는데 그 포트를 듣는 프로그램이 없거나 방화벽이 거부(reject) 응답을 보낸 것으로, 화면에는 'connection refused'가 뜹니다. SYN만 반복되면 응답이 아예 없는 것으로, 중간에서 버려졌거나(방화벽 drop, 경로, 돌아오는 길) 서버의 대기열이 찬 것이고 'timed out'이 됩니다.",
      },
      deep: {
        text: "재전송 간격은 1초, 2초, 4초처럼 두 배씩 늘어나 Linux 기본값(tcp_syn_retries 6)이면 약 127초 뒤에 포기하므로 timed out은 오래 걸리고, refused는 즉시 옵니다. reject로 설정한 방화벽이 대신 답하면 서버가 살아 있어도 refused처럼 보입니다. 클라이언트에서 `ss -tn state syn-sent`로 멈춘 연결을, 서버에서 `tcpdump -ni any 'tcp port 443'`으로 SYN이 들어오기는 하는지를 봅니다. 들어오는데 답이 없으면 서버 안(대기열·로컬 방화벽), 안 들어오면 서버 바깥의 경로나 방화벽입니다.",
        source: { label: "tcp(7) 설명서: tcp_syn_retries", href: "https://man7.org/linux/man-pages/man7/tcp.7.html" },
      },
    },
  },
  {
    id: "tcp-vs-udp",
    layer: "transport",
    kind: "원리",
    concept: "TCP와 UDP",
    question: "TCP와 UDP는 무엇을 보장하고 무엇을 보장하지 않을까? DNS·syslog·영상 통화는 왜 UDP를 자주 쓸까?",
    aliases: ["UDP는 왜 써?", "TCP와 UDP 차이는?", "UDP는 연결이 없어?"],
    prereq: ["tcp-handshake"],
    deeper: [{ label: "TIME_WAIT·출발 포트·listen 대기열: RFC 9293", href: "/cs/cloud/linux-tcp-time-wait-ports-backlog#rfc-9293" }],
    tiers: {
      basic: {
        text: "TCP는 연결을 열고, 순서를 맞추고, 잃은 것을 다시 보내고, 받는 속도와 망 혼잡에 맞춰 속도를 조절합니다. UDP는 포트 번호와 검사 합만 붙여 바로 보내고 그 밖은 아무것도 보장하지 않습니다. 짧은 질문·답이거나 늦게 온 데이터가 쓸모없는 경우에는 연결을 여는 시간과 재전송 대기를 아끼려 UDP를 씁니다.",
        source: { label: "RFC 768: UDP", href: "https://www.rfc-editor.org/rfc/rfc768" },
      },
      deep: {
        text: "UDP는 연결이 없어서 방화벽·NAT가 '이 흐름이 끝났다'를 알 수 없고, 마지막 패킷 이후 시간이 지나면 기억을 지웁니다. 그래서 조용한 UDP 흐름의 응답이 중간에 끊길 수 있습니다. 순서·재전송이 필요하지만 TCP의 대기를 피하고 싶은 프로토콜(예: QUIC)은 UDP 위에서 그 기능을 스스로 구현합니다.",
      },
    },
  },
  {
    id: "mtu-blackhole",
    layer: "transport",
    kind: "실무",
    concept: "MTU·MSS·PMTUD",
    question: "작은 요청은 되는데 큰 응답이나 파일 전송에서 멈춘다. MTU·MSS·Path MTU Discovery 중 무엇을 의심하나?",
    aliases: ["MTU는 무엇이야?", "MSS는 어떻게 정해져?", "점보 프레임을 켰더니 일부만 안 돼", "PMTUD 블랙홀은 무엇이야?"],
    prereq: ["ping-ok-https-fail"],
    deeper: [
      { label: "망 고장 좁히기: 작은 ping은 되고 큰 전송만 멈추면 패킷 크기를 봅니다", href: "/cs/cloud/network-fault-isolation#mtu" },
      { label: "Kubernetes 패킷 경로: MTU와 밖으로 나가는 길", href: "/cs/cloud/kubernetes-network-packet-path#mtu-egress" },
      { label: "서버 네트워크 기초: 선 속도와 실제 데이터", href: "/cs/gpu/hw-network#goodput-boundary" },
    ],
    tiers: {
      basic: {
        text: "경로 중간에 한 번에 실을 수 있는 크기(MTU)가 더 작은 구간이 있는데, 그 사실을 알리는 ICMP가 방화벽에서 막힌 경우를 의심합니다. 그러면 연결과 작은 패킷은 지나가고 꽉 찬 큰 패킷만 조용히 사라집니다. `ping -M do -s <크기>`로 지나가는 최대 크기를 찾습니다.",
        source: { label: "RFC 2923: Path MTU Discovery의 TCP 문제", href: "https://www.rfc-editor.org/rfc/rfc2923" },
      },
      deep: {
        text: "이더넷 MTU 1500에서 IPv4 헤더 20바이트와 TCP 헤더 20바이트를 빼면 TCP 한 조각의 데이터(MSS)는 1460바이트이고, 양쪽이 연결을 열 때 이 값을 알립니다. PMTUD는 '쪼개지 마라' 표시를 단 패킷이 작은 구간을 만나면 라우터가 '쪼개야 함, 여기 MTU는 얼마' ICMP를 돌려보내는 방식입니다. 이 ICMP를 허용하거나, 경계 장비에서 MSS를 줄여 쓰거나(MSS clamping), 구간마다 MTU를 같게 맞춥니다.",
        source: { label: "RFC 1191: Path MTU Discovery", href: "https://www.rfc-editor.org/rfc/rfc1191" },
      },
      zoom: {
        text: "점보 프레임(흔히 9000 안팎, 장비마다 상한 다름)을 켠 서버와 1500인 구간이 섞이면 큰 패킷만 그 구간에서 막힙니다.",
        figure: {
          kind: "flow",
          caption: "큰 패킷 하나가 작은 구간을 만날 때",
          steps: [
            { label: "서버: 9000바이트 패킷", note: "'쪼개지 마라' 표시", tone: "base" },
            { label: "라우터: 다음 구간 MTU 1500", note: "못 보냄 → 버림", tone: "warn" },
            { label: "ICMP '쪼개야 함, MTU 1500'", note: "서버에게 돌려보냄", tone: "accent" },
            { label: "방화벽이 ICMP를 막으면", note: "서버는 모른 채 재전송 → 멈춤", tone: "warn" },
          ],
          links: ["전송", "알림", "중간에서"],
        },
      },
    },
  },
];
