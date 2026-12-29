export type RethEip4844Track = "concept" | "practice" | "reference";

export type RethEip4844NodeId =
  | "reth-eip4844"
  | "reth-blob-admission"
  | "reth-blob-storage"
  | "eip4844-blob-fee"
  | "reth-blob-reorg-release";

export interface RethEip4844Node {
  id: RethEip4844NodeId;
  shortTitle: string;
  mapLabel: string;
  question: string;
  track: RethEip4844Track;
  href: string;
  parentLabel: string;
  parentHref: string;
  region: string;
  returnSummary: string;
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const RETH_EIP4844_NODES: readonly RethEip4844Node[] = [
  {
    id: "reth-eip4844",
    shortTitle: "Blob 제출",
    mapLabel: "Transaction 참조와 sidecar 데이터를 결속",
    question:
      "큰 Blob을 transaction과 sidecar로 나누고도 어떻게 같은 제출인지 검증합니까?",
    track: "concept",
    href: "/cs/blockchain/reth-eip4844#overview",
    parentLabel: "Reth 전체 구조 · 검증과 실행",
    parentHref: "/cs/blockchain/reth#overview",
    region: "Blob transaction 경계",
    returnSummary:
      "Transaction은 Blob 원문 대신 commitment에서 만든 32-byte versioned hash를 기록합니다. Sidecar는 Blob·commitment·proof를 운반하며, 개수와 순서, commitment에서 다시 계산한 hash, KZG proof가 모두 맞아야 같은 제출로 받아들일 수 있습니다.",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-eip1559-validation#return-map",
      label: "EIP-1559 변경 검증",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-blob-admission#overview",
      label: "Blob Pool 입장 검사",
    },
  },
  {
    id: "reth-blob-admission",
    shortTitle: "블롭 거래 접수",
    mapLabel: "거래와 계정, 부속 자료의 검사",
    question:
      "검증을 통과한 블롭 거래도 대기열에서 빠질 수 있을까?",
    track: "concept",
    href: "/cs/blockchain/reth-blob-admission#overview",
    parentLabel: "EIP-4844 블롭 거래",
    parentHref: "/cs/blockchain/reth-eip4844#return-map",
    region: "거래 대기열 등록",
    returnSummary:
      "Reth v2.8.1은 거래 자체의 검사를 통과한 경우에만 계정을 읽고 블롭의 부속 자료를 검증한다. Valid는 대기열에 등록할 수 있는 후보라는 뜻이다. 규칙 위반은 Invalid, 계정 조회 실패는 Error로 남긴다.",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-eip4844#return-map",
      label: "EIP-4844 블롭 거래",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-blob-storage#overview",
      label: "블롭 보관소",
    },
  },
  {
    id: "reth-blob-storage",
    shortTitle: "블롭 보관소",
    mapLabel: "사이드카 저장과 조회, 정리",
    question:
      "블록이 최종 확정될 때까지 사이드카를 어디에 보관하고 어떻게 다시 찾을까?",
    track: "concept",
    href: "/cs/blockchain/reth-blob-storage#overview",
    parentLabel: "EIP-4844 블롭 거래",
    parentHref: "/cs/blockchain/reth-eip4844#return-map",
    region: "실행 노드 안의 BlobStore",
    returnSummary:
      "이 노드는 거래의 해시로 사이드카를 찾는다. 체인이 바뀌어 거래를 다시 등록할 수 있는 동안 자료를 남긴다. 네트워크 전체에서 받을 수 있는 기간이나 영구 보존을 이 저장소가 보장하지는 않는다.",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-blob-admission#overview",
      label: "블롭 거래 접수",
    },
    curriculumNext: {
      href: "/cs/blockchain/eip4844-blob-fee#overview",
      label: "블롭 수수료",
    },
  },
  {
    id: "eip4844-blob-fee",
    shortTitle: "블롭 수수료",
    mapLabel: "부모 사용량과 자식 블록의 가격",
    question:
      "지난 블록의 블롭 사용량이 다음 블록의 기본료에 어떻게 반영될까?",
    track: "concept",
    href: "/cs/blockchain/eip4844-blob-fee#overview",
    parentLabel: "EIP-4844 블롭 거래",
    parentHref: "/cs/blockchain/reth-eip4844#return-map",
    region: "블롭 수수료 계산",
    returnSummary:
      "부모 헤더의 초과분과 사용량, 실행 기본료에 자식 시각의 설정을 적용한다. EIP-7918의 가격 조건에 따라 자식의 초과분을 계산하고 정수 기본료를 구한다. 블롭 가스와 실행 가스는 따로 센다.",
    curriculumPrevious: {
      href: "/cs/blockchain/reth-blob-storage#overview",
      label: "블롭 보관소",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-blob-reorg-release#overview",
      label: "기준 체인 변경과 자료 정리",
    },
  },
  {
    id: "reth-blob-reorg-release",
    shortTitle: "Reorg와 회수",
    mapLabel: "고아가 된 transaction과 보관 중인 sidecar를 다시 결합",
    question:
      "Reorg가 발생하면 transaction body와 local sidecar는 어떻게 다시 만나고 언제 정리됩니까?",
    track: "concept",
    href: "/cs/blockchain/reth-blob-reorg-release#overview",
    parentLabel: "EIP-4844 Blob 제출",
    parentHref: "/cs/blockchain/reth-eip4844#return-map",
    region: "Reorg reinsertion과 retention",
    returnSummary:
      "Reth는 old chain에는 있고 new chain에는 없는 Blob transaction body를 고른 뒤 transaction hash로 local sidecar를 찾아 다시 결합합니다. 새 canonical state를 먼저 반영하고 재주입하며, 같은 높이의 tracker 기록을 new chain 기준으로 교체한 뒤 재포함된 transaction이 finalized될 때 sidecar를 정리합니다.",
    curriculumPrevious: {
      href: "/cs/blockchain/eip4844-blob-fee#overview",
      label: "Blob 가격",
    },
    curriculumNext: {
      href: "/cs/blockchain/reth-payload-builder#overview",
      label: "Payload Builder",
    },
  },
] as const;

export function getRethEip4844Node(id: RethEip4844NodeId) {
  return RETH_EIP4844_NODES.find((node) => node.id === id)!;
}

export function getRethEip4844TrackNodes(track: RethEip4844Track) {
  return RETH_EIP4844_NODES.filter((node) => node.track === track);
}
