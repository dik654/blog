import type { MapCard } from "./types.ts";

/**
 * 칸: L2 스위칭. 같은 망 안에서 스위치가 MAC 주소로 프레임을 보내는 자리입니다.
 * 블로그에는 이 칸을 정면으로 다룬 글이 아직 없어 층(쉽게·깊게·그림)을 채웠고, 이더넷 링크와 Linux bridge를
 * 다룬 글로 링크합니다.
 * 근거: IEEE 802.1Q(VLAN 태그·브리지·스패닝 트리), IEEE 802.1AX(LACP), RFC 7042(이더넷 타입 0x8100),
 *       Linux 커널 bridge·bonding 문서, RFC 3580(802.1X와 RADIUS), IEEE 802.11(무선 LAN), RFC 5416(무선 AP 제어 터널의 802.11 바인딩).
 * CLI는 특정 제품이 아니라 "Cisco IOS 계열 예시"처럼 계열로만 적고, 장비마다 명령이 다를 수 있다고 밝힙니다.
 */
export const SWITCHING_CARDS: readonly MapCard[] = [
  // ── 프레임을 보내는 법 ──────────────────────────────────────────
  {
    id: "mac-table-check",
    layer: "switching",
    part: "forward",
    kind: "실무",
    concept: "MAC 테이블 확인",
    question: "같은 스위치에 꽂은 서버 두 대가 서로 안 닿는다. 스위치의 MAC 테이블에서 무엇을 확인하나?",
    aliases: ["MAC 주소 테이블은 어떻게 봐?", "스위치가 서버 MAC을 배웠는지 어떻게 알아?", "show mac address-table로 무엇을 보나?"],
    prereq: [],
    deeper: [
      { label: "L2 스위칭 실무: 스위치는 출발지를 배우고 목적지를 찾습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#mac-learning" },
      { label: "Linux bridge가 MAC을 배우는 자리(bridge fdb)", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" },
      { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" },
    ],
    tiers: {
      basic: {
        text: "두 서버의 MAC 주소가 테이블에 있는지, 있다면 실제로 꽂은 포트와 같은 VLAN 번호로 적혀 있는지 봅니다. 아예 없으면 서버가 프레임을 한 번도 보내지 않았거나 링크가 내려간 것이고, 다른 포트나 다른 VLAN에 적혀 있으면 배선이나 포트의 VLAN 설정이 틀린 것입니다.",
      },
      deep: {
        text: "Cisco IOS 계열 예시로는 `show mac address-table address <MAC>`이고 결과에 VLAN·MAC·종류(dynamic/static)·포트가 나옵니다. 배운 항목은 한동안 프레임이 없으면 지워지며(흔한 기본값 300초, 장비마다 다름), Linux bridge에서는 `bridge fdb show`가 같은 표를 보여 줍니다. 같은 MAC이 두 포트를 오가며 바뀌면(MAC flapping) 루프나 이중 연결을 의심합니다.",
        source: { label: "Linux 커널 문서: Ethernet Bridging", href: "https://docs.kernel.org/networking/bridge.html" },
      },
      zoom: {
        text: "프레임 하나가 들어오면 스위치는 출발지 MAC을 먼저 배우고, 목적지 MAC을 찾아 그 포트로만 내보냅니다. 표에 없으면 같은 VLAN의 다른 모든 포트로 내보냅니다.",
        figure: {
          kind: "flow",
          caption: "스위치 안에서 프레임 한 개가 지나는 순서",
          steps: [
            { label: "포트 3으로 프레임 도착", note: "출발지 MAC A, 목적지 MAC B, VLAN 10" },
            { label: "출발지 학습", note: "표에 'VLAN 10 · A → 포트 3'을 적음", tone: "store" },
            { label: "목적지 조회", note: "VLAN 10에서 B를 찾음", tone: "accent" },
            { label: "있으면 그 포트 하나로", note: "없으면 VLAN 10의 다른 모든 포트로(flooding)", tone: "warn" },
          ],
          links: ["먼저", "그다음", "결과"],
        },
      },
    },
  },
  {
    id: "l2-vs-l3-switch",
    layer: "switching",
    part: "forward",
    kind: "원리",
    concept: "L2 스위치와 L3 스위치",
    question: "L2 스위치와 L3 스위치는 각각 무엇을 보고 프레임이나 패킷을 보낼까?",
    aliases: ["L3 스위치는 라우터야?", "L2와 L3 스위치 차이는?", "스위치가 라우팅도 해?"],
    prereq: ["mac-table-check"],
    deeper: [{ label: "L2 스위칭 실무: VLAN 사이는 L3 스위치의 SVI가 잇습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#svi" }, { label: "패킷이 프로세스에 닿기까지: 라우팅", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "L2 스위치는 이더넷 프레임의 목적지 MAC 주소만 보고 같은 VLAN 안에서 포트를 고릅니다. L3 스위치는 여기에 더해 IP 목적지를 보고 경로표로 다른 VLAN·다른 망으로 넘기는 라우팅을 하드웨어에서 합니다. 그래서 VLAN 사이 통신은 L3 스위치나 라우터가 있어야 됩니다.",
      },
      easy: {
        text: "L2 스위치는 같은 건물 안 우편함 번호(MAC)만 보는 배달원이고, L3 스위치는 다른 건물 주소(IP)를 보고 옆 건물로도 넘겨 주는 배달원입니다. 옆 건물로 넘길 때는 봉투 겉의 우편함 번호를 다음 건물 것으로 새로 씁니다.",
      },
    },
  },
  {
    id: "mac-vs-arp-table",
    layer: "switching",
    part: "forward",
    kind: "원리",
    concept: "MAC 테이블과 ARP 테이블",
    question: "MAC 테이블과 ARP 테이블은 각각 누가 갖고 무엇을 무엇과 짝지을까?",
    aliases: ["ARP 테이블과 MAC 테이블 차이는?", "스위치에도 ARP 테이블이 있어?", "ip neigh와 bridge fdb는 무엇이 달라?"],
    prereq: ["mac-table-check"],
    deeper: [{ label: "L2 스위칭 실무: 스위치는 출발지를 배우고 목적지를 찾습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#mac-learning" }, { label: "패킷이 프로세스에 닿기까지: 인터페이스와 bridge", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" }],
    tiers: {
      basic: {
        text: "MAC 테이블은 스위치가 갖고 'MAC 주소 → 포트'를 짝지어 어느 포트로 내보낼지 정합니다. ARP 테이블은 IP를 쓰는 호스트·라우터·L3 스위치가 갖고 'IP 주소 → MAC 주소'를 짝지어 프레임 겉에 쓸 목적지 MAC을 정합니다. 하나는 포트를 고르고, 하나는 주소를 바꿉니다.",
      },
      zoom: {
        text: "같은 통신에서 두 표가 순서대로 쓰입니다. 보내는 쪽은 ARP 테이블로 목적지 MAC을 정하고, 스위치는 MAC 테이블로 포트를 정합니다.",
        figure: {
          kind: "compare",
          caption: "두 표가 짝짓는 것",
          columns: [
            { title: "ARP 테이블", tone: "accent", items: ["갖는 곳: 호스트·라우터·L3 스위치", "IP 주소 → MAC 주소", "Linux: ip neigh", "쓰는 때: 프레임을 만들 때"] },
            { title: "MAC 테이블", tone: "store", items: ["갖는 곳: 스위치·bridge", "MAC 주소(+VLAN) → 포트", "Linux: bridge fdb show", "쓰는 때: 프레임을 내보낼 때"] },
          ],
        },
      },
    },
  },
  {
    id: "unknown-unicast-flood",
    layer: "switching",
    part: "forward",
    kind: "원리",
    concept: "flooding",
    question: "목적지 MAC을 아직 모르는 프레임을 스위치는 어떻게 처리할까?",
    aliases: ["flooding은 무엇이야?", "unknown unicast는 어디로 가?", "브로드캐스트와 flooding은 같아?"],
    prereq: ["mac-table-check"],
    deeper: [{ label: "L2 스위칭 실무: 스위치는 출발지를 배우고 목적지를 찾습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#mac-learning" }, { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "같은 VLAN의 들어온 포트를 뺀 모든 포트로 복사해 내보냅니다(flooding). 목적지가 답하면 그 출발지 MAC을 배우므로 다음부터는 한 포트로만 갑니다. 목적지가 FF:FF:FF:FF:FF:FF인 브로드캐스트는 원래 모두에게 보내는 프레임이라 항상 이렇게 퍼집니다.",
      },
      deep: {
        text: "flooding은 VLAN 경계에서 멈춥니다. 그래서 VLAN을 크게 만들수록 ARP 브로드캐스트와 모르는 목적지 프레임이 더 많은 포트에 퍼지고, 루프가 생기면 복사본이 끝없이 돌아 망 전체가 멈춥니다. MAC 테이블 항목이 사라지는 시간보다 ARP 항목이 오래 남으면, 조용한 서버로 가는 프레임이 계속 flooding되는 비대칭 현상도 생깁니다.",
      },
    },
  },

  // ── VLAN으로 나누기 ─────────────────────────────────────────────
  {
    id: "vlan-config-verify",
    layer: "switching",
    part: "vlan",
    kind: "실무",
    concept: "VLAN 설정과 확인",
    question: "새 서버 포트를 VLAN 20에 넣었다. 설정한 뒤 무엇을 쳐서 확인하나?",
    aliases: ["포트를 VLAN에 넣는 명령은?", "show vlan brief로 무엇을 봐?", "VLAN 설정이 먹었는지 어떻게 알아?"],
    prereq: ["access-trunk"],
    deeper: [{ label: "L2 스위칭 실무: 포트를 VLAN에 넣고, 세 곳을 확인하고, 저장합니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#vlan-config" }, { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "포트가 access 모드로 VLAN 20에 들어갔는지, VLAN 20이 위쪽 트렁크에서 허용되는지, 서버 MAC이 VLAN 20으로 배워졌는지를 차례로 봅니다. 확인이 끝나면 설정을 저장해야 재부팅 뒤에도 남습니다.",
      },
      deep: {
        text: "Cisco IOS 계열 예시: `interface Gi1/0/10` → `switchport mode access` → `switchport access vlan 20`. 확인은 `show vlan brief`(포트가 VLAN 20 줄에 있나), `show interfaces trunk`(위쪽 트렁크의 허용·활성 VLAN에 20이 있나), `show mac address-table vlan 20`. 저장은 `copy running-config startup-config`입니다. 명령 이름은 장비 계열과 버전마다 다르므로 그 장비의 설명서로 맞춥니다.",
      },
    },
  },
  {
    id: "access-trunk",
    layer: "switching",
    part: "vlan",
    kind: "원리",
    concept: "Access·Trunk·802.1Q",
    question: "access 포트와 trunk 포트는 무엇이 다르고, 802.1Q 태그와 native VLAN은 무엇일까?",
    aliases: ["802.1Q 태그는 무엇이야?", "트렁크 포트는 왜 필요해?", "native VLAN은 무엇이야?", "VLAN은 몇 개까지 만들 수 있어?"],
    prereq: ["unknown-unicast-flood"],
    deeper: [{ label: "L2 스위칭 실무: VLAN은 flooding의 경계이고 trunk는 번호표를 붙입니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#vlan-tag" }, { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "access 포트는 VLAN 하나에 속하고 서버와 태그 없는 프레임을 주고받습니다. trunk 포트는 스위치 사이에서 여러 VLAN을 한 선으로 나르며, 프레임마다 802.1Q 태그로 VLAN 번호를 붙입니다. native VLAN은 trunk에서 태그 없이 오가는 프레임이 속하는 VLAN입니다.",
        source: { label: "IEEE 802.1Q-2022: 브리지와 브리지 망(VLAN)", href: "https://standards.ieee.org/ieee/802.1Q/10323/" },
      },
      deep: {
        text: "802.1Q 태그는 출발지 MAC 뒤에 4바이트로 끼워집니다. 앞 2바이트는 '태그가 있다'는 표시 0x8100이고, 뒤 2바이트에 우선순위 3비트, DEI 1비트, VLAN 번호 12비트가 들어갑니다. 12비트라 0~4095인데 0과 4095는 예약돼 실제로 쓰는 번호는 1~4094입니다. 태그 4바이트만큼 프레임이 길어지므로 장비는 이를 감안한 최대 길이를 받습니다.",
        source: { label: "RFC 7042: IEEE 802 매개변수(0x8100 C-VLAN 태그)", href: "https://www.rfc-editor.org/rfc/rfc7042" },
      },
      zoom: {
        text: "trunk 위의 프레임 하나를 펼치면 MAC 주소 두 개 뒤에 태그가 끼어 있고, 받는 스위치는 이 번호로 어느 VLAN의 MAC 테이블을 볼지 정합니다.",
        figure: {
          kind: "nest",
          caption: "trunk 위 802.1Q 프레임의 앞부분",
          path: ["L2 스위칭", "VLAN으로 나누기", "trunk 프레임"],
          title: "이더넷 프레임 (태그 있음)",
          parts: [
            { label: "목적지 MAC 6바이트", tone: "muted" },
            { label: "출발지 MAC 6바이트", tone: "muted" },
            { label: "802.1Q 태그 4바이트", note: "0x8100 + 우선순위·DEI·VLAN 번호 12비트", tone: "accent" },
            { label: "원래 타입·데이터", note: "IP 패킷 등", tone: "base" },
          ],
        },
      },
    },
  },
  {
    id: "trunk-mismatch",
    layer: "switching",
    part: "vlan",
    kind: "실무",
    concept: "트렁크 불일치",
    question: "트렁크 양쪽의 허용 VLAN이나 native VLAN이 다르면 어떤 증상이 나나?",
    aliases: ["native VLAN mismatch는 무슨 문제야?", "한 VLAN만 스위치 건너편과 안 통해", "트렁크 양쪽 설정이 다르면?"],
    prereq: ["access-trunk"],
    deeper: [{ label: "L2 스위칭 실무: trunk 양쪽이 어긋나면 한 VLAN만 조용히 죽습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#trunk-mismatch" }, { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "허용 VLAN 목록이 다르면 한쪽에만 허용된 VLAN의 프레임이 건너편에서 버려져, 그 VLAN만 스위치를 건너면 안 됩니다. native VLAN이 다르면 태그 없는 프레임이 건너편에서 다른 VLAN으로 들어가 두 VLAN이 섞입니다. 링크와 다른 VLAN은 멀쩡해 보여 늦게 발견됩니다.",
      },
      deep: {
        text: "양쪽에서 trunk 상태와 허용·활성 VLAN 목록, native VLAN 번호를 나란히 놓고 비교합니다(Cisco IOS 계열 예시 `show interfaces trunk`). 일부 장비는 이웃 발견 프로토콜로 native VLAN 불일치를 로그에 경고합니다. 섞임은 보안 문제이기도 해서, native VLAN을 쓰지 않는 번호로 두거나 native에도 태그를 붙이는 설정을 쓰기도 합니다.",
      },
    },
  },
  {
    id: "svi",
    layer: "switching",
    part: "vlan",
    kind: "원리",
    concept: "SVI",
    question: "L3 스위치의 SVI(VLAN 인터페이스)는 무엇이고 서버는 왜 그 주소를 게이트웨이로 쓸까?",
    aliases: ["interface vlan 20은 무엇이야?", "VLAN 사이 라우팅은 어디서 해?", "SVI가 down이면?"],
    prereq: ["l2-vs-l3-switch", "access-trunk"],
    deeper: [{ label: "L2 스위칭 실무: VLAN 사이는 L3 스위치의 SVI가 잇습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#svi" }, { label: "패킷이 프로세스에 닿기까지: 라우팅", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#routing" }],
    tiers: {
      basic: {
        text: "SVI는 L3 스위치 안에 VLAN마다 만드는 가상의 라우터 다리입니다. VLAN 20의 SVI에 10.0.20.1을 주면 VLAN 20 서버들은 그 주소를 게이트웨이로 삼아 다른 VLAN·다른 망으로 나갑니다. 보통 그 VLAN에 살아 있는 포트가 하나도 없으면 SVI도 내려갑니다.",
      },
    },
  },
  {
    id: "running-startup",
    layer: "switching",
    part: "vlan",
    kind: "실무",
    concept: "running과 startup 설정",
    question: "스위치 설정을 바꿨는데 재부팅하니 사라졌다. 왜일까?",
    aliases: ["running-config와 startup-config 차이는?", "설정 저장은 언제 해?", "write memory는 무엇이야?"],
    prereq: [],
    deeper: [{ label: "L2 스위칭 실무: 포트를 VLAN에 넣고, 세 곳을 확인하고, 저장합니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#vlan-config" }, { label: "배포와 변경 관리: 되돌리기", href: "/cs/cloud/deploy-change-management" }],
    tiers: {
      basic: {
        text: "바꾼 설정은 메모리의 running 설정에만 들어가고, 부팅 때 읽는 startup 설정에 저장하지 않으면 재부팅으로 사라집니다. 반대로 저장하지 않은 상태는 되돌리기 수단이 되기도 해서, 변경을 확인한 뒤에 저장하고 저장 전후 설정을 백업해 둡니다.",
      },
      deep: {
        text: "Cisco IOS 계열 예시: 비교는 `show running-config`와 `show startup-config`, 저장은 `copy running-config startup-config`(또는 `write memory`)입니다. 일부 장비는 바꾼 설정을 정해진 시간 안에 확정하지 않으면 자동으로 되돌리는 기능을 두어, 원격 작업 중 접속이 끊겨도 원상태로 돌아오게 합니다. 기능 이름과 명령은 장비 계열마다 다릅니다.",
      },
    },
  },
  {
    id: "err-disabled",
    layer: "switching",
    part: "vlan",
    kind: "실무",
    concept: "err-disabled",
    question: "포트가 err-disabled 상태로 꺼졌다. 무엇을 확인하고 어떻게 살리나?",
    aliases: ["err-disabled는 왜 생겨?", "포트가 스스로 꺼졌어", "포트를 shutdown/no shutdown 하면 돼?"],
    prereq: [],
    deeper: [{ label: "L2 스위칭 실무: STP는 루트를 뽑고 남는 포트를 막습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#stp" }, { label: "랙 앞 현장 실무", href: "/cs/gpu/dc-rack-floor-practice" }],
    tiers: {
      basic: {
        text: "스위치가 보호 기능 때문에 스스로 포트를 끈 상태입니다. 로그에서 원인(BPDU 수신, 포트 보안 위반, 링크가 너무 자주 오르내림 등)을 먼저 확인해 없앤 뒤 포트를 껐다 켭니다. 원인을 두고 살리면 곧 다시 꺼지거나, 막아 두었던 루프가 실제로 생깁니다.",
      },
      deep: {
        text: "Cisco IOS 계열 예시로 `show interfaces status err-disabled`가 포트별 원인을 보여 주고, 원인을 고친 뒤 `shutdown` → `no shutdown`으로 살립니다. 원인별로 일정 시간 뒤 자동으로 살리는 복구 타이머도 있지만, 루프 방지(BPDU Guard)로 꺼진 포트를 자동 복구에 맡기면 루프가 주기적으로 되살아날 수 있어 원인을 확인한 뒤 씁니다.",
      },
    },
  },

  // ── 루프 막기 ───────────────────────────────────────────────────
  {
    id: "broadcast-storm",
    layer: "switching",
    part: "loop",
    kind: "실무",
    concept: "브로드캐스트 스톰",
    question: "케이블 하나를 더 꽂았더니 망 전체가 느려지고 스위치 CPU가 치솟는다. 무슨 일일까?",
    aliases: ["L2 루프가 생기면?", "브로드캐스트 스톰은 왜 생겨?", "선을 두 개 연결했더니 망이 멈췄어"],
    prereq: ["unknown-unicast-flood"],
    deeper: [{ label: "L2 스위칭 실무: 선 하나가 고리를 만들면 브로드캐스트가 멈추지 않습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#loop-storm" }, { label: "데이터센터 장애 대응", href: "/cs/gpu/dc-incident-response" }],
    tiers: {
      basic: {
        text: "두 스위치 사이에 길이 두 개가 생겨 L2 루프가 됐을 가능성이 큽니다. 이더넷 프레임에는 IP의 TTL 같은 수명이 없어 브로드캐스트가 고리를 끝없이 돌며 불어나고, MAC 주소가 포트 사이를 오가 테이블이 흔들립니다. 방금 꽂은 선을 뽑고 STP가 켜져 있는지 확인합니다.",
      },
      zoom: {
        text: "고리 위에서는 브로드캐스트 한 개가 양쪽 길로 복사되어 돌아오고, 돌아온 복사본이 다시 flooding되어 수가 계속 늘어납니다.",
        figure: {
          kind: "flow",
          caption: "루프에서 프레임이 불어나는 순서",
          steps: [
            { label: "서버가 ARP 브로드캐스트 1개", tone: "base" },
            { label: "스위치 A가 두 길로 복사", note: "B로 가는 선 두 개 모두", tone: "warn" },
            { label: "B가 받은 두 개를 다시 A로", note: "들어온 포트 말고 다른 포트로 flooding", tone: "warn" },
            { label: "끝없이 순환", note: "링크 대역·스위치 CPU 포화, MAC 표 흔들림", tone: "warn" },
          ],
          links: ["flooding", "flooding", "수명 없음"],
        },
      },
    },
  },
  {
    id: "stp-root",
    layer: "switching",
    part: "loop",
    kind: "원리",
    concept: "STP와 루트 브리지",
    question: "STP는 루프를 어떻게 끊고, 루트 브리지는 어떻게 정해질까? RSTP는 무엇이 빠를까?",
    aliases: ["스패닝 트리는 무엇이야?", "루트 브리지 선출 기준은?", "RSTP와 STP 차이는?", "STP가 막은 포트는 어떻게 보여?"],
    prereq: ["broadcast-storm"],
    deeper: [{ label: "L2 스위칭 실무: STP는 루트를 뽑고 남는 포트를 막습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#stp" }, { label: "서버 네트워크 기초: 이더넷 링크와 패브릭", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "스위치들이 BPDU라는 제어 프레임을 주고받아 브리지 ID(우선순위 + MAC 주소)가 가장 작은 스위치를 루트로 뽑고, 루트까지 가장 싼 길만 남겨 나머지 포트를 막습니다. 길이 끊기면 막았던 포트를 엽니다. 루트는 우선순위를 직접 낮춰 원하는 코어 스위치로 정해 둡니다.",
      },
      deep: {
        text: "처음 STP(옛 802.1D)는 포트를 여는 데 타이머를 기다려 수십 초가 걸렸습니다. RSTP(802.1w, 지금은 802.1Q에 통합)는 이웃끼리 제안·동의를 주고받아 보통 몇 초 안에 엽니다. 우선순위 기본값은 흔히 32768이라 그대로 두면 MAC이 가장 작은, 즉 오래된 스위치가 루트가 될 수 있습니다. 막힌 포트는 링크가 올라와 있어도 데이터를 보내지 않습니다.",
        source: { label: "Linux 커널 문서: Ethernet Bridging(STP)", href: "https://docs.kernel.org/networking/bridge.html" },
      },
    },
  },
  {
    id: "portfast-bpduguard",
    layer: "switching",
    part: "loop",
    kind: "실무",
    concept: "PortFast와 BPDU Guard",
    question: "서버를 꽂는 포트에 PortFast와 BPDU Guard를 함께 켜는 이유는 무엇일까?",
    aliases: ["PortFast는 무엇이야?", "BPDU Guard가 포트를 끄는 이유는?", "edge port는 무엇이야?"],
    prereq: ["stp-root"],
    deeper: [{ label: "L2 스위칭 실무: STP는 루트를 뽑고 남는 포트를 막습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#stp" }, { label: "랙 앞 현장 실무", href: "/cs/gpu/dc-rack-floor-practice" }],
    tiers: {
      basic: {
        text: "PortFast(표준 이름은 edge port)는 서버처럼 루프를 만들 수 없는 끝 포트를 STP 대기 없이 바로 열어, 부팅한 서버가 DHCP를 기다리다 실패하지 않게 합니다. BPDU Guard는 그 포트로 스위치의 BPDU가 들어오면 포트를 꺼 버려, 누가 거기에 스위치를 꽂아 루프를 만드는 것을 막습니다.",
      },
    },
  },

  // ── 링크 묶기 ───────────────────────────────────────────────────
  {
    id: "lacp-single-flow",
    layer: "switching",
    part: "bundle",
    kind: "실무",
    concept: "묶은 링크와 흐름 하나",
    question: "10G 선 두 개를 LACP로 묶었는데 파일 복사 하나는 10G를 넘지 못한다. 왜일까?",
    aliases: ["링크를 묶으면 속도가 두 배야?", "LACP 해시 분산은 어떻게 해?", "본딩했는데 한 연결은 안 빨라"],
    prereq: [],
    deeper: [{ label: "L2 스위칭 실무: 묶은 링크는 흐름마다 선 하나를 고릅니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#lacp" }, { label: "서버 네트워크 기초: ECMP와 경로 분산", href: "/cs/gpu/hw-network#fabric-oversubscription" }],
    tiers: {
      basic: {
        text: "묶은 링크는 프레임을 한 줄씩 번갈아 보내지 않고, 주소·포트로 만든 해시값으로 흐름마다 선 하나를 고릅니다. 같은 흐름의 순서가 뒤바뀌지 않게 하려는 것입니다. 그래서 연결 하나는 선 하나의 속도가 상한이고, 흐름이 여러 개여야 전체 대역을 씁니다.",
      },
      deep: {
        text: "해시에 무엇을 넣을지는 설정입니다. MAC만 쓰면 같은 게이트웨이로 가는 흐름이 모두 한 선에 몰리고, IP와 포트까지 넣으면 더 고르게 퍼집니다. Linux bonding은 xmit_hash_policy로 layer2·layer2+3·layer3+4를 고르고, 스위치 쪽 해시는 스위치가 따로 정합니다. 흐름이 몇 개 안 되면 해시가 고르게 나뉜다는 보장도 없습니다.",
        source: { label: "Linux 커널 문서: bonding(xmit_hash_policy)", href: "https://docs.kernel.org/networking/bonding.html" },
      },
      zoom: {
        text: "흐름 세 개가 묶음에 들어오면 해시값에 따라 선이 정해지고, 한 흐름은 끝까지 같은 선을 탑니다.",
        figure: {
          kind: "flow",
          caption: "흐름마다 선 하나를 고르는 순서",
          steps: [
            { label: "흐름 1·2·3 도착", note: "출발지·목적지 IP와 포트가 서로 다름" },
            { label: "해시 계산", note: "고른 필드로 값 하나를 만듦", tone: "accent" },
            { label: "값을 선 수로 나눈 나머지", note: "흐름 1·3 → 선 A, 흐름 2 → 선 B", tone: "store" },
            { label: "흐름 하나의 상한 = 선 하나", note: "파일 복사 1개는 10G를 못 넘음", tone: "warn" },
          ],
          links: ["필드 선택", "선 결정", "결과"],
        },
      },
    },
  },
  {
    id: "lacp-etherchannel",
    layer: "switching",
    part: "bundle",
    kind: "원리",
    concept: "LACP와 정적 묶음",
    question: "LACP로 묶는 것과 협상 없이 정적으로 묶는 것은 무엇이 다를까?",
    aliases: ["EtherChannel은 무엇이야?", "LACP active와 passive는?", "802.3ad는 무엇이야?", "Linux bonding mode 4는?"],
    prereq: ["lacp-single-flow"],
    deeper: [{ label: "L2 스위칭 실무: 묶은 링크는 흐름마다 선 하나를 고릅니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#lacp" }, { label: "서버 네트워크 기초: 이더넷 링크", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "LACP(IEEE 802.1AX, 옛 802.3ad)는 양쪽이 제어 프레임을 주고받아 '같은 상대의 같은 묶음'인지 확인한 선만 묶고, 응답이 끊긴 선은 빼냅니다. 정적 묶음은 확인 없이 묶으므로 한쪽 배선이 잘못돼도 계속 보내 프레임이 사라질 수 있습니다. 양쪽 속도·VLAN 설정이 같아야 하고 최소 한쪽은 active여야 협상이 시작됩니다.",
        source: { label: "IEEE 802.1AX-2020: 링크 묶음(LACP)", href: "https://standards.ieee.org/ieee/802.1AX/6768/" },
      },
      deep: {
        text: "Linux에서는 bonding의 802.3ad 모드(mode 4)가 LACP이고, `cat /proc/net/bonding/bond0`으로 각 선의 협상 상태와 상대 장비 ID를 봅니다. 상대 ID가 선마다 다르면 다른 스위치에 꽂힌 것입니다. active-backup처럼 스위치 설정이 필요 없는 모드도 있지만 한 번에 선 하나만 씁니다. Cisco 계열에서는 묶음을 EtherChannel이라 부릅니다.",
        source: { label: "Linux 커널 문서: bonding", href: "https://docs.kernel.org/networking/bonding.html" },
      },
    },
  },
  {
    id: "mlag",
    layer: "switching",
    part: "bundle",
    kind: "원리",
    concept: "스위치 두 대에 걸친 묶음",
    question: "서버의 선 두 개를 서로 다른 스위치 두 대에 묶으면(MLAG류) 무엇을 더 막고 무엇이 새로 생길까?",
    aliases: ["MLAG는 무엇이야?", "스위치 이중화와 LACP를 같이 쓰려면?", "peer link가 끊기면?"],
    prereq: ["lacp-etherchannel"],
    deeper: [{ label: "서버 네트워크 기초: 이더넷 링크와 패브릭", href: "/cs/gpu/hw-network#ethernet" }],
    tiers: {
      basic: {
        text: "스위치 두 대가 서로를 잇는 선(peer link)으로 상태를 맞춰 서버에게 한 대처럼 보이므로, 스위치 한 대가 죽어도 묶음이 살아 있고 STP가 선을 막지 않아 둘 다 씁니다. 대신 두 스위치가 서로를 잃으면 둘 다 주인 노릇을 하는 분리 상태가 생길 수 있어, peer link와 별도의 생존 확인 선을 둡니다.",
      },
      deep: {
        text: "MLAG는 장비 회사마다 이름과 구현이 다른 비표준 방식이라 같은 계열 스위치 두 대끼리만 묶입니다. 그래서 펌웨어를 두 대에 동시에 올리지 않고 한 대씩 올리는 순서가 중요하고, 업그레이드 중 두 대의 버전이 다른 시간을 지원하는지 설명서에서 확인합니다. 큰 데이터센터는 이 대신 서버 쪽에서 L3로 두 스위치에 각각 붙는 방식을 쓰기도 합니다.",
      },
    },
  },
  {
    id: "linux-bond-bridge",
    layer: "switching",
    part: "bundle",
    kind: "원리",
    concept: "Linux bonding과 bridge",
    question: "Linux 서버의 bond와 bridge는 각각 스위치의 어떤 기능을 서버 안에서 할까?",
    aliases: ["bond0과 br0 차이는?", "가상 머신 망은 bridge로 붙여?", "bonding 모드는 무엇을 골라?"],
    prereq: ["lacp-etherchannel", "mac-vs-arp-table"],
    deeper: [
      { label: "L2 스위칭 실무: 묶은 링크는 흐름마다 선 하나를 고릅니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#lacp" },
      { label: "패킷이 프로세스에 닿기까지: veth와 bridge", href: "/cs/cloud/linux-network-interface-route-netfilter-dns#veth-bridge" },
      { label: "Kubernetes 패킷 경로", href: "/cs/cloud/kubernetes-network-packet-path#pod-boundary" },
    ],
    tiers: {
      basic: {
        text: "bond는 물리 NIC 여러 개를 인터페이스 하나로 묶는 것으로, 스위치의 LACP 묶음과 짝을 이룹니다. bridge는 서버 안의 소프트웨어 스위치로, 가상 머신·컨테이너의 가상 NIC를 꽂아 MAC을 배우고 프레임을 나릅니다. 흔히 bond 위에 bridge를 얹어 가상 머신들이 묶은 선으로 나갑니다.",
      },
      deep: {
        text: "`ip -d link show`로 bond·bridge·VLAN 하위 인터페이스(예: bond0.20)의 관계를 보고, `bridge link`·`bridge fdb show`로 bridge 포트와 배운 MAC을 봅니다. bridge도 STP를 켤 수 있지만 기본은 꺼져 있습니다. 배포판마다 설정 파일 형식(netplan, NetworkManager, ifupdown 등)이 달라, 같은 구성을 쓰는 방법은 쓰는 도구의 문서를 따릅니다.",
        source: { label: "bridge(8) 설명서", href: "https://man7.org/linux/man-pages/man8/bridge.8.html" },
      },
    },
  },

  // ── 포트 접근 통제 ──────────────────────────────────────────────
  {
    id: "port-security",
    layer: "switching",
    part: "access",
    kind: "실무",
    concept: "포트 보안",
    question: "회의실 포트에 개인 공유기를 꽂자 그 포트가 막혔다. 포트 보안은 무엇을 세고 어떻게 반응할까?",
    aliases: ["port security는 무엇이야?", "포트당 MAC 수 제한은 왜 해?", "MAC 주소 바꾸면 막혀?"],
    prereq: ["mac-table-check"],
    deeper: [{ label: "L2 스위칭 실무: 포트 보안은 몇 대인지 세고 802.1X는 누구인지 묻습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#port-access" }, { label: "보안 인프라: 구역과 흐름 정책", href: "/cs/isms-aml/isms-security-infra#zone-flow-policy" }],
    tiers: {
      basic: {
        text: "포트 보안은 한 포트에서 배우는 MAC 주소 수나 허용 MAC 목록을 정하고, 넘으면 반응합니다. 반응은 위반 프레임만 버리기, 버리고 기록하기, 포트를 끄기(err-disabled) 중에서 고릅니다. 공유기 뒤 여러 기기가 보이면 MAC 수가 늘어 걸립니다.",
      },
      deep: {
        text: "MAC 주소는 바꿀 수 있어서 포트 보안은 '누구인지'를 증명하지 못하고 '몇 대인지'를 제한하는 장치에 가깝습니다. 사람·기기를 확인하려면 802.1X 인증을 씁니다. 서버 포트에 걸면 가상 머신이 늘거나 NIC를 바꿀 때 막히므로, 서버실 포트는 보통 이 기능보다 배선 관리와 VLAN 분리로 다룹니다.",
      },
    },
  },
  {
    id: "dot1x",
    layer: "switching",
    part: "access",
    kind: "원리",
    concept: "802.1X 포트 인증",
    question: "802.1X는 포트에 꽂은 기기를 어떻게 확인하고, 그동안 포트는 무엇을 통과시킬까?",
    aliases: ["802.1X는 무엇이야?", "RADIUS는 어디에 쓰여?", "인증 안 된 기기는 어느 VLAN으로 가?"],
    prereq: ["port-security", "access-trunk"],
    deeper: [{ label: "L2 스위칭 실무: 포트 보안은 몇 대인지 세고 802.1X는 누구인지 묻습니다", href: "/cs/cloud/l2-switching-vlan-stp-lacp#port-access" }, { label: "보안 인프라: 구역과 흐름 정책", href: "/cs/isms-aml/isms-security-infra#zone-flow-policy" }],
    tiers: {
      basic: {
        text: "기기(신청자)가 스위치(인증자)에게 자격 증명을 보내면 스위치가 그것을 인증 서버(흔히 RADIUS)에 넘겨 묻습니다. 통과하기 전에는 인증 프레임만 지나가고, 통과하면 포트가 열리며 인증 서버가 정해 준 VLAN에 넣을 수도 있습니다. 인증을 못 하는 프린터 같은 기기는 MAC 기반 예외를 따로 둡니다.",
        source: { label: "RFC 3580: IEEE 802.1X와 RADIUS 사용 지침", href: "https://www.rfc-editor.org/rfc/rfc3580" },
      },
    },
  },
  {
    id: "wifi-ssid-vlan",
    layer: "switching",
    part: "access",
    kind: "실무",
    concept: "무선 SSID와 VLAN",
    question: "사무실 무선에 직원용과 손님용 SSID가 따로 있는데 손님 SSID에서 내부 서버가 보인다. AP는 SSID를 유선 망에 어떻게 이을까?",
    aliases: ["SSID는 무엇이야?", "손님 와이파이를 내부망과 어떻게 나눠?", "AP 포트는 access야 trunk야?", "2.4GHz 채널은 몇 번을 써?", "무선 로밍은 누가 정해?"],
    prereq: ["access-trunk", "dot1x"],
    deeper: [{ label: "보안 인프라: 구역과 흐름 정책", href: "/cs/isms-aml/isms-security-infra#zone-flow-policy" }],
    tiers: {
      basic: {
        text: "AP는 SSID마다 VLAN 하나를 정해 두고, 그 SSID로 붙은 기기의 프레임에 해당 VLAN 태그를 붙여 유선 스위치로 내보냅니다. 그래서 AP가 꽂힌 스위치 포트는 두 VLAN을 모두 나르는 trunk여야 합니다. 손님 SSID가 직원 VLAN에 잘못 짝지어졌거나 AP 포트가 직원 VLAN의 access 포트로 꽂혀 있으면 손님이 내부 망에 섞입니다. 손님 VLAN은 방화벽에서 인터넷으로만 나가게 막습니다.",
        source: { label: "IEEE 802 LAN/MAN 표준 위원회: 802.11 무선 LAN 작업반", href: "https://www.ieee802.org/11/" },
      },
      deep: {
        text: "AP가 많으면 AP가 프레임을 컨트롤러까지 터널로 보내고 컨트롤러에서 VLAN으로 푸는 방식도 씁니다. 이때 VLAN을 정하는 곳이 AP 포트가 아니라 컨트롤러이므로 점검 위치가 바뀝니다. 2.4GHz 대역은 20MHz 폭 기준으로 서로 겹치지 않는 채널이 1·6·11 셋뿐이라 이웃 AP끼리 채널을 엇갈려 둡니다(쓸 수 있는 채널 범위는 나라마다 다름). 어느 AP로 옮겨 붙을지(로밍)는 대개 단말이 신호 세기를 보고 정합니다. 직원 SSID의 기업용 인증은 802.1X와 같은 방식으로 인증 서버에 묻습니다.",
        source: { label: "RFC 5416: 무선 AP 제어 터널(CAPWAP)의 802.11 바인딩", href: "https://www.rfc-editor.org/rfc/rfc5416" },
      },
    },
  },
];
