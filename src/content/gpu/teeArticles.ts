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
    title: "OP-TEE가 보안 영역에 들어온 요청을 검사하는 법",
    subcategory: "arm-trustzone",
    sections: [
      { id: "overview", title: "OP-TEE가 급여 토큰 요청을 받아 저장하기까지" },
      { id: "execution-boundary", title: "요청에서 상태 확정과 외부 처리까지 기록을 따라간다" },
      { id: "identity-key", title: "세션과 명령, 메모리와 키 권한을 검사한다" },
      { id: "release-gate", title: "만료된 세션과 저장 중 전원 차단을 시험한다" },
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
