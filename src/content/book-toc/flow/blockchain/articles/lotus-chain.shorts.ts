// 장면 1 overview, 장면 2 sync-stages, 장면 3 state-replay, 장면 4 head-reorg, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const B = (role: string): ShortNode => N("blk", "이웃의 블록", role, C[0], R[0], "accent");
const HEAD = (role: string): ShortNode => N("head", "내 head", role, C[1], R[0], "store");

function diagram(nodes: ShortNode[], edges: { from: string; to: string; label?: string }[], fresh: string[]): ShortDiagram {
  return {
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "2장 상태 변경"], origin: { x: 222, y: 99 } },
    nodes,
    edges,
    highlight: fresh,
    pulses: edges.slice(-1).map((edge) => ({ from: edge.from, to: edge.to, kind: "payload" as const })),
  };
}

const base = N("anc", "공통 조상", "height 98", C[1], R[1], "muted");
const fromBase = { from: "anc", to: "head" };
const parts = N("parts", "자료 수집", "header·message", C[0], R[1]);
const state = N("state", "상태 재실행", "S101·R101", C[0], R[2]);
const record = N("record", "확인한 기록", "B99·B100·B101", C[1], R[2], "store");
const gate = N("gate", "배포 검사", "결함·재시작", C[0], R[3]);
const toParts = { from: "blk", to: "parts" };
const toState = { from: "parts", to: "state" };
const toRecord = { from: "state", to: "record" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-lotus-chain",
  tag: "블록 수신",
  question: "받은 블록을 바로 믿을까?",
  scenes: [
    {
      label: "알림",
      title: "이웃이 101번 후보를 알려 온다",
      subtitle: "내 head는 아직 100이다",
      diagram: diagram([B("후보 101"), HEAD("100 그대로"), base], [fromBase, { from: "blk", to: "head", label: "알림" }], ["blk"]),
      takeaway: "**이웃의 블록**은 검증 전까지 후보일 뿐이다",
      narration: "이웃의 블록이 101번이라고 알려 와도 내 head는 바뀌지 않는다.",
      mentions: ["이웃의 블록", "내 head"],
    },
    {
      label: "수집",
      title: "header와 message를 따로 받는다",
      subtitle: "root를 다시 계산해 맞춰 본다",
      diagram: diagram([B("후보 101"), HEAD("100 그대로"), base, parts], [fromBase, toParts], ["parts"]),
      takeaway: "**자료 수집** 뒤 root와 합의 규칙을 확인한다",
      narration: "공통 조상까지 header를 모으고 message bytes를 받는 자료 수집을 거쳐 root와 합의 규칙을 검사한다.",
      mentions: ["자료 수집"],
    },
    {
      label: "재실행",
      title: "부모 상태에서 다시 실행한다",
      subtitle: "순서와 문맥을 고정한다",
      diagram: diagram([B("후보 101"), HEAD("100 그대로"), base, parts, state], [fromBase, toParts, toState], ["state"]),
      takeaway: "**상태 재실행**으로 두 root를 대조한다",
      narration: "상태 재실행에서는 정해진 순서로 message를 실행해 post-state와 receipt root를 얻는다.",
      mentions: ["상태 재실행"],
    },
    {
      label: "전환",
      title: "유효하고 더 무거우면 갈아탄다",
      subtitle: "공통 조상 98, 2 되돌리고 3 적용",
      diagram: diagram([B("후보 101"), HEAD("B101로 전환"), base, parts, state, record], [fromBase, toParts, toState, toRecord], ["record"]),
      takeaway: "**확인한 기록**이 되면 head가 옮겨 간다",
      narration: "유효하고 weight가 더 크며 checkpoint를 잇는 branch만 확인한 기록이 되어 내 head를 바꾼다.",
      mentions: ["확인한 기록", "내 head"],
    },
    {
      label: "배포",
      title: "틀린 자료와 중단을 시험한다",
      subtitle: "실패하면 이전 판으로 되돌린다",
      diagram: diagram([B("후보 101"), HEAD("B101로 전환"), base, parts, state, record, gate], [fromBase, toParts, toState, toRecord, { from: "state", to: "gate" }], ["gate"]),
      takeaway: "**배포 검사**를 통과해야 새 구현을 쓴다",
      narration: "배포 검사는 빠진 자료와 틀린 root, 재시작을 넣어도 잘못된 head가 보이지 않는지 확인한다.",
      mentions: ["배포 검사"],
    },
  ],
};
