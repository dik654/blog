export const RETH_RPC_NODE = {
  id: "blockchain/reth-rpc",
  shortTitle: "Reth RPC",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/reth#overview",
  parentLabel: "Reth 전체 구조",
  question: "같은 JSON-RPC 요청을 지갑과 합의 클라이언트가 왜 다른 입구로 보낼까?",
  region: "외부 요청 · JSON-RPC와 Engine API",
  closure: "공개 서버가 지갑의 잔액 조회에 답한다. 엔진 서버는 인증한 합의 클라이언트가 보낸 후보와 체인 선택을 처리한다. 같은 형식이라도 호출 주체와 허용하는 기능, 상태를 바꿀 권한과 거절 사유가 다르다.",
  curriculumPrevious: {
    href: "/cs/blockchain/reth-sync#overview",
    label: "Reth 동기화",
  },
  curriculumNext: {
    href: "/cs/blockchain/reth-exex#overview",
    label: "Reth ExEx",
  },
} as const;
