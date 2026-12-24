import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1분 요약) → mac-learning(MAC 테이블 학습과 flooding).
 * 공유 숫자는 l2-switching-vlan-stp-lacp.tsx 머리 주석과 같다: 서버 A …0A 1번 포트, 서버 B …0B 2번 포트, 서버 C …0C 3번 포트, VLAN 20, 300초.
 * 감사: node scripts/audit-short-explainer.mjs
 */

const WIDE = 284;

// ── 1분 요약: 가운데 넓은 스위치, 위에 서버 A와 표, 아래에 서버 둘, 맨 아래 옆 스위치 ──
const S_A: ShortNode = { id: "a", label: "서버 A", role: "VLAN 20 · 1번", x: C[0], y: R[0] };
const S_TABLE: ShortNode = { id: "table", label: "MAC 테이블", role: "MAC → 포트", x: C[1], y: R[0], tone: "store" };
const S_SW: ShortNode = { id: "sw", label: "스위치", role: "출발지를 배우고 목적지를 찾음", x: 2, y: R[1], w: WIDE };
const S_B: ShortNode = { id: "b", label: "서버 B", role: "VLAN 20 · 2번", x: C[0], y: R[2] };
const S_C: ShortNode = { id: "c", label: "서버 C", role: "VLAN 30 · 3번", x: C[1], y: R[2], tone: "muted" };
const S_NEXT: ShortNode = { id: "next", label: "옆 스위치", role: "trunk로 연결", x: 2, y: R[3], w: WIDE };
const S_NEXT_TAG: ShortNode = { ...S_NEXT, role: "trunk · 태그 VLAN 20" };
const S_NEXT_TWO: ShortNode = { ...S_NEXT, role: "선 둘: STP 차단 또는 LACP 묶음", tone: "warn" };

export const L2_SUMMARY_SHORT: ShortExplainerSpec = {
  id: "l2-summary",
  tag: "L2 스위칭 · 1분 요약",
  question: "서버를 스위치에 꽂으면 프레임은 어떤 규칙으로 옆 서버에 닿을까?",
  scenes: [
    {
      label: "보내기",
      title: "프레임이 스위치 포트로 들어옵니다",
      subtitle: "프레임 겉에는 출발지와 목적지 MAC 주소가 적혀 있습니다",
      diagram: {
        nodes: [S_A, S_SW],
        edges: [{ from: "a", to: "sw" }],
        pulses: [{ from: "a", to: "sw", kind: "payload" }],
        marks: [{ x: 222, y: 16, text: "출발지: A의 MAC", anchor: "middle" }, { x: 222, y: 36, text: "목적지: B의 MAC", anchor: "middle" }],
        highlight: ["sw"],
      },
      takeaway: "프레임에는 **출발지와 목적지 MAC**이 적혀 있습니다",
      narration: "서버 A가 보낸 프레임이 스위치의 1번 포트로 들어옵니다. 프레임 겉에는 출발지와 목적지의 MAC 주소가 적혀 있습니다.",
      mentions: ["서버 A", "스위치", "출발지", "목적지", "1번"],
    },
    {
      label: "배우기",
      title: "출발지 MAC부터 적어 둡니다",
      subtitle: "어느 포트에서 들어왔는지가 곧 그 MAC의 위치입니다",
      diagram: {
        nodes: [S_A, S_TABLE, S_SW],
        edges: [{ from: "a", to: "sw" }, { from: "sw", to: "table" }],
        pulses: [{ from: "sw", to: "table", kind: "payload" }],
        highlight: ["table"],
      },
      takeaway: "스위치는 먼저 **출발지 MAC과 포트**를 MAC 테이블에 적습니다",
      narration: "스위치는 보내기 전에 먼저 배웁니다. 출발지 MAC이 1번 포트에 있다는 사실을 MAC 테이블에 적습니다.",
      mentions: ["스위치", "MAC 테이블", "1번", "포트"],
    },
    {
      label: "찾기",
      title: "목적지를 찾아 한 포트로만 보냅니다",
      subtitle: "표에 있는 MAC이면 다른 포트는 건드리지 않습니다",
      diagram: {
        nodes: [S_A, S_TABLE, S_SW, S_B],
        edges: [{ from: "a", to: "sw" }, { from: "sw", to: "table", dir: "both" }, { from: "sw", to: "b" }],
        pulses: [{ from: "sw", to: "table", kind: "request" }, { from: "sw", to: "b", kind: "payload", delay: 0.6 }],
        highlight: ["b"],
      },
      takeaway: "목적지 MAC이 표에 있으면 **그 포트 하나**로만 보냅니다",
      narration: "그다음 목적지 MAC을 MAC 테이블에서 찾습니다. 2번 포트라고 적혀 있으면 서버 B 쪽으로만 내보냅니다.",
      mentions: ["MAC 테이블", "서버 B", "2번"],
    },
    {
      label: "모르면",
      title: "모르는 목적지는 모두에게 보냅니다",
      subtitle: "이것을 flooding이라 부릅니다",
      diagram: {
        nodes: [S_A, S_TABLE, S_SW, S_B, S_NEXT],
        edges: [{ from: "a", to: "sw" }, { from: "sw", to: "table", dir: "both" }, { from: "sw", to: "b" }, { from: "sw", to: "next" }],
        pulses: [{ from: "sw", to: "b", kind: "payload" }, { from: "sw", to: "next", kind: "payload", delay: 0.3 }],
        marks: [{ x: 222, y: 173, text: "flooding", tone: "accent", anchor: "middle" }],
        highlight: ["next"],
      },
      takeaway: "표에 없으면 들어온 포트를 뺀 **모든 포트로 복사**합니다",
      narration: "목적지가 표에 없으면 스위치는 들어온 포트를 뺀 모든 포트로 복사해 보냅니다. 서버 B에게도, 옆 스위치에게도 갑니다. 이것이 flooding입니다.",
      mentions: ["스위치", "서버 B", "옆 스위치", "flooding"],
    },
    {
      label: "VLAN 경계",
      title: "flooding은 VLAN 안에서만 퍼집니다",
      subtitle: "같은 스위치에 꽂혀 있어도 VLAN이 다르면 가지 않습니다",
      diagram: {
        nodes: [S_A, S_TABLE, S_SW, S_B, S_C, S_NEXT],
        edges: [
          { from: "a", to: "sw" }, { from: "sw", to: "table", dir: "both" }, { from: "sw", to: "b" },
          { from: "sw", to: "c", dashed: true, dir: "none" }, { from: "sw", to: "next" },
        ],
        pulses: [{ from: "sw", to: "b", kind: "payload" }, { from: "sw", to: "next", kind: "payload", delay: 0.3 }],
        highlight: ["c"],
      },
      takeaway: "VLAN 20의 프레임은 **VLAN 30 포트로 가지 않습니다**",
      narration: "서버 C는 같은 스위치에 꽂혀 있지만 VLAN 30입니다. VLAN 20에서 온 프레임은 flooding될 때도 서버 C의 포트로는 나가지 않습니다.",
      mentions: ["서버 C", "VLAN 30", "VLAN 20", "스위치"],
    },
    {
      label: "태그",
      title: "스위치 사이에서는 번호표를 붙입니다",
      subtitle: "여러 VLAN을 한 선으로 나르는 포트가 trunk입니다",
      diagram: {
        nodes: [S_A, S_TABLE, S_SW, S_B, S_C, S_NEXT_TAG],
        edges: [
          { from: "a", to: "sw" }, { from: "sw", to: "table", dir: "both" }, { from: "sw", to: "b" },
          { from: "sw", to: "c", dashed: true, dir: "none" }, { from: "sw", to: "next" },
        ],
        pulses: [{ from: "sw", to: "next", kind: "payload" }],
        highlight: ["next"],
      },
      takeaway: "trunk는 프레임에 **VLAN 번호 태그**를 붙여 나릅니다",
      narration: "옆 스위치로 가는 선은 여러 VLAN이 함께 씁니다. 그래서 trunk 포트는 프레임마다 VLAN 20이라는 태그를 붙여 보내고, 받는 쪽은 그 번호로 VLAN을 가립니다.",
      mentions: ["옆 스위치", "trunk", "VLAN 20", "태그"],
    },
    {
      label: "선이 둘",
      title: "선을 하나 더 꽂으면 규칙이 더 필요합니다",
      subtitle: "그대로 두면 프레임이 고리를 끝없이 돕니다",
      diagram: {
        nodes: [S_A, S_TABLE, S_SW, S_B, S_C, S_NEXT_TWO],
        edges: [
          { from: "a", to: "sw" }, { from: "sw", to: "table", dir: "both" }, { from: "sw", to: "b" },
          { from: "sw", to: "c", dashed: true, dir: "none" }, { from: "sw", to: "next", dir: "both" },
        ],
        pulses: [{ from: "sw", to: "next", kind: "payload" }, { from: "next", to: "sw", kind: "payload", delay: 0.4 }],
        highlight: ["next"],
      },
      takeaway: "선이 둘이면 **STP가 하나를 막거나 LACP로 묶습니다**",
      narration: "옆 스위치와 선을 하나 더 이으면 flooding된 프레임이 돌아와 다시 퍼집니다. 그래서 STP로 한 선을 막거나, LACP로 두 선을 묶음 하나로 만듭니다.",
      mentions: ["옆 스위치", "STP", "LACP"],
    },
  ],
};

// ── MAC 학습: 같은 틀. 맨 아래 줄은 표의 내용을 글씨로 적는다 ──
const M_A: ShortNode = { id: "a", label: "서버 A", role: "…0A · 1번 포트", x: C[0], y: R[0] };
const M_TABLE: ShortNode = { id: "table", label: "MAC 테이블", role: "아직 비어 있음", x: C[1], y: R[0], tone: "store" };
const M_TABLE_ON: ShortNode = { ...M_TABLE, role: "MAC → 포트" };
const M_SW: ShortNode = { id: "sw", label: "스위치", role: "VLAN 20 포트 세 개", x: 2, y: R[1], w: WIDE };
const M_B: ShortNode = { id: "b", label: "서버 B", role: "…0B · 2번 포트", x: C[0], y: R[2] };
const M_C: ShortNode = { id: "c", label: "서버 C", role: "…0C · 3번 포트", x: C[1], y: R[2] };
const ROW_A = { x: 144, y: 228, text: "VLAN 20 · …0A → 1번", anchor: "middle" } as const;
const ROW_B = { x: 144, y: 248, text: "VLAN 20 · …0B → 2번", anchor: "middle" } as const;

export const MAC_LEARN_SHORT: ShortExplainerSpec = {
  id: "mac-learn",
  tag: "L2 스위칭 · MAC 학습",
  question: "스위치는 MAC 테이블을 어떻게 채우고, 모르는 목적지는 어떻게 할까?",
  scenes: [
    {
      label: "첫 프레임",
      title: "표가 비어 있을 때 첫 프레임이 옵니다",
      subtitle: "서버 A가 서버 B에게 보내는 프레임입니다",
      diagram: {
        nodes: [M_A, M_TABLE, M_SW],
        edges: [{ from: "a", to: "sw" }],
        pulses: [{ from: "a", to: "sw", kind: "payload" }],
        highlight: ["sw"],
      },
      takeaway: "첫 프레임이 **1번 포트**로 들어올 때 표는 비어 있습니다",
      narration: "서버 A의 프레임이 스위치의 1번 포트로 들어옵니다. 방금 켠 스위치라 MAC 테이블은 아직 비어 있습니다.",
      mentions: ["서버 A", "스위치", "1번 포트", "MAC 테이블", "비어 있"],
    },
    {
      label: "출발지",
      title: "출발지 MAC을 배웁니다",
      subtitle: "들어온 포트가 그 MAC의 위치입니다",
      diagram: {
        nodes: [M_A, M_TABLE_ON, M_SW],
        edges: [{ from: "a", to: "sw" }, { from: "sw", to: "table" }],
        pulses: [{ from: "sw", to: "table", kind: "payload" }],
        marks: [ROW_A],
        highlight: ["table"],
      },
      takeaway: "표에 **…0A → 1번** 한 줄이 생깁니다",
      narration: "스위치는 출발지 MAC인 …0A가 1번 포트에 있다고 MAC 테이블에 적습니다. VLAN 번호도 함께 적습니다.",
      mentions: ["스위치", "MAC 테이블", "…0A", "1번", "VLAN"],
    },
    {
      label: "flooding",
      title: "목적지를 몰라 모두에게 보냅니다",
      subtitle: "들어온 1번 포트만 빼고 복사합니다",
      diagram: {
        nodes: [M_A, M_TABLE_ON, M_SW, M_B, M_C],
        edges: [{ from: "a", to: "sw" }, { from: "sw", to: "table" }, { from: "sw", to: "b" }, { from: "sw", to: "c" }],
        pulses: [{ from: "sw", to: "b", kind: "payload" }, { from: "sw", to: "c", kind: "payload", delay: 0.2 }],
        marks: [ROW_A],
        highlight: ["b", "c"],
      },
      takeaway: "…0B가 표에 없어 **서버 B와 서버 C 모두**에게 갑니다",
      narration: "목적지 …0B는 아직 표에 없습니다. 스위치는 프레임을 복사해 서버 B와 서버 C 쪽 포트로 모두 내보냅니다.",
      mentions: ["서버 B", "서버 C", "…0B", "스위치"],
    },
    {
      label: "응답",
      title: "B가 답하면 B의 자리도 배웁니다",
      subtitle: "서버 C는 자기 것이 아니라 버립니다",
      diagram: {
        nodes: [M_A, M_TABLE_ON, M_SW, M_B, M_C],
        edges: [{ from: "a", to: "sw", dir: "both" }, { from: "sw", to: "table" }, { from: "sw", to: "b", dir: "both" }, { from: "sw", to: "c", dashed: true }],
        pulses: [{ from: "b", to: "sw", kind: "payload" }, { from: "sw", to: "table", kind: "payload", delay: 0.5 }, { from: "sw", to: "a", kind: "payload", delay: 0.9 }],
        marks: [ROW_A, ROW_B],
        highlight: ["table"],
      },
      takeaway: "응답의 출발지로 **…0B → 2번**이 표에 적힙니다",
      narration: "서버 B가 답을 보내면 그 프레임의 출발지는 …0B입니다. 스위치는 2번 포트를 표에 적고, 답은 이미 아는 1번 포트로만 서버 A에게 보냅니다.",
      mentions: ["서버 B", "…0B", "2번", "서버 A", "1번"],
    },
    {
      label: "한 포트",
      title: "이제 둘 사이 프레임은 둘만 봅니다",
      subtitle: "표가 채워지면 flooding이 멈춥니다",
      diagram: {
        nodes: [M_A, M_TABLE_ON, M_SW, M_B, M_C],
        edges: [{ from: "a", to: "sw", dir: "both" }, { from: "sw", to: "table" }, { from: "sw", to: "b", dir: "both" }, { from: "sw", to: "c", dashed: true, dir: "none" }],
        pulses: [{ from: "a", to: "sw", kind: "payload" }, { from: "sw", to: "b", kind: "payload", delay: 0.5 }],
        marks: [ROW_A, ROW_B],
        highlight: ["a", "b"],
      },
      takeaway: "A와 B 사이 프레임은 **서버 C에게 가지 않습니다**",
      narration: "서버 A와 서버 B의 자리를 모두 알았으므로, 둘 사이 프레임은 1번과 2번 포트로만 오갑니다. 서버 C는 더 이상 이 프레임을 받지 않습니다.",
      mentions: ["서버 A", "서버 B", "서버 C", "1번", "2번"],
    },
    {
      label: "지워짐",
      title: "조용한 항목은 지워집니다",
      subtitle: "지워진 뒤 첫 프레임은 다시 flooding됩니다",
      diagram: {
        nodes: [M_A, M_TABLE_ON, M_SW, M_B, M_C],
        edges: [{ from: "a", to: "sw", dir: "both" }, { from: "sw", to: "table" }, { from: "sw", to: "b", dir: "both" }, { from: "sw", to: "c", dashed: true, dir: "none" }],
        marks: [ROW_A, { x: 144, y: 248, text: "…0B: 300초 조용 → 지움", tone: "warn", anchor: "middle" }],
        highlight: ["table"],
      },
      takeaway: "프레임이 없으면 항목을 지웁니다(흔한 기본값 **300초**)",
      footnote: "지우는 시간은 장비와 설정마다 다릅니다",
      narration: "배운 항목은 영원하지 않습니다. …0B에서 300초 동안 프레임이 오지 않으면 MAC 테이블에서 그 줄을 지우고, 다음 프레임은 다시 모든 포트로 갑니다.",
      mentions: ["…0B", "300초", "MAC 테이블"],
    },
  ],
};
