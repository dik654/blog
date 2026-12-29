export const PRYSM_SSZ_NODE = {
  id: "blockchain/prysm-ssz",
  shortTitle: "Prysm SSZ",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/prysm#overview",
  parentLabel: "Prysm 전체 구조",
  question: "type이 정해진 값 하나가 어떻게 전송 바이트, state root, field proof로 이어질까?",
  region: "consensus object · byte identity · Merkle commitment",
  closure:
    "Prysm은 fork별 SSZ schema를 기준으로 consensus object를 표준 바이트(canonical bytes)로 읽고 쓴다. 같은 값은 별도의 hash-tree-root 규칙을 거쳐 32-byte commitment가 되고, generalized index와 sibling hash로는 특정 field가 그 root에 들어 있는지 확인한다. Decode나 proof가 성공했다고 signature, state transition, canonical chain까지 증명되는 것은 아니다.",
  curriculumPrevious: {
    href: "/cs/blockchain/reth-mev#overview",
    label: "Reth와 MEV",
  },
  curriculumNext: {
    href: "/cs/blockchain/prysm-bls#overview",
    label: "Prysm BLS",
  },
} as const;
