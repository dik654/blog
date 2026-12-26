import type { EngineeringDepthData } from "../../cloud/EngineeringDepthBlocks";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

/**
 * hw/network 글의 도입 사례와 현장 드릴 데이터. 원래 hardwareTeachCases.network·networkFieldLab에 있던 내용을
 * 이 글만 평서체로 옮기려고 글 폴더에 두었다.
 */
const checkedAt = "2026-10-08";

export const networkTeachCase: HardwareTeachCase = {
  incidentTitle: "링크는 UP인데 실제 전송은 기대치의 4분의 1",
  incident: [
    "(가정) 양쪽 포트 화면에는 연결됨이 떴지만, 400Gb/s로 설계한 경로가 100Gb/s로 협상됐다. 그와 함께 CRC 오류와 재전송이 늘면서 애플리케이션의 p99도 길어졌다.",
    "서버 네트워크는 케이블 속도 하나로 설명되지 않는다. 한 workload의 message는 host 통로와 NIC, 여러 switch와 queue를 지나 상대 process에서 끝나므로, 어디서 기다리고 어디서 다시 보내졌는지를 따라가야 한다.",
  ],
  pathTitle: "Message는 포장되고, 길을 고르고, 줄을 선 뒤 확인을 받는다",
  path: [
    "보낼 data는 작은 단위로 잘려 interface와 다음 길을 고른다. 여러 flow가 같은 출구에 몰리면 queue가 생기고, 오류나 혼잡을 만나면 다시 보내거나 속도를 늦춘다.",
    "그러니 link rate와 유효 payload, 평균과 tail, 정상 상태와 incast·link failure는 따로 봐야 한다. Application 완료 시각과 port counter도 같은 구간에 나란히 놓는다.",
  ],
  numberTitle: "400Gb/s는 선로에 적힌 값으로 초당 50GB",
  numbers: [
    "400Gb/s를 8로 나누면 50GB/s지만, framing·protocol·흐름 제어와 동시 traffic을 아직 빼지 않은 값이다. 100Gb/s로 협상되면 출발점부터 12.5GB/s로 줄어든다.",
    "아래에서는 이 경로에 Ethernet, route, queue, oversubscription, goodput이라는 이름을 붙이고 실제 counter로 범위를 좁힌다.",
  ],
  steps: [
    { role: "이름과 주소로 상대를 정한다", result: "요청이 기대한 destination과 return path를 고른다." },
    { role: "Link와 여러 갈래 길을 지난다", result: "속도·MTU·queue·혼잡과 failure path가 workload를 받아 낸다." },
    { role: "상대 process가 payload를 마저 받는다", result: "유효 byte·tail latency·retry를 application 시각으로 확인한다." },
  ],
  whyParts: [
    "Link가 UP이라는 표시는 두 끝이 물리적으로 신호를 주고받는다는 정도의 뜻이다. 속도·경로·MTU가 맞는지, application이 성공하는지는 그 뒤에 남은 관문이다.",
    "Aggregate 처리량은 한 flow의 tail과 incast를 가릴 수 있다. Traffic matrix와 slowest flow를 함께 보지 않으면 distributed workload가 왜 기다리는지 설명하기 어렵다.",
  ],
  terms: [
    { role: "Frame을 가까운 상대에게 옮기는 규칙", name: "Ethernet link", boundary: "Link rate와 application goodput은 같지 않다." },
    { role: "목적지에 맞는 다음 길을 고르는 표", name: "Routing table", boundary: "가는 길과 돌아오는 길이 대칭이라는 보장은 없다." },
    { role: "여러 flow가 기다리는 완충 공간", name: "Queue·congestion control", boundary: "Drop이 없어도 tail latency와 head-of-line blocking은 생길 수 있다." },
  ],
  next: "속도를 판정할 때는 같은 traffic matrix에서 payload 완료율과 p99, CRC·FEC·drop·retransmit을 함께 본다.",
};

export const networkHwFieldLab: EngineeringDepthData = {
  ledgers: [
    {
      section: "mechanism",
      title: "링크 up에서 실제 request까지 이어지는 네트워크 원장",
      question: "속도·MTU·loss·route·socket을 같은 flow에서 확인하는가?",
      columns: ["층", "실물에서 확인할 것", "증거", "판정"],
      rows: [
        ["link", "speed·duplex·FEC·error", "ethtool", "physical/link health"],
        ["L3", "address·MTU·route·neighbor", "ip", "경로·return path"],
        ["transport", "loss·retransmit·window", "ss/iperf", "TCP 병목"],
        ["application", "DNS·TLS·HTTP timing", "dig/curl/trace", "network와 app 분리"],
      ],
      conclusion: "link up은 출발점일 뿐이다. 같은 5-tuple의 route·counter·socket·application timing을 이어 놓아야 병목이 어디인지 말할 수 있다.",
    },
  ],
  evidence: [
    {
      section: "source",
      eyebrow: "실물 확인",
      title: "인터페이스 한 개에서 물리 오류와 TCP 재전송을 잇기",
      question: "bandwidth가 낮을 때 cable·MTU·congestion·application 중 무엇부터 볼지 정할 수 있는가?",
      body: "iperf3는 자신이 소유한 두 endpoint 사이에서만 돌리고 production traffic과 분리한다. 비교할 값은 실행 전후의 counter 차이(delta)다.",
      language: "shell",
      command: "ethtool <iface>\nethtool -S <iface> | grep -Ei 'err|drop|discard|crc|fec'\nip -s link show dev <iface>\nip route get <peer-ip>\nss -ti dst <peer-ip>\niperf3 -c <peer-ip> -P 8 -t 30 --json",
      normal: {
        label: "정상 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nSpeed=400000Mb/s FEC=RS\nCRC delta=0 retrans delta≈0\niperf aggregate within accepted baseline",
        reading: "link 조건과 counter가 안정된 상태에서, 같은 parallelism으로 잰 baseline과 비교한다.",
      },
      failure: {
        label: "실패 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nSpeed=100000Mb/s expected=400000\nrx_crc_errors +8240\nTCP retrans +1912",
        reading: "application tuning은 멈추고 optic·cable·port configuration·FEC·negotiated speed부터 고친다.",
      },
    },
  ],
  sources: [
    { label: "Linux ethtool", href: "https://docs.kernel.org/networking/ethtool-netlink.html", claim: "link mode·statistics·FEC를 조회하는 kernel interface를 확인했다.", checkedAt },
    { label: "Linux iproute2", href: "https://man7.org/linux/man-pages/man8/ip-route.8.html", claim: "route lookup과 selected path 출력이 뜻하는 바를 확인했다.", checkedAt },
    { label: "Linux ss", href: "https://man7.org/linux/man-pages/man8/ss.8.html", claim: "socket state와 internal TCP information을 조회할 수 있는 범위를 확인했다.", checkedAt },
    { label: "iperf3", href: "https://software.es.net/iperf/", claim: "parallel stream·duration·JSON 결과를 포함한 active throughput test 방법을 확인했다.", checkedAt },
    { label: "RFC 8201", href: "https://www.rfc-editor.org/rfc/rfc8201", claim: "Path MTU discovery와 packet-too-big 처리의 표준 동작을 확인했다.", checkedAt },
  ],
};
