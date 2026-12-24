import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: raid-levels(수준별 용량·견디는 고장) → raid-rebuild(재구성 중 위험, RAID ≠ 백업) → hw-sw-raid(컨트롤러와 md).
 * 숫자: 4TB × 4개 = 16TB. RAID 0 16TB·0개, RAID 1(2개 거울) 4TB·1개, RAID 5 12TB·1개, RAID 10 8TB·쌍마다 1개, RAID 6 8TB·2개.
 *       재구성은 남은 3개 12TB를 읽어 4TB를 다시 쓰고, 초당 150MB(가정)면 4,000,000MB ÷ 150 ≈ 26,667초 ≈ 7.4시간.
 * 하늘색 네모(payload)는 디스크로 가는 데이터 조각, 분홍 원(request)은 명령·확인 요청이다.
 */

type Tone = ShortNode["tone"];
const WIDE = 284;
/** 디스크 네 개를 한 줄에 두는 칸(폭 68, 사이 4) */
const DX = [2, 74, 146, 218] as const;
const DW = 68;
const disks = (y: number, roles: readonly string[], tones: readonly Tone[] = []): ShortNode[] =>
  roles.map((role, i) => ({
    id: `d${i + 1}`,
    label: `디스크${i + 1}`,
    role,
    x: DX[i],
    y,
    w: DW,
    ...(tones[i] ? { tone: tones[i] } : {}),
  }));
const wide = (id: string, label: string, role: string, y: number, tone?: Tone): ShortNode => ({
  id,
  label,
  role,
  x: 2,
  y,
  w: WIDE,
  ...(tone ? { tone } : {}),
});

// ── d. RAID 수준: 위는 OS가 보는 장치 하나, 가운데는 실제 디스크 넷, 아래 두 줄은 용량과 견디는 고장 ──────
const dev = (role: string): ShortNode => wide("dev", "OS가 보는 디스크", role, R[0], "accent");
const cap = (label: string, role: string): ShortNode => wide("cap", label, role, R[2], "store");
const tol = (label: string, role: string, tone: Tone = "base"): ShortNode => wide("tol", label, role, R[3], tone);
const toDisks = (ids: readonly number[]): ShortEdge[] => ids.map((i) => ({ from: "dev", to: `d${i}` }));
const ALL = [1, 2, 3, 4] as const;

export const RAID_LEVELS_SHORT: ShortExplainerSpec = {
  id: "raid-levels-capacity",
  tag: "d · RAID 수준",
  question: "4TB 디스크 4개로 RAID 0·1·5·10을 만들면 얼마를 쓰고 몇 개 고장을 견딜까?",
  scenes: [
    {
      label: "재료",
      title: "재료는 4TB 디스크 네 개",
      subtitle: "묶는 방법에 따라 용량과 안전이 갈립니다",
      diagram: {
        nodes: [dev("묶으면 장치 하나로 보임"), ...disks(R[1], ["4TB", "4TB", "4TB", "4TB"])],
        edges: toDisks(ALL),
        highlight: ["dev"],
      },
      takeaway: "디스크 넷, 합쳐 **16TB**: 이걸 어떻게 묶느냐가 RAID 수준입니다",
      narration: "재료는 4TB 디스크 네 개, 합쳐 16TB입니다. RAID는 이 넷을 묶어 OS가 보는 디스크 하나로 만들고, 묶는 방법을 수준이라 부릅니다.",
      mentions: ["4TB", "OS가 보는 디스크"],
    },
    {
      label: "RAID 0",
      title: "RAID 0: 쪼개서 전부에 씁니다",
      subtitle: "최소 2개, 여분이 하나도 없습니다",
      diagram: {
        nodes: [
          dev("RAID 0 장치"),
          ...disks(R[1], ["조각 1", "조각 2", "조각 3", "조각 4"]),
          cap("용량 16TB", "4TB × 4, 남김 없이 다 씀"),
          tol("고장 0개 견딤", "하나만 죽어도 전부 잃음", "warn"),
        ],
        edges: toDisks(ALL),
        pulses: ALL.map((i) => ({ from: "dev", to: `d${i}`, kind: "payload" as const, delay: (i - 1) * 0.25 })),
        highlight: ["cap", "tol"],
      },
      takeaway: "RAID 0: **용량 16TB**, 하나만 죽어도 전부 잃습니다",
      narration: "RAID 0 장치는 데이터를 조각 1부터 조각 4까지 나눠 네 디스크에 씁니다. 용량 16TB를 다 쓰지만 고장 0개 견딤, 곧 하나만 죽어도 전부 잃습니다.",
      mentions: ["RAID 0", "용량 16TB", "고장 0개 견딤", "조각 1"],
    },
    {
      label: "RAID 1",
      title: "RAID 1: 똑같이 두 번 씁니다",
      subtitle: "보통 2개로 거울을 만듭니다",
      diagram: {
        nodes: [
          dev("RAID 1 장치"),
          ...disks(R[1], ["원본", "거울", "안 씀", "안 씀"], [undefined, undefined, "muted", "muted"]),
          cap("용량 4TB", "2개 중 1개 분량"),
          tol("고장 1개 견딤", "남은 쪽이 그대로 읽힘"),
        ],
        edges: toDisks([1, 2]),
        pulses: [1, 2].map((i) => ({ from: "dev", to: `d${i}`, kind: "payload" as const })),
        highlight: ["cap", "tol"],
      },
      takeaway: "RAID 1: 2개를 써서 **용량 4TB**, 1개 고장을 견딥니다",
      narration: "RAID 1 장치는 같은 데이터를 원본과 거울 두 곳에 씁니다. 디스크 2개를 써서 용량 4TB이고 고장 1개 견딤입니다. OS 디스크에 흔히 씁니다.",
      mentions: ["RAID 1", "원본", "거울", "용량 4TB", "고장 1개 견딤"],
    },
    {
      label: "RAID 5",
      title: "RAID 5: 한 개 분량을 패리티로",
      subtitle: "최소 3개, 패리티로 빠진 조각을 계산합니다",
      diagram: {
        nodes: [
          dev("RAID 5 장치"),
          ...disks(R[1], ["데이터", "데이터", "데이터", "패리티"], [undefined, undefined, undefined, "store"]),
          cap("용량 12TB", "(4 − 1) × 4TB"),
          tol("고장 1개 견딤", "둘째 고장에 전부 잃음", "warn"),
        ],
        edges: toDisks(ALL),
        pulses: ALL.map((i) => ({ from: "dev", to: `d${i}`, kind: "payload" as const, delay: i === 4 ? 0.5 : 0 })),
        highlight: ["cap", "tol"],
      },
      takeaway: "RAID 5: **용량 12TB**, 1개 고장까지. 쓸 때마다 패리티도 고칩니다",
      footnote: "패리티: 나머지 조각을 XOR한 값. 실제로는 줄마다 패리티 자리가 디스크를 돌아가며 바뀝니다.",
      narration: "RAID 5 장치는 줄마다 데이터 셋과 패리티 하나를 씁니다. 한 개 분량을 패리티에 써서 용량 12TB이고 고장 1개 견딤입니다.",
      mentions: ["RAID 5", "데이터", "패리티", "용량 12TB", "고장 1개 견딤"],
    },
    {
      label: "RAID 10",
      title: "RAID 10: 거울 두 쌍을 잇습니다",
      subtitle: "최소 4개, 절반을 사본에 씁니다",
      diagram: {
        nodes: [
          dev("RAID 10 장치"),
          ...disks(R[1], ["쌍1 원본", "쌍1 거울", "쌍2 원본", "쌍2 거울"]),
          cap("용량 8TB", "4 ÷ 2 × 4TB"),
          tol("쌍마다 1개 견딤", "같은 쌍 2개면 잃음"),
        ],
        edges: toDisks(ALL),
        pulses: ALL.map((i) => ({ from: "dev", to: `d${i}`, kind: "payload" as const, delay: i > 2 ? 0.5 : 0 })),
        highlight: ["cap", "tol"],
      },
      takeaway: "RAID 10: **용량 8TB**, 쌍마다 1개씩은 죽어도 됩니다",
      narration: "RAID 10 장치는 쌍1 원본과 쌍1 거울, 쌍2 원본과 쌍2 거울처럼 거울 두 쌍에 데이터를 나눠 씁니다. 용량 8TB이고 쌍마다 1개 견딤입니다. 패리티 계산이 없어 쓰기와 재구성이 빠릅니다.",
      mentions: ["RAID 10", "쌍1 원본", "용량 8TB", "쌍마다 1개 견딤"],
    },
    {
      label: "RAID 6",
      title: "RAID 6: 패리티를 두 개 둡니다",
      subtitle: "용량은 RAID 10과 같고 견디는 방식이 다릅니다",
      diagram: {
        nodes: [
          dev("RAID 6 장치"),
          ...disks(R[1], ["데이터", "데이터", "패리티", "패리티"], [undefined, undefined, "store", "store"]),
          cap("용량 8TB", "(4 − 2) × 4TB"),
          tol("고장 2개 견딤", "어느 2개가 죽어도 됨"),
        ],
        edges: toDisks(ALL),
        pulses: ALL.map((i) => ({ from: "dev", to: `d${i}`, kind: "payload" as const, delay: i > 2 ? 0.5 : 0 })),
        highlight: ["tol"],
      },
      takeaway: "RAID 6: 4개로는 **용량 8TB**, 어느 2개가 죽어도 견딥니다",
      narration: "RAID 6 장치는 패리티를 두 개 둡니다. 4개로 만들면 용량 8TB이고 고장 2개 견딤입니다. 디스크가 많고 클수록 RAID 5 대신 고릅니다.",
      mentions: ["RAID 6", "패리티", "용량 8TB", "고장 2개 견딤"],
    },
  ],
};

// ── e. 재구성: 위는 디스크 넷, 가운데는 RAID 5 장치, 아래는 재구성과 백업 ─────────────────────
const arr = (role: string, tone: Tone = "accent"): ShortNode => wide("arr", "RAID 5 장치", role, R[1], tone);
const rebuild = (role: string): ShortNode => ({ id: "rebuild", label: "재구성", role, x: C[0], y: R[2] });
const BACKUP: ShortNode = { id: "backup", label: "백업", role: "다른 장치·다른 곳", x: C[1], y: R[2], tone: "store" };
const fromDisks = (ids: readonly number[]): ShortEdge[] => ids.map((i) => ({ from: `d${i}`, to: "arr" }));

export const RAID_REBUILD_SHORT: ShortExplainerSpec = {
  id: "raid-rebuild-window",
  tag: "e · 재구성",
  question: "RAID 5에서 디스크 하나가 죽은 뒤 재구성이 끝날 때까지 무슨 일이 벌어질까?",
  scenes: [
    {
      label: "정상",
      title: "평소에는 한 개 여유가 있습니다",
      subtitle: "4TB × 4개 RAID 5, 쓸 수 있는 12TB",
      diagram: {
        nodes: [...disks(R[0], ["데이터", "데이터", "데이터", "패리티"]), arr("12TB · 여유 1개")],
        edges: fromDisks(ALL),
        pulses: [1, 2, 3].map((i) => ({ from: `d${i}`, to: "arr", kind: "payload" as const })),
        highlight: ["arr"],
      },
      takeaway: "정상인 RAID 5 장치는 **여유 1개**: 하나가 죽어도 읽힙니다",
      narration: "RAID 5 장치는 평소에 12TB를 내주고 여유 1개를 가집니다. 읽을 때는 데이터 조각만 읽습니다.",
      mentions: ["RAID 5 장치", "여유 1개", "데이터"],
    },
    {
      label: "하나 고장",
      title: "디스크4가 죽었습니다",
      subtitle: "서비스는 계속되지만 상태가 달라졌습니다",
      diagram: {
        nodes: [...disks(R[0], ["데이터", "데이터", "데이터", "고장"], [undefined, undefined, undefined, "warn"]), arr("degraded · 여유 0개", "warn")],
        edges: [...fromDisks([1, 2, 3]), { from: "d4", to: "arr", dashed: true }],
        pulses: [1, 2, 3].map((i) => ({ from: `d${i}`, to: "arr", kind: "payload" as const })),
        highlight: ["d4", "arr"],
      },
      takeaway: "디스크4 고장: 읽히기는 하지만 이제 **여유 0개**입니다",
      footnote: "degraded: 디스크가 빠진 채 남은 조각과 패리티로 계산해 가며 도는 상태",
      narration: "디스크4가 고장 나면 RAID 5 장치는 degraded가 됩니다. 남은 셋으로 계산해 읽히지만 여유 0개라, 하나만 더 잃으면 끝입니다.",
      mentions: ["디스크4", "고장", "degraded", "여유 0개"],
    },
    {
      label: "재구성",
      title: "새 디스크에 다시 만들어 씁니다",
      subtitle: "남은 셋을 처음부터 끝까지 읽어야 합니다",
      diagram: {
        nodes: [
          ...disks(R[0], ["전부 읽기", "전부 읽기", "전부 읽기", "새 디스크"], [undefined, undefined, undefined, "accent"]),
          arr("빠진 조각을 계산", "base"),
          rebuild("12TB 읽고 4TB 씀"),
        ],
        edges: [...fromDisks([1, 2, 3]), { from: "arr", to: "d4" }, { from: "arr", to: "rebuild", dir: "none" }],
        pulses: [
          ...[1, 2, 3].map((i) => ({ from: `d${i}`, to: "arr", kind: "payload" as const })),
          { from: "arr", to: "d4", kind: "payload" as const, delay: 0.8 },
        ],
        highlight: ["rebuild", "d4"],
      },
      takeaway: "재구성: 남은 3개 **12TB를 읽고** 새 디스크에 **4TB를 씁니다**",
      narration: "디스크4 자리에 새 디스크를 꽂으면 재구성이 시작됩니다. 남은 셋을 전부 읽기 해서, 12TB 읽고 4TB 씀이 끝나야 여유가 돌아옵니다.",
      mentions: ["재구성", "새 디스크", "전부 읽기", "12TB 읽고 4TB 씀"],
    },
    {
      label: "걸리는 시간",
      title: "몇 분이 아니라 몇 시간입니다",
      subtitle: "4TB ÷ 초당 150MB(가정)",
      diagram: {
        nodes: [
          ...disks(R[0], ["전부 읽기", "전부 읽기", "전부 읽기", "쓰는 중"], [undefined, undefined, undefined, "accent"]),
          arr("서비스 요청도 함께 처리", "base"),
          rebuild("약 7.4시간(가정)"),
        ],
        edges: [...fromDisks([1, 2, 3]), { from: "arr", to: "d4" }, { from: "arr", to: "rebuild", dir: "none" }],
        pulses: [{ from: "arr", to: "d4", kind: "payload" }],
        marks: [
          { x: 2, y: 236, text: "4,000,000MB ÷ 150MB/s ≈ 26,667초", anchor: "start" },
          { x: 2, y: 258, text: "서비스 중이면 느려져 더 길어짐", anchor: "start" },
        ],
        highlight: ["rebuild"],
      },
      takeaway: "초당 150MB(가정)면 **약 7.4시간**: 그동안 여유 0개로 버팁니다",
      narration: "4TB는 4,000,000MB이고 초당 150MB로 쓰면 약 26,667초, 약 7.4시간(가정)입니다. 재구성 중에도 서비스 요청을 처리하므로 실제로는 더 걸립니다.",
      mentions: ["약 7.4시간(가정)", "재구성", "26,667초"],
    },
    {
      label: "둘째 고장",
      title: "그 사이 하나가 더 삐끗하면",
      subtitle: "죽지 않아도 못 읽는 구역 하나면 충분합니다",
      diagram: {
        nodes: [
          ...disks(R[0], ["전부 읽기", "읽기 오류", "전부 읽기", "쓰는 중"], [undefined, "warn", undefined, "accent"]),
          arr("조각이 둘 빠짐: 계산 불가", "warn"),
          rebuild("실패"),
        ],
        edges: [{ from: "d1", to: "arr" }, { from: "d2", to: "arr", dashed: true }, { from: "d3", to: "arr" }, { from: "arr", to: "rebuild", dir: "none" }],
        pulses: [1, 3].map((i) => ({ from: `d${i}`, to: "arr", kind: "payload" as const })),
        highlight: ["d2", "arr"],
      },
      takeaway: "재구성 중 **읽기 오류** 하나면 RAID 5는 그 데이터를 잃습니다",
      narration: "재구성 중에 디스크2에서 읽기 오류가 나면, 그 줄은 조각이 둘 빠짐이라 계산 불가입니다. 같은 때 산 디스크는 비슷한 때 닳으므로 드문 일이 아닙니다.",
      mentions: ["읽기 오류", "디스크2", "계산 불가", "재구성"],
    },
    {
      label: "백업",
      title: "RAID는 백업이 아닙니다",
      subtitle: "잘못된 쓰기도 모든 디스크에 똑같이 갑니다",
      diagram: {
        nodes: [
          ...disks(R[0], ["지워짐", "지워짐", "지워짐", "지워짐"], ["warn", "warn", "warn", "warn"]),
          arr("삭제·암호화도 즉시 반영", "warn"),
          rebuild("디스크 고장만 막음"),
          BACKUP,
        ],
        edges: [...fromDisks(ALL).map((e) => ({ from: e.to, to: e.from })), { from: "arr", to: "rebuild", dir: "none" as const }, { from: "arr", to: "backup" }],
        pulses: [{ from: "arr", to: "backup", kind: "payload" }],
        marks: [
          { x: 2, y: 236, text: "실수로 지운 파일, 랜섬웨어, 화재:", anchor: "start" },
          { x: 2, y: 258, text: "따로 둔 사본으로만 되돌립니다", anchor: "start" },
        ],
        highlight: ["backup"],
      },
      takeaway: "RAID는 디스크 고장만 막습니다: 지운 파일은 **백업**으로만 살립니다",
      narration: "RAID 5 장치는 삭제·암호화도 즉시 반영해 모든 디스크에 씁니다. 재구성은 디스크 고장만 막음이고, 지운 파일은 다른 장치·다른 곳에 둔 백업으로만 되돌립니다.",
      mentions: ["백업", "삭제·암호화도 즉시 반영", "디스크 고장만 막음", "다른 장치·다른 곳"],
    },
  ],
};

// ── f. 하드웨어 RAID와 소프트웨어 RAID: 왼쪽 줄은 카드가, 오른쪽 줄은 Linux가 묶는다 ─────────────────
const hwOs = (role: string): ShortNode => ({ id: "hos", label: "OS(왼쪽)", role, x: C[0], y: R[0] });
const card = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "card", label: "RAID 컨트롤러", role, x: C[0], y: R[1], tone });
const HW_DISKS: ShortNode = { id: "hd", label: "디스크 4개", role: "카드 뒤에 숨음", x: C[0], y: R[2] };
const swOs = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "sos", label: "OS + md", role, x: C[1], y: R[0], tone });
const HBA: ShortNode = { id: "hba", label: "단순 연결 카드", role: "그대로 전달", x: C[1], y: R[1] };
const SW_DISKS: ShortNode = { id: "sd", label: "디스크 넷", role: "OS에 4개로 보임", x: C[1], y: R[2] };
const HW_TOOL: ShortNode = { id: "htool", label: "전용 도구", role: "BMC·카드 화면", x: C[0], y: R[3], tone: "store" };
const SW_TOOL: ShortNode = { id: "stool", label: "mdadm", role: "/proc/mdstat", x: C[1], y: R[3], tone: "store" };

export const RAID_HW_SW_SHORT: ShortExplainerSpec = {
  id: "raid-hw-vs-md",
  tag: "f · 누가 묶는가",
  question: "RAID를 컨트롤러 카드가 할 때와 Linux가 할 때 무엇이 달라질까?",
  scenes: [
    {
      label: "한 개로 보임",
      title: "OS에는 디스크가 한 개로 보입니다",
      subtitle: "실제로는 네 개인데 어디서 합쳐졌을까요",
      diagram: {
        nodes: [hwOs("디스크 1개로 보임"), HW_DISKS],
        edges: [{ from: "hos", to: "hd", dashed: true }],
        highlight: ["hos"],
      },
      takeaway: "설치 화면에 **디스크 1개로 보임**: 누군가 이미 묶었다는 뜻입니다",
      narration: "서버에 디스크 4개를 꽂았는데 OS(왼쪽)에는 디스크 1개로 보임이라면, OS 아래 어딘가에서 이미 묶인 것입니다.",
      mentions: ["디스크 4개", "OS(왼쪽)", "디스크 1개로 보임"],
    },
    {
      label: "컨트롤러",
      title: "하드웨어 RAID: 카드가 묶습니다",
      subtitle: "OS는 묶인 결과만 받습니다",
      diagram: {
        nodes: [hwOs("디스크 1개로 보임"), card("카드가 계산·캐시"), HW_DISKS],
        edges: [{ from: "hos", to: "card" }, { from: "card", to: "hd" }],
        pulses: [
          { from: "hos", to: "card", kind: "payload", label: "쓰기", labelSide: "flip" },
          { from: "card", to: "hd", kind: "payload", delay: 0.6 },
        ],
        highlight: ["card"],
      },
      takeaway: "**RAID 컨트롤러**가 패리티 계산과 쓰기 캐시를 맡습니다",
      narration: "하드웨어 방식에서는 RAID 컨트롤러라는 카드가 계산·캐시를 맡습니다. OS(왼쪽)의 쓰기는 카드로 가고, 카드가 디스크 4개에 나눠 씁니다.",
      mentions: ["RAID 컨트롤러", "카드가 계산·캐시", "쓰기", "디스크 4개"],
    },
    {
      label: "md",
      title: "소프트웨어 RAID: 커널이 묶습니다",
      subtitle: "Linux의 md 드라이버가 같은 일을 합니다",
      diagram: {
        nodes: [hwOs("디스크 1개로 보임"), card("카드가 계산·캐시"), HW_DISKS, swOs("커널이 계산"), SW_DISKS],
        edges: [{ from: "hos", to: "card" }, { from: "card", to: "hd" }, { from: "sos", to: "sd" }],
        pulses: [{ from: "sos", to: "sd", kind: "payload" }],
        highlight: ["sos", "sd"],
      },
      takeaway: "**OS + md**: 디스크 넷이 그대로 보이고 커널이 계산합니다",
      footnote: "md: multiple devices. Linux 커널의 소프트웨어 RAID 드라이버이고 관리 명령이 mdadm입니다.",
      narration: "소프트웨어 방식은 OS + md, 곧 커널이 계산합니다. 디스크 넷이 OS에 4개로 보임이고, 그 위에 커널이 장치 하나를 만듭니다.",
      mentions: ["OS + md", "커널이 계산", "디스크 넷", "OS에 4개로 보임"],
    },
    {
      label: "연결 카드",
      title: "이때 카드는 전달만 합니다",
      subtitle: "묶는 기능을 끈 모드로 둡니다",
      diagram: {
        nodes: [hwOs("디스크 1개로 보임"), card("카드가 계산·캐시"), HW_DISKS, swOs("커널이 계산"), HBA, SW_DISKS],
        edges: [{ from: "hos", to: "card" }, { from: "card", to: "hd" }, { from: "sos", to: "hba" }, { from: "hba", to: "sd" }],
        pulses: [
          { from: "sos", to: "hba", kind: "payload" },
          { from: "hba", to: "sd", kind: "payload", delay: 0.6 },
        ],
        highlight: ["hba"],
      },
      takeaway: "md를 쓸 때 카드는 **단순 연결 카드**: 디스크를 그대로 전달합니다",
      narration: "소프트웨어 방식에서는 단순 연결 카드가 디스크를 그대로 전달합니다. 카드와 md가 둘 다 묶으면 고장 난 디스크가 어느 쪽에서도 제대로 안 보입니다.",
      mentions: ["단순 연결 카드", "그대로 전달"],
    },
    {
      label: "고장 확인",
      title: "고장을 보는 창이 다릅니다",
      subtitle: "감시가 어느 쪽을 읽는지 정해야 합니다",
      diagram: {
        nodes: [hwOs("디스크 1개로 보임"), card("카드가 계산·캐시"), HW_DISKS, swOs("커널이 계산"), HBA, SW_DISKS, HW_TOOL, SW_TOOL],
        edges: [
          { from: "hos", to: "card" },
          { from: "card", to: "hd" },
          { from: "sos", to: "hba" },
          { from: "hba", to: "sd" },
          { from: "hd", to: "htool" },
          { from: "sd", to: "stool" },
        ],
        pulses: [
          { from: "hd", to: "htool", kind: "payload" },
          { from: "sd", to: "stool", kind: "payload" },
        ],
        highlight: ["htool", "stool"],
      },
      takeaway: "카드 쪽은 **전용 도구**, md 쪽은 **/proc/mdstat**에서 고장을 봅니다",
      narration: "하드웨어 방식의 디스크 상태는 전용 도구, 곧 BMC·카드 화면에서 봅니다. 소프트웨어 방식은 mdadm과 /proc/mdstat에서 바로 읽습니다.",
      mentions: ["전용 도구", "BMC·카드 화면", "mdadm", "/proc/mdstat"],
    },
    {
      label: "카드 고장",
      title: "묶는 쪽이 죽으면 어떻게 되나",
      subtitle: "디스크가 멀쩡해도 읽는 법이 문제입니다",
      diagram: {
        nodes: [
          hwOs("디스크 1개로 보임"),
          card("같은 계열 필요", "warn"),
          HW_DISKS,
          swOs("다른 서버도 읽음", "accent"),
          HBA,
          SW_DISKS,
          HW_TOOL,
          SW_TOOL,
        ],
        edges: [
          { from: "hos", to: "card", dashed: true },
          { from: "card", to: "hd", dashed: true },
          { from: "sos", to: "hba" },
          { from: "hba", to: "sd" },
          { from: "hd", to: "htool" },
          { from: "sd", to: "stool" },
        ],
        highlight: ["card", "sos"],
      },
      takeaway: "카드가 죽으면 **같은 계열 필요**, md 묶음은 다른 서버도 읽습니다",
      narration: "RAID 컨트롤러가 죽으면 디스크를 읽는 데 같은 계열 필요, 곧 같은 계열의 카드가 있어야 합니다. OS + md는 묶음 정보가 디스크에 있어 다른 서버도 읽음입니다.",
      mentions: ["RAID 컨트롤러", "같은 계열 필요", "OS + md", "다른 서버도 읽음"],
    },
  ],
};
