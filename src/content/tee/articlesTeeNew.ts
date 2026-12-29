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
    title: "메모리 격리 & 암호화: CPU 내부 메커니즘",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "왜 메모리 암호화가 필요한가" },
      { id: "sgx-epc", title: "SGX EPC: Enclave Page Cache" },
      { id: "sev-sme", title: "SEV SME: 페이지별 AES 암호화" },
      { id: "tdx-mktme", title: "TDX MKTME: VM별 키 관리" },
      { id: "code-memory", title: "코드: EADD · LAUNCH_UPDATE" },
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
    title: "TEE 원격 증명: 로컬 → 원격 → DCAP",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "원격 증명 전체 흐름" },
      { id: "local", title: "로컬 증명 (EREPORT)" },
      { id: "remote", title: "원격 증명 (EPID/DCAP)" },
      { id: "ias-dcap", title: "IAS vs DCAP 비교" },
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
    title: "ARM CCA: Realm Management Architecture (심층 분석)",
    subcategory: "arm-cca",
    sections: [
      { id: "overview", title: "CCA 아키텍처 & 4-World 모델" },
      { id: "rme-gpt", title: "RME & Granule Protection Table" },
      { id: "realm-lifecycle", title: "Realm 생성 & 생명주기" },
      { id: "rmi-rsi", title: "RMI & RSI 인터페이스" },
      { id: "tf-rmm", title: "TF-RMM 구현 분석" },
      { id: "stage2-mmu", title: "Stage-2 MMU & IPA 변환" },
      { id: "attestation", title: "CCA Attestation Token" },
      { id: "smmu-dma", title: "SMMU & DMA 격리" },
    ],
    component: () => import("@/pages/articles/tee/arm-cca"),
  },
];
