import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. added는 이번 장면에서 새로 더한 칸 수다.
function trace(cells: readonly Cell[], added = 1): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i >= cells.length - added ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: nodes.slice(-added).map((node) => node.id),
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const T: Cell = ["거래 T1", "80 bytes"];
const GATE: Cell = ["첫 검사", "개수·크기"];
const PRE: Cell = ["preCheck", "설정했다면"];
const SEEN: Cell = ["본 목록", "key 선점"];
const APP: Cell = ["앱 검사", "CheckTx"];
const AGAIN: Cell = ["재확인", "용량 다시"];
const POOL: Cell = ["대기 목록", "뒤에 추가"];

/** 본문 대응: #checktx */
export const MEMPOOL_CHECKTX: ShortExplainerSpec = {
  id: "bc-mpool-check",
  tag: "접수 검사",
  question: "어디를 거쳐 담길까?",
  scenes: [
    {
      label: "첫 검사",
      title: "application에 묻기 전에 걸러 낸다",
      subtitle: "거래 수·bytes·크기·preCheck",
      diagram: trace([T, GATE, PRE], 3),
      takeaway: "**첫 검사**를 넘어도 유효하다는 뜻은 아니다.",
      narration: "거래 T1이 오면 첫 검사에서 개수·크기를 보고, 설정했다면 preCheck도 돌린다.",
      mentions: ["거래 T1", "첫 검사", "개수·크기", "preCheck"],
    },
    {
      label: "선점",
      title: "key를 먼저 올려 둔다",
      subtitle: "TxKey cache",
      diagram: trace([T, GATE, PRE, SEEN]),
      takeaway: "**본 목록**에 있으면 다시 보내지 않는다.",
      narration: "본 목록에 key를 선점한다. 이미 있는 key라면 application에 다시 보내지 않는다.",
      mentions: ["본 목록"],
    },
    {
      label: "앱 검사",
      title: "application에는 비동기로 묻는다",
      subtitle: "CheckTxAsync",
      diagram: trace([T, GATE, PRE, SEEN, APP]),
      takeaway: "**앱 검사** 응답은 callback으로 돌아온다.",
      narration: "앱 검사는 CheckTx 요청만 보내 두고, 답이 오면 callback이 이어받는다.",
      mentions: ["앱 검사", "CheckTx"],
    },
    {
      label: "추가",
      title: "용량을 다시 보고 뒤에 붙인다",
      subtitle: "postCheck → isFull → addTx",
      diagram: trace([T, GATE, PRE, SEEN, APP, AGAIN, POOL], 2),
      takeaway: "**재확인**과 추가는 한 동작으로 묶이지 않는다.",
      narration: "callback은 응답을 확인한 뒤 재확인을 하고 대기 목록 뒤에 붙인다. 그 틈에 다른 callback이 끼어들 수 있다.",
      mentions: ["재확인", "대기 목록"],
    },
    {
      label: "두 목록",
      title: "본 목록과 대기 목록은 다르다",
      subtitle: "cache와 active pool",
      diagram: { ...trace([T, GATE, PRE, SEEN, APP, AGAIN, POOL]), highlight: ["step3", "step6"] },
      takeaway: "**본 목록**에 있어도 **대기 목록**에는 없을 수 있다.",
      narration: "응답을 기다리는 거래는 본 목록에만 있다. 블록에 담긴 valid 거래는 대기 목록에서 지워져도 본 목록에 남을 수 있다.",
      mentions: ["본 목록", "대기 목록"],
    },
  ],
};

const ADD: Cell = ["접수 끝", "callback"];
const LIST: Cell = ["대기 목록", "T1 → T2"];
const SIGNAL: Cell = ["알림", "높이당 1번"];
const READ: Cell = ["reap", "앞부터 읽기"];
const LIMIT: Cell = ["두 한도", "bytes·gas"];
const PICK: Cell = ["후보 묶음", "한도 안"];
const PREP: Cell = ["앱의 손질", "Prepare"];
const PROC: Cell = ["다른 검증자", "Process"];

/** 본문 대응: #clist */
export const MEMPOOL_REAP: ShortExplainerSpec = {
  id: "bc-mpool-reap",
  tag: "후보 읽기",
  question: "후보는 언제 정해질까?",
  scenes: [
    {
      label: "알림",
      title: "후보가 있다고 한 번 알린다",
      subtitle: "TxsAvailable",
      diagram: trace([ADD, LIST, SIGNAL], 3),
      takeaway: "**알림**은 거래가 몇 건인지 말하지 않는다.",
      narration: "접수 끝에 거래가 대기 목록 뒤에 붙고, 알림이 높이당 1번 울린다.",
      mentions: ["접수 끝", "대기 목록", "알림", "높이당 1번"],
    },
    {
      label: "reap",
      title: "목록 앞에서부터 읽는다",
      subtitle: "ReapMaxBytesMaxGas",
      diagram: trace([ADD, LIST, SIGNAL, READ]),
      takeaway: "**reap**은 읽는 순간의 목록을 본다.",
      narration: "알림을 받은 쪽은 reap으로 목록을 다시 읽는다.",
      mentions: ["알림", "reap"],
    },
    {
      label: "한도",
      title: "bytes와 gas를 따로 더한다",
      subtitle: "넘기게 한 거래는 뺀다",
      diagram: trace([ADD, LIST, SIGNAL, READ, LIMIT, PICK], 2),
      takeaway: "**두 한도** 중 하나만 넘어도 읽기가 끝난다.",
      narration: "두 한도 안에 드는 거래만 후보 묶음에 담긴다.",
      mentions: ["두 한도", "후보 묶음"],
    },
    {
      label: "제안",
      title: "뽑힌 뒤에도 바뀔 수 있다",
      subtitle: "PrepareProposal → ProcessProposal",
      diagram: trace([ADD, LIST, SIGNAL, READ, LIMIT, PICK, PREP, PROC], 2),
      takeaway: "**후보 묶음**은 블록 포함을 약속하지 않는다.",
      narration: "후보 묶음은 앱의 손질에서 바뀔 수 있고, 다른 검증자가 제안을 다시 판정한다.",
      mentions: ["후보 묶음", "앱의 손질", "다른 검증자"],
    },
  ],
};
