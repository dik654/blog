import type { CodeRef } from "@/components/code/types";
import executeOneRs from "./codebase/reth-v2.8.1/execute-one.rs?raw";
import evmConfigRs from "./codebase/reth-v2.8.1/evm-config.rs?raw";
import executionOutputRs from "./codebase/reth-v2.8.1/execution-output.rs?raw";
import bundleStateRs from "./codebase/reth-v2.8.1/bundle-state.rs?raw";
import postExecutionValidationRs from "./codebase/reth-v2.8.1/post-execution-validation.rs?raw";

export const RETH_BLOCK_EXECUTION_PROJECT_META = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
  revm: {
    id: "revm",
    label: "revm database 43.0.1 · Rust",
    badgeClass: "bg-sky-500/10 border-sky-500 text-sky-700",
  },
} as const;

export const rethBlockExecutionCodeRefs: Record<string, CodeRef> = {
  "execute-one": {
    path: "reth/crates/evm/evm/src/execute.rs",
    code: executeOneRs,
    lang: "rust",
    highlight: [1, 45],
    desc: "Reth v2.8.1은 거래 전후의 변경과 본문 순서의 거래를 처리한 다음 되돌릴 기록을 보존한다. 실행 함수는 결과를 검증하지 않고 BlockExecutionOutput을 돌려준다.",
    annotations: [
      { lines: [1, 12], color: "amber", note: "execute는 반환할 결과를 검증하지 않는다고 명시한다." },
      { lines: [30, 39], color: "sky", note: "사전 변경 뒤 본문 순서로 거래를 처리한다." },
      { lines: [41, 44], color: "emerald", note: "사후 변경을 마친 뒤 변경분과 되돌릴 기록을 BundleState에 합친다." },
    ],
  },
  "evm-config": {
    path: "reth/crates/ethereum/evm/src/lib.rs",
    code: evmConfigRs,
    lang: "rust",
    highlight: [1, 26],
    desc: "Reth v2.8.1의 EthEvmConfig는 헤더와 ChainSpec에서 실행 환경을 만든다. 본문에서 시스템 호출과 사후 처리에 필요한 자료도 모은다.",
    annotations: [
      { lines: [1, 8], color: "sky", note: "헤더와 ChainSpec, 체인 식별자와 블롭 설정을 사용한다." },
      { lines: [10, 26], color: "emerald", note: "부모 해시와 비콘 루트, 엉클 블록 목록과 인출 내역, 슬롯을 묶는다." },
    ],
  },
  "execution-output": {
    path: "reth/crates/evm/execution-types/src/execute.rs",
    code: executionOutputRs,
    lang: "rust",
    highlight: [1, 32],
    desc: "한 블록을 처리하면 BlockExecutionResult와 BundleState가 나온다. 여러 블록의 결과를 모으면 ExecutionOutcome이 된다.",
    annotations: [
      { lines: [1, 8], color: "sky", note: "한 블록의 실행 결과와 바뀐 상태를 함께 돌려준다." },
      { lines: [10, 20], color: "emerald", note: "영수증과 요청, 가스 사용량은 상태 변경 묶음과 따로 담는다." },
      { lines: [22, 32], color: "amber", note: "여러 블록을 처리할 때도 영수증과 요청을 블록별로 구분한다." },
    ],
  },
  "bundle-state": {
    path: "revm-database-43.0.1/src/states",
    code: bundleStateRs,
    lang: "rust",
    highlight: [1, 45],
    desc: "revm-database 43.0.1은 변경 전후의 값과 복구 기록을 보존한다. 캐시와 변경 묶음에 없는 계정은 데이터베이스에서 읽는다.",
    annotations: [
      { lines: [1, 9], color: "sky", note: "계정별로 현재 값과 원래 값, 저장 공간과 상태를 함께 보존한다." },
      { lines: [11, 28], color: "emerald", note: "되돌릴 기록을 보존하도록 지정하면 변경 묶음에 복구 자료가 남는다." },
      { lines: [37, 46], color: "amber", note: "변경 묶음과 캐시에서 찾지 못한 계정은 원래 저장소에서 읽는다." },
    ],
  },
  "post-execution-validation": {
    path: "reth/crates/ethereum/consensus/src/validation.rs",
    code: postExecutionValidationRs,
    lang: "rust",
    highlight: [1, 56],
    desc: "Reth v2.8.1은 실행 뒤 별도 코드에서 가스 사용량과 영수증, 요청과 블록 접근 목록의 해시를 해당 규칙에 따라 헤더와 대조한다.",
    annotations: [
      { lines: [12, 23], color: "amber", note: "헤더와 실행 결과의 가스 사용량이 다르면 블록을 거절한다." },
      { lines: [25, 31], color: "sky", note: "영수증 루트와 로그 블룸으로 영수증 순서와 내용을 확인한다." },
      { lines: [33, 44], color: "emerald", note: "프라하 규칙이 적용되면 요청 해시도 비교한다." },
      { lines: [43, 56], color: "violet", note: "암스테르담 규칙에서는 블록 접근 목록의 해시를 헤더와 대조한다." },
    ],
  },
};
