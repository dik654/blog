import type { Article } from "../types";

export const teeArticles2: Article[] = [
  {
    slug: "dstack",
    title: "dStack: Intel TDX 기밀 VM 인프라",
    subcategory: "tee-infra",
    sections: [
      { id: "overview", title: "개요 & 아키텍처" },
      { id: "vm-creation", title: "VM 생성 & 프로비저닝" },
      { id: "tdx-attestation", title: "TDX Quote & RA-TLS" },
      { id: "key-management", title: "계층적 키 관리 시스템" },
    ],
    component: () => import("@/pages/articles/tee/dstack"),
  },
  {
    slug: "keylime",
    title: "Keylime은 급여 컴퓨터의 어떤 기록을 확인할까?",
    subcategory: "tee-infra",
    sections: [
      { id: "overview", title: "Keylime이 측정 기록을 검증한 뒤 누가 급여 키를 받을지 확인한다" },
      { id: "quote-policy", title: "이번 요청의 보고서인지 확인한 뒤 허용 기준과 대조한다" },
      { id: "ima-measured-boot", title: "부팅 기록과 IMA는 서로 다른 시점의 상태를 보여 준다" },
      { id: "release-gate", title: "오래된 증거와 변조, 처리 중단을 각각 시험한다" },
    ],
    component: () => import("@/pages/articles/tee/keylime"),
  },
  {
    slug: "oasis",
    title: "Oasis가 급여 거래의 실행 결과를 대조하는 법",
    subcategory: "tee-net",
    sections: [
      { id: "overview", title: "Oasis에서 급여 거래의 순서와 실행 결과, 저장과 키 지급을 따로 확인한다" },
      { id: "execution-boundary", title: "요청에서 상태 확정과 외부 처리까지 기록을 따라간다" },
      { id: "identity-key", title: "두 실행자의 상태 루트와 메시지를 함께 비교한다" },
      { id: "release-gate", title: "결과가 다르거나 저장 확인서가 없으면 확정을 보류한다" },
    ],
    component: () => import("@/pages/articles/tee/oasis"),
  },
  {
    slug: "phala",
    title: "2024년 Phala에서 기밀 계약과 외부 요청을 처리한 방식",
    subcategory: "tee-net",
    sections: [
      { id: "overview", title: "Phala에서 작업자 등록과 키 지급, 계약 실행과 외부 처리를 따로 확인한다" },
      { id: "execution-boundary", title: "요청에서 상태 확정과 외부 처리까지 기록을 따라간다" },
      { id: "identity-key", title: "작업자와 계약, 용도에 따라 쓸 키를 나눈다" },
      { id: "release-gate", title: "지난 요청과 응답을 받지 못한 외부 호출을 시험한다" },
    ],
    component: () => import("@/pages/articles/tee/phala"),
  },
];
