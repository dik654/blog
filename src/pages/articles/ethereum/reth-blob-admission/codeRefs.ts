import type { CodeRef } from "@/components/code/types";
import validationPath from "./codebase/reth-v2.8.1/validation-path.rs?raw";
import stateless from "./codebase/reth-v2.8.1/stateless.rs?raw";
import blobValidation from "./codebase/reth-v2.8.1/blob-validation.rs?raw";
import outcomes from "./codebase/reth-v2.8.1/outcomes.rs?raw";
import poolInsertion from "./codebase/reth-v2.8.1/pool-insertion.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "validation-path": {
    path: "reth-v2.8.1/transaction-pool/validate/eth.rs · L401–435, L661–730",
    code: validationPath,
    lang: "rust",
    highlight: [14, 104],
    desc: "validate_one_with_provider는 먼저 거래 자체의 검사를 끝낸다. 이를 통과해야 계정 상태를 가져온다. 입력 오류와 조회 장애를 구분하고 잘못된 입력에 블롭 검증 비용을 쓰지 않기 위해서다.",
    annotations: [
      { lines: [14, 18], color: "sky", note: "상태 조회 전에 거래 자체를 검사하는 곳" },
      { lines: [20, 35], color: "amber", note: "조회 실패를 Error로 돌려주는 곳" },
      { lines: [61, 88], color: "emerald", note: "같은 시점의 계정에서 순번과 잔액을 확인하는 곳" },
      { lines: [90, 104], color: "violet", note: "블롭 검증을 거쳐 Valid 결과를 구성하는 곳" },
    ],
  },
  stateless: {
    path: "reth-v2.8.1/transaction-pool/validate/eth.rs · L452–658",
    code: stateless,
    lang: "rust",
    highlight: [8, 70],
    desc: "포크와 거래 크기, 가스와 수수료, 체인 식별자, 최소 가스와 블롭 개수는 계정 정보를 읽기 전에 알 수 있다. 규칙을 어기면 사유와 함께 Invalid를 돌려준다.",
    annotations: [
      { lines: [8, 18], color: "sky", note: "아직 적용하지 않은 거래 유형 거절" },
      { lines: [20, 32], color: "emerald", note: "거래에서 길이가 바뀌는 부분에 크기 제한 적용" },
      { lines: [34, 35], color: "amber", note: "가스와 수수료, 체인 식별자와 최소 가스 검사" },
      { lines: [38, 67], color: "violet", note: "칸쿤 적용 여부와 포크별 블롭 개수 확인" },
    ],
  },
  "blob-validation": {
    path: "reth-v2.8.1/transaction-pool/validate/eth.rs · L806–880",
    code: blobValidation,
    lang: "rust",
    highlight: [8, 43],
    desc: "사이드카 상태가 없는 None과 체인이 바뀌어 다시 등록할 수 있는 Missing, 자료를 새로 받은 Present를 구분한다. Present에서만 버전과 거래의 참조값, KZG 증명을 확인한다.",
    annotations: [
      { lines: [10, 17], color: "sky", note: "내부 상태가 None이면 지원하지 않는 거래로 거절" },
      { lines: [18, 29], color: "amber", note: "Missing은 BlobStore에 이미 검증한 자료가 있어야 통과" },
      { lines: [30, 42], color: "emerald", note: "Present는 포크별 버전과 블롭 검증을 거침" },
    ],
  },
  outcomes: {
    path: "reth-v2.8.1/transaction-pool/validate/mod.rs · L27–55, L99–132",
    code: outcomes,
    lang: "rust",
    highlight: [4, 39],
    desc: "TransactionValidationOutcome은 성공과 규칙 위반, 조회 오류를 구분한다. 새로 받은 블롭 거래는 검증에 성공하면 사이드카도 함께 넘긴다. 재시도 여부와 상대 노드를 어떻게 다룰지는 따로 판단할 수 있다.",
    annotations: [
      { lines: [6, 14], color: "emerald", note: "현재 기준에서 유효한 후보와 필요한 계정 정보" },
      { lines: [15, 18], color: "amber", note: "입력 규칙 위반인 Invalid와 조회 실패인 Error의 구분" },
      { lines: [21, 39], color: "violet", note: "새 블롭 거래를 ValidWithSidecar로 전달" },
    ],
  },
  "pool-insertion": {
    path: "reth-v2.8.1/transaction-pool/pool/mod.rs · L585–753",
    code: poolInsertion,
    lang: "rust",
    highlight: [5, 60],
    desc: "검증이 끝나면 pool.add_transaction에서 거래 중복과 교체 조건을 확인한다. 용량을 확인하고 대기열의 쓰기 잠금을 푼 뒤 새 사이드카를 저장한다. 이어서 대기열에서 빠진 거래의 블롭을 지운다.",
    annotations: [
      { lines: [15, 24], color: "sky", note: "등록하기 전 검증한 거래와 사이드카를 분리하는 곳" },
      { lines: [26, 34], color: "emerald", note: "대기열의 규칙으로 등록 여부를 결정하는 곳" },
      { lines: [46, 53], color: "amber", note: "한 묶음을 넣은 뒤 discard_worst로 용량을 맞추는 곳" },
      { lines: [55, 62], color: "violet", note: "잠금을 푼 뒤 사이드카를 알리고 저장하는 곳" },
    ],
  },
};
