export type RethEip1559Track = "concept" | "practice" | "reference";

export type RethEip1559NodeId =
  | "reth-eip1559"
  | "reth-eip1559-validation";

export interface RethEip1559Node {
  id: RethEip1559NodeId;
  shortTitle: string;
  mapLabel: string;
  question: string;
  track: RethEip1559Track;
  href: string;
  parentLabel: string;
  parentHref: string;
  anchors?: readonly { href: string; label: string }[];
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const RETH_EIP1559_NODES: readonly RethEip1559Node[] = [
  {
    id: "reth-eip1559",
    shortTitle: "다음 블록의 가격과 거래 수수료",
    mapLabel: "기본 수수료와 팁",
    question:
      "지난 블록의 사용량은 Alice가 내는 수수료에 어떻게 반영될까?",
    track: "concept",
    href: "/cs/blockchain/reth-eip1559#overview",
    parentLabel: "Reth의 거래 수수료",
    parentHref: "/cs/blockchain/reth#overview",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-txpool-validation#return-map",
      label: "TxPool 변경 검증",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-eip1559-validation#overview",
      label: "EIP-1559 변경 검증",
    },
  },
  {
    id: "reth-eip1559-validation",
    shortTitle: "EIP-1559 변경 검증",
    mapLabel: "기본 수수료와 정산 검증",
    question:
      "바뀐 코드가 같은 가격과 잔액을 내고 이전 버전으로 돌아갈 수 있을까?",
    track: "practice",
    href: "/cs/blockchain/reth-eip1559-validation#overview",
    parentLabel: "Reth의 거래 수수료",
    parentHref: "/cs/blockchain/reth-eip1559#return-map",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-eip1559#return-map",
      label: "EIP-1559 가격과 정산",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-eip4844#overview",
      label: "EIP-4844 블롭 수수료",
    },
    anchors: [
      {
        href: "/cs/blockchain/reth-eip1559#base-fee",
        label: "목표보다 20% 많이 쓰면 기본 수수료가 2.5% 오른다",
      },
      {
        href: "/cs/blockchain/reth-eip1559#transaction-fee",
        label: "Alice가 낸 587,500 gwei는 어디로 갈까?",
      },
      {
        href: "/cs/blockchain/reth-eip1559#implementation",
        label: "Reth가 계산 조건을 정하고 Alloy가 정수로 계산한다",
      },
    ],
  },
] as const;

export function getRethEip1559Node(id: RethEip1559NodeId) {
  return RETH_EIP1559_NODES.find((node) => node.id === id)!;
}

export function getRethEip1559TrackNodes(track: RethEip1559Track) {
  return RETH_EIP1559_NODES.filter((node) => node.track === track);
}
