export type RethPrecompilesTrack = "concept" | "practice" | "reference";

export type RethPrecompilesNodeId =
  | "reth-precompiles"
  | "reth-precompiles-validation";

export interface RethPrecompilesNode {
  id: RethPrecompilesNodeId;
  shortTitle: string;
  mapLabel: string;
  question: string;
  track: RethPrecompilesTrack;
  href: string;
  parentLabel: string;
  parentHref: string;
  anchors?: readonly { href: string; label: string }[];
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const RETH_PRECOMPILES_NODES: readonly RethPrecompilesNode[] = [
  {
    id: "reth-precompiles",
    shortTitle: "내장 함수 호출",
    mapLabel: "주소와 가스, 입력과 출력",
    question:
      "0x02에 가스 100과 abc를 넘기면 어떻게 될까?",
    track: "concept",
    href: "/cs/blockchain/reth-precompiles#overview",
    parentLabel: "Reth의 블록 실행 순서",
    parentHref: "/cs/blockchain/reth-block-execution#execution",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-block-execution-validation#return-map",
      label: "블록 실행 변경 검증",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-precompiles-validation#overview",
      label: "내장 함수 변경 검증",
    },
  },
  {
    id: "reth-precompiles-validation",
    shortTitle: "변경 검증",
    mapLabel: "내장 함수와 반환값 대조",
    question:
      "판본과 연산 라이브러리를 바꿔도 결과와 사용한 가스가 같을까?",
    track: "practice",
    href: "/cs/blockchain/reth-precompiles-validation#overview",
    parentLabel: "Reth의 내장 함수 호출",
    parentHref: "/cs/blockchain/reth-precompiles#return-map",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-precompiles#return-map",
      label: "Reth 내장 함수 호출",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-txpool#overview",
      label: "Reth의 거래 대기열",
    },
    anchors: [
      {
        href: "/cs/blockchain/reth-precompiles#registry",
        label: "프라하의 내장 함수 목록에서 0x02를 찾는다",
      },
      {
        href: "/cs/blockchain/reth-precompiles#gas-gate",
        label: "입력 3바이트의 비용은 가스 72다",
      },
      {
        href: "/cs/blockchain/reth-precompiles#execution",
        label: "32바이트 결과와 남은 가스 28을 돌려준다",
      },
      {
        href: "/cs/blockchain/reth-precompiles#failure-boundaries",
        label: "출력이 비어 있어도 같은 결과는 아니다",
      },
    ],
  },
] as const;

export function getRethPrecompilesNode(id: RethPrecompilesNodeId) {
  const node = RETH_PRECOMPILES_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Reth Precompiles 학습 노드를 찾을 수 없습니다: ${id}`);
  return node;
}

export function getRethPrecompilesTrackNodes(track: RethPrecompilesTrack) {
  return RETH_PRECOMPILES_NODES.filter((node) => node.track === track);
}
