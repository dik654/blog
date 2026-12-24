import type { MapCard } from "./types.ts";

/**
 * 칸: 지켜보기. 장비·서버 상태를 주기적으로 묻고, 이벤트를 모으고, 선을 넘으면 사람을 부르는 자리입니다.
 * 경보 설계·감시가 함께 꺼지는 문제는 /cs/cloud/observability-oncall에, 서버 관측 도구는
 * /cs/cloud/linux-observability-proc-psi-perf-ebpf에 있어 링크합니다. SNMP·syslog·낮은 사용률의 드롭·지연 용어는 층을 채웠습니다.
 * AI 추론 지도의 percentile 카드(지연은 평균 대신 p99)와 겹치지 않게, 이 칸은 망 쪽 숫자만 다룹니다.
 * 근거: RFC 3416(SNMP PDU·trap), RFC 3414(SNMPv3 USM), RFC 5424(syslog), RFC 3393(지연 변동).
 */
export const WATCH_CARDS: readonly MapCard[] = [
  {
    id: "what-to-watch",
    layer: "watch",
    kind: "실무",
    concept: "주기 점검 항목",
    question: "스위치·방화벽·서버를 평소에 무엇을 몇 분마다 보고, 어떤 선을 넘으면 사람을 부를까?",
    aliases: ["모니터링 항목은 무엇을 정해?", "임계값은 어떻게 정해?", "경보가 너무 많아", "평소 점검 목록은?"],
    prereq: [],
    deeper: [
      { label: "관측과 온콜: 감시가 장애와 함께 꺼지지 않게", href: "/cs/cloud/observability-oncall" },
      { label: "SRE로 서버 보기: 증상 지표와 원인 지표", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#symptom-cause" },
    ],
    tiers: {
      basic: {
        text: "링크 상태와 오르내림, 인터페이스 오류·드롭 카운터, 사용률, 장비 CPU·메모리·온도, 전원·팬, 세션 수, 디스크·메모리 여유, 인증서 남은 날짜를 봅니다. 사람을 부르는 경보는 사용자가 느끼는 증상(서비스 응답 실패·지연)과 곧 터질 것(디스크 남은 시간)에 두고, 나머지는 기록과 대시보드로 둡니다.",
      },
      deep: {
        text: "카운터는 누적값이라 직전 값과의 차이를 시간으로 나눠 비율로 봅니다. 수집 주기가 길면 짧은 폭주가 평균에 묻히고, 짧으면 장비 CPU와 저장량을 씁니다. 감시 시스템 자신이 죽었는지 알리는 장치(항상 울리는 경보가 끊기면 알림)를 두어야 장애와 함께 감시가 꺼진 것을 알아챕니다.",
      },
    },
  },
  {
    id: "snmp-poll-trap",
    layer: "watch",
    kind: "원리",
    concept: "SNMP polling과 trap",
    question: "SNMP polling과 trap은 누가 누구에게 보내고, v2c와 v3는 무엇이 다를까?",
    aliases: ["SNMP는 무엇이야?", "trap은 왜 놓칠 수 있어?", "community string은 안전해?", "SNMPv3를 써야 하는 이유는?"],
    prereq: ["what-to-watch", "tcp-vs-udp"],
    deeper: [{ label: "관측과 온콜", href: "/cs/cloud/observability-oncall" }],
    tiers: {
      basic: {
        text: "polling은 감시 서버가 주기적으로 장비에 값을 묻는 것(UDP 161)이고, trap은 장비가 일이 생기는 순간 감시 서버에 알리는 것(UDP 162)입니다. trap은 받았다는 확인이 없어 잃을 수 있으므로 polling과 함께 씁니다. v2c는 평문 community 문자열 하나로 인증하고, v3는 사용자별 인증과 암호화를 지원합니다.",
        source: { label: "RFC 3414: SNMPv3 사용자 기반 보안", href: "https://www.rfc-editor.org/rfc/rfc3414" },
      },
      deep: {
        text: "v2c의 community는 망에서 그대로 보이고 읽기 권한만으로도 장비 구성 정보가 많이 드러나므로, 관리망에서만 허용하고 감시 서버 주소로 접근을 묶습니다. v3는 인증만(authNoPriv)과 인증+암호화(authPriv)를 고를 수 있어 authPriv를 씁니다. 확인을 받는 알림(inform)도 있지만 장비마다 지원이 다릅니다.",
        source: { label: "RFC 3416: SNMP 프로토콜 동작(trap·inform)", href: "https://www.rfc-editor.org/rfc/rfc3416" },
      },
    },
  },
  {
    id: "syslog-central",
    layer: "watch",
    kind: "원리",
    concept: "syslog와 중앙 수집",
    question: "장비와 서버의 로그를 왜 한곳으로 모으고, syslog의 심각도 숫자는 어떻게 읽을까?",
    aliases: ["syslog 심각도는 무엇이야?", "로그를 중앙에 모으는 이유는?", "UDP 514 syslog는 잃어버려?", "로그 시간이 안 맞아"],
    prereq: ["what-to-watch", "ntp-sync"],
    deeper: [
      { label: "관측과 온콜", href: "/cs/cloud/observability-oncall" },
      { label: "보안 인프라: 탐지·차단·관찰", href: "/cs/isms-aml/isms-security-infra#detect-enforce-observe" },
    ],
    tiers: {
      basic: {
        text: "장비가 고장 나거나 재부팅하면 장비 안 로그가 사라지고, 여러 장비의 사건을 시간순으로 맞춰 봐야 원인이 보이기 때문입니다. syslog 심각도는 0(Emergency)부터 7(Debug)까지 숫자가 작을수록 심각합니다. 모든 장비의 시계를 NTP로 맞춰야 모은 로그의 순서를 믿을 수 있습니다.",
        source: { label: "RFC 5424: syslog 프로토콜", href: "https://www.rfc-editor.org/rfc/rfc5424" },
      },
      deep: {
        text: "전통적인 UDP 514 전송은 확인이 없어 망이 바쁠 때 로그를 잃으므로, 중요한 로그는 TCP나 TLS 전송을 씁니다. 수집 서버를 두 곳에 두고, 장비 안에도 일정량을 남겨 수집이 끊긴 동안을 메웁니다. 보관 기간과 접근 권한은 보안 규정과 함께 정합니다.",
      },
    },
  },
  {
    id: "drops-low-util",
    layer: "watch",
    kind: "실무",
    concept: "낮은 사용률의 드롭",
    question: "5분 평균 사용률은 30%인데 인터페이스 드롭 카운터가 계속 오른다. 무엇을 의심하나?",
    aliases: ["사용률이 낮은데 패킷이 버려져", "microburst는 무엇이야?", "output drop과 input error 차이는?", "QoS 큐가 차면?"],
    prereq: ["what-to-watch"],
    deeper: [
      { label: "서버 네트워크 기초: 트래픽 모양과 큐", href: "/cs/gpu/hw-network#workload-contract" },
      { label: "서버를 관측하는 도구: 포화와 오류", href: "/cs/cloud/linux-observability-proc-psi-perf-ebpf#use-grid" },
    ],
    tiers: {
      basic: {
        text: "평균이 숨기는 짧은 폭주(microburst)를 의심합니다. 여러 포트에서 같은 순간 한 포트로 몰리면 밀리초 동안 그 포트의 버퍼가 넘쳐 버려지지만, 5분 평균에는 30%로 보입니다. 드롭이 나가는 쪽(output) 큐인지, 들어오는 쪽 오류(CRC 등 물리 문제)인지부터 가릅니다.",
      },
      deep: {
        text: "나가는 큐 드롭이면 더 짧은 주기의 사용률·큐 깊이 지표를 보고, 몰리는 원인(여러 서버가 한 서버에 동시에 응답)을 찾거나 버퍼·대역을 늘립니다. 중요한 트래픽에 우선순위를 주는 QoS는 큐가 찰 때 무엇을 먼저 버릴지 정할 뿐 대역을 만들지 않습니다. CRC 오류는 사용률과 무관하게 케이블·광 모듈·포트를 의심합니다.",
      },
    },
  },
  {
    id: "bw-latency-jitter",
    layer: "watch",
    kind: "원리",
    concept: "대역·처리량·지연·지터",
    question: "대역폭, 처리량, 지연, 지터는 각각 무엇을 재는 숫자일까?",
    aliases: ["bandwidth와 throughput 차이는?", "지터는 무엇이야?", "회선이 1G인데 왜 1G가 안 나와?", "지연과 대역은 다른 거야?"],
    prereq: ["tcp-vs-udp"],
    deeper: [{ label: "서버 네트워크 기초: 선 속도와 실제 데이터", href: "/cs/gpu/hw-network#goodput-boundary" }],
    tiers: {
      basic: {
        text: "대역폭은 선이 낼 수 있는 최대 속도, 처리량은 실제로 옮긴 데이터의 속도(헤더·재전송·혼잡으로 더 낮음)입니다. 지연은 한 패킷이 도착하기까지(또는 왕복) 걸린 시간이고, 지터는 그 지연이 패킷마다 얼마나 흔들리는지입니다. 대역이 넉넉해도 지연·지터가 크면 음성·화상 통화가 끊깁니다.",
        source: { label: "RFC 3393: IP 패킷 지연 변동", href: "https://www.rfc-editor.org/rfc/rfc3393" },
      },
    },
  },
];
