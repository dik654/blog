export const COMMONWARE_SIMPLEX_NODE = {
  id: "blockchain/commonware-simplex",
  shortTitle: "Simplex finalization",
  track: "concept",
  form: "explanation",
  medium: "article",
  parentHref: "/cs/blockchain/commonware-deep-dive#finalization",
  parentLabel: "Commonware 전체 구조 · 최종 확정",
  question:
    "Commonware의 브리지가 넘긴 블록 해시에 Simplex가 확정 증서를 붙이려면 어떤 표가 더 필요할까?",
  region:
    "지지 증서를 받은 검증자들이 각자 애플리케이션의 판정을 저널에 남기고 확정표를 모으는 과정",
  closure:
    "n=4, f=1이면 서로 다른 검증자 세 명이 같은 해시에 지지표를 내면 지지 증서가 생긴다. 각 검증자는 자기 애플리케이션이 그 해시를 승인한 결과와 표를 저널에 먼저 기록한 뒤 확정표를 보낸다. 서로 다른 검증자의 확정표 세 장이 모여야 확정 증서가 된다. 판정이 false이거나 제한 시간이 지나면 건너뛰기 표를 낸다. 결과 채널에 오류가 나면 거절로 기록하지 않는다. 재시작할 때 저널에 남은 결과를 읽고 없으면 다시 요청한다.",
  curriculumPrevious: {
    href: "/cs/blockchain/commonware-broadcast#return-map",
    label: "블록 원문 전파",
  },
  curriculumNext: {
    href: "/cs/blockchain/commonware-storage#overview",
    label: "확정 기록의 저장",
  },
} as const;
