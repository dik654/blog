export const COMMONWARE_OVERVIEW_NODE = {
  id: "blockchain/commonware-deep-dive",
  shortTitle: "Commonware 전체 구조",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain?vol=agree&ch=carry-block",
  parentLabel: "블록 원문을 전하는 경로 · 장 목차",
  question:
    "Commonware의 브리지 예제에서 블록 원문과 최종 확정 인증서는 어디에 기록할까? 합의에 요약값을 넘기려면 무엇을 먼저 확인해야 할까?",
  region:
    "실행 환경이 애플리케이션과 Simplex, 인증 P2P를 연결하고 애플리케이션이 인덱서의 저장 응답을 제안과 검증, 보고에 활용하는 과정",
  closure:
    "Commonware v2026.9.0의 브리지 예제에서 애플리케이션은 블록을 인코딩해 해시하고 PutBlock으로 보낸다. 인덱서가 Success(true)를 돌려줘야 요약값이 Simplex의 제안에 들어간다. 다른 검증자는 GetBlock으로 원문을 다시 읽는다. 최종 확정 뒤에는 PutFinalization으로 인증서를 기록한다. 실행 환경과 P2P, Simplex와 애플리케이션, 인덱서가 각자 상태를 관리한다. 이 예제는 ALPHA 단계이며 앱 상태 변경과 운영 설정은 따로 구현해야 한다.",
  curriculumPrevious: {
    href: "/cs/blockchain/consensus-comparison#overview",
    label: "합의 방식 비교",
  },
  curriculumNext: {
    href: "/cs/blockchain/commonware-crypto-p2p#overview",
    label: "노드 사이의 연결",
  },
} as const;
