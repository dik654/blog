import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: overview(1분 요약) → baseline(지난 점검과 비교).
 * 숫자는 network-device-monitoring-snmp-syslog.tsx 머리 주석의 공유 숫자와 같다(CRC 120 → 4,620은 가정).
 * 분홍 원은 "값을 달라"는 요청, 하늘색 네모는 실제로 옮겨지는 값·알림·로그다.
 */

// ── 1분 요약 ────────────────────────────────────────────────────
// 왼쪽 칸을 내려가며 장비 → 감시 서버 → 기록 → 임계치, 오른쪽 아래에 사람, 오른쪽 위에 로그 서버.
const S_NODES: readonly ShortNode[] = [
  { id: "dev", label: "장비", role: "스위치·방화벽", x: C[0], y: R[0] },
  { id: "mon", label: "감시 서버", role: "묻고 받는 곳", x: C[0], y: R[1] },
  { id: "rec", label: "기록", role: "시각과 함께 저장", x: C[0], y: R[2], tone: "store" },
  { id: "thr", label: "임계치", role: "선을 넘었나", x: C[0], y: R[3] },
  { id: "who", label: "사람", role: "호출을 받음", x: C[1], y: R[3], tone: "accent" },
  { id: "log", label: "로그 서버", role: "한곳에 모음", x: C[1], y: R[1], tone: "store" },
];
const S_EDGES: readonly ShortEdge[] = [
  { from: "dev", to: "mon", dir: "both" },
  { from: "mon", to: "rec" },
  { from: "rec", to: "thr" },
  { from: "thr", to: "who" },
  { from: "dev", to: "log" },
];

export const SUMMARY_SHORT: ShortExplainerSpec = {
  id: "netwatch-summary",
  tag: "장비 지켜보기 · 1분 요약",
  question: "장비의 숫자는 어떤 길로 모여서 사람을 부르게 될까?",
  scenes: [
    {
      label: "묻기",
      title: "감시 서버가 주기적으로 묻습니다",
      subtitle: "장비는 물어볼 때만 숫자를 내줍니다",
      diagram: grow(S_NODES, S_EDGES, 2, {
        pulses: [
          { from: "mon", to: "dev", kind: "request", label: "값 요청" },
          { from: "dev", to: "mon", kind: "payload", label: "카운터", labelSide: "flip", delay: 0.9 },
        ],
      }),
      takeaway: "감시 서버가 **몇 분마다** 장비에 값을 묻고 카운터를 받습니다",
      narration: "감시 서버가 몇 분마다 장비에 값 요청을 보내고, 장비는 그때의 카운터를 돌려줍니다.",
      mentions: ["감시 서버", "장비", "값 요청", "카운터"],
    },
    {
      label: "쌓기",
      title: "받은 값을 시각과 함께 쌓습니다",
      subtitle: "숫자 하나는 어제 값이 있어야 읽힙니다",
      diagram: grow(S_NODES, S_EDGES, 3, {
        pulses: [{ from: "mon", to: "rec", kind: "payload" }],
      }),
      takeaway: "받은 값은 **기록**에 시각과 함께 저장합니다",
      narration: "감시 서버는 받은 값을 기록에 시각과 함께 저장합니다. 그래야 다음 값과 비교할 수 있습니다.",
      mentions: ["기록", "시각과 함께 저장"],
    },
    {
      label: "비교",
      title: "쌓인 값으로 선을 넘었는지 봅니다",
      subtitle: "선은 평소 값을 알아야 그을 수 있습니다",
      diagram: grow(S_NODES, S_EDGES, 4, {
        pulses: [{ from: "rec", to: "thr", kind: "payload" }],
      }),
      takeaway: "기록을 **임계치**와 비교해 선을 넘었나 봅니다",
      narration: "기록에 쌓인 값을 임계치와 비교합니다. 임계치는 평소 값에서 벗어났는지를 가르는 선입니다.",
      mentions: ["기록", "임계치", "선을 넘었나"],
    },
    {
      label: "호출",
      title: "넘으면 사람을 부릅니다",
      subtitle: "지금 조치할 일만 호출로 보냅니다",
      diagram: grow(S_NODES, S_EDGES, 5, {
        pulses: [{ from: "thr", to: "who", kind: "request" }],
      }),
      takeaway: "임계치를 넘고 **지금 조치할 일**이면 사람이 호출을 받습니다",
      narration: "임계치를 넘었고 지금 조치할 일이면 사람이 호출을 받습니다. 나머지는 기록에만 남깁니다.",
      mentions: ["임계치", "사람", "호출"],
    },
    {
      label: "먼저 알림",
      title: "장비가 먼저 알리기도 합니다",
      subtitle: "링크가 끊기는 순간처럼 기다릴 수 없는 일",
      diagram: grow(S_NODES, S_EDGES, 5, {
        pulses: [{ from: "dev", to: "mon", kind: "payload", label: "즉시 알림" }],
        highlight: ["dev"],
      }),
      takeaway: "묻기 전에 장비가 **즉시 알림**을 보내는 길도 있습니다",
      narration: "다음 차례를 기다릴 수 없는 일은 장비가 감시 서버에 즉시 알림을 먼저 보냅니다.",
      mentions: ["장비", "감시 서버", "즉시 알림"],
    },
    {
      label: "로그",
      title: "사건의 글은 로그 서버로 모읍니다",
      subtitle: "숫자가 말하지 못하는 '무슨 일'이 여기 있습니다",
      diagram: grow(S_NODES, S_EDGES, 6, {
        pulses: [{ from: "dev", to: "log", kind: "payload" }],
      }),
      takeaway: "장비가 남긴 글은 **로그 서버**로 보내 순서를 맞춥니다",
      narration: "장비가 사건마다 남기는 글은 로그 서버로 보냅니다. 여러 장비의 글이 한곳에 있어야 일이 일어난 순서를 맞춰 볼 수 있습니다.",
      mentions: ["장비", "로그 서버"],
    },
  ],
};

// ── 지난 점검과 비교 ─────────────────────────────────────────────
const B_NODES: readonly ShortNode[] = [
  { id: "items", label: "점검 항목", role: "CPU·온도·오류", x: C[0], y: R[0] },
  { id: "now", label: "오늘 값", role: "CRC 4,620", x: C[0], y: R[1], tone: "accent" },
  { id: "prev", label: "지난주 값", role: "CRC 120", x: C[1], y: R[1], tone: "store" },
  { id: "diff", label: "차이", role: "7일에 +4,500", x: C[0], y: R[2], tone: "warn" },
  { id: "conf", label: "설정 백업", role: "바뀐 줄 비교", x: C[1], y: R[0], tone: "store" },
];
const B_EDGES: readonly ShortEdge[] = [
  { from: "items", to: "now" },
  { from: "prev", to: "now", dir: "none" },
  { from: "now", to: "diff" },
  { from: "items", to: "conf" },
];

export const BASELINE_SHORT: ShortExplainerSpec = {
  id: "netwatch-baseline",
  tag: "a · 지난 점검과 비교",
  question: "점검한 숫자가 정상인지는 무엇과 견줘야 알 수 있을까?",
  scenes: [
    {
      label: "오늘 값",
      title: "점검은 숫자를 적는 일입니다",
      subtitle: "하지만 숫자 하나만으로는 판단이 안 됩니다",
      diagram: grow(B_NODES, B_EDGES, 2),
      takeaway: "점검 항목마다 오늘 값을 적습니다: **CRC 4,620**",
      footnote: "CRC 오류: 받은 프레임의 검사값이 맞지 않아 버린 횟수(숫자는 가정)",
      narration: "점검 항목마다 오늘 값을 적습니다. 한 포트의 오류 카운터는 CRC 4,620입니다. 이 숫자만 보면 많은지 적은지 알 수 없습니다.",
      mentions: ["점검 항목", "오늘 값", "CRC 4,620"],
    },
    {
      label: "지난 값",
      title: "지난 점검 값을 옆에 놓습니다",
      subtitle: "카운터는 장비가 켜진 뒤로 계속 쌓인 값입니다",
      diagram: grow(B_NODES, B_EDGES, 3),
      takeaway: "지난주 값 **CRC 120**이 있어야 비교가 됩니다",
      narration: "지난주 값은 CRC 120이었습니다. 오늘 값 옆에 놓아야 그 사이에 무슨 일이 있었는지 보입니다.",
      mentions: ["지난주 값", "CRC 120", "오늘 값"],
    },
    {
      label: "차이",
      title: "보는 것은 값이 아니라 차이입니다",
      subtitle: "몇 달 동안 120이던 것이 일주일에 4,500 늘었습니다",
      diagram: grow(B_NODES, B_EDGES, 4),
      takeaway: "**7일에 +4,500**: 늘어나는 속도가 신호입니다",
      narration: "두 값의 차이는 7일에 +4,500입니다. 누적값이 크다는 것보다 최근에 빠르게 늘었다는 것이 케이블이나 광 모듈을 볼 이유가 됩니다.",
      mentions: ["차이", "7일에 +4,500"],
    },
    {
      label: "설정",
      title: "설정도 지난 백업과 견줍니다",
      subtitle: "숫자가 바뀐 날과 설정이 바뀐 날을 맞춰 봅니다",
      diagram: grow(B_NODES, B_EDGES, 5),
      takeaway: "설정 백업끼리 **바뀐 줄 비교**를 해 변경 시점을 찾습니다",
      narration: "점검 항목에는 설정 백업도 들어갑니다. 지난 백업과 바뀐 줄 비교를 하면 숫자가 달라진 날에 누가 무엇을 고쳤는지 찾을 수 있습니다.",
      mentions: ["점검 항목", "설정 백업", "바뀐 줄 비교"],
    },
  ],
};
