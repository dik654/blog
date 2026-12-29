import type { Article } from "../types";

export const ethereumArticles: Article[] = [
  /* ── Core Protocol: 이더리움 자체 ── */
  {
    slug: "node-architecture",
    title: "이더리움 노드에서 거래를 계산하고 따를 블록을 고르는 과정",
    subcategory: "eth-core",
    sections: [
  {
    "id": "overview",
    "title": "1. 한 노드에서 계산과 선택을 나눠 맡는 두 프로그램"
  },
  {
    "id": "black-box",
    "title": "2. 송금과 블록 후보가 서로 다른 길로 들어온다"
  },
  {
    "id": "case",
    "title": "3. 10 ETH를 보낸 뒤 두 계정에 남은 잔액"
  },
  {
    "id": "parts",
    "title": "4. 두 저장소에 같은 블록을 어떻게 기록할까?"
  },
  {
    "id": "why-parts",
    "title": "5. 부모 상태가 없으면 판정을 보류하는 이유"
  },
  {
    "id": "payload-state",
    "title": "6. 실행 검증을 통과하면 어느 기록이 바뀔까?"
  },
  {
    "id": "release",
    "title": "7. 두 프로그램이 기록을 맞춘 뒤 확인할 것"
  },
  {
    "id": "deeper",
    "title": "8. 호출 규격과 구현, 장애 복구를 더 살펴보려면"
  }
],
    component: () => import("@/pages/articles/ethereum/node-architecture"),
  },
  {
    slug: "fork-id",
    title: "두 노드가 Fork ID(EIP-2124)로 이더리움의 변경 이력을 대조하는 법",
    subcategory: "eth-core",
    sections: [
      { id: "overview", title: "높이 12와 9인 두 노드가 연결을 유지하는 이유" },
      { id: "forkhash", title: "높이 9에서는 5까지 CRC32를 계산하고 10은 따로 알린다" },
      { id: "validation", title: "상대가 알려 온 두 값으로 동기화 방향을 판단한다" },
      { id: "release", title: "변경 전후의 블록 번호와 시간을 대조한다" },
    ],
    component: () => import("@/pages/articles/ethereum/fork-id"),
  },
  {
    slug: "evm-fundamentals",
    title: "EVM은 덧셈 명령을 어떻게 실행할까?",
    subcategory: "eth-core",
    sections: [
  {
    "id": "overview",
    "title": "1. 여러 컴퓨터가 같은 지시를 실행해 같은 결과를 얻는다"
  },
  {
    "id": "black-box",
    "title": "2. 실행할 조건부터 결과를 남길 범위까지 정한다"
  },
  {
    "id": "case",
    "title": "3. 2와 3을 올리고 더하는 데 예산 9를 쓴다"
  },
  {
    "id": "parts",
    "title": "4. 명령 위치와 임시 값, 오래 남길 값을 따로 기록한다"
  },
  {
    "id": "why-parts",
    "title": "5. 명령 바이트와 숫자 바이트를 구분한다"
  },
  {
    "id": "names",
    "title": "6. EVM은 공통의 명령 규칙을 따르는 가상 머신이다"
  },
  {
    "id": "machine-step",
    "title": "7. 60 02 60 03 01 00을 한 명령씩 읽는다"
  },
  {
    "id": "word-rule",
    "title": "8. 덧셈 결과가 256비트를 넘으면 나머지만 남긴다"
  },
  {
    "id": "reference-code",
    "title": "9. add 함수가 두 값을 꺼내고 예산과 위치를 바꾼다"
  },
  {
    "id": "gas-state",
    "title": "10. 실행 예산과 변경 기록은 어디에 쓰일까?"
  },
  {
    "id": "release",
    "title": "11. 정상 종료와 REVERT, 예외 종료에서 남는 값이 다르다"
  }
],
    component: () => import("@/pages/articles/blockchain/evm-fundamentals"),
  },
  {
    slug: "evm-advanced",
    title: "EVM의 중첩 호출과 계약 생성",
    subcategory: "eth-core",
    sections: [
      { id: "overview", title: "1. 다른 계약의 코드를 쓰면 누구의 상태가 바뀔까?" },
      { id: "call-context", title: "2. 호출 명령에 따라 코드와 저장소의 주인이 달라진다" },
      { id: "memory-create", title: "3. CREATE2가 정한 주소와 배포 뒤에 남는 코드" },
      { id: "release", title: "4. 하위 호출이 실패하면 상위 호출이 다음 동작을 정한다" },
    ],
    component: () => import("@/pages/articles/blockchain/evm-advanced"),
  },
  {
    slug: "merkle-patricia-trie",
    title: "이더리움 MPT에서 주소와 계정 잔액을 확인하는 법",
    subcategory: "eth-core",
    sections: [
      { id: "overview", title: "1. 이 블록에서 내 계정의 잔액은 10일까?" },
      { id: "path-encoding", title: "2. 주소에서 얻은 64칸의 경로를 어떻게 줄일까?" },
      { id: "root-proof", title: "3. 하위 노드의 길이가 32바이트에 이르면 참조 방식이 바뀐다" },
      { id: "proof-failures", title: "4. 계정이 없는 경우와 증명이 빠진 경우를 가린다" },
      { id: "state-tries", title: "5. 계약의 저장소 루트는 계정 값 안에 있다" },
      { id: "evidence", title: "6. 문서와 코드에서 검증 근거를 찾는다" },
    ],
    component: () => import("@/pages/articles/ethereum/merkle-patricia-trie"),
  },
  {
    slug: "aa-fundamentals",
    title: "계정 추상화로 30분 동안 100개까지만 보내려면?",
    subcategory: "eth-core",
    sections: [
  {
    "id": "overview",
    "title": "1. 임시 열쇠로 어디까지 보낼 수 있을까?"
  },
  {
    "id": "black-box",
    "title": "2. 요청은 누가 전달하고, 누가 돈을 움직일까?"
  },
  {
    "id": "case",
    "title": "3. 200개 중 40개를 보내면 한도는 60개 남는다"
  },
  {
    "id": "picture",
    "title": "4. 7번 요청으로 송금과 대납 장부가 함께 바뀐다"
  },
  {
    "id": "need",
    "title": "5. 서명이 맞아도 70개를 더 보낼 수 없는 이유"
  },
  {
    "id": "names",
    "title": "6. 요청과 전달자, 처리 계약의 이름을 구분한다"
  },
  {
    "id": "erc4337",
    "title": "7. 7번 요청이 접수된 뒤에도 한도가 바뀔 수 있다"
  },
  {
    "id": "prefund",
    "title": "8. 미리 확보한 0.003 ETH 중 0.002 ETH를 돌려준다"
  },
  {
    "id": "source",
    "title": "9. 실제 코드에서 검증과 실행을 따로 호출한다"
  },
  {
    "id": "native-aa",
    "title": "10. EIP-7702는 기존 주소에 실행할 코드를 연결한다"
  },
  {
    "id": "use-cases",
    "title": "11. 여러 호출을 묶거나 패스키를 써도 권한을 확인한다"
  },
  {
    "id": "recovery",
    "title": "12. 열쇠를 잃어버리면 복구 뒤에 이전 권한도 정리한다"
  },
  {
    "id": "limits",
    "title": "13. 접수와 송금, 비용 확정을 따로 확인한다"
  }
],
    component: () => import("@/pages/articles/blockchain/aa-fundamentals"),
  },
  /* ── Reth (EL) ── */
  {
    slug: "reth",
    title: "Reth가 받은 블록을 검증하고 잔액을 읽기까지",
    subcategory: "eth-reth",
    sections: [
      { id: "overview", title: "블록 0x6a…의 잔액은 언제 읽을 수 있을까" },
      { id: "responsibility", title: "실행 결과와 체인 선택은 누가 결정할까" },
      { id: "two-paths", title: "같은 블록이 서로 다른 경로로 들어온다면" },
      { id: "trace", title: "블록을 받은 뒤 단계별로 남길 기록" },
      { id: "view", title: "잔액을 읽는 도중에 체인이 바뀐다면" },
      { id: "reorg", title: "두 분기가 갈라진 곳까지 돌아가는 이유" },
      { id: "routes", title: "한 블록을 따라 노드 구성 살펴보기" },
    ],
    component: () => import("@/pages/articles/ethereum/reth"),
  },
];
