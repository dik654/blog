export const PRYSM_BLOCK_PROPOSAL_NODE = {
  id: "blockchain/prysm-block-proposal",
  shortTitle: "Prysm 블록 제안",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/prysm#overview",
  parentLabel: "Prysm 전체 구조",
  question: "Slot 353의 제안자는 어떻게 블록 하나를 조립해 한 번 서명하고 전파할까?",
  region: "validator client와 beacon node 사이의 block proposal 경계",
  closure:
    "Fulu state는 현재·다음 epoch의 proposer lookahead를 가지고 있어 slot 353의 제안자는 lookahead[1]에서 정해진다. Validator client가 그 key로 RANDAO reveal을 서명해 block production을 요청하면, beacon node는 최신 proposer head와 state를 정한 뒤 consensus operation 수집과 execution payload 선택을 병렬로 진행한다. 조립한 block에 state transition을 실행해 state_root를 채우면 validator client가 proposer domain으로 block을 서명하고, slashing-protection 기록을 확인한 뒤 같은 signed bytes와 sidecar를 제출한다. 제출 성공은 block이 네트워크에 전파됐다는 뜻이며 head나 finality 확정은 아니다.",
  curriculumPrevious: {
    href: "/cs/blockchain/prysm-validator-client#overview",
    label: "Prysm 검증자 클라이언트",
  },
  curriculumNext: {
    href: "/cs/blockchain/prysm-attestation#overview",
    label: "Prysm 검증자의 투표",
  },
} as const;
