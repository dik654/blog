export const PRYSM_BEACON_API_NODE = {
  id: "blockchain/prysm-beacon-api",
  shortTitle: "Prysm Beacon API",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/prysm#overview",
  parentLabel: "Prysm 전체 구조",
  question:
    "GET /eth/v1/beacon/states/head/root 요청은 어느 route와 조회 함수를 지날까? 그리고 응답의 state root·execution_optimistic·finalized는 같은 대상을 말할까?",
  region:
    "외부 HTTP 요청을 Beacon API handler로 연결하고 symbolic state ID를 root·state·block metadata로 해석해 JSON 응답을 만드는 조회 경로",
  closure:
    "Prysm v7.3.1은 Beacon REST route를 Go ServeMux에 바로 등록하고 gRPC service는 따로 등록한다. GET /eth/v1/beacon/states/head/root는 state root를 HeadBlock에서, BeaconState를 HeadState에서 각각 조회한다. execution_optimistic은 state ID를 기준으로 다시 확인하고, finalized는 조회한 state의 latest block header로 block root를 계산한 뒤 판정한다. 그래서 data.root는 BeaconState의 HashTreeRoot이고 finalized는 그 state를 만든 block의 finality다. head라는 이름을 여러 번 푸는 지금의 호출 구조는 reorg 시점의 일관성을 따로 테스트해야 하는 경계인데, 실제 장애를 재현했다는 주장은 아니다.",
  curriculumPrevious: {
    href: "/cs/blockchain/prysm-state-cache#overview",
    label: "Prysm 상태 재구성",
  },
  curriculumNext: {
    href: "/cs/blockchain/prysm-engine-api#overview",
    label: "Prysm Engine API",
  },
} as const;
