import type { CategoryBook } from "./types";

export const TEE_BOOK: CategoryBook = {
  category: "tee",
  chapterNumbering: "book",
  title: "계산하는 동안 자료를 지키는 신뢰 실행 환경",
  description: "직원 한 사람의 급여를 계산하는 동안 누가 세부 내역을 읽을 수 있을까? 신뢰 실행 환경(TEE)에서 어떤 부분을 따로 실행하고, 자료를 맡기기 전에 무엇을 확인할지 살핀다.",
  goals: [
    { goal: "계산에 쓰는 자료를 어디까지 보호할지 알고 싶다", volume: "trust" },
    { goal: "프로그램 일부와 가상 머신을 어떻게 분리하는지 비교하고 싶다", volume: "devices" },
    { goal: "서비스가 돌려준 결과를 배포 기록과 맞춰 보고 싶다", volume: "service" },
  ],
  volumes: [
    {
      id: "trust",
      title: "신뢰할 범위를 정하는 법",
      question: "급여 원본을 어느 프로그램에 맡겨도 될까?",
      howToRead: [
        "직원에게 지급할 금액을 계산하려면 잠시 급여 내역을 읽을 수 있어야 한다. 그때 내역과 작업에 쓰는 키가 어디에 놓이는지 찾는다.",
        "자료를 보내기 전에 확인할 조건과 저장한 자료를 다시 열 때 필요한 조건을 나눠 본다.",
      ],
      guides: [{ kind: "article", route: "tee/hw-security", label: "처리 중인 자료는 누가 지킬까?" }],
      parts: [
        {
          id: "run-conditions",
          title: "자료를 맡길 실행 조건",
          summary: "작업 중 원본을 읽는 부분을 찾고, 그 환경을 다시 확인할 때 쓰는 근거를 살핀다.",
          chapters: [
            {
              id: "boundary",
              title: "보호할 자료와 신뢰하는 구성 요소",
              summary: "급여 계산에 필요한 내역과 키를 구분하고, 프로그램이 그 값을 읽는 메모리까지 따라간다.",
              opening: "practice",
              source: { kind: "list", main: ["hw-security", "tee-tcb", "tee-memory"] },
            },
            {
              id: "check",
              title: "실행 환경 확인과 저장한 자료의 복구",
              summary: "원격으로 확인한 실행 환경과 나중에 자료를 다시 열 환경을 비교하고, 보호 범위의 한계를 짚는다.",
              requires: ["boundary"],
              source: { kind: "list", main: ["tee-attestation", "tee-sealing", "tee-sidechannel"] },
            },
          ],
        },
      ],
    },
    {
      id: "devices",
      title: "장치가 분리하는 실행 환경",
      question: "계산 함수 하나를 분리할 때와 가상 머신을 분리할 때 무엇이 달라질까?",
      howToRead: [
        "같은 급여 자료로 지급액을 구한다고 가정한다. 각 장치가 어느 코드와 자료를 함께 보호하는지 비교한다.",
        "앱이 요청을 보내는 곳과 실제로 금액을 계산하는 곳을 나란히 놓는다.",
      ],
      guides: [{ kind: "article", route: "tee/intel-sgx", label: "프로그램에서 계산 부분만 분리할 수 있을까?" }],
      parts: [
        {
          id: "isolation-units",
          title: "작업을 나누는 격리 단위",
          summary: "하나의 요청을 기준으로 장치마다 어느 부분을 따로 실행하는지 비교한다.",
          chapters: [
            {
              id: "isolation",
              title: "프로그램 일부와 가상 머신의 격리",
              summary: "계산 코드만 분리하는 예와 운영체제까지 함께 두는 예에서 각각 무엇을 보호하는지 살핀다.",
              opening: "big-picture",
              requires: ["boundary"],
              source: { kind: "list", main: ["intel-sgx", "intel-tdx", "amd-sev"] },
            },
            {
              id: "arm",
              title: "ARM 장치에서 앱 요청을 처리하는 곳",
              summary: "앱에서 요청을 받아 처리하는 과정과 프로그램이 실행될 영역을 분리하는 방식을 비교한다.",
              requires: ["isolation"],
              source: { kind: "list", main: ["op-tee", "arm-cca"] },
            },
          ],
        },
      ],
    },
    {
      id: "service",
      title: "서비스의 배포와 실행",
      question: "지급액을 계산한 앱은 처음에 확인한 환경에서 실행됐을까?",
      howToRead: [
        "서버가 시작할 때 남긴 기록과 앱을 올릴 때 남긴 기록이 각각 무엇을 보여 주는지 구분한다.",
        "계약 안에서 계산하는 예와 외부에서 작업을 맡아 처리하는 예를 같은 요청으로 비교한다.",
      ],
      guides: [{ kind: "article", route: "tee/keylime", label: "서버를 시작한 기록은 어디에 쓸까?" }],
      parts: [
        {
          id: "run-records",
          title: "배포부터 응답까지의 운영 기록",
          summary: "앱을 올린 환경과 실제로 계산을 맡은 곳을 확인할 기록을 찾는다.",
          chapters: [
            {
              id: "deployment",
              title: "서버의 상태 확인과 앱 배포",
              summary: "부팅 기록을 정책과 대조한 결과와 실제 배포한 앱의 기록을 나란히 놓는다.",
              opening: "practice",
              requires: ["check"],
              source: { kind: "list", main: ["keylime", "dstack"] },
            },
            {
              id: "execution",
              title: "기밀 계약과 외부 작업의 실행 결과",
              summary: "누가 급여 내역을 읽고 어디서 지급액을 계산했는지, 요청한 쪽에는 어떤 결과를 돌려줬는지 확인한다.",
              requires: ["deployment"],
              source: { kind: "list", main: ["oasis", "phala"] },
            },
          ],
        },
      ],
    },
  ],
};
