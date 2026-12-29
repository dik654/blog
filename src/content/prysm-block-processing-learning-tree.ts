export const PRYSM_BLOCK_PROCESSING_NODE = {
  id: "blockchain/prysm-block-processing",
  shortTitle: "Prysm 블록 처리",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/prysm#overview",
  parentLabel: "Prysm 전체 구조",
  question: "Slot 352의 Fulu 블록은 어떻게 검증되어 optimistic 후보가 될까?",
  region: "받은 블록의 consensus·execution 검증",
  closure:
    "Prysm은 parent state를 찾은 뒤 consensus state transition과 Engine API의 execution payload 판정을 동시에 진행한다. Consensus 경로는 header·withdrawal·payload 문맥·RANDAO·Eth1 data·operations·sync aggregate를 규격 순서로 적용하고, 계산한 post-state root를 블록의 commitment와 비교한 뒤 BLS signature batch를 확인한다. Execution 경로가 SYNCING을 돌려줘도 consensus transition과 data availability를 통과한 블록은 execution-optimistic 후보로 fork-choice에 들어갈 수 있다. 나중에 VALID면 optimistic 표시를 풀고 INVALID면 해당 payload와 그 후손을 제거한다. 여기서 하는 일은 후보 등록까지이며 최종 head를 정하지는 않는다.",
  curriculumPrevious: {
    href: "/cs/blockchain/prysm-epoch-processing#overview",
    label: "Prysm 에폭 처리",
  },
  curriculumNext: {
    href: "/cs/blockchain/prysm-validator-client#overview",
    label: "Prysm 검증자 클라이언트",
  },
} as const;
