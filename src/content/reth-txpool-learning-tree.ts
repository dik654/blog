export type RethTxpoolTrack = "concept" | "practice" | "reference";

export interface RethTxpoolAnchor {
  href: string;
  label: string;
}

export interface RethTxpoolNode {
  id: "reth-txpool" | "reth-txpool-validation";
  href: string;
  shortTitle: string;
  track: RethTxpoolTrack;
  mapLabel: string;
  question: string;
  parentHref: string;
  parentLabel: string;
  closure: string;
  anchors?: readonly RethTxpoolAnchor[];
  paired?: RethTxpoolAnchor;
}

export const RETH_TXPOOL_NODES = [
  {
    id: "reth-txpool",
    href: "/cs/blockchain/reth-txpool#overview",
    shortTitle: "거래 대기열",
    track: "concept",
    mapLabel: "검사와 대기 이유, 재분류",
    question: "거래는 왜 기다리고 언제 실행 후보가 될까?",
    parentHref: "/cs/blockchain/reth#overview",
    parentLabel: "Reth가 거래를 받아 블록을 만드는 순서",
    closure:
      "Reth는 받은 거래와 계정 상태를 검사한 뒤 순번과 잔액, 기본 수수료와 블롭 수수료에 따라 거래를 분류한다. 보낸 사람마다 첫 거래부터 비교한다. 기준 블록이 달라지면 현재 상태로 다시 분류한다.",
    paired: {
      href: "/cs/blockchain/reth-txpool-validation#overview",
      label: "TxPool 정책·복구 검증",
    },
  },
  {
    id: "reth-txpool-validation",
    href: "/cs/blockchain/reth-txpool-validation#overview",
    shortTitle: "TxPool 검증",
    track: "practice",
    mapLabel: "Flood·reprice·reorg 대조",
    question: "기준 블록이 바뀌었을 때 거래 대기열이 올바른 순서로 복원됐는지 어떻게 확인할까?",
    parentHref: "/cs/blockchain/reth-txpool#return-map",
    parentLabel: "TxPool의 검증·서브풀·builder·reorg 메커니즘",
    closure:
      "같은 순서로 기준 블록을 바꾸고 같은 거래를 넣는다. 거래별 접수 결과와 분류 이유, 교체 여부, 빌더에게 보이는 순서, 체인이 바뀐 뒤 다시 넣은 거래를 기준 구현과 대조한다. 처리량이나 대기열 크기만으로 변경을 승인할 수 없다. 정확성, 메모리 한도, 재시작과 이전 상태 복원을 확인한 실행끼리만 자원 사용량을 비교한다. 측정 전에는 제안 단계(proposed)로 남긴다.",
    anchors: [
      { href: "/cs/blockchain/reth-txpool#validation", label: "Valid·Invalid·Error 검증 결과" },
      { href: "/cs/blockchain/reth-txpool#classification", label: "네 서브풀 분류 조건" },
      { href: "/cs/blockchain/reth-txpool#ordering", label: "Sender head ordering" },
      { href: "/cs/blockchain/reth-txpool#canonical-update", label: "Canonical update와 reorg 재주입" },
    ],
  },
] as const satisfies readonly RethTxpoolNode[];

export type RethTxpoolNodeId = (typeof RETH_TXPOOL_NODES)[number]["id"];

export function getRethTxpoolNode(id: RethTxpoolNodeId): RethTxpoolNode {
  const node = RETH_TXPOOL_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Unknown Reth txpool node: ${id}`);
  return node;
}

export function getRethTxpoolTrackNodes(track: RethTxpoolTrack) {
  return RETH_TXPOOL_NODES.filter((node) => node.track === track);
}
