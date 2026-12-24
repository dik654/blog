import type { MapCard } from "./types.ts";

/**
 * 칸: 고장 좁히기. 증상의 범위부터 정하고 아래층에서 위층으로 한 칸씩 올라가며 원인을 좁히고 기록하는 자리입니다.
 * 서버 안 자원을 좁히는 순서는 /cs/cloud/linux-server-interview-incident-map에, 장애 대응 절차는 /cs/gpu/dc-incident-response에,
 * 사후 검토는 /cs/cloud/kubernetes-sre-slo-burn-rate-upgrades에 있어 링크합니다. 망 쪽 좁히는 순서·포트는 켜졌는데 안 될 때·
 * 패킷 캡처와 경로 추적은 층을 채웠습니다.
 * 근거: tcpdump(1), traceroute(8), Google SRE 책의 사후 검토 장.
 */
export const TROUBLESHOOT_CARDS: readonly MapCard[] = [
  // ── 좁히는 순서 ─────────────────────────────────────────────────
  {
    id: "no-internet-order",
    layer: "troubleshoot",
    part: "order",
    kind: "실무",
    concept: "'인터넷이 안 된다' 좁히는 순서",
    question: "'인터넷이 안 된다'는 연락을 받았다. 어떤 순서로 좁혀 갈까?",
    aliases: ["네트워크 장애 진단 순서는?", "어디부터 확인해?", "아래층부터 본다는 게 무슨 뜻이야?"],
    prereq: ["wrong-mask-gateway"],
    deeper: [
      { label: "망 고장 좁히기: 주소 하나로 여섯 칸을 내려가 봅니다", href: "/cs/cloud/network-fault-isolation#small-case" },
      { label: "리눅스 서버 장애: 증상을 자원 하나로 좁히는 순서", href: "/cs/cloud/linux-server-interview-incident-map" },
      { label: "데이터센터 장애 대응", href: "/cs/gpu/dc-incident-response" },
    ],
    tiers: {
      basic: {
        text: "먼저 범위(한 사람·한 층·전체, 언제부터, 무엇이 바뀌었나)를 정하고, 물리(링크 불·케이블) → IP·VLAN·ARP(주소를 받았나, 게이트웨이 MAC을 아나) → 게이트웨이·경로 → 방화벽·NAT → DNS·앱 순으로 올라갑니다. 한 칸이 통과해야 다음 칸을 보고, 범위가 넓을수록 공용 장비부터 봅니다.",
      },
      zoom: {
        text: "칸마다 확인하는 명령이 하나씩 있고, 처음 실패하는 칸이 원인이 있는 곳입니다.",
        figure: {
          kind: "flow",
          caption: "아래층에서 위층으로",
          steps: [
            { label: "범위", note: "누가·언제부터·무엇이 바뀌었나", tone: "accent" },
            { label: "물리", note: "링크 불, ip -br link, 케이블·포트" },
            { label: "IP·VLAN·ARP", note: "ip -br addr, 게이트웨이 MAC(ip neigh)" },
            { label: "게이트웨이·경로", note: "ping 게이트웨이, ip route get 8.8.8.8" },
            { label: "방화벽·NAT", note: "외부 IP로 TCP 연결, 기록" },
            { label: "DNS·앱", note: "dig 이름, curl -v", tone: "store" },
          ],
          links: ["좁힌 뒤", "링크 있음", "주소 있음", "경로 있음", "통과"],
        },
      },
    },
  },
  {
    id: "gw-ok-outside-fail",
    layer: "troubleshoot",
    part: "order",
    kind: "원리",
    concept: "게이트웨이는 되고 밖은 안 될 때",
    question: "게이트웨이까지 ping은 되는데 외부 IP로는 안 된다. 어디가 남았을까?",
    aliases: ["게이트웨이까지만 돼", "외부 IP로 ping이 안 돼", "사내는 되는데 인터넷이 안 돼"],
    prereq: ["no-internet-order", "snat-dnat-pat"],
    deeper: [{ label: "망 고장 좁히기: 어디까지 되는지가 남은 후보를 정합니다", href: "/cs/cloud/network-fault-isolation#reach-split" }, { label: "패킷이 프로세스에 닿기까지: 라우팅과 NAT", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks" }],
    tiers: {
      basic: {
        text: "내 서버와 첫 장비 사이는 정상이니, 그 너머의 경로(게이트웨이의 기본 경로·상위 회선), 밖으로 나갈 때의 SNAT, 경계 방화벽 정책이 남았습니다. traceroute로 몇 번째 장비에서 멈추는지 보고, 그 장비의 경로표와 NAT·정책 기록을 봅니다. 외부가 ICMP를 막는 경우도 있어 TCP 연결로도 확인합니다.",
      },
    },
  },
  {
    id: "ip-ok-name-fail",
    layer: "troubleshoot",
    part: "order",
    kind: "원리",
    concept: "IP는 되고 이름은 안 될 때",
    question: "IP 주소로는 접속되는데 도메인 이름으로는 안 된다. 무엇을 볼까?",
    aliases: ["도메인만 안 돼", "DNS 문제인지 어떻게 알아?", "dig와 nslookup으로 무엇을 봐?"],
    prereq: ["no-internet-order", "dns-resolve"],
    deeper: [
      { label: "망 고장 좁히기: 어디까지 되는지가 남은 후보를 정합니다", href: "/cs/cloud/network-fault-isolation#reach-split" },
      { label: "패킷이 프로세스에 닿기까지: 이름 해석 추적", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#resolver-trace" },
      { label: "DNS에서 사설 데이터까지 요청 경로", href: "/cs/cloud/cloud-networking-request-path" },
    ],
    tiers: {
      basic: {
        text: "이름 해석입니다. resolv.conf의 해석기에 닿는지(UDP·TCP 53이 막히지 않았나), `dig 이름`의 답이 맞는지, `dig @다른해석기 이름`으로 해석기 문제인지 기록 문제인지를 가립니다. /etc/hosts가 먼저 쓰이는지, 캐시된 옛 답인지도 봅니다. 해석 과정은 링크한 글에 있습니다.",
      },
    },
  },
  {
    id: "port-up-no-traffic",
    layer: "troubleshoot",
    part: "order",
    kind: "실무",
    concept: "포트는 Up인데 통신이 안 될 때",
    question: "스위치 포트는 Up인데 그 서버가 아무와도 통신하지 못한다. 무엇을 차례로 볼까?",
    aliases: ["링크는 올라왔는데 안 돼", "포트 Up인데 MAC이 안 보여", "duplex mismatch는 무엇이야?", "CRC 오류가 올라가"],
    prereq: ["no-internet-order", "vlan-config-verify", "stp-root"],
    deeper: [
      { label: "망 고장 좁히기: 포트는 Up인데 통신이 안 될 때 보는 일곱 가지", href: "/cs/cloud/network-fault-isolation#port-up" },
      { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" },
      { label: "랙 앞 현장 실무", href: "/cs/gpu/dc-rack-floor-practice" },
    ],
    tiers: {
      basic: {
        text: "포트의 VLAN(맞는 VLAN인가), MAC 테이블(서버 MAC을 배웠나), ARP(게이트웨이 MAC을 아나), STP(포트가 막힘 상태인가), ACL(포트에 걸린 필터), 포트 보안(위반으로 버리는 중인가), 인터페이스 오류(CRC·duplex 불일치) 순으로 봅니다. 링크 불은 전기 신호만 말해 줍니다.",
      },
      deep: {
        text: "CRC 오류가 오르면 케이블·광 모듈·커넥터 오염을 의심하고 교체로 확인합니다. 한쪽은 자동 협상, 다른 쪽은 고정이면 duplex가 어긋나 통신은 되지만 매우 느리고 충돌 카운터가 오릅니다. 이 고장은 주로 10·100Mbps 구리선 이야기이고, 1Gbps 구리선은 표준이 자동 협상을 요구해 드뭅니다. 포트 보안이 '버리기' 모드면 포트는 Up인 채 위반 프레임만 사라져 특히 찾기 어려우니 위반 카운터를 봅니다.",
      },
    },
  },
  {
    id: "ping-not-health",
    layer: "troubleshoot",
    part: "order",
    kind: "원리",
    concept: "ping 성공 ≠ 정상",
    question: "모든 서버에 ping이 되니 망은 정상이라고 말해도 될까?",
    aliases: ["ping이 되면 정상이야?", "ping 손실 1%는 괜찮아?", "장비가 ping에 늦게 답해"],
    prereq: ["ping-ok-https-fail"],
    deeper: [{ label: "망 고장 좁히기: ping 성공은 작은 ICMP가 한 번 오갔다만 뜻합니다", href: "/cs/cloud/network-fault-isolation#ping-limits" }, { label: "관측과 온콜", href: "/cs/cloud/observability-oncall" }],
    tiers: {
      basic: {
        text: "안 됩니다. ping은 작은 ICMP가 오갔다는 것만 말하고, 서비스 포트·큰 패킷·짧은 폭주의 손실·특정 흐름만 타는 고장 난 경로(ECMP·묶음의 선 하나)는 놓칩니다. 장비는 ping 응답을 낮은 우선순위로 처리해 늦게 답하기도 합니다. 서비스 포트 연결과 실제 요청으로 확인합니다.",
      },
    },
  },

  // ── 패킷을 직접 보기 ─────────────────────────────────────────────
  {
    id: "tcpdump-where",
    layer: "troubleshoot",
    part: "tools",
    kind: "실무",
    concept: "패킷 캡처 위치",
    question: "클라이언트는 보냈다는데 서버는 못 받았다고 한다. tcpdump를 어디에서 어떤 조건으로 잡아야 할까?",
    aliases: ["tcpdump는 어떻게 써?", "패킷 캡처는 어디서 해?", "캡처 필터는 어떻게 걸어?", "운영 서버에서 캡처해도 돼?"],
    prereq: ["syn-retry-vs-rst"],
    deeper: [
      { label: "망 고장 좁히기: tcpdump는 어디까지 갔는가를 보려고 겁니다", href: "/cs/cloud/network-fault-isolation#capture" },
      { label: "Kubernetes 패킷 경로: 경계마다 확인", href: "/cs/cloud/kubernetes-network-packet-path#evidence" },
      { label: "TIME_WAIT·출발 포트·listen 대기열: 좁히는 순서", href: "/cs/cloud/linux-tcp-time-wait-ports-backlog#triage" },
    ],
    tiers: {
      basic: {
        text: "양 끝에서 동시에 잡고, 필요하면 중간 장비(방화벽 앞뒤)에서도 잡아 '어디까지 갔는가'를 봅니다. 서버에서 SYN이 보이면 서버 안 문제, 안 보이면 바깥 경로입니다. `tcpdump -ni eth0 'host 10.0.0.5 and tcp port 443'`처럼 주소·포트로 좁히고, -n으로 이름 해석을 꺼 캡처가 DNS를 만들지 않게 합니다.",
        source: { label: "tcpdump(1) 설명서", href: "https://www.tcpdump.org/manpages/tcpdump.1.html" },
      },
      deep: {
        text: "운영 서버에서는 `-c` 개수나 `-G`·`-W` 회전으로 크기를 묶고, `-w` 파일로 저장해 다른 곳에서 엽니다. 캡처 파일에는 비밀번호·개인정보가 담길 수 있으니 보관과 공유를 제한합니다. NIC가 체크섬 계산을 하드웨어에 넘기면 보내는 쪽 캡처에 '잘못된 체크섬'이 보일 수 있는데, 실제 오류가 아닌 경우가 많습니다.",
      },
    },
  },
  {
    id: "traceroute-mtr",
    layer: "troubleshoot",
    part: "tools",
    kind: "원리",
    concept: "traceroute와 mtr",
    question: "traceroute와 mtr은 경로의 각 장비를 어떻게 찾고, 중간 한 줄의 손실을 왜 그대로 믿으면 안 될까?",
    aliases: ["traceroute는 어떻게 동작해?", "mtr에서 중간만 손실이 보여", "별표(*)는 무슨 뜻이야?", "TTL은 무엇이야?"],
    prereq: ["lpm-pick"],
    deeper: [{ label: "망 고장 좁히기: traceroute와 mtr은 마지막 줄부터 읽습니다", href: "/cs/cloud/network-fault-isolation#traceroute" }, { label: "패킷이 프로세스에 닿기까지: 라우팅", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "TTL을 1, 2, 3…으로 늘려 보내면 TTL이 0이 되는 장비가 '시간 초과' ICMP를 돌려보내므로, 그 응답 주소를 차례로 적어 경로를 그립니다. mtr은 이를 계속 반복해 장비별 손실과 지연을 보여 줍니다. 장비는 ICMP 응답을 낮은 우선순위로 만들어서, 중간 한 줄만 손실이고 그 뒤가 깨끗하면 실제 손실이 아닙니다.",
        source: { label: "traceroute(8) 설명서", href: "https://man7.org/linux/man-pages/man8/traceroute.8.html" },
      },
      deep: {
        text: "진짜 손실은 그 줄부터 끝까지 이어집니다. 기본 UDP나 ICMP가 막힌 경로에서는 TCP로 추적(`traceroute -T -p 443`, `mtr --tcp`)해 서비스와 같은 길을 봅니다. ECMP가 있으면 흐름마다 다른 길을 타서 추적할 때마다 경로가 달라 보이고, 별표(*)는 그 장비가 응답하지 않았다는 뜻일 뿐 고장이라는 뜻은 아닙니다.",
      },
    },
  },

  // ── 기록 ────────────────────────────────────────────────────────
  {
    id: "incident-record",
    layer: "troubleshoot",
    part: "record",
    kind: "실무",
    concept: "장애 기록",
    question: "장애를 고친 뒤 남기는 기록에는 무엇이 들어가야 다음에 더 빨리 고칠 수 있을까?",
    aliases: ["장애 보고서 양식은?", "사후 검토는 어떻게 써?", "타임라인은 왜 남겨?", "비난 없는 사후 검토는 무엇이야?"],
    prereq: ["no-internet-order"],
    deeper: [
      { label: "망 고장 좁히기: 고친 뒤에는 일곱 칸으로 적습니다", href: "/cs/cloud/network-fault-isolation#incident-record" },
      { label: "Kubernetes SRE: 사후 검토", href: "/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#postmortem" },
      { label: "데이터센터 장애 대응", href: "/cs/gpu/dc-incident-response" },
    ],
    tiers: {
      basic: {
        text: "시각이 붙은 흐름(발생·감지·조치·복구), 영향(누가 얼마 동안 무엇을 못 했나), 원인과 그 근거, 잘된 것과 늦어진 지점, 다시 안 생기게 할 일(담당자·기한)입니다. 사람을 탓하지 않고 '왜 그 판단이 그때는 합리적이었나'를 적어야 다음에도 솔직한 기록이 모입니다.",
        source: { label: "Google SRE 책: 사후 검토 문화", href: "https://sre.google/sre-book/postmortem-culture/" },
      },
    },
  },
];
