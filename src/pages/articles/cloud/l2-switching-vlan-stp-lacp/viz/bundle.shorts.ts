import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: lacp(묶음·해시·흐름 하나의 상한·스위치 두 대) → port-access(포트 보안·802.1X).
 * 공유 숫자(가정): 10G 선 둘, 해시 mod 2, 흐름 1→선 0, 흐름 2→선 1, 흐름 3→선 0. 회의실 포트 MAC 최대 1개.
 */

const WIDE = 284;

const B_SRV: ShortNode = { id: "srv", label: "서버", role: "bond0: 10G 두 개를 묶음", x: 2, y: R[0], w: WIDE };
const B_L0: ShortNode = { id: "l0", label: "선 0", role: "10G", x: C[0], y: R[1] };
const B_L1: ShortNode = { id: "l1", label: "선 1", role: "10G", x: C[1], y: R[1] };
const B_SW: ShortNode = { id: "sw", label: "스위치", role: "같은 묶음으로 받음", x: 2, y: R[2], w: WIDE };
const B_SWA: ShortNode = { id: "swa", label: "스위치 A", role: "선 0을 받음", x: C[0], y: R[2] };
const B_SWB: ShortNode = { id: "swb", label: "스위치 B", role: "선 1을 받음", x: C[1], y: R[2] };
const B_TOP = [{ from: "srv", to: "l0", dir: "none" }, { from: "srv", to: "l1", dir: "none" }] as const;
const B_ONE = [...B_TOP, { from: "l0", to: "sw", dir: "none" }, { from: "l1", to: "sw", dir: "none" }] as const;
const B_TWO = [...B_TOP, { from: "l0", to: "swa", dir: "none" }, { from: "l1", to: "swb", dir: "none" }] as const;

export const LINK_BUNDLE_SHORT: ShortExplainerSpec = {
  id: "link-bundle",
  tag: "L2 스위칭 · 링크 묶음",
  question: "10G 선 두 개를 묶으면 복사 하나가 20G로 갈까?",
  scenes: [
    {
      label: "묶기",
      title: "선 두 개를 인터페이스 하나로 묶습니다",
      subtitle: "한 선이 끊겨도 남은 선으로 계속 갑니다",
      diagram: {
        nodes: [B_SRV, B_L0, B_L1],
        edges: [...B_TOP],
        highlight: ["l0", "l1"],
      },
      takeaway: "선 0과 선 1, **10G 두 개**를 묶음 하나로 씁니다",
      narration: "서버가 선 0과 선 1을 bond0이라는 인터페이스 하나로 묶습니다. 각각 10G입니다.",
      mentions: ["서버", "선 0", "선 1", "bond0", "10G"],
    },
    {
      label: "LACP",
      title: "양쪽이 같은 묶음인지 먼저 확인합니다",
      subtitle: "확인된 선만 묶음에 넣고, 응답이 끊긴 선은 뺍니다",
      diagram: {
        nodes: [B_SRV, B_L0, B_L1, B_SW],
        edges: [...B_ONE],
        pulses: [{ from: "srv", to: "l0", kind: "request" }, { from: "l0", to: "sw", kind: "request", delay: 0.4 }, { from: "sw", to: "l1", kind: "request", delay: 0.8 }, { from: "l1", to: "srv", kind: "request", delay: 1.2 }],
        marks: [{ x: 144, y: 228, text: "LACP 제어 프레임", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "같은 상대 · 같은 묶음?", anchor: "middle" }],
        highlight: ["sw"],
      },
      takeaway: "**LACP**는 같은 상대의 같은 묶음으로 확인된 선만 씁니다",
      narration: "서버와 스위치는 선마다 LACP 제어 프레임을 주고받습니다. 건너편이 같은 상대이고 같은 묶음인지 확인된 선만 묶음에 넣습니다.",
      mentions: ["서버", "스위치", "LACP 제어 프레임", "같은 상대", "같은 묶음"],
    },
    {
      label: "해시",
      title: "프레임마다 해시로 선을 고릅니다",
      subtitle: "주소와 포트 번호로 만든 값을 선 수로 나눈 나머지입니다",
      diagram: {
        nodes: [B_SRV, B_L0, B_L1, B_SW],
        edges: [...B_ONE],
        marks: [{ x: 144, y: 228, text: "해시(주소, 포트) mod 2", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "0 → 선 0 · 1 → 선 1", anchor: "middle" }],
        highlight: ["l0", "l1"],
      },
      takeaway: "**해시 mod 2**가 0이면 선 0, 1이면 선 1입니다",
      narration: "보낼 프레임마다 주소와 포트 번호로 해시를 만들고 선 수인 2로 나눈 나머지를 봅니다. 0이면 선 0, 1이면 선 1입니다.",
      mentions: ["해시", "mod 2", "선 0", "선 1"],
    },
    {
      label: "흐름 셋",
      title: "흐름이 여럿이면 두 선에 나뉩니다",
      subtitle: "같은 흐름은 값이 같아 늘 같은 선을 탑니다",
      diagram: {
        nodes: [B_SRV, { ...B_L0, role: "흐름 1, 3" }, { ...B_L1, role: "흐름 2" }, B_SW],
        edges: [...B_ONE],
        pulses: [{ from: "srv", to: "l0", kind: "payload" }, { from: "srv", to: "l0", kind: "payload", delay: 0.5 }, { from: "srv", to: "l1", kind: "payload", delay: 0.2 }],
        marks: [{ x: 144, y: 228, text: "흐름 1 → 0 · 흐름 2 → 1", anchor: "middle" }, { x: 144, y: 248, text: "흐름 3 → 0", anchor: "middle" }],
      },
      takeaway: "흐름 셋은 **선 0에 둘, 선 1에 하나**로 나뉩니다",
      narration: "흐름 1과 흐름 3은 해시 나머지가 0이라 선 0을, 흐름 2는 1이라 선 1을 탑니다. 반반으로 나뉜다는 보장은 없습니다.",
      mentions: ["흐름 1", "흐름 3", "흐름 2", "선 0", "선 1"],
    },
    {
      label: "흐름 하나",
      title: "흐름 하나는 선 하나를 넘지 못합니다",
      subtitle: "순서가 뒤바뀌지 않게 하려는 설계입니다",
      diagram: {
        nodes: [B_SRV, { ...B_L0, role: "흐름 1: 10G 상한", tone: "accent" }, { ...B_L1, role: "비어 있음", tone: "muted" }, B_SW],
        edges: [...B_ONE],
        pulses: [{ from: "srv", to: "l0", kind: "payload" }, { from: "l0", to: "sw", kind: "payload", delay: 0.4 }],
        marks: [{ x: 144, y: 228, text: "묶음 20G ≠ 흐름 하나 20G", tone: "warn", anchor: "middle" }],
        highlight: ["l0"],
      },
      takeaway: "파일 복사 하나는 끝까지 한 선만 타서 **10G 상한**입니다",
      narration: "파일 복사처럼 흐름 1 하나뿐이면 해시가 늘 같아 선 0만 씁니다. 선 1은 비어 있음 상태입니다. 묶음은 20G지만 흐름 하나는 10G 상한입니다.",
      mentions: ["흐름 1", "선 0", "선 1", "비어 있음", "10G 상한", "20G"],
    },
    {
      label: "스위치 둘",
      title: "선을 스위치 두 대에 나눠 꽂습니다",
      subtitle: "스위치 한 대가 죽어도 묶음이 살아 있게 하려는 것입니다",
      diagram: {
        nodes: [B_SRV, B_L0, B_L1, B_SWA, B_SWB],
        edges: [...B_TWO],
        highlight: ["swa", "swb"],
      },
      takeaway: "**스위치 A와 스위치 B**에 나눠 꽂으면 한 대가 죽어도 삽니다",
      narration: "선 0은 스위치 A에, 선 1은 스위치 B에 꽂습니다. 스위치 A가 죽어도 선 1로 계속 갑니다.",
      mentions: ["선 0", "스위치 A", "선 1", "스위치 B"],
    },
    {
      label: "peer link",
      title: "두 스위치가 서버에게 한 대처럼 보입니다",
      subtitle: "둘 사이 선으로 묶음 상태와 MAC 테이블을 맞춥니다",
      diagram: {
        nodes: [B_SRV, B_L0, B_L1, B_SWA, B_SWB],
        edges: [...B_TWO, { from: "swa", to: "swb", dir: "both" }],
        pulses: [{ from: "swa", to: "swb", kind: "request" }, { from: "swb", to: "swa", kind: "request", delay: 0.5 }],
        marks: [{ x: 144, y: 214, text: "peer link로 상태를 맞춤", tone: "accent", anchor: "middle" }],
      },
      takeaway: "두 스위치는 **peer link**로 상태를 맞춰 한 대처럼 답합니다",
      footnote: "장비 회사마다 이름과 구현이 다른 비표준 방식입니다",
      narration: "스위치 A와 스위치 B는 peer link로 상태를 맞춥니다. 서버의 LACP에는 같은 ID로 답해, 서버는 한 대에 묶인 것으로 압니다.",
      mentions: ["스위치 A", "스위치 B", "peer link", "서버"],
    },
    {
      label: "분리",
      title: "서로를 잃으면 둘 다 주인 노릇을 합니다",
      subtitle: "그래서 생존 확인 선을 따로 둡니다",
      diagram: {
        nodes: [B_SRV, B_L0, B_L1, { ...B_SWA, tone: "warn" }, { ...B_SWB, tone: "warn" }],
        edges: [...B_TWO, { from: "swa", to: "swb", dir: "none", dashed: true }],
        marks: [{ x: 144, y: 214, text: "peer link 끊김", tone: "warn", anchor: "middle" }, { x: 144, y: 234, text: "→ 별도 생존 확인 선으로 판단", anchor: "middle" }],
      },
      takeaway: "peer link가 끊길 때를 대비해 **생존 확인 선**을 따로 둡니다",
      narration: "peer link 끊김 상태에서 스위치 A와 스위치 B가 둘 다 주인 노릇을 하면 망이 갈라집니다. 별도 생존 확인 선으로 상대가 죽은 것인지 선만 끊긴 것인지 가립니다.",
      mentions: ["peer link 끊김", "스위치 A", "스위치 B", "생존 확인 선"],
    },
  ],
};

// ── 포트 보안과 802.1X ───────────────────────────────────────────
const A_ROUTER: ShortNode = { id: "router", label: "개인 공유기", role: "뒤에 기기 3대", x: C[0], y: R[0], tone: "warn" };
const A_PORT: ShortNode = { id: "port", label: "스위치 포트", role: "MAC 최대 1개", x: C[0], y: R[1] };
const A_REACT: ShortNode = { id: "react", label: "위반 반응", role: "버림 · 기록 · 끔", x: C[1], y: R[1], tone: "warn" };
const A_UP = { from: "router", to: "port", label: "MAC 여러 개" } as const;
const D_SUP: ShortNode = { id: "sup", label: "기기", role: "신청자", x: C[0], y: R[0] };
const D_AUTH: ShortNode = { id: "auth", label: "스위치 포트", role: "인증자", x: C[0], y: R[1] };
const D_RAD: ShortNode = { id: "rad", label: "인증 서버", role: "RADIUS", x: C[1], y: R[1], tone: "store" };
const D_NET: ShortNode = { id: "net", label: "내부망", role: "정해 준 VLAN", x: C[1], y: R[0] };
const D_UP = { from: "sup", to: "auth", label: "자격 증명" } as const;

export const PORT_ACCESS_SHORT: ShortExplainerSpec = {
  id: "port-access",
  tag: "L2 스위칭 · 포트 접근 제어",
  question: "포트에 꽂은 기기를 스위치는 어떻게 제한하고 확인할까?",
  scenes: [
    {
      label: "세기",
      title: "포트 보안은 MAC 주소 수를 셉니다",
      subtitle: "공유기 뒤의 기기들이 한 포트에 여러 MAC으로 보입니다",
      diagram: {
        nodes: [A_ROUTER, A_PORT],
        edges: [A_UP],
        pulses: [{ from: "router", to: "port", kind: "payload" }, { from: "router", to: "port", kind: "payload", delay: 0.4 }],
        highlight: ["port"],
      },
      takeaway: "한 포트에서 배우는 **MAC 수가 한도**를 넘는지 봅니다",
      narration: "회의실의 스위치 포트에 개인 공유기를 꽂았습니다. 공유기 뒤 기기들 때문에 한 포트에 MAC 여러 개가 보이고, 이 포트의 한도는 MAC 최대 1개입니다.",
      mentions: ["스위치 포트", "개인 공유기", "MAC 여러 개", "MAC 최대 1개"],
    },
    {
      label: "반응",
      title: "한도를 넘으면 정해 둔 대로 반응합니다",
      subtitle: "포트를 끄는 반응이면 err-disabled가 됩니다",
      diagram: {
        nodes: [A_ROUTER, A_PORT, A_REACT],
        edges: [A_UP, { from: "port", to: "react" }],
        pulses: [{ from: "port", to: "react", kind: "request" }],
        marks: [{ x: 222, y: 25, text: "끔 = err-disabled", tone: "warn", anchor: "middle" }],
        highlight: ["react"],
      },
      takeaway: "위반 반응은 **버림, 기록, 끔** 가운데 고릅니다",
      narration: "한도를 넘으면 위반 반응이 일어납니다. 위반 프레임만 버림, 버리고 기록, 포트를 끔 가운데 정해 둔 하나입니다. 끄는 쪽이면 포트는 err-disabled가 됩니다.",
      mentions: ["위반 반응", "버림", "기록", "끔", "err-disabled"],
    },
    {
      label: "한계",
      title: "MAC은 누구인지를 증명하지 못합니다",
      subtitle: "MAC 주소는 기기에서 바꿔 쓸 수 있습니다",
      diagram: {
        nodes: [A_ROUTER, A_PORT, A_REACT],
        edges: [A_UP, { from: "port", to: "react" }],
        marks: [{ x: 144, y: 140, text: "셀 수 있는 것: 몇 대인가", anchor: "middle" }, { x: 144, y: 160, text: "모르는 것: 누구인가", tone: "warn", anchor: "middle" }],
      },
      takeaway: "포트 보안은 **몇 대인가**만 제한하고 누구인가는 모릅니다",
      narration: "MAC 주소는 바꿀 수 있습니다. 그래서 이 방식은 몇 대인가를 제한할 뿐, 꽂은 것이 누구인가는 확인하지 못합니다.",
      mentions: ["몇 대인가", "누구인가"],
    },
    {
      label: "802.1X",
      title: "802.1X는 꽂은 기기에게 증명을 요구합니다",
      subtitle: "기기가 신청자, 스위치가 인증자입니다",
      diagram: {
        nodes: [D_SUP, D_AUTH],
        edges: [D_UP],
        pulses: [{ from: "sup", to: "auth", kind: "request" }],
        highlight: ["auth"],
      },
      takeaway: "기기(신청자)가 스위치 포트(인증자)에 **자격 증명**을 보냅니다",
      narration: "802.1X에서는 기기가 신청자, 스위치 포트가 인증자입니다. 기기는 포트가 열리기 전에 자격 증명부터 보냅니다.",
      mentions: ["기기", "신청자", "스위치 포트", "인증자", "자격 증명"],
    },
    {
      label: "인증 서버",
      title: "스위치는 판단을 인증 서버에 맡깁니다",
      subtitle: "스위치마다 계정을 두지 않아도 됩니다",
      diagram: {
        nodes: [D_SUP, D_AUTH, D_RAD],
        edges: [D_UP, { from: "auth", to: "rad", dir: "both" }],
        pulses: [{ from: "auth", to: "rad", kind: "request" }, { from: "rad", to: "auth", kind: "payload", delay: 0.6 }],
        highlight: ["rad"],
      },
      takeaway: "스위치 포트는 자격 증명을 **인증 서버(RADIUS)**에 넘겨 묻습니다",
      narration: "스위치 포트는 받은 자격 증명을 인증 서버에 넘깁니다. 흔히 RADIUS 서버입니다. 인증 서버가 허용 여부를 답으로 돌려줍니다.",
      mentions: ["스위치 포트", "자격 증명", "인증 서버", "RADIUS"],
    },
    {
      label: "열림",
      title: "통과하면 포트가 열립니다",
      subtitle: "그 전에는 인증 프레임만 지나갑니다",
      diagram: {
        nodes: [D_SUP, D_AUTH, D_RAD, D_NET],
        edges: [{ from: "sup", to: "auth" }, { from: "auth", to: "rad", dir: "both" }, { from: "auth", to: "net" }],
        pulses: [{ from: "sup", to: "auth", kind: "payload" }, { from: "auth", to: "net", kind: "payload", delay: 0.5 }],
        highlight: ["net"],
      },
      takeaway: "통과하면 인증 서버가 **정해 준 VLAN**으로 포트가 열립니다",
      narration: "통과하면 스위치 포트가 열리고 기기의 프레임이 내부망으로 들어갑니다. 인증 서버가 정해 준 VLAN에 넣을 수도 있습니다.",
      mentions: ["스위치 포트", "기기", "내부망", "인증 서버", "정해 준 VLAN"],
    },
    {
      label: "예외",
      title: "인증을 못 하는 장치는 따로 다룹니다",
      subtitle: "프린터처럼 자격 증명을 보낼 수 없는 장치가 있습니다",
      diagram: {
        nodes: [{ ...D_SUP, label: "프린터", role: "인증을 못 함", tone: "muted" }, D_AUTH, D_RAD, D_NET],
        edges: [{ from: "sup", to: "auth" }, { from: "auth", to: "rad", dir: "both" }, { from: "auth", to: "net", dashed: true }],
        pulses: [{ from: "auth", to: "rad", kind: "request" }],
        marks: [{ x: 144, y: 140, text: "MAC 주소로 묻는 예외", tone: "warn", anchor: "middle" }],
        highlight: ["sup"],
      },
      takeaway: "프린터 같은 장치는 **MAC 주소로 묻는 예외**를 둡니다",
      narration: "프린터는 인증을 못 함 상태입니다. 이런 장치는 스위치 포트가 대신 그 MAC 주소로 묻는 예외를 인증 서버에 둡니다. 3번 장면에서 본 MAC의 한계가 그대로 따라옵니다.",
      mentions: ["프린터", "인증을 못 함", "스위치 포트", "MAC 주소로 묻는 예외", "인증 서버"],
    },
  ],
};
