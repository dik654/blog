export const COMMONWARE_BROADCAST_NODE = {
  id: "blockchain/commonware-broadcast",
  shortTitle: "Commonware Broadcast",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain?vol=agree&ch=carry-block",
  parentLabel: "블록 원문을 전하는 경로 · 장 목차",
  question:
    "Alice 쪽이 전파 요청을 받아들인 뒤 Bob은 언제 같은 요약값의 항목을 받을까?",
  region:
    "Commonware의 전파 패키지에서 로컬 수신함과 네트워크 수신, 특정 요약값을 기다리는 구독자와 용량이 제한된 캐시가 만나는 곳",
  closure:
    "Broadcaster의 Feedback은 Alice 노드의 수신함이 요청을 받아들였는지만 알려 준다. 엔진이 전송을 시도하면 Bob 쪽 엔진이 받은 바이트를 해석한다. 같은 요약값을 기다리던 구독자가 정해진 자료형의 항목을 받아야 수신을 확인할 수 있다. 항목이 캐시에 남을지는 최신 primary 집합과 상대별 큐의 용량에 따라 달라진다. 전체 순서와 영구 저장, 앱 승인은 따로 확인해야 한다.",
  curriculumPrevious: {
    href: "/cs/blockchain/commonware-crypto-p2p#return-map",
    label: "노드 사이의 연결",
  },
  curriculumNext: {
    href: "/cs/blockchain/commonware-simplex#overview",
    label: "Simplex의 확정 절차",
  },
} as const;
