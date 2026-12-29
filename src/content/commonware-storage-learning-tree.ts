export const COMMONWARE_STORAGE_NODE = {
  id: "blockchain/commonware-storage",
  shortTitle: "Commonware Storage",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain?vol=agree&ch=keep-vote",
  parentLabel: "표를 모은 뒤 남기는 기록 · 장 목차",
  question:
    "애플리케이션이 바꾼 두 값을 장애 뒤에 다시 읽고 최신 값인지 확인하려면 무엇을 남겨야 할까?",
  region:
    "저장소 모듈의 QMDB가 변경 묶음을 연산 기록과 활성 비트맵, 머클 루트에 반영하고 디스크에 저장하는 과정",
  closure:
    "QMDB는 앱이 보낸 변경 사항을 한 갈래에만 유효한 묶음에 넣고 merkleize로 루트 후보를 계산한다. 현재 데이터베이스의 이력을 잇는 묶음만 적용할 수 있다. 적용 뒤에는 commit이나 sync를 마쳐야 기록이 남는다. Any는 과거에 어떤 값이 있었는지 확인한다. Current는 같은 기준 루트에서 해당 연산의 활성 비트까지 확인한다. MMR에 포함됐는지, 지금 유효한지, 디스크에 남았는지는 각각 따로 확인한다.",
  curriculumPrevious: {
    href: "/cs/blockchain/commonware-simplex#return-map",
    label: "Simplex의 확정 절차",
  },
  curriculumNext: {
    href: "/cs/blockchain/node-architecture#overview",
    label: "이더리움 노드 한 대",
  },
} as const;
