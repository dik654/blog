import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_COL3 as C3, SHORT_COL3_W as W3, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: partition-lvm(PV → VG → LV, 늘리기) → hardening(설치 직후 보안).
 * 숫자: RAID 10 장치 8TB를 PV 하나로, VG vg0에서 root 50G · var 100G · data 2T를 자르면 남음 5.85T(1T = 1,000G로 어림, 가정).
 *       var에 50G를 더하면 150G·남음 5.8T, 새 거울 장치 4TB(디스크 2개 RAID 1)를 더하면 풀 12TB·남음 9.8T.
 * 분홍 원(request)은 관리자의 명령·접속 시도, 하늘색 네모(payload)는 옮겨지는 공간·로그다.
 */

type Tone = ShortNode["tone"];
const WIDE = 284;

// ── g. LVM: 아래에서 위로 PV → VG → LV, 맨 위는 관리자의 명령 ─────────────────────────
const PV1: ShortNode = { id: "pv1", label: "PV 1", role: "RAID 장치 8TB", x: C[0], y: R[3] };
const PV2: ShortNode = { id: "pv2", label: "PV 2", role: "새 거울 장치 4TB", x: C[1], y: R[3], tone: "accent" };
const vg = (role: string): ShortNode => ({ id: "vg", label: "VG vg0", role, x: 2, y: R[2], w: WIDE, tone: "store" });
const ROOT: ShortNode = { id: "root", label: "root", role: "/ 50G", x: C3[0], y: R[1], w: W3 };
const lvVar = (role: string, tone?: Tone): ShortNode => ({ id: "var", label: "var", role, x: C3[1], y: R[1], w: W3, ...(tone ? { tone } : {}) });
const DATA: ShortNode = { id: "data", label: "data", role: "/data 2T", x: C3[2], y: R[1], w: W3 };
const cmd = (label: string, role: string, tone: Tone = "accent"): ShortNode => ({ id: "cmd", label, role, x: 2, y: R[0], w: WIDE, tone });
const E_PV1: ShortEdge = { from: "pv1", to: "vg" };
const E_LV2: readonly ShortEdge[] = [{ from: "vg", to: "root" }, { from: "vg", to: "var" }];
const E_LV3: readonly ShortEdge[] = [...E_LV2, { from: "vg", to: "data" }];

export const LVM_SHORT: ShortExplainerSpec = {
  id: "lvm-pv-vg-lv",
  tag: "g · LVM",
  question: "디스크를 더하거나 /var를 늘릴 때 LVM은 무엇을 쉽게 해 줄까?",
  scenes: [
    {
      label: "풀 만들기",
      title: "디스크를 풀 하나로 모읍니다",
      subtitle: "앞에서 만든 RAID 10 장치가 재료입니다",
      diagram: {
        nodes: [PV1, vg("풀 8TB · 전부 남음")],
        edges: [E_PV1],
        pulses: [{ from: "pv1", to: "vg", kind: "payload" }],
        highlight: ["vg"],
      },
      takeaway: "디스크를 **PV**로 만들어 저장 공간 풀 **VG**에 넣습니다",
      footnote: "PV: Physical Volume, VG: Volume Group. 디스크 하나하나와 그것을 모은 풀입니다.",
      narration: "RAID 장치 8TB를 PV 1로 만들고, 그것을 VG vg0이라는 풀에 넣습니다. 아직 아무것도 자르지 않아 풀 8TB가 전부 남음입니다.",
      mentions: ["PV 1", "RAID 장치 8TB", "VG vg0", "전부 남음"],
    },
    {
      label: "잘라 쓰기",
      title: "풀에서 필요한 만큼 자릅니다",
      subtitle: "자른 조각 하나가 파일 시스템 하나",
      diagram: {
        nodes: [PV1, vg("풀 8TB · 남음 7.85T"), ROOT, lvVar("/var 100G")],
        edges: [E_PV1, ...E_LV2],
        pulses: [
          { from: "vg", to: "root", kind: "payload" },
          { from: "vg", to: "var", kind: "payload", delay: 0.4 },
        ],
        highlight: ["root", "var"],
      },
      takeaway: "풀에서 **LV**를 자릅니다: root 50G, var 100G",
      footnote: "LV: Logical Volume. 풀에서 잘라 낸 조각으로, 그 위에 파일 시스템을 만들어 마운트합니다.",
      narration: "VG vg0에서 root와 var를 자릅니다. 각각 / 50G와 /var 100G로 마운트하면 풀에는 남음 7.85T입니다.",
      mentions: ["VG vg0", "root", "var", "/ 50G", "/var 100G", "남음 7.85T"],
    },
    {
      label: "데이터",
      title: "불어나는 자리는 따로 둡니다",
      subtitle: "로그와 데이터가 가득 차도 루트는 남습니다",
      diagram: {
        nodes: [PV1, vg("풀 8TB · 남음 5.85T"), ROOT, lvVar("/var 100G"), DATA],
        edges: [E_PV1, ...E_LV3],
        pulses: [{ from: "vg", to: "data", kind: "payload" }],
        highlight: ["data"],
      },
      takeaway: "data 2T를 잘라도 풀에 **남음 5.85T**: 다 쓰지 않고 남겨 둡니다",
      narration: "data를 /data 2T로 자릅니다. root, var, data를 합쳐도 2.15T라서 VG vg0에는 남음 5.85T입니다.",
      mentions: ["data", "/data 2T", "남음 5.85T", "VG vg0"],
    },
    {
      label: "늘리기",
      title: "/var가 찼습니다: 풀에서 더 줍니다",
      subtitle: "서버를 세우지 않고 명령 한 줄",
      diagram: {
        nodes: [cmd("lvextend -r -L +50G", "LV와 파일 시스템을 함께"), PV1, vg("풀 8TB · 남음 5.8T"), ROOT, lvVar("/var 150G", "accent"), DATA],
        edges: [E_PV1, ...E_LV3, { from: "cmd", to: "var" }],
        pulses: [
          { from: "cmd", to: "var", kind: "request", label: "늘려라" },
          { from: "vg", to: "var", kind: "payload", delay: 0.8 },
        ],
        highlight: ["cmd", "var"],
      },
      takeaway: "**lvextend -r**: var가 /var 150G로, 풀은 남음 5.8T로",
      narration: "관리자가 lvextend -r -L +50G로 늘려라 하고 명령하면, 풀에서 50G가 var로 옮겨져 /var 150G가 됩니다. -r이 LV와 파일 시스템을 함께 늘립니다.",
      mentions: ["lvextend -r -L +50G", "늘려라", "/var 150G", "LV와 파일 시스템을 함께"],
    },
    {
      label: "디스크 추가",
      title: "풀이 모자라면 장치를 더합니다",
      subtitle: "LV와 마운트 지점은 그대로입니다",
      diagram: {
        nodes: [cmd("pvcreate → vgextend", "새 장치를 풀에 더함"), PV1, PV2, vg("풀 12TB · 남음 9.8T"), ROOT, lvVar("/var 150G"), DATA],
        edges: [E_PV1, { from: "pv2", to: "vg" }, ...E_LV3],
        pulses: [{ from: "pv2", to: "vg", kind: "payload" }],
        highlight: ["pv2", "vg"],
      },
      takeaway: "**PV 2**를 더하면 풀 12TB: 위의 LV는 건드리지 않습니다",
      narration: "pvcreate → vgextend 두 명령으로 새 거울 장치 4TB를 PV 2로 만들어 풀에 더합니다. VG vg0은 풀 12TB가 되고 남음 9.8T입니다.",
      mentions: ["pvcreate → vgextend", "PV 2", "새 거울 장치 4TB", "풀 12TB", "남음 9.8T"],
    },
    {
      label: "한계",
      title: "늘리기는 쉽고 줄이기는 어렵습니다",
      subtitle: "그래서 처음부터 다 나눠 주지 않습니다",
      diagram: {
        nodes: [cmd("스냅샷 ≠ 백업", "같은 디스크 안의 사본", "warn"), PV1, PV2, vg("남음 = 나중에 늘릴 여유"), ROOT, lvVar("/var 150G"), DATA],
        edges: [E_PV1, { from: "pv2", to: "vg" }, ...E_LV3],
        highlight: ["vg", "cmd"],
      },
      takeaway: "처음엔 작게 자르고 **남음**을 풀에 둡니다. 스냅샷은 백업이 아닙니다",
      narration: "LV는 늘리기 쉽지만 줄이기는 파일 시스템에 따라 어렵거나 안 됩니다. 그래서 남음 = 나중에 늘릴 여유로 둡니다. 스냅샷 ≠ 백업인 이유는 같은 디스크 안의 사본이기 때문입니다.",
      mentions: ["남음 = 나중에 늘릴 여유", "스냅샷 ≠ 백업", "같은 디스크 안의 사본"],
    },
  ],
};

// ── h. 설치 직후 보안: 왼쪽은 서버 밖, 오른쪽은 서버 안 ────────────────────────────
const OPERATOR: ShortNode = { id: "op", label: "관리자", role: "개인 계정 + 키", x: C[0], y: R[0] };
const FIREWALL: ShortNode = { id: "fw", label: "방화벽", role: "필요한 포트만", x: C[1], y: R[0] };
const sshd = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "sshd", label: "sshd", role, x: C[1], y: R[1], tone });
const ATTACKER: ShortNode = { id: "bad", label: "공격자", role: "비밀번호 대입", x: C[0], y: R[1], tone: "warn" };
const SUDO: ShortNode = { id: "sudo", label: "계정·sudo", role: "그룹 권한 · 기록", x: C[1], y: R[2] };
const BASELINE: ShortNode = { id: "base", label: "패치·시계·로그", role: "최신 · 동기 · 전송", x: C[1], y: R[3] };
const EXTERNAL: ShortNode = { id: "ext", label: "시간·로그 서버", role: "NTP · 중앙 수집", x: C[0], y: R[3], tone: "store" };
const E_IN: readonly ShortEdge[] = [{ from: "op", to: "fw" }, { from: "fw", to: "sshd" }];
const E_BAD: ShortEdge = { from: "bad", to: "fw", dashed: true };

export const HARDENING_SHORT: ShortExplainerSpec = {
  id: "post-install-hardening",
  tag: "h · 설치 직후 보안",
  question: "OS를 막 깐 서버를 서비스 망에 붙이기 전에 무엇을 먼저 설정할까?",
  scenes: [
    {
      label: "방화벽",
      title: "필요한 문만 엽니다",
      subtitle: "서버 자체 방화벽이 첫 관문입니다",
      diagram: {
        nodes: [OPERATOR, FIREWALL],
        edges: E_IN.slice(0, 1),
        pulses: [{ from: "op", to: "fw", kind: "request" }],
        marks: [
          { x: 2, y: 62, text: "SSH 22번: 관리망에서만 허용(가정)", anchor: "start" },
          { x: 2, y: 84, text: "그 밖에 들어오는 연결은 거부", anchor: "start" },
        ],
        highlight: ["fw"],
      },
      takeaway: "**방화벽**: 필요한 포트만 열고 나머지 들어오는 연결은 거부합니다",
      narration: "관리자의 접속은 먼저 서버의 방화벽을 지납니다. 필요한 포트만 열어 두고, SSH 22번은 관리망에서만 허용합니다.",
      mentions: ["관리자", "방화벽", "필요한 포트만", "SSH 22번"],
    },
    {
      label: "SSH 키",
      title: "비밀번호 대신 키로만 받습니다",
      subtitle: "root로 바로 들어오는 길도 막습니다",
      diagram: {
        nodes: [OPERATOR, FIREWALL, sshd("키만 · root 거부")],
        edges: E_IN,
        pulses: [
          { from: "op", to: "fw", kind: "request" },
          { from: "fw", to: "sshd", kind: "request", delay: 0.6, label: "키 서명" },
        ],
        highlight: ["sshd"],
      },
      takeaway: "**sshd**: 키 로그인만 허용, root 직접 로그인은 거부",
      narration: "sshd 설정은 키만 · root 거부입니다. 관리자는 개인 계정 + 키로 들어오고, 키 서명이 맞아야 문이 열립니다.",
      mentions: ["sshd", "키만 · root 거부", "개인 계정 + 키", "키 서명"],
    },
    {
      label: "대입 공격",
      title: "찍어 볼 비밀번호가 없어집니다",
      subtitle: "인터넷에 붙은 22번 포트는 하루 종일 두드려집니다",
      diagram: {
        nodes: [OPERATOR, FIREWALL, sshd("비밀번호 로그인 끔"), ATTACKER],
        edges: [...E_IN, E_BAD],
        pulses: [{ from: "bad", to: "fw", kind: "request" }],
        highlight: ["bad"],
      },
      takeaway: "**비밀번호 대입**은 방화벽에서 막히고, 지나가도 걸 곳이 없습니다",
      narration: "공격자의 비밀번호 대입은 방화벽에서 대부분 막힙니다. 지나가더라도 sshd가 비밀번호 로그인 끔 상태라 시도할 방법이 없습니다.",
      mentions: ["공격자", "비밀번호 대입", "방화벽", "비밀번호 로그인 끔"],
    },
    {
      label: "계정",
      title: "사람마다 계정, 권한은 그룹으로",
      subtitle: "누가 무엇을 했는지 남아야 합니다",
      diagram: {
        nodes: [OPERATOR, FIREWALL, sshd("키만 · root 거부"), ATTACKER, SUDO],
        edges: [...E_IN, E_BAD, { from: "sshd", to: "sudo" }],
        pulses: [{ from: "sshd", to: "sudo", kind: "request", label: "권한 요청" }],
        highlight: ["sudo"],
      },
      takeaway: "**계정·sudo**: 공용 계정을 없애고 권한은 그룹으로 줍니다",
      narration: "들어온 뒤의 관리자 권한은 계정·sudo가 정합니다. 그룹 권한 · 기록 방식으로 두면 권한 요청마다 누가 언제 무엇을 실행했는지 남습니다.",
      mentions: ["계정·sudo", "그룹 권한 · 기록", "권한 요청"],
    },
    {
      label: "기본기",
      title: "패치, 시간, 로그를 밖과 잇습니다",
      subtitle: "서버 혼자서는 맞는지 알 수 없는 것들",
      diagram: {
        nodes: [OPERATOR, FIREWALL, sshd("키만 · root 거부"), ATTACKER, SUDO, BASELINE, EXTERNAL],
        edges: [...E_IN, E_BAD, { from: "sshd", to: "sudo" }, { from: "sudo", to: "base", dir: "none" }, { from: "base", to: "ext", dir: "both" }],
        pulses: [
          { from: "base", to: "ext", kind: "request" },
          { from: "ext", to: "base", kind: "payload", delay: 0.7 },
        ],
        highlight: ["base", "ext"],
      },
      takeaway: "**패치·시계·로그**: 최신으로 올리고, 시간을 맞추고, 로그를 밖으로",
      narration: "패치·시계·로그를 잡습니다. 보안 업데이트를 올리고, 시간·로그 서버에 시각을 물어 NTP로 맞추고, 로그를 중앙 수집으로 보냅니다.",
      mentions: ["패치·시계·로그", "시간·로그 서버", "NTP", "중앙 수집"],
    },
    {
      label: "잠김 방지",
      title: "문을 고칠 때 자기를 가두지 않기",
      subtitle: "지금 세션을 닫지 말고 새 창에서 확인",
      diagram: {
        nodes: [OPERATOR, FIREWALL, sshd("sshd -t 후 적용"), ATTACKER, SUDO, BASELINE, EXTERNAL],
        edges: [...E_IN, E_BAD, { from: "sshd", to: "sudo" }, { from: "sudo", to: "base", dir: "none" }, { from: "base", to: "ext", dir: "both" }],
        pulses: [
          { from: "op", to: "fw", kind: "request" },
          { from: "fw", to: "sshd", kind: "request", delay: 0.6, label: "새 창", labelSide: "flip" },
        ],
        highlight: ["sshd"],
      },
      takeaway: "**sshd -t**로 문법을 검사하고, 새 창에서 접속될 때까지 세션을 둡니다",
      narration: "sshd 설정을 바꿀 때는 sshd -t 후 적용합니다. 그리고 지금 세션을 열어 둔 채 새 창에서 접속되는지 확인해야 스스로 잠기지 않습니다.",
      mentions: ["sshd -t", "새 창"],
    },
  ],
};
