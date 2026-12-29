export type RethPayloadBuilderTrack = "concept" | "practice" | "reference";

export type RethPayloadBuilderNodeId =
  | "reth-payload-builder"
  | "reth-payload-builder-validation";

export interface RethPayloadBuilderNode {
  id: RethPayloadBuilderNodeId;
  shortTitle: string;
  mapLabel: string;
  question: string;
  track: RethPayloadBuilderTrack;
  href: string;
  parentLabel: string;
  parentHref: string;
  anchors?: readonly { href: string; label: string }[];
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const RETH_PAYLOAD_BUILDER_NODES: readonly RethPayloadBuilderNode[] = [
  {
    id: "reth-payload-builder",
    shortTitle: "후보 블록 조립",
    mapLabel: "조립 요청부터 후보 블록 조회까지",
    question:
      "같은 번호로 조회해도 후보 블록이 달라지는 이유는 뭘까?",
    track: "concept",
    href: "/cs/blockchain/reth-payload-builder#overview",
    parentLabel: "Reth 전체 구조 · 검증과 실행",
    parentHref: "/cs/blockchain/reth#overview",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-blob-reorg-release#return-map",
      label: "기준 체인이 바뀌었을 때 블롭 거래 복구",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-payload-builder-validation#overview",
      label: "블록 조립기 변경 검증",
    },
  },
  {
    id: "reth-payload-builder-validation",
    shortTitle: "변경판 검증",
    mapLabel: "같은 조건에서 조립과 실패, 복구 결과 대조",
    question:
      "조립기를 바꿨을 때 실패와 재시작 뒤의 차이를 어떻게 찾을까?",
    track: "practice",
    href: "/cs/blockchain/reth-payload-builder-validation#overview",
    parentLabel: "Reth 블록 조립기 · 후보 만들기",
    parentHref: "/cs/blockchain/reth-payload-builder#return-map",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-payload-builder#return-map",
      label: "후보 블록 조립",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-block-execution#overview",
      label: "Reth의 블록 실행",
    },
    anchors: [
      {
        href: "/cs/blockchain/reth-payload-builder#request",
        label: "다음 블록의 시각은 부모 블록의 시각보다 늦어야 한다",
      },
      {
        href: "/cs/blockchain/reth-payload-builder#selection",
        label: "가스가 39,000 남았을 때 어떤 거래가 들어갈까?",
      },
      {
        href: "/cs/blockchain/reth-payload-builder#resolve",
        label: "후보를 언제 바꾸고 무엇을 돌려줄까?",
      },
    ],
  },
] as const;

export function getRethPayloadBuilderNode(id: RethPayloadBuilderNodeId) {
  return RETH_PAYLOAD_BUILDER_NODES.find((node) => node.id === id)!;
}

export function getRethPayloadBuilderTrackNodes(track: RethPayloadBuilderTrack) {
  return RETH_PAYLOAD_BUILDER_NODES.filter((node) => node.track === track);
}
