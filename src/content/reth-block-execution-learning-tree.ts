export type RethBlockExecutionTrack = "concept" | "practice" | "reference";

export type RethBlockExecutionNodeId =
  | "reth-block-execution"
  | "reth-block-execution-validation";

export interface RethBlockExecutionNode {
  id: RethBlockExecutionNodeId;
  shortTitle: string;
  mapLabel: string;
  question: string;
  track: RethBlockExecutionTrack;
  href: string;
  parentLabel: string;
  parentHref: string;
  anchors?: readonly { href: string; label: string }[];
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const RETH_BLOCK_EXECUTION_NODES: readonly RethBlockExecutionNode[] = [
  {
    id: "reth-block-execution",
    shortTitle: "블록 실행",
    mapLabel: "부모 상태에서 블록 실행까지",
    question:
      "본문의 거래 순서가 바뀌면 Reth의 실행 결과는 어떻게 달라질까?",
    track: "concept",
    href: "/cs/blockchain/reth-block-execution#overview",
    parentLabel: "EVM 심화 · 프레임 결과",
    parentHref: "/cs/blockchain/evm-advanced#return-map",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-payload-builder-validation#return-map",
      label: "블록 후보 구성 변경 검증",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-block-execution-validation#overview",
      label: "블록 실행 변경 검증",
    },
  },
  {
    id: "reth-block-execution-validation",
    shortTitle: "변경 검증",
    mapLabel: "같은 블록에서 실행과 복구 비교",
    question:
      "판본이 달라져도 같은 입력에 같은 결과가 나올까?",
    track: "practice",
    href: "/cs/blockchain/reth-block-execution-validation#overview",
    parentLabel: "Reth의 블록 실행",
    parentHref: "/cs/blockchain/reth-block-execution#return-map",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-block-execution#return-map",
      label: "Reth의 블록 실행",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-precompiles#overview",
      label: "Reth의 내장 함수 호출",
    },
    anchors: [
      {
        href: "/cs/blockchain/reth-block-execution#evm-config",
        label: "그 블록에 적용할 규칙으로 실행 환경을 만든다",
      },
      {
        href: "/cs/blockchain/reth-block-execution#execution",
        label: "첫 송금 뒤의 잔액 3 ETH로 둘째 송금을 계산한다",
      },
      {
        href: "/cs/blockchain/reth-block-execution#bundle",
        label: "영수증과 바뀐 잔액은 각각 어디에 담길까?",
      },
      {
        href: "/cs/blockchain/reth-block-execution#validation-boundary",
        label: "실행을 마친 다음 헤더와 대조한다",
      },
    ],
  },
] as const;

export function getRethBlockExecutionNode(id: RethBlockExecutionNodeId) {
  const node = RETH_BLOCK_EXECUTION_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Reth Block Execution 학습 노드를 찾을 수 없습니다: ${id}`);
  return node;
}

export function getRethBlockExecutionTrackNodes(track: RethBlockExecutionTrack) {
  return RETH_BLOCK_EXECUTION_NODES.filter((node) => node.track === track);
}
