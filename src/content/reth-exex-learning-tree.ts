export const RETH_EXEX_NODE = {
  id: "blockchain/reth-exex",
  shortTitle: "Reth ExEx",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/reth#overview",
  parentLabel: "Reth 전체 구조",
  question: "Reth가 103~105를 103′~105′로 바꿨다. 검색 색인에서 무엇을 되돌리고 언제 FinishedHeight를 보내야 할까?",
  region: "이전 갈래와 새 갈래의 파생 자료",
  closure: "ExEx 관리자는 기준 체인의 추가와 취소, 갈래 교체를 알린다. 트리에서 온 알림을 로그에 적고 크기를 제한한 버퍼에서 각 확장 기능으로 보낸다. 채널에 도착해도 저장까지 끝난 것은 아니다. 이전 갈래를 되돌리고 새 갈래와 처리 위치를 함께 저장한 뒤, 이전 블록도 더 필요 없을 때 완료를 알린다. Reth는 각 해시가 기준 체인에 있을 때 완료 높이와 최종 확정 높이 중 가장 낮은 곳까지만 로그를 정리한다.",
  curriculumPrevious: {
    href: "/cs/blockchain/reth-rpc#overview",
    label: "Reth RPC",
  },
  curriculumNext: {
    href: "/cs/blockchain/reth-mev#overview",
    label: "Reth MEV",
  },
} as const;
