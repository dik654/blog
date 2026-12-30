export const COMMONWARE_P2P_NODE = {
  id: "blockchain/commonware-crypto-p2p",
  shortTitle: "Commonware P2P",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain?vol=agree&ch=carry-block",
  parentLabel: "블록 원문을 전하는 경로 · 장 목차",
  question:
    "Alice의 노드가 전송 요청을 받았다. Bob의 프로그램도 메시지를 받았는지 어디서 확인할까?",
  region:
    "Commonware에서 연결 상대를 확인하고 메시지를 주고받는 과정",
  closure:
    "Alice의 전송 결과는 자기 노드의 접수까지만 알려 준다. 연결된 상대에게 중계한 뒤 채널과 상대별 한도를 확인하고 수신함에 넣는다. Bob의 Receiver가 Alice의 공개 키와 메시지를 돌려주면 Bob의 수신을 확인할 수 있다. 저장과 업무 승인, Alice에게 보내는 수신 확인은 별도다.",
  curriculumPrevious: {
    href: "/cs/blockchain/commonware-deep-dive#return-map",
    label: "Commonware 전체 구조",
  },
  curriculumNext: {
    href: "/cs/blockchain/commonware-broadcast#overview",
    label: "블록 원문 전파",
  },
} as const;
