import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: vlan-tag(access·trunk·802.1Q·native) → vlan-config(설정·확인·저장) → trunk-mismatch → svi.
 * 공유 숫자: VLAN 20, 태그 4바이트(0x8100 + 우선순위 3비트 + DEI 1비트 + VLAN 번호 12비트), 1~4094, 1518 → 1522바이트,
 *           VLAN 10 = 10.0.10.0/24(SVI 10.0.10.1), VLAN 20 = 10.0.20.0/24(SVI 10.0.20.1). 주소와 번호는 모두 가정.
 */

const WIDE = 284;

// ── access와 trunk: 서버 A ↓ 스위치 1 → 스위치 2 ↑ 서버 B ─────────────
const T_A: ShortNode = { id: "a", label: "서버 A", role: "태그를 모름", x: C[0], y: R[0] };
const T_SW1: ShortNode = { id: "sw1", label: "스위치 1", role: "access: VLAN 20", x: C[0], y: R[1] };
const T_SW2: ShortNode = { id: "sw2", label: "스위치 2", role: "trunk로 받음", x: C[1], y: R[1] };
const T_B: ShortNode = { id: "b", label: "서버 B", role: "VLAN 20 서버", x: C[1], y: R[0] };
const T_UP = { from: "a", to: "sw1", label: "태그 없음" } as const;
const T_DOWN = { from: "sw2", to: "b", label: "태그 뗌", labelSide: "flip" } as const;

// 확대: trunk 위 프레임 한 개
const F_DST: ShortNode = { id: "dst", label: "목적지 MAC", role: "6바이트", x: C[0], y: R[0] };
const F_SRC: ShortNode = { id: "src", label: "출발지 MAC", role: "6바이트", x: C[1], y: R[0] };
const F_TAG: ShortNode = { id: "tag", label: "802.1Q 태그", role: "4바이트", x: C[0], y: R[1], tone: "accent" };
const F_REST: ShortNode = { id: "rest", label: "종류와 데이터", role: "IP 패킷 등", x: C[1], y: R[1] };
const F_TPID: ShortNode = { id: "tpid", label: "0x8100", role: "태그 있음 표시", x: C[0], y: R[2] };
const F_VID: ShortNode = { id: "vid", label: "VLAN 번호", role: "12비트: 1~4094", x: C[1], y: R[2], tone: "accent" };
const F_PCP: ShortNode = { id: "pcp", label: "우선순위", role: "3비트", x: C[0], y: R[3], tone: "muted" };
const F_DEI: ShortNode = { id: "dei", label: "DEI", role: "1비트", x: C[1], y: R[3], tone: "muted" };

export const VLAN_TAG_SHORT: ShortExplainerSpec = {
  id: "vlan-tag",
  tag: "L2 스위칭 · VLAN과 태그",
  question: "access 포트와 trunk 포트는 프레임을 어떻게 다르게 다룰까?",
  scenes: [
    {
      label: "access",
      title: "access 포트는 VLAN 하나에 속합니다",
      subtitle: "서버는 VLAN이 있다는 것조차 모릅니다",
      diagram: {
        nodes: [T_A, T_SW1],
        edges: [T_UP],
        pulses: [{ from: "a", to: "sw1", kind: "payload" }],
        highlight: ["sw1"],
      },
      takeaway: "access 포트는 태그 없는 프레임을 **VLAN 20**으로 분류합니다",
      narration: "서버 A는 태그 없는 보통 프레임을 보냅니다. 스위치 1의 access 포트가 그 프레임을 VLAN 20 소속으로 분류합니다.",
      mentions: ["서버 A", "스위치 1", "access", "VLAN 20", "태그 없"],
    },
    {
      label: "trunk",
      title: "스위치 사이에서는 태그를 붙입니다",
      subtitle: "한 선에 여러 VLAN이 함께 다니기 때문입니다",
      diagram: {
        nodes: [T_A, T_SW1, T_SW2],
        edges: [T_UP, { from: "sw1", to: "sw2" }],
        pulses: [{ from: "sw1", to: "sw2", kind: "payload" }],
        marks: [{ x: 144, y: 140, text: "trunk 위: 태그 VLAN 20", tone: "accent", anchor: "middle" }],
        highlight: ["sw2"],
      },
      takeaway: "trunk에서는 프레임에 **VLAN 20 태그**를 붙여 보냅니다",
      narration: "스위치 1이 스위치 2로 넘길 때는 trunk 포트를 씁니다. 프레임에 VLAN 20이라는 태그를 붙여, 받는 쪽이 어느 VLAN인지 알게 합니다.",
      mentions: ["스위치 1", "스위치 2", "trunk", "VLAN 20", "태그"],
    },
    {
      label: "태그 떼기",
      title: "받는 쪽은 태그를 떼고 내보냅니다",
      subtitle: "같은 VLAN의 access 포트로만 나갑니다",
      diagram: {
        nodes: [T_A, T_SW1, T_SW2, T_B],
        edges: [T_UP, { from: "sw1", to: "sw2" }, T_DOWN],
        pulses: [{ from: "sw2", to: "b", kind: "payload" }],
        marks: [{ x: 144, y: 140, text: "trunk 위: 태그 VLAN 20", anchor: "middle" }],
        highlight: ["b"],
      },
      takeaway: "스위치 2는 태그를 떼고 **VLAN 20 포트**로만 내보냅니다",
      narration: "스위치 2는 태그의 번호를 보고 VLAN 20의 MAC 테이블에서 포트를 찾습니다. 서버 B에게 나갈 때는 태그를 떼어 보통 프레임으로 돌려놓습니다.",
      mentions: ["스위치 2", "서버 B", "VLAN 20", "태그"],
    },
    {
      label: "프레임 안",
      title: "태그는 출발지 MAC 바로 뒤에 낍니다",
      subtitle: "trunk 위 프레임 하나를 펼친 모습입니다",
      diagram: {
        nodes: [F_DST, F_SRC, F_TAG, F_REST],
        edges: [{ from: "dst", to: "src" }, { from: "src", to: "tag" }, { from: "tag", to: "rest" }],
        marks: [{ x: 144, y: 140, text: "최대 길이 1518 → 1522바이트", anchor: "middle" }],
        highlight: ["tag"],
        zoom: { path: ["trunk 위 프레임"], origin: { x: 144, y: 99 } },
      },
      takeaway: "802.1Q 태그는 **4바이트**라 프레임이 그만큼 길어집니다",
      narration: "trunk 위 프레임을 펼치면 목적지 MAC, 출발지 MAC 다음에 802.1Q 태그 4바이트가 끼어 있습니다. 그래서 최대 길이도 1518에서 1522바이트로 늘어납니다.",
      mentions: ["목적지 MAC", "출발지 MAC", "802.1Q 태그", "4바이트", "1522바이트"],
    },
    {
      label: "태그 안",
      title: "태그 4바이트 가운데 12비트가 번호입니다",
      subtitle: "앞 2바이트는 표시, 뒤 2바이트에 세 값이 들어갑니다",
      diagram: {
        nodes: [F_TAG, F_TPID, F_VID, F_PCP, F_DEI],
        edges: [{ from: "tag", to: "tpid", dir: "none" }, { from: "tag", to: "vid", dir: "none" }, { from: "tpid", to: "pcp", dir: "none" }, { from: "vid", to: "dei", dir: "none" }],
        marks: [{ x: 222, y: 89, text: "0, 4095는 예약", anchor: "middle" }, { x: 222, y: 109, text: "2¹² = 4096개", anchor: "middle" }],
        highlight: ["vid"],
        zoom: { path: ["trunk 위 프레임", "802.1Q 태그"], origin: { x: 66, y: 99 } },
      },
      takeaway: "VLAN 번호는 **12비트**라 1~4094를 씁니다",
      narration: "802.1Q 태그의 앞 2바이트는 0x8100으로, 태그가 있다는 표시입니다. 뒤 2바이트에는 우선순위 3비트, DEI 1비트, VLAN 번호 12비트가 들어갑니다. 4096개 가운데 0과 4095는 예약입니다.",
      mentions: ["802.1Q 태그", "0x8100", "우선순위", "DEI", "VLAN 번호", "12비트", "4096", "예약"],
    },
    {
      label: "native",
      title: "trunk에도 태그 없는 프레임이 있습니다",
      subtitle: "그 프레임이 속하는 VLAN이 native VLAN입니다",
      diagram: {
        nodes: [T_A, T_SW1, T_SW2, T_B],
        edges: [T_UP, { from: "sw1", to: "sw2" }, T_DOWN],
        marks: [
          { x: 144, y: 140, text: "trunk 위: 태그 VLAN 20", anchor: "middle" },
          { x: 144, y: 160, text: "태그 없으면 native VLAN", tone: "warn", anchor: "middle" },
        ],
        highlight: ["sw1", "sw2"],
      },
      takeaway: "native VLAN은 trunk에서 **태그 없이** 오가는 프레임의 VLAN입니다",
      narration: "trunk로 태그 없는 프레임이 들어오면 스위치는 그것을 native VLAN 소속으로 봅니다. 스위치 1과 스위치 2가 이 번호를 다르게 알면 두 VLAN이 섞입니다.",
      mentions: ["trunk", "native VLAN", "스위치 1", "스위치 2", "태그 없"],
    },
  ],
};

// ── 설정과 확인: 관리자 → running → 포트 → trunk → MAC 테이블, 그리고 startup ──
const V_ADMIN: ShortNode = { id: "admin", label: "관리자", role: "명령 입력", x: C[0], y: R[0] };
const V_RUN: ShortNode = { id: "run", label: "running 설정", role: "메모리 · 지금 적용", x: C[1], y: R[0] };
const V_PORT: ShortNode = { id: "port", label: "서버 포트", role: "access VLAN 20", x: C[1], y: R[1] };
const V_TRUNK: ShortNode = { id: "trunk", label: "위쪽 trunk", role: "허용 목록에 20", x: C[1], y: R[2] };
const V_MAC: ShortNode = { id: "mac", label: "MAC 테이블", role: "VLAN 20에 학습", x: C[1], y: R[3] };
const V_START: ShortNode = { id: "start", label: "startup 설정", role: "부팅 때 읽음", x: C[0], y: R[1], tone: "store" };
const V_BASE = [{ from: "admin", to: "run" }, { from: "run", to: "port" }] as const;

export const VLAN_VERIFY_SHORT: ShortExplainerSpec = {
  id: "vlan-verify",
  tag: "L2 스위칭 · 설정과 확인",
  question: "서버 포트를 VLAN 20에 넣은 뒤 무엇을 차례로 확인할까?",
  scenes: [
    {
      label: "설정",
      title: "명령은 running 설정에 들어갑니다",
      subtitle: "치는 순간 포트에 바로 적용됩니다",
      diagram: {
        nodes: [V_ADMIN, V_RUN, V_PORT],
        edges: [...V_BASE],
        pulses: [{ from: "admin", to: "run", kind: "request" }, { from: "run", to: "port", kind: "payload", delay: 0.5 }],
        highlight: ["run"],
      },
      takeaway: "바꾼 내용은 **running 설정**에 들어가 바로 적용됩니다",
      narration: "관리자가 서버 포트를 access 모드, VLAN 20으로 넣습니다. 이 명령은 메모리에 있는 running 설정에 들어가 그 순간 적용됩니다.",
      mentions: ["관리자", "서버 포트", "access", "VLAN 20", "running 설정", "메모리"],
    },
    {
      label: "포트",
      title: "첫 확인: 포트가 VLAN 20에 있는가",
      subtitle: "VLAN 목록에서 포트가 20번 줄에 보여야 합니다",
      diagram: {
        nodes: [V_ADMIN, V_RUN, V_PORT],
        edges: [...V_BASE],
        marks: [{ x: 66, y: 89, text: "① VLAN 목록에서", anchor: "middle" }, { x: 66, y: 109, text: "포트가 20번 줄에", anchor: "middle" }],
        highlight: ["port"],
      },
      takeaway: "먼저 서버 포트가 **access 모드, VLAN 20**인지 봅니다",
      narration: "첫 확인은 서버 포트입니다. VLAN 목록에서 이 포트가 20번 줄에 있고, access 모드인지 봅니다.",
      mentions: ["서버 포트", "access", "VLAN 20", "20번 줄", "VLAN 목록"],
    },
    {
      label: "trunk",
      title: "둘째 확인: 위쪽 trunk가 20을 나르는가",
      subtitle: "허용 목록에 없으면 이 스위치 밖으로 못 나갑니다",
      diagram: {
        nodes: [V_ADMIN, V_RUN, V_PORT, V_TRUNK],
        edges: [...V_BASE, { from: "port", to: "trunk" }],
        pulses: [{ from: "port", to: "trunk", kind: "payload" }],
        highlight: ["trunk"],
      },
      takeaway: "위쪽 trunk의 **허용 목록에 20**이 있어야 밖으로 나갑니다",
      narration: "서버 포트가 맞아도 위쪽 trunk가 VLAN 20을 허용하지 않으면 프레임은 이 스위치를 벗어나지 못합니다. 허용 목록에 20이 있는지 봅니다.",
      mentions: ["서버 포트", "위쪽 trunk", "VLAN 20", "허용 목록에 20"],
    },
    {
      label: "학습",
      title: "셋째 확인: 서버 MAC이 배워졌는가",
      subtitle: "서버가 프레임을 한 번이라도 보내야 생깁니다",
      diagram: {
        nodes: [V_ADMIN, V_RUN, V_PORT, V_TRUNK, V_MAC],
        edges: [...V_BASE, { from: "port", to: "trunk" }, { from: "trunk", to: "mac", dir: "none", dashed: true }],
        highlight: ["mac"],
      },
      takeaway: "MAC 테이블에 서버 MAC이 **VLAN 20으로** 보이면 연결된 것입니다",
      narration: "마지막으로 MAC 테이블을 봅니다. 서버의 MAC이 VLAN 20에 학습되어 있고 포트가 맞으면, 선과 설정이 모두 이어진 것입니다.",
      mentions: ["MAC 테이블", "VLAN 20", "학습"],
    },
    {
      label: "저장",
      title: "확인이 끝나면 저장합니다",
      subtitle: "부팅 때 읽는 것은 startup 설정입니다",
      diagram: {
        nodes: [V_ADMIN, V_RUN, V_PORT, V_TRUNK, V_MAC, V_START],
        edges: [...V_BASE, { from: "port", to: "trunk" }, { from: "trunk", to: "mac", dir: "none", dashed: true }, { from: "run", to: "start" }],
        pulses: [{ from: "run", to: "start", kind: "payload" }],
        highlight: ["start"],
      },
      takeaway: "**startup 설정**에 저장해야 재부팅 뒤에도 남습니다",
      narration: "running 설정은 메모리에만 있습니다. 저장 명령으로 startup 설정에 옮겨 적어야 부팅 때 읽는 내용에 들어갑니다.",
      mentions: ["running 설정", "startup 설정", "메모리", "부팅 때 읽"],
    },
    {
      label: "재부팅",
      title: "저장하지 않으면 재부팅으로 사라집니다",
      subtitle: "스위치는 켜질 때 startup 설정을 running으로 읽어 옵니다",
      diagram: {
        nodes: [V_ADMIN, V_RUN, V_PORT, V_TRUNK, V_MAC, V_START],
        edges: [...V_BASE, { from: "port", to: "trunk" }, { from: "trunk", to: "mac", dir: "none", dashed: true }, { from: "start", to: "run" }],
        pulses: [{ from: "start", to: "run", kind: "payload" }],
        highlight: ["run"],
      },
      takeaway: "재부팅하면 **startup 설정이 running 설정을 덮어씁니다**",
      narration: "재부팅하면 스위치는 startup 설정을 읽어 running 설정을 새로 만듭니다. 저장하지 않은 변경은 여기서 사라집니다.",
      mentions: ["startup 설정", "running 설정"],
    },
  ],
};

// ── trunk 불일치 ───────────────────────────────────────────────
const X_A: ShortNode = { id: "a", label: "서버 A", role: "VLAN 20", x: C[0], y: R[0] };
const X_SW1: ShortNode = { id: "sw1", label: "스위치 1", role: "허용 10, 20", x: C[0], y: R[1] };
const X_SW2: ShortNode = { id: "sw2", label: "스위치 2", role: "허용 10, 20", x: C[1], y: R[1] };
const X_SW2_BAD: ShortNode = { ...X_SW2, role: "허용 10만", tone: "warn" };
const X_B: ShortNode = { id: "b", label: "서버 B", role: "VLAN 20", x: C[1], y: R[0] };
const X_A1: ShortNode = { ...X_A, role: "VLAN 1" };
const X_B99: ShortNode = { ...X_B, role: "VLAN 99", tone: "warn" };
const X_SW1_N: ShortNode = { ...X_SW1, role: "native 1" };
const X_SW2_N: ShortNode = { ...X_SW2, role: "native 99", tone: "warn" };

export const TRUNK_MISMATCH_SHORT: ShortExplainerSpec = {
  id: "trunk-mismatch",
  tag: "L2 스위칭 · trunk 불일치",
  question: "trunk 양쪽 설정이 다르면 어떤 프레임이 사라지거나 섞일까?",
  scenes: [
    {
      label: "정상",
      title: "양쪽이 같은 VLAN을 허용해야 건너갑니다",
      subtitle: "trunk마다 나를 VLAN의 허용 목록이 있습니다",
      diagram: {
        nodes: [X_A, X_SW1, X_SW2],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2" }],
        pulses: [{ from: "a", to: "sw1", kind: "payload" }, { from: "sw1", to: "sw2", kind: "payload", delay: 0.5 }],
        highlight: ["sw2"],
      },
      takeaway: "두 스위치 모두 **허용 10, 20**이면 VLAN 20이 건너갑니다",
      narration: "서버 A의 VLAN 20 프레임이 스위치 1에서 스위치 2로 건너갑니다. 양쪽 trunk의 허용 목록에 20이 모두 들어 있기 때문입니다.",
      mentions: ["서버 A", "VLAN 20", "스위치 1", "스위치 2", "허용 10, 20"],
    },
    {
      label: "허용 다름",
      title: "한쪽 목록에서 20이 빠졌습니다",
      subtitle: "보내는 쪽은 보내지만 받는 쪽이 버립니다",
      diagram: {
        nodes: [X_A, X_SW1, X_SW2_BAD, X_B],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2" }, { from: "sw2", to: "b", dashed: true, dir: "none" }],
        pulses: [{ from: "a", to: "sw1", kind: "payload" }, { from: "sw1", to: "sw2", kind: "payload", delay: 0.5 }],
        marks: [{ x: 144, y: 140, text: "VLAN 20: 스위치 2가 버림", tone: "warn", anchor: "middle" }],
        highlight: ["sw2"],
      },
      takeaway: "한쪽에만 허용된 **VLAN 20**은 건너편에서 버려집니다",
      narration: "스위치 2의 목록이 허용 10만으로 바뀌었습니다. 스위치 1은 VLAN 20 프레임을 보내지만 스위치 2가 버려서 서버 B에 닿지 않습니다.",
      mentions: ["스위치 2", "허용 10만", "스위치 1", "VLAN 20", "서버 B"],
    },
    {
      label: "늦게 발견",
      title: "링크와 다른 VLAN은 멀쩡합니다",
      subtitle: "그래서 선이나 장비 고장으로 보이지 않습니다",
      diagram: {
        nodes: [X_A, X_SW1, X_SW2_BAD, X_B],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2" }, { from: "sw2", to: "b", dashed: true, dir: "none" }],
        marks: [
          { x: 144, y: 140, text: "VLAN 20: 스위치 2가 버림", tone: "warn", anchor: "middle" },
          { x: 144, y: 160, text: "VLAN 10: 정상 · 링크: Up", anchor: "middle" },
        ],
        highlight: ["sw1", "sw2"],
      },
      takeaway: "링크는 Up이고 **VLAN 10은 정상**이라 늦게 발견됩니다",
      narration: "두 스위치 사이 링크는 Up이고 VLAN 10은 정상으로 오갑니다. VLAN 20만 스위치를 건너면 안 되므로 원인을 선에서 찾으면 헤맵니다.",
      mentions: ["VLAN 10", "정상", "링크", "Up", "VLAN 20"],
    },
    {
      label: "native 다름",
      title: "native VLAN이 다르면 두 VLAN이 섞입니다",
      subtitle: "태그 없는 프레임을 양쪽이 다른 VLAN으로 읽습니다",
      diagram: {
        nodes: [X_A1, X_SW1_N, X_SW2_N, X_B99],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2" }, { from: "sw2", to: "b" }],
        pulses: [{ from: "a", to: "sw1", kind: "payload" }, { from: "sw1", to: "sw2", kind: "payload", delay: 0.5 }, { from: "sw2", to: "b", kind: "payload", delay: 1 }],
        marks: [{ x: 144, y: 140, text: "태그 없이 건너가 VLAN 99로", tone: "warn", anchor: "middle" }],
        highlight: ["sw2", "b"],
      },
      takeaway: "**VLAN 1 프레임이 VLAN 99로** 들어가 두 VLAN이 섞입니다",
      narration: "스위치 1은 native 1이라 VLAN 1 프레임을 태그 없이 보냅니다. 스위치 2는 native 99라서 그 프레임을 VLAN 99로 읽고 서버 B 쪽에 내보냅니다.",
      mentions: ["스위치 1", "native 1", "VLAN 1", "스위치 2", "native 99", "VLAN 99", "서버 B", "태그 없이"],
    },
    {
      label: "비교",
      title: "양쪽 출력을 나란히 놓고 비교합니다",
      subtitle: "한쪽만 보면 불일치는 보이지 않습니다",
      diagram: {
        nodes: [X_A, { ...X_SW1, role: "허용 · native" }, { ...X_SW2, role: "허용 · native" }, X_B],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2", dir: "both" }, { from: "sw2", to: "b" }],
        marks: [{ x: 144, y: 140, text: "허용 목록 = 허용 목록?", anchor: "middle" }, { x: 144, y: 160, text: "native 번호 = native 번호?", anchor: "middle" }],
        highlight: ["sw1", "sw2"],
      },
      takeaway: "양쪽의 **허용 목록과 native 번호**를 나란히 비교합니다",
      narration: "확인은 스위치 1과 스위치 2 양쪽에서 합니다. trunk의 허용 목록과 native 번호를 나란히 놓고 같은지 비교합니다.",
      mentions: ["스위치 1", "스위치 2", "허용 목록", "native 번호"],
    },
  ],
};

// ── VLAN 사이 통신: SVI ──────────────────────────────────────────
const G_A: ShortNode = { id: "a", label: "서버 A", role: "10.0.10.5", x: C[0], y: R[0] };
const G_B: ShortNode = { id: "b", label: "서버 B", role: "10.0.20.7", x: C[1], y: R[0] };
const G_SVI10: ShortNode = { id: "svi10", label: "SVI 10", role: "10.0.10.1", x: C[0], y: R[1], tone: "accent" };
const G_SVI20: ShortNode = { id: "svi20", label: "SVI 20", role: "10.0.20.1", x: C[1], y: R[1], tone: "accent" };
const G_L3: ShortNode = { id: "l3", label: "L3 스위치", role: "경로표로 VLAN 사이를 넘김", x: 2, y: R[2], w: WIDE };
const G_UP = { from: "a", to: "svi10", label: "게이트웨이로" } as const;

export const SVI_GATEWAY_SHORT: ShortExplainerSpec = {
  id: "svi-gateway",
  tag: "L2 스위칭 · VLAN 사이 통신",
  question: "다른 VLAN의 서버끼리는 어떻게 통신할까?",
  scenes: [
    {
      label: "막힘",
      title: "VLAN이 다르면 직접 가지 못합니다",
      subtitle: "같은 스위치에 꽂혀 있어도 마찬가지입니다",
      diagram: {
        nodes: [G_A, G_B],
        edges: [{ from: "a", to: "b", dashed: true, dir: "none" }],
        marks: [{ x: 66, y: 64, text: "VLAN 10", anchor: "middle" }, { x: 222, y: 64, text: "VLAN 20", anchor: "middle" }, { x: 144, y: 88, text: "MAC만 보는 스위치는 못 넘김", tone: "warn", anchor: "middle" }],
      },
      takeaway: "VLAN 10과 VLAN 20 사이는 **프레임이 직접 가지 않습니다**",
      narration: "서버 A는 VLAN 10, 서버 B는 VLAN 20에 있습니다. MAC만 보는 스위치는 VLAN 경계를 넘겨 주지 않으므로 둘은 직접 통신하지 못합니다.",
      mentions: ["서버 A", "VLAN 10", "서버 B", "VLAN 20", "MAC만 보는 스위치"],
    },
    {
      label: "게이트웨이",
      title: "다른 망으로 갈 패킷은 게이트웨이로 보냅니다",
      subtitle: "서버 A에 설정된 게이트웨이 주소는 10.0.10.1입니다",
      diagram: {
        nodes: [G_A, G_B, G_SVI10],
        edges: [G_UP],
        pulses: [{ from: "a", to: "svi10", kind: "payload" }],
        highlight: ["svi10"],
      },
      takeaway: "서버 A는 패킷을 **게이트웨이 10.0.10.1**로 보냅니다",
      narration: "서버 A는 목적지 10.0.20.7이 자기 망이 아님을 알고, 패킷을 게이트웨이 10.0.10.1로 보냅니다.",
      mentions: ["서버 A", "10.0.20.7", "게이트웨이", "10.0.10.1"],
    },
    {
      label: "SVI",
      title: "그 주소의 주인은 L3 스위치 안에 있습니다",
      subtitle: "VLAN마다 하나씩 만드는 가상 인터페이스입니다",
      diagram: {
        nodes: [G_A, G_B, G_SVI10, G_L3],
        edges: [G_UP, { from: "svi10", to: "l3", dir: "none", dashed: true }],
        highlight: ["l3"],
      },
      takeaway: "10.0.10.1은 L3 스위치가 VLAN 10에 만든 **SVI**입니다",
      narration: "10.0.10.1은 L3 스위치 안에 있는 SVI 10의 주소입니다. SVI는 VLAN마다 하나씩 만드는 가상 인터페이스로, 그 VLAN의 게이트웨이 노릇을 합니다.",
      mentions: ["10.0.10.1", "L3 스위치", "SVI 10", "게이트웨이"],
    },
    {
      label: "넘기기",
      title: "L3 스위치가 경로표를 보고 넘깁니다",
      subtitle: "VLAN 20의 SVI가 나가는 문입니다",
      diagram: {
        nodes: [G_A, G_B, G_SVI10, G_L3, G_SVI20],
        edges: [G_UP, { from: "svi10", to: "l3", dir: "none", dashed: true }, { from: "svi20", to: "l3", dir: "none", dashed: true }, { from: "svi10", to: "svi20" }],
        pulses: [{ from: "svi10", to: "svi20", kind: "payload" }],
        highlight: ["svi20"],
      },
      takeaway: "L3 스위치가 경로표로 **SVI 10에서 SVI 20**으로 넘깁니다",
      narration: "L3 스위치는 목적지 IP를 경로표에서 찾습니다. 10.0.20.7은 SVI 20에 붙은 망이므로 SVI 10으로 들어온 패킷을 SVI 20으로 넘깁니다.",
      mentions: ["L3 스위치", "경로표", "10.0.20.7", "SVI 10", "SVI 20"],
    },
    {
      label: "도착",
      title: "나갈 때 MAC 주소를 새로 씁니다",
      subtitle: "IP 주소는 처음부터 끝까지 그대로입니다",
      diagram: {
        nodes: [G_A, G_B, G_SVI10, G_L3, G_SVI20],
        edges: [
          { from: "a", to: "svi10" }, { from: "svi10", to: "l3", dir: "none", dashed: true }, { from: "svi20", to: "l3", dir: "none", dashed: true },
          { from: "svi10", to: "svi20" }, { from: "svi20", to: "b", label: "MAC 새로 씀", labelSide: "flip" },
        ],
        pulses: [{ from: "svi20", to: "b", kind: "payload" }],
        highlight: ["b"],
      },
      takeaway: "프레임의 **MAC은 새로 쓰고** IP는 그대로 둡니다",
      narration: "SVI 20에서 서버 B로 나갈 때 프레임을 새로 만듭니다. 출발지 MAC은 L3 스위치, 목적지 MAC은 서버 B가 되고 IP 주소는 바뀌지 않습니다. 이때 MAC 새로 씀이 일어납니다.",
      mentions: ["SVI 20", "서버 B", "L3 스위치", "MAC 새로 씀"],
    },
    {
      label: "SVI down",
      title: "포트가 하나도 없으면 SVI도 내려갑니다",
      subtitle: "게이트웨이에 ping이 안 가는 흔한 이유입니다",
      diagram: {
        nodes: [G_A, G_B, G_SVI10, G_L3, { ...G_SVI20, role: "포트 없으면 down", tone: "warn" }],
        edges: [G_UP, { from: "svi10", to: "l3", dir: "none", dashed: true }, { from: "svi20", to: "l3", dir: "none", dashed: true }, { from: "svi10", to: "svi20", dashed: true }],
        highlight: ["svi20"],
      },
      takeaway: "VLAN에 살아 있는 포트가 없으면 보통 **SVI도 down**입니다",
      narration: "VLAN 20에 살아 있는 포트가 하나도 없으면 보통 SVI 20도 down으로 내려갑니다. 그러면 L3 스위치의 경로표에서 그 망이 사라집니다.",
      mentions: ["SVI 20", "down", "L3 스위치"],
    },
  ],
};
