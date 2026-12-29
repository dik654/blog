export type RethNetworkTrack = "concept" | "practice" | "reference";

export type RethNetworkNodeId = "reth-net" | "reth-net-validation";

export interface RethNetworkNode {
  id: RethNetworkNodeId;
  shortTitle: string;
  question: string;
  track: RethNetworkTrack;
  href: string;
  parentLabel: string;
  parentHref: string;
  anchors?: readonly { href: string; label: string }[];
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const RETH_NETWORK_NODES: readonly RethNetworkNode[] = [
  {
    id: "reth-net",
    shortTitle: "이웃 노드 연결",
    question:
      "주소를 찾은 뒤 언제부터 거래와 블록을 주고받을 수 있을까?",
    track: "concept",
    href: "/cs/blockchain/reth-net#overview",
    parentLabel: "이더리움 노드 · 실행 노드끼리 통신하는 곳",
    parentHref: "/cs/blockchain/node-architecture#deeper",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-payload-builder-validation#return-map",
      label: "블록 조립기 변경 검증",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-net-validation#overview",
      label: "이웃 노드 연결 변경 검증",
    },
  },
  {
    id: "reth-net-validation",
    shortTitle: "연결 변경 검증",
    question:
      "두 판에서 연결과 종료 결과가 같고 복구도 가능한지 어떻게 판단할까?",
    track: "practice",
    href: "/cs/blockchain/reth-net-validation#overview",
    parentLabel: "이웃 노드 연결",
    parentHref: "/cs/blockchain/reth-net#return-map",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-net#return-map",
      label: "이웃 노드 연결",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-sync#overview",
      label: "Reth 동기화",
    },
    anchors: [
      {
        href: "/cs/blockchain/reth-net#discovery",
        label: "서명한 주소 기록으로도 지금 연결할 수 있는지는 모른다",
      },
      {
        href: "/cs/blockchain/reth-net#identity",
        label: "연결할 때 확인한 공개 키와 Hello의 ID를 대조한다",
      },
      {
        href: "/cs/blockchain/reth-net#capability",
        label: "양쪽이 지원하는 최고 버전은 왜 eth/67일까?",
      },
      {
        href: "/cs/blockchain/reth-net#status",
        label: "Status에서 네 가지를 대조해 체인 설정을 확인한다",
      },
      {
        href: "/cs/blockchain/reth-net#data-path",
        label: "필요한 거래만 요청하고 대기열의 크기를 제한한다",
      },
      {
        href: "/cs/blockchain/reth-net#failure-boundaries",
        label: "연결이 끝난 이유와 돌려줄 자원을 구분한다",
      },
    ],
  },
] as const;

export function getRethNetworkNode(id: RethNetworkNodeId) {
  const node = RETH_NETWORK_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Reth 네트워크 학습 노드를 찾을 수 없습니다: ${id}`);
  return node;
}

export function getRethNetworkTrackNodes(track: RethNetworkTrack) {
  return RETH_NETWORK_NODES.filter((node) => node.track === track);
}
