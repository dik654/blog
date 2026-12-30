import type { Article } from "../types";

export const ethereum2Articles: Article[] = [
  {
    slug: "glamsterdam-block-execution",
    title: "글램스터담의 ePBS와 블록 접근 목록을 두 거래로 읽기",
    subcategory: "eth-scaling",
    sections: [
      {
        "id": "overview",
        "title": "1. 블록을 제안한 뒤 거래를 검사할 시간을 어떻게 확보할까?"
      },
      {
        "id": "black-box",
        "title": "2. 제작과 제안, 도착 확인과 실행 검증을 나눈다"
      },
      {
        "id": "case",
        "title": "3. 100에서 10을 빼고 5를 더하면 95가 된다"
      },
      {
        "id": "picture",
        "title": "4. 최종값 95와 첫 거래 뒤의 90을 함께 전달한다"
      },
      {
        "id": "need",
        "title": "5. 읽을 곳을 미리 알면 실행 전에 자료를 준비할 수 있다"
      },
      {
        "id": "names",
        "title": "6. BAL은 실행 자료를 담고 ePBS는 제작과 제안의 규칙을 정한다"
      },
      {
        "id": "mechanism",
        "title": "7. 서명한 약속과 실제 내용, 접근 목록을 차례로 검사한다"
      },
      {
        "id": "source",
        "title": "8. 개발 명세가 입찰과 실행 자료를 따로 담는 이유"
      },
      {
        "id": "comparison",
        "title": "9. 제출된 접근 목록을 실행 결과와 대조한다"
      },
      {
        "id": "limits",
        "title": "10. 두 거래를 나눠 실행하면 두 배 빨라질까?"
      }
    ],
    component: () => import("@/pages/articles/blockchain/glamsterdam-block-execution"),
  },
  {
    slug: "robinhood-chain-settlement",
    title: "로빈후드 체인에서 전송을 확인한 뒤 인출과 권리를 읽는 법",
    subcategory: "eth-scaling",
    sections: [
      {
        "id": "overview",
        "title": "보낸 자산은 언제 도착하고 어떤 권리가 생길까?"
      },
      {
        "id": "black-box",
        "title": "전송 승인부터 지급까지 누가 무엇을 기록할까?"
      },
      {
        "id": "case",
        "title": "A가 100개 중 10개를 보내고 B가 5개를 인출한다"
      },
      {
        "id": "picture",
        "title": "B의 10개 중 인출한 5개를 두 번 세지 않는다"
      },
      {
        "id": "need",
        "title": "빠른 영수증을 받고도 L1 인출을 기다리는 이유"
      },
      {
        "id": "names",
        "title": "전송 확인과 L1 블록 확정, 인출을 구분한다"
      },
      {
        "id": "mechanism",
        "title": "A의 전송 기록에서 B의 L1 수령 기록까지"
      },
      {
        "id": "source",
        "title": "SDK의 CONFIRMED 뒤에 남은 지급 절차"
      },
      {
        "id": "comparison",
        "title": "주식 토큰 10개로 어떤 권리를 얻을까?"
      },
      {
        "id": "limits",
        "title": "먼저 지급하는 브리지에는 어떤 조건이 붙을까?"
      }
    ],
    component: () => import("@/pages/articles/blockchain/robinhood-chain-settlement"),
  },
  /* ── Scaling & L2 ── */
  {
    slug: "rollup-fundamentals",
    title: "롤업은 두 송금의 결과를 어떻게 확인할까?",
    subcategory: "eth-scaling",
    sections: [
  {
    "id": "overview",
    "title": "1. 여러 거래를 나눠 계산하고 결과를 함께 확인한다"
  },
  {
    "id": "black-box",
    "title": "2. 요청을 받아 입력을 공개하고 결과를 재계산한다"
  },
  {
    "id": "case",
    "title": "3. 100에서 10을 보내고 5를 돌려받으면 95가 남는다"
  },
  {
    "id": "parts",
    "title": "4. 누가 먼저 답하고 누가 검증할 자료를 남길까?"
  },
  {
    "id": "why-parts",
    "title": "5. 계산 증명으로는 빠진 거래의 내용을 읽을 수 없다"
  },
  {
    "id": "names",
    "title": "6. L2 실행과 데이터 가용성, L1 정산을 구분한다"
  },
  {
    "id": "derivation",
    "title": "7. 공개한 두 송금을 같은 순서로 복원한다"
  },
  {
    "id": "derivation-source",
    "title": "8. 마지막 조각까지 번호가 이어져야 읽을 수 있다"
  },
  {
    "id": "optimistic",
    "title": "9. 96이라는 주장이 어디서 계산과 갈라졌을까?"
  },
  {
    "id": "validity",
    "title": "10. 95가 나왔다는 증명을 먼저 확인할 수도 있다"
  },
  {
    "id": "comparison",
    "title": "11. 거래 누락과 계산 오류, 기반 체인의 변경을 구분한다"
  }
],
    component: () => import("@/pages/articles/blockchain/rollup-fundamentals"),
  },
  {
    slug: "da-theory",
    title: "데이터 가용성은 받은 조각으로 어떻게 확인할까?",
    subcategory: "eth-scaling",
    sections: [
      { id: "overview", title: "받은 네 조각으로 원본 네 조각을 되찾는다" },
      { id: "black-box", title: "원본을 늘리고 나눠 보관한 뒤 복원한다" },
      { id: "case", title: "8개 중 4개로 복원할 수 있는 조건" },
      { id: "separation", title: "조각과 복원 규칙과 응답을 따로 확인하는 이유" },
      { id: "names", title: "조각 하나의 진위와 자료 전체의 가용성" },
      { id: "erasure-code", title: "리드·솔로몬 부호로 여분 네 조각을 만드는 법" },
      { id: "eip4844", title: "EIP-4844에서 합의 노드가 받는 블롭 한 개의 크기" },
      { id: "kzg", title: "KZG 증명으로 확인하는 값은 어디까지일까?" },
      { id: "peerdas", title: "PeerDAS는 각 행을 늘린 뒤 같은 번호의 칸을 모은다" },
      { id: "celestia", title: "셀레스티아는 행과 열을 모두 늘려 2차원으로 확장한다" },
      { id: "sampling", title: "자료의 절반이 빠졌는데 열 번 모두 놓칠 확률" },
      { id: "comparison", title: "세 방식에서 노드가 보관하고 요청하는 단위" },
      { id: "failure-boundaries", title: "자료를 되찾아도 실행 결과는 따로 검증한다" },
      { id: "self-check", title: "복원과 표본 검사를 구분하는 세 질문" },
    ],
    component: () => import("@/pages/articles/blockchain/da-theory"),
  },
  {
    slug: "da-validation",
    title: "자료가 빠졌을 때 가용성 검사는 어떻게 달라질까?",
    subcategory: "eth-scaling",
    sections: [
      { id: "overview", title: "P7이 오지 않을 때 두 구현을 대조한다" },
      { id: "environment", title: "같은 조건으로 비교하기 위한 여섯 가지 입력" },
      { id: "ownership", title: "판정과 기록을 맡는 쪽을 나눈다" },
      { id: "baseline", title: "정상일 때는 네 조각으로 원본을 복원한다" },
      { id: "experiment", title: "누락과 지연을 따로 시험한다" },
      { id: "failure", title: "판정과 자원 정리에서 찾을 네 가지 오류" },
      { id: "recovery", title: "설정을 되돌리고 같은 시험을 다시 한다" },
      { id: "metrics", title: "복구까지 확인하고 비용을 잰다" },
      { id: "decision", title: "변경안을 채택하거나 기각하는 조건" },
      { id: "evidence", title: "공식 규격에서 아는 값과 아직 재지 않은 값" },
    ],
    component: () => import("@/pages/articles/blockchain/da-validation"),
  },
  {
    slug: "robinhood-chain-blob-demand",
    title: "로빈후드 체인이 블롭 수요에 기여한 몫은 어떻게 잴까?",
    subcategory: "eth-scaling",
    sections: [
      {
        "id": "overview",
        "title": "블롭 사용량이 늘면 어떤 체인이 얼마나 더 썼을까?"
      },
      {
        "id": "black-box",
        "title": "자료를 올린 쪽과 블록에 담은 쪽의 기록"
      },
      {
        "id": "case",
        "title": "첫 블록에 18개가 들어가도 네 블록 평균은 10개다"
      },
      {
        "id": "picture",
        "title": "같은 네 블록에서 A의 몫을 센다"
      },
      {
        "id": "need",
        "title": "한 번 목표를 넘긴 뒤에 확인할 것"
      },
      {
        "id": "target-vs-average",
        "title": "목표와 상한은 설정값이고 평균은 집계값이다"
      },
      {
        "id": "robinhood-chain-concentration",
        "title": "같은 18개에서 초과분이 4나 6으로 갈리는 이유"
      },
      {
        "id": "source",
        "title": "메인넷 일정에서 BPO2 설정을 찾는다"
      },
      {
        "id": "bpo-sparse-blobpool",
        "title": "블롭을 더 담는 일과 전송량을 줄이는 일"
      },
      {
        "id": "reading-checklist",
        "title": "두 끝점으로 계산한 성장률이 놓치는 것"
      }
    ],
    component: () => import("@/pages/articles/blockchain/robinhood-chain-blob-demand"),
  },

  /* ── Privacy (심층 코드 추적) ── */
  {
    slug: "railgun",
    title: "RAILGUN 비공개 송금: note에서 contract state까지",
    subcategory: "eth-privacy",
    sections: [
      { id: "overview", title: "값 10 note의 비공개 송금" },
      { id: "black-box", title: "Wallet·회로·Broadcaster·계약" },
      { id: "state", title: "Commitment tree와 nullifier" },
      { id: "circuit", title: "JoinSplit이 확인하는 관계" },
      { id: "artifact", title: "Proof와 boundParams 결속" },
      { id: "contract", title: "계약의 원자적 상태 전이" },
      { id: "visibility", title: "숨겨지는 정보와 남는 메타데이터" },
      { id: "failure-boundaries", title: "검사별 실패 경계" },
      { id: "sources", title: "버전을 고정한 근거" },
      { id: "self-check", title: "읽고 바로 확인할 질문" },
      { id: "return-map", title: "부모 지도에 돌려줄 사실" },
    ],
    component: () => import("@/pages/articles/blockchain/railgun"),
  },
  {
    slug: "railgun-validation",
    title: "RAILGUN 변경 검증: contract·circuit·wallet state",
    subcategory: "eth-privacy",
    sections: [
      { id: "overview", title: "변경 검증의 출발점" },
      { id: "environment", title: "실험 입력" },
      { id: "ownership", title: "상태 소유권" },
      { id: "baseline", title: "가장 작은 기준선" },
      { id: "experiment", title: "부정 입력과 중단 실험" },
      { id: "failure", title: "실패 판정" },
      { id: "recovery", title: "격리·되돌리기·재진입" },
      { id: "metrics", title: "측정 순서" },
      { id: "decision", title: "결정" },
      { id: "evidence", title: "근거와 미확인값" },
      { id: "return-map", title: "부모 지도에 돌려줄 사실" },
    ],
    component: () => import("@/pages/articles/blockchain/railgun-validation"),
  },
  /* ── Helios (Light Client) ── */
  {
    slug: "helios",
    title: "헬리오스는 지갑에 표시할 잔액을 어떻게 확인할까?",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "주소 A의 잔액 7 ETH는 어느 블록에서 확인했을까?" },
      { id: "trust-preparation", title: "요청이 오기 전에 블록 H와 상태 루트 R을 준비한다" },
      { id: "request-path", title: "최신 블록이 바뀌어도 H의 증명을 요청한다" },
      { id: "evidence-boundary", title: "두 검사를 모두 통과해야 잔액을 돌려준다" },
      { id: "boundary", title: "틀린 응답과 응답 지연, 지원하지 않는 기능을 구분한다" },
      { id: "sources", title: "구현과 합의 규격, 증명 형식의 근거" },
      { id: "self-check", title: "세 질문으로 잔액 검사를 다시 짚는다" },
      { id: "return-map", title: "헬리오스 학습 경로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios"),
  },
  {
    slug: "helios-bootstrap",
    title: "헬리오스가 체크포인트 C에서 첫 저장 상태 S1을 만드는 법",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "첫 저장 상태 S1에 헤더와 위원회를 함께 넣는다" },
      { id: "checkpoint-sources", title: "어디서 받은 체크포인트를 쓸까?" },
      { id: "weak-subjectivity", title: "12일과 14일, 위원회 교체 주기는 무엇이 다를까?" },
      { id: "fetch-checkpoint", title: "접속점이 달라져도 요청할 기준은 C다" },
      { id: "bootstrap-response", title: "초기 응답의 세 항목은 무엇을 알려 줄까?" },
      { id: "committee-branch", title: "헤더와 위원회를 각각 어느 루트에 대조할까?" },
      { id: "store-init", title: "검증을 마친 뒤 첫 저장 상태를 한 번에 바꾼다" },
      { id: "first-update", title: "첫 갱신에서 무엇이 달라질까?" },
      { id: "error-cases", title: "초기화를 멈춘 이유와 유지할 상태" },
      { id: "return-map", title: "헬리오스 학습 경로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-bootstrap"),
  },
  {
    slug: "helios-consensus",
    title: "헬리오스가 갱신 자료 u-8193을 확인하는 순서",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "저장 상태 T0에서 T1으로 넘어가는 조건" },
      { id: "verify-trace", title: "512칸 중 342칸이 참여해도 남은 검사가 있다" },
      { id: "committee-lifecycle", title: "슬롯 8,193의 서명은 어느 위원회가 맡을까?" },
      { id: "sync-loop", title: "초기 동기화와 그 뒤의 갱신은 순서가 다르다" },
      { id: "self-check", title: "참여 수와 위원회, 저장 범위 다시 보기" },
      { id: "return-map", title: "헬리오스 전체 흐름으로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-consensus"),
  },
  {
    slug: "helios-update",
    title: "헬리오스가 검증한 자료로 저장 상태를 갱신하는 법",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "u-8193을 적용하면 무엇이 바뀔까?" },
      { id: "store-input", title: "검증된 자료와 기존 상태 T0" },
      { id: "candidate-state", title: "후보와 참여 최댓값을 먼저 기록한다" },
      { id: "optimistic-transition", title: "잠정 헤더를 갱신하는 두 조건" },
      { id: "finality-transition", title: "확정 기록을 적용하는 기준" },
      { id: "committee-handoff", title: "기간이 바뀌면 다음 위원회를 현재 자리로 옮긴다" },
      { id: "checkpoint-output", title: "에포크 경계에서 체크포인트 루트를 돌려준다" },
      { id: "best-update", title: "어느 후보를 남길까?" },
      { id: "force-update", title: "갱신이 오래 멈췄을 때 주의할 점" },
      { id: "self-check", title: "저장 상태의 변화 다시 보기" },
      { id: "return-map", title: "헬리오스 전체 흐름으로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-update"),
  },
  {
    slug: "helios-state",
    title: "헬리오스는 블록 H에서 읽은 저장값 7을 어떻게 확인할까?",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "주소 A의 저장 슬롯 5에서 값 7을 읽는 과정" },
      { id: "anchor-chain", title: "체크포인트와 블록 해시, 상태 루트의 역할" },
      { id: "eip1186", title: "EIP-1186 응답에 담긴 값과 증거" },
      { id: "account-proof", title: "1. 계정의 네 항목을 함께 확인한다" },
      { id: "storage-proof", title: "2. 계정에서 확인한 루트로 저장 슬롯을 검증한다" },
      { id: "rlp-decode", title: "3. 값이 있으면 포함을, 비었으면 부재를 확인한다" },
      { id: "mpt-traversal", title: "머클 패트리샤 트라이에서 경로를 따라가는 법" },
      { id: "proof-caching", title: "캐시 키가 달라지는 이유" },
      { id: "error-cases", title: "값이 없는 경우와 증명에 실패한 경우를 구분한다" },
      { id: "self-check", title: "블록 H의 값만 확인했다는 뜻" },
      { id: "return-map", title: "헬리오스 전체 흐름으로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-state"),
  },
  {
    slug: "helios-execution",
    title: "헬리오스는 전체 상태 없이 eth_call을 어떻게 실행할까?",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "블록 H에서 저장 슬롯 5를 읽는 eth_call" },
      { id: "request-contract", title: "같은 결과를 얻으려면 어떤 입력을 고정할까?" },
      { id: "proof-db", title: "ProofDB에 없는 값을 채우는 순서" },
      { id: "prefetch", title: "접근 목록으로 필요한 값을 미리 가져온다" },
      { id: "eth-call", title: "입력을 유지한 채 처음부터 다시 실행한다" },
      { id: "failure-boundary", title: "자료가 부족한 경우와 검증 실패를 구분한다" },
      { id: "rpc-methods", title: "RPC 종류마다 확인할 수 있는 사실이 다르다" },
      { id: "get-balance", title: "잔액과 저장값, 코드의 기준은 상태 루트다" },
      { id: "gas-estimation", title: "가스 추정치는 이 실행에서 쓴 양이다" },
      { id: "get-logs", title: "영수증 루트와 로그 바이트를 함께 확인한다" },
      { id: "send-tx", title: "거래 제출 응답 뒤에도 포함 여부를 확인해야 한다" },
      { id: "self-check", title: "응답마다 확인할 근거 다시 보기" },
      { id: "return-map", title: "헬리오스 전체 흐름으로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-execution"),
  },
  {
    slug: "helios-types",
    title: "헬리오스는 JSON 한 건을 어떻게 읽고 검증할까?",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "갱신 자료 U1422가 검증을 통과하기까지" },
      { id: "json-decode", title: "JSON 항목과 배열 길이로 자료형을 고른다" },
      { id: "fork-shape", title: "일렉트라에서 5개와 6개가 6개와 7개로 늘어난 이유" },
      { id: "proof-context", title: "머클 증명으로 루트를 대조하고 서명을 확인한다" },
      { id: "validation-boundary", title: "검증이 끝난 뒤에도 저장 상태는 그대로다" },
      { id: "self-check", title: "U1422로 다시 확인할 다섯 가지" },
      { id: "return-map", title: "헬리오스 전체 흐름으로" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-types"),
  },
  {
    slug: "helios-config",
    title: "헬리오스에서 RPC 포트가 열리면 바로 요청을 보내도 될까?",
    subcategory: "eth-helios",
    sections: [
      { id: "overview", title: "포트 10,545가 정해져도 확인할 일이 남는다" },
      { id: "network-config", title: "네트워크와 두 접속점을 따로 확인한다" },
      { id: "client-init", title: "소켓이 열리는 때와 요청을 받을 때는 다르다" },
      { id: "persistence", title: "체크포인트의 출처와 나이, 복구 결과를 살핀다" },
    ],
    component: () => import("@/pages/articles/ethereum/helios-config"),
  },
  {
    slug: "kohaku-provider",
    title: "Kohaku Provider로 읽은 블록 17의 로그는 어디서 왔을까?",
    subcategory: "eth-privacy",
    sections: [
      { id: "overview", title: "블록 17의 기록은 어디서 왔을까?" },
      { id: "provider-interface", title: "조회 함수가 약속하는 것은 어디까지일까?" },
      { id: "getlogs-route", title: "로그와 잔액에 답한 곳은 같을까?" },
      { id: "normalization", title: "0x11을 17로 바꾸면 무엇이 남을까?" },
      { id: "failure-boundary", title: "준비가 멈춘 경우와 조회가 실패한 경우" },
      { id: "evidence", title: "코드와 실행 기록에서 각각 무엇을 알 수 있을까?" },
      { id: "self-check", title: "결과가 17이면 무엇을 더 물어야 할까?" },
      { id: "return-map", title: "정리와 이어지는 글" },
    ],
    component: () => import("@/pages/articles/blockchain/kohaku-provider"),
  },
  {
    slug: "kohaku-provider-validation",
    title: "Kohaku Provider를 바꾼 뒤 두 응답을 어떻게 비교할까?",
    subcategory: "eth-privacy",
    sections: [
      { id: "overview", title: "설정을 바꿔도 17이 보이면 시험을 통과한 걸까?" },
      { id: "ownership", title: "입력과 응답 출처는 누가 기록할까?" },
      { id: "baseline", title: "어떤 조건을 그대로 두고 무엇을 바꿀까?" },
      { id: "experiment", title: "같은 로그를 받았는데 판정이 다른 이유" },
      { id: "receipt-wait", title: "영수증을 10초 동안 기다리면 무엇을 알 수 있을까?" },
      { id: "failure-recovery", title: "17을 요청했는데 18이 오면 어떻게 돌아갈까?" },
      { id: "decision", title: "아직 제안 단계인 이유는 무엇일까?" },
      { id: "evidence", title: "공식 코드와 시험 화면에서 각각 확인한 것" },
      { id: "return-map", title: "정리와 이어지는 글" },
    ],
    component: () => import("@/pages/articles/blockchain/kohaku-provider-validation"),
  },
  {
    slug: "webcat-frontend-integrity",
    title: "WEBCAT은 브라우저가 받은 app.js의 출처를 어떻게 확인할까?",
    subcategory: "eth-privacy",
    sections: [
      { id: "overview", title: "HTTPS로 받은 app.js는 개발자가 승인한 파일일까?" },
      { id: "enrollment", title: "등록할 서명자는 누가 정하고 어떻게 확인할까?" },
      { id: "signed-manifest", title: "배포 목록에는 파일 해시와 실행 정책이 함께 들어간다" },
      { id: "local-verification", title: "브라우저는 언제 페이지를 차단할까?" },
      { id: "failure-boundary", title: "검증에 성공해도 코드의 안전성은 따로 살펴야 한다" },
      { id: "evidence", title: "공식 문서와 알파 공개 자료에서 확인한 범위" },
      { id: "self-check", title: "app.js 한 파일로 확인하는 네 가지 질문" },
      { id: "return-map", title: "화면 코드의 출처와 이어 읽을 글" },
    ],
    component: () => import("@/pages/articles/blockchain/webcat-frontend-integrity"),
  },
  {
    slug: "pq-account",
    title: "양자내성 계정: 송금·검증·nonce·복구 이전",
    subcategory: "eth-privacy",
    sections: [
      {
            "id": "overview",
            "title": "계정의 서명을 바꿔도 돈을 보내는 모든 권한이 함께 바뀌어야 한다"
      },
      {
            "id": "black-box",
            "title": "요청 작성, 권한 검사, 실행, 비용 지급은 다른 역할이다"
      },
      {
            "id": "case",
            "title": "계정 1 ETH, 비용 예치금 0.02 ETH에서 0.1 ETH를 보낸다"
      },
      {
            "id": "picture",
            "title": "잔액·예치금·요청 순번이 바뀌는 시점을 나눈다"
      },
      {
            "id": "need",
            "title": "서명 성공만으로 재사용 방지와 송금 성공을 보장할 수 없다"
      },
      {
            "id": "names",
            "title": "요청 객체, EntryPoint, 예치금, nonce의 이름"
      },
      {
            "id": "account-abstraction-validation",
            "title": "검증을 통과한 0.1 ETH 요청을 실행하고 정산한다"
      },
      {
            "id": "source",
            "title": "실제 원본은 EIP-712 해시와 두 실행 단계를 보여 준다"
      },
      {
            "id": "ml-dsa-signature-boundary",
            "title": "서명 표준·체인 실행 능력·전환 권한을 따로 확인한다"
      },
      {
            "id": "migration-release",
            "title": "새 서명 실패와 복구 때도 허용한 권한만 돈을 움직이게 한다"
      }
],
    component: () => import("@/pages/articles/blockchain/pq-account"),
  },
  {
    slug: "ethereum-future-roadmap",
    title: "이더리움 로드맵에서 거래 규칙이 바뀌는 시점을 읽는 법",
    subcategory: "eth-scaling",
    sections: [
      {
        "id": "overview",
        "title": "1. 새 규칙은 언제부터 내 거래에 적용될까?"
      },
      {
        "id": "black-box",
        "title": "2. 연구자와 구현자, 운영자가 남기는 자료를 구분한다"
      },
      {
        "id": "case",
        "title": "3. 10월 4일에 10월 6일 시험 일정을 읽었다면"
      },
      {
        "id": "picture",
        "title": "4. 문서와 네트워크의 상태를 한 행에 적는다"
      },
      {
        "id": "need",
        "title": "5. 시험에 성공하면 서비스도 준비됐을까?"
      },
      {
        "id": "names",
        "title": "6. 문서의 Review와 업그레이드의 SFI는 함께 쓸 수 있다"
      },
      {
        "id": "mechanism",
        "title": "7. 제안부터 활성화 전후의 블록까지 대조한다"
      },
      {
        "id": "source",
        "title": "8. 실제로 활성화한 네트워크를 확인한다"
      },
      {
        "id": "comparison",
        "title": "9. Hegotá의 예정 목록은 어떻게 바뀌었을까?"
      },
      {
        "id": "formal-simplification",
        "title": "10. 검사할 조건에서 네트워크를 빠뜨리면 생기는 일"
      }
    ],
    component: () => import("@/pages/articles/blockchain/ethereum-future-roadmap"),
  },
];
