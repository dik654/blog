export const PRYSM_BEACON_DB_NODE = {
  id: "blockchain/prysm-beacon-db",
  shortTitle: "Prysm BeaconDB",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/prysm#overview",
  parentLabel: "Prysm 전체 구조",
  question:
    "같은 slot 64에 경쟁하는 블록 두 개가 들어왔을 때 Prysm은 두 root를 모두 찾을 수 있게 어떻게 저장하고, 블록·색인·상태·checkpoint 가운데 어디까지를 한 번에 commit할까?",
  region:
    "검증한 consensus object를 root로 저장하고 slot·parent 조회와 finality 보존 경계를 유지하는 BeaconDB 경로",
  closure:
    "Prysm v7.3.1은 블록 바이트와 slot·parent 색인을 SaveROBlocks의 bbolt 쓰기 transaction 하나에서 고친다. 같은 slot의 경쟁 블록은 root가 서로 다른 원본으로 저장되고 slot 색인이 두 root를 나열한다. 상태와 finalized checkpoint는 저마다 다른 함수와 transaction을 쓰기 때문에 BeaconDB 전체가 commit 하나로 움직인다고 볼 수 없다. historical pruning은 고른 slot·root 묶음의 블록·상태·관련 색인을 한 transaction에서 지우지만, Gloas execution payload envelope에는 별도의 pruning 경로가 필요하다는 TODO가 남아 있다.",
  curriculumPrevious: {
    href: "/cs/blockchain/prysm-sync#overview",
    label: "Prysm 동기화",
  },
  curriculumNext: {
    href: "/cs/blockchain/prysm-state-cache#overview",
    label: "Prysm 상태 캐시",
  },
} as const;
