export type WebcatTrack = "concept" | "practice" | "reference";

export interface WebcatLearningNode {
  id: "webcat-frontend-integrity";
  shortTitle: string;
  track: WebcatTrack;
  href: string;
  question: string;
  parentHref: string;
  parentLabel: string;
  closure: string;
  curriculumPrevious: { href: string; label: string };
  curriculumNext: { href: string; label: string };
}

export const WEBCAT_NODE = {
  id: "webcat-frontend-integrity",
  shortTitle: "프런트엔드 무결성",
  track: "concept",
  href: "/cs/blockchain/webcat-frontend-integrity#overview",
  question: "HTTPS로 받은 app.js를 실행해도 되는지 확인하려면 어떤 자료가 더 필요할까?",
  parentHref: "/cs/blockchain?vol=ethereum&ch=front-source",
  parentLabel: "지갑 화면과 제공자의 역할 · 장 목차",
  closure: "브라우저는 HTTPS로 받은 파일을 개발자의 승인본과 대조한다. WEBCAT 확장은 검증자 2/3가 서명한 목록과 사이트 등록 정보, 배포 목록의 서명과 공개 기록을 확인한다. 파일 해시와 실행 정책(CSP)까지 일치해야 페이지를 계속 불러온다. 코드 자체의 결함과 개발자의 의도, WEBCAT의 공급망은 별도로 살펴야 한다.",
  curriculumPrevious: {
    href: "/cs/blockchain/kohaku-provider-validation#return-map",
    label: "Kohaku Provider 변경 검증",
  },
  curriculumNext: {
    href: "/cs/blockchain/impl-field-arithmetic#overview",
    label: "유한체 산술 구현",
  },
} as const satisfies WebcatLearningNode;
