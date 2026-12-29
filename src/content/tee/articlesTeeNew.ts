import type { Article } from "../types";

export const teeNewArticles: Article[] = [
  /* ── Fundamentals: 개념별 심층 아티클 ── */
  {
    slug: "tee-tcb",
    title: "부팅 기록을 어디까지 믿을까",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "부팅 기록을 믿으려면 누가 그 기록을 만드는지 살펴야 한다" },
      { id: "tcb-closure", title: "급여 키를 지킬 때와 계산을 끝낼 때 믿어야 할 대상이 다르다" },
      { id: "secure-measured-boot", title: "보안 부팅은 실행을 허가하고 측정 부팅은 실제 선택을 기록한다" },
      { id: "pcr-log-appraisal", title: "서명과 최신성, 기록의 일치 여부, 승인 기준을 차례로 확인한다" },
      { id: "release-gate", title: "순서가 바뀐 기록과 누락된 항목, 업데이트 오류를 시험한다" },
    ],
    component: () => import("@/pages/articles/tee/tee-tcb"),
  },
  {
    slug: "tee-memory",
    title: "급여 계산에 쓰는 전용 메모리와 공유 메모리",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "CPU는 급여 내역을 읽고 호스트는 입출력용 메모리를 함께 쓴다" },
      { id: "private-shared", title: "받은 자료를 전용 버퍼에 복사하고 검사한 뒤 급여 기록을 바꾼다" },
      { id: "encryption-integrity", title: "급여 내역을 숨겨도 내용과 위치, 버전은 따로 확인해야 한다" },
      { id: "platform-boundaries", title: "급여 앱의 일부를 보호할 때와 가상 머신 전체를 보호할 때의 차이" },
      { id: "release-gate", title: "같은 급여 요청이 다시 오거나 페이지 전환이 멈춰도 기록을 지켜야 한다" },
    ],
    component: () => import("@/pages/articles/tee/tee-memory"),
  },
  {
    slug: "tee-sealing",
    title: "급여 서명 키를 봉인하고 새 버전으로 옮기는 법",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "급여 서명 키를 봉인할 때 다시 열 수 있는 프로그램과 버전을 정한다" },
      { id: "identity-policy", title: "한 빌드에만 허용할지 같은 서명자가 승인한 여러 버전에 허용할지 정한다" },
      { id: "blob-migration", title: "봉인한 자료의 형식과 카운터, 이전 기록을 먼저 정한다" },
      { id: "release-gate", title: "오래된 증거와 변조, 처리 중단을 각각 시험한다" },
    ],
    component: () => import("@/pages/articles/tee/tee-sealing"),
  },

  /* ── Fundamentals: 기존 유지 ── */
  {
    slug: "tee-attestation",
    title: "원격 증명으로 급여 키를 받을 실행 환경을 확인하는 법",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "실행 환경을 확인한 뒤 급여 키를 줄지 판단한다" },
      { id: "roles-artifacts", title: "보고서 작성과 증거 평가, 키 지급은 누가 맡을까?" },
      { id: "freshness-binding", title: "서명된 보고서에서 이번 요청을 확인하고 검증한 프로그램에만 키를 보낸다" },
      { id: "vendor-appraisal", title: "보고서 형식이 달라도 실행 대상과 플랫폼 상태, 요청과의 연결을 확인한다" },
      { id: "release-gate", title: "여덟 가지 표본에서 잘못 허용한 사례가 한 건이라도 있으면 배포를 멈춘다" },
    ],
    component: () => import("@/pages/articles/tee/tee-attestation"),
  },
  {
    slug: "tee-sidechannel",
    title: "TEE 사이드채널: Secret에서 관측값까지",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "TEE의 비보장부터" },
      { id: "leakage-model", title: "Leakage model" },
      { id: "spectre-cache", title: "Spectre와 Cache 경로" },
      { id: "mitigation-release", title: "Mitigation 측정 gate" },
    ],
    component: () => import("@/pages/articles/tee/tee-sidechannel"),
  },

  /* ── Intel TDX ── */
  {
    slug: "intel-tdx",
    title: "인텔 TDX 가상 머신에서 급여 프로그램을 실행하는 법",
    subcategory: "intel-tdx",
    sections: [
      { id: "overview", title: "인텔 TDX에서는 CPU가 확인한 모듈이 가상 머신과 호스트 사이를 중재한다" },
      { id: "architecture", title: "자원을 관리하는 쪽과 보호된 영역에서 실행하는 쪽을 구분한다" },
      { id: "memory-lifecycle", title: "입력을 받은 뒤 상태와 출력을 어떤 순서로 확정할까" },
      { id: "measurement-attestation", title: "측정값과 업무 권한을 따로 확인한다" },
      { id: "release-gate", title: "실패할 때 비밀을 내주지 않는지 확인한다" },
    ],
    component: () => import("@/pages/articles/tee/intel-tdx"),
  },

  /* ── ARM CCA ── */
  {
    slug: "arm-cca",
    title: "Arm CCA에서 렐름이 전용 메모리를 넘겨받는 절차",
    subcategory: "arm-cca",
    sections: [
      { id: "overview", title: "Arm CCA에서는 호스트가 배정한 메모리를 렐름이 전용으로 쓴다" },
      { id: "architecture", title: "자원을 관리하는 쪽과 보호된 영역에서 실행하는 쪽을 구분한다" },
      { id: "memory-lifecycle", title: "입력을 받은 뒤 상태와 출력을 어떤 순서로 확정할까" },
      { id: "measurement-attestation", title: "측정값과 업무 권한을 따로 확인한다" },
      { id: "release-gate", title: "실패할 때 비밀을 내주지 않는지 확인한다" },
    ],
    component: () => import("@/pages/articles/tee/arm-cca"),
  },
];
