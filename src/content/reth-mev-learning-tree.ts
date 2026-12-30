export const RETH_MEV_NODE = {
  id: "blockchain/reth-mev",
  shortTitle: "Reth와 MEV",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/reth#overview",
  parentLabel: "Reth 전체 구조",
  question: "한 슬롯에 로컬 후보와 여러 외부 제안이 모이면 누가 무엇을 확인하고 언제 한 경로를 고를까?",
  region: "payload 준비 · proposer-builder 경계",
  closure: "합의 클라이언트가 요청하면 Reth는 로컬 실행 본문을 준비한다. 외부 빌더는 별도로 본문과 제안서를 만들고 릴레이가 중개한다. 제안자 쪽 mev-boost와 합의 클라이언트는 요청 조건과 서명, 마감 시각을 확인해 외부 헤더와 로컬 후보 중 하나를 고른다. 제안값이 커도 본문이 제때 온다는 보장은 없다. 서명 전에는 외부 제안이 없어도 로컬 후보를 쓸 수 있지만, 블라인드 블록에 서명한 뒤에는 본문이 오지 않아도 로컬 후보로 바꿀 수 없다.",
  curriculumPrevious: {
    href: "/cs/blockchain/reth-exex#overview",
    label: "Reth ExEx",
  },
  curriculumNext: {
    href: "/cs/blockchain/prysm-ssz#overview",
    label: "Prysm SSZ",
  },
} as const;
