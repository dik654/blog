export type RethSyncTrack = "concept" | "practice" | "reference";

export const RETH_SYNC_NODE = {
  id: "reth-sync",
  track: "concept" as RethSyncTrack,
  shortTitle: "Reth 동기화",
  question: "부모가 없는 블록을 받으면 누가 빈 구간을 채우고 언제 실시간 실행으로 돌아올까?",
  href: "/cs/blockchain/reth-sync#overview",
  parentHref: "/cs/blockchain/node-architecture#deeper",
  parentLabel: "이더리움 노드 전체 지도",
  curriculumPrevious: {
    href: "/cs/blockchain/reth-net-validation#overview",
    label: "이웃 노드 연결 변경 검증",
  },
  curriculumNext: {
    href: "/cs/blockchain/reth-rpc#overview",
    label: "Reth RPC의 두 입구",
  },
  closure:
    "가까운 구간은 엔진 트리가 빠진 부모를 받아 잇는다. 긴 구간은 파이프라인이 맡아 단독으로 기록한다. 검증해 저장한 구간과 최신 목표를 확인하고 나서 실시간 처리를 재개한다.",
} as const;
