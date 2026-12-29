import type { Article } from "../types";
import { teeArticles2 } from "./teeArticles2";

export const teeBaseArticles: Article[] = [
  {
    slug: "hw-security",
    title: "급여 파일을 지키려면 하드웨어를 어디까지 믿어야 할까?",
    subcategory: "tee-fundamentals",
    sections: [
      { id: "overview", title: "급여 파일을 처리할 때 하드웨어에 어디까지 맡길 수 있을까?" },
      { id: "threat-properties", title: "급여 파일을 누가 읽거나 바꿀 수 있는지부터 따진다" },
      { id: "roots-resilience", title: "처음 무엇을 믿고 변경을 어떻게 알아낼까?" },
      { id: "memory-boot-attestation", title: "메모리 보호와 보안 부팅, 원격 증명은 각각 무엇을 확인할까?" },
      { id: "release-gate", title: "어떤 시험 결과가 나오면 도입을 멈춰야 할까?" },
    ],
    component: () => import("@/pages/articles/tee/hw-security"),
  },
  {
    slug: "intel-sgx",
    title: "인텔 SGX로 급여 프로그램의 일부를 격리하는 법",
    subcategory: "intel-sgx",
    sections: [
      { id: "overview", title: "인텔 SGX는 프로그램 안에서 격리한 부분의 페이지와 진입 경로, 식별값을 보호한다" },
      { id: "architecture", title: "자원을 관리하는 쪽과 보호된 영역에서 실행하는 쪽을 구분한다" },
      { id: "memory-lifecycle", title: "입력을 받은 뒤 상태와 출력을 어떤 순서로 확정할까" },
      { id: "measurement-attestation", title: "측정값과 업무 권한을 따로 확인한다" },
      { id: "release-gate", title: "실패할 때 비밀을 내주지 않는지 확인한다" },
    ],
    component: () => import("@/pages/articles/tee/intel-sgx"),
  },
  {
    slug: "op-tee",
    title: "ARM OP-TEE: TrustZone TEE OS 구현 분석",
    subcategory: "arm-trustzone",
    sections: [
      { id: "overview", title: "개요 & TrustZone 두 세계" },
      { id: "world-switch", title: "SMC & 세계 전환 (sm.c)" },
      { id: "ta-session", title: "TA 세션 관리 (tee_ta_manager.c)" },
      { id: "keys", title: "HUK & 키 파생 (huk_subkey.c)" },
      { id: "memory-management", title: "메모리 관리 & 페이지 테이블 격리" },
      { id: "crypto-operations", title: "암호화 연산 & 보안 키 저장" },
    ],
    component: () => import("@/pages/articles/tee/op-tee"),
  },
  {
    slug: "amd-sev",
    title: "AMD SEV-SNP에서 가상 머신의 페이지 소유권을 확인하는 법",
    subcategory: "amd-sev",
    sections: [
      { id: "overview", title: "SEV-SNP는 페이지를 누구에게 배정했는지, 게스트가 그 배정을 수락했는지 확인한다" },
      { id: "architecture", title: "자원을 관리하는 쪽과 보호된 영역에서 실행하는 쪽을 구분한다" },
      { id: "memory-lifecycle", title: "입력을 받은 뒤 상태와 출력을 어떤 순서로 확정할까" },
      { id: "measurement-attestation", title: "측정값과 업무 권한을 따로 확인한다" },
      { id: "release-gate", title: "실패할 때 비밀을 내주지 않는지 확인한다" },
    ],
    component: () => import("@/pages/articles/tee/amd-sev"),
  },
];

/** Combined TEE articles */
export const teeArticles: Article[] = [...teeBaseArticles, ...teeArticles2];
