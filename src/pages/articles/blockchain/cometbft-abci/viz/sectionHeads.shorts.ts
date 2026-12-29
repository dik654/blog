import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸이 이번 장면에서 더한 것이다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === cells.length - 1 ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: true }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ from: edge.from, to: edge.to, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ABCI_CONNECTIONS: ShortExplainerSpec = {
  id: "bc-abci-conn",
  tag: "네 연결",
  question: "연결마다 무엇을 볼까?",
  scenes: [
    {
      label: "합의",
      title: "결정된 block을 실행하는 연결",
      subtitle: "consensus 연결",
      diagram: trace(["합의 연결", "B41 처리"], ["작업 state", "S40→S41"], ["디스크", "아직 S40"]),
      takeaway: "**합의 연결**이 후보와 결정된 block을 다룬다.",
      narration: "합의 연결은 B41의 후보를 만들고 판정하고 실행한 뒤 저장을 요청한다.",
      mentions: ["합의 연결", "B41"],
    },
    {
      label: "대기",
      title: "들어온 거래를 미리 검사하는 연결",
      subtitle: "mempool 연결",
      diagram: trace(["합의 연결", "B41 처리"], ["작업 state", "S40→S41"], ["디스크", "아직 S40"], ["대기 연결", "CheckTx"]),
      takeaway: "**대기 연결**은 자기 state로 거래를 검사한다.",
      narration: "대기 연결은 아직 block에 들지 않은 거래를 CheckTx로 검사한다.",
      mentions: ["대기 연결", "CheckTx"],
    },
    {
      label: "조회",
      title: "읽기와 복원을 맡는 두 연결",
      subtitle: "query 연결 · snapshot 연결",
      diagram: trace(["합의 연결", "B41 처리"], ["작업 state", "S40→S41"], ["디스크", "아직 S40"], ["대기 연결", "CheckTx"], ["조회 연결", "확정한 높이"], ["복원 연결", "snapshot"]),
      takeaway: "**조회 연결**은 저장을 마친 높이를 읽는다.",
      narration: "조회 연결은 확정한 높이를 읽고, 복원 연결은 snapshot으로 state를 되살린다.",
      mentions: ["조회 연결", "확정한 높이", "복원 연결", "snapshot"],
    },
    {
      label: "맞춤",
      title: "Commit에서 높이를 맞추다",
      subtitle: "mempool 잠금 → Commit → 재검사",
      diagram: trace(["합의 연결", "B41 처리"], ["작업 state", "S40→S41"], ["디스크", "아직 S40"], ["대기 연결", "CheckTx"], ["조회 연결", "확정한 높이"], ["복원 연결", "snapshot"], ["Commit", "h41 저장"]),
      takeaway: "**Commit** 뒤에 남은 거래를 새 state로 다시 검사한다.",
      narration: "Commit이 h41을 저장하면 대기 연결의 남은 거래를 새 state로 다시 검사한다.",
      mentions: ["Commit", "h41", "대기 연결"],
    },
  ],
};

export const ABCI_PROPOSAL: ShortExplainerSpec = {
  id: "bc-abci-prep",
  tag: "제안과 판정",
  question: "B41은 누가 만들고 볼까?",
  scenes: [
    {
      label: "원본",
      title: "거래 세 건에서 시작하다",
      subtitle: "raw [T지급, T만료, T스테이킹]",
      diagram: trace(["거래 3건", "raw 목록"], ["Prepare", "제안자 앱"], ["크기 한도", "max_tx_bytes"]),
      takeaway: "**Prepare**는 제안자 쪽 앱이 목록을 손보는 호출이다.",
      narration: "제안자 쪽 앱이 거래 3건을 받아 Prepare에서 목록을 손본다.",
      mentions: ["거래 3건", "Prepare"],
    },
    {
      label: "구성",
      title: "한 건을 빼고 순서를 바꾸다",
      subtitle: "[T스테이킹, T지급]",
      diagram: trace(["거래 3건", "raw 목록"], ["Prepare", "제안자 앱"], ["크기 한도", "max_tx_bytes"], ["B41", "거래 2건"]),
      takeaway: "만료 거래를 뺀 **B41**이 후보가 된다.",
      narration: "T만료를 빼고 T스테이킹을 앞에 둔 B41을 만든다. 크기는 max_tx_bytes를 넘지 않아야 한다.",
      mentions: ["B41"],
    },
    {
      label: "판정",
      title: "모든 검증자가 같은 답을 내다",
      subtitle: "같은 S40 + 같은 B41",
      diagram: trace(["거래 3건", "raw 목록"], ["Prepare", "제안자 앱"], ["크기 한도", "max_tx_bytes"], ["B41", "거래 2건"], ["Process", "ACCEPT"]),
      takeaway: "**Process**는 같은 입력에 같은 판정을 내야 한다.",
      narration: "각 검증자 앱은 Process에서 B41을 검사해 ACCEPT나 REJECT를 돌려준다.",
      mentions: ["Process", "B41", "ACCEPT"],
    },
    {
      label: "보관",
      title: "미리 실행한 결과는 따로 두다",
      subtitle: "block hash마다 한 칸",
      diagram: trace(["거래 3건", "raw 목록"], ["Prepare", "제안자 앱"], ["크기 한도", "max_tx_bytes"], ["B41", "거래 2건"], ["Process", "ACCEPT"], ["후보 칸", "hash(B41)"], ["디스크", "아직 S40"]),
      takeaway: "**후보 칸**에 실행해도 **디스크**는 바뀌지 않는다.",
      narration: "미리 실행한 결과는 후보 칸에 넣고 디스크의 S40은 그대로 둔다.",
      mentions: ["후보 칸", "디스크", "S40"],
    },
  ],
};

export const ABCI_FINALIZE: ShortExplainerSpec = {
  id: "bc-abci-final",
  tag: "실행과 저장",
  question: "S41은 언제 저장될까?",
  scenes: [
    {
      label: "실행",
      title: "결정된 block을 실행하다",
      subtitle: "FinalizeBlock(B41)",
      diagram: trace(["B41", "결정됨"], ["Finalize", "S41 계산"], ["A41", "AppHash"]),
      takeaway: "**Finalize**는 S41과 A41을 계산한다.",
      narration: "합의가 결정한 B41을 Finalize가 실행해 S41과 A41을 얻는다.",
      mentions: ["B41", "Finalize", "A41", "S41"],
    },
    {
      label: "응답",
      title: "Commit 전에 응답을 남기다",
      subtitle: "CometBFT response store",
      diagram: trace(["B41", "결정됨"], ["Finalize", "S41 계산"], ["A41", "AppHash"], ["응답 저장", "디스크 h40"]),
      takeaway: "**응답 저장** 뒤에도 앱의 디스크는 h40이다.",
      narration: "CometBFT가 응답 저장을 마쳐도 앱의 디스크는 아직 h40이다.",
      mentions: ["응답 저장", "h40"],
    },
    {
      label: "저장",
      title: "Commit 다음에 State를 저장하다",
      subtitle: "application 먼저, CometBFT 다음",
      diagram: trace(["B41", "결정됨"], ["Finalize", "S41 계산"], ["A41", "AppHash"], ["응답 저장", "디스크 h40"], ["Commit", "앱 h41"], ["State 저장", "CometBFT"]),
      takeaway: "**Commit**이 성공해야 앱의 h41이 남는다.",
      narration: "Commit이 h41을 저장한 뒤 CometBFT가 State 저장을 한다.",
      mentions: ["Commit", "h41", "State 저장"],
    },
    {
      label: "재시작",
      title: "남은 높이를 비교하다",
      subtitle: "Info가 알려 주는 높이",
      diagram: trace(["B41", "결정됨"], ["Finalize", "S41 계산"], ["A41", "AppHash"], ["응답 저장", "디스크 h40"], ["Commit", "앱 h41"], ["State 저장", "CometBFT"], ["높이 대조", "Info 호출"]),
      takeaway: "**높이 대조**로 이어 갈 지점을 정한다.",
      narration: "다시 켜지면 Info 호출로 앱의 높이를 물어 저장 기록과 높이 대조를 한다.",
      mentions: ["Info 호출", "높이 대조"],
    },
  ],
};
