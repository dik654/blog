import type { CodeRef } from "@/components/code/types";

import evmTransactRs from "./codebase/helios-0.11.1/evm_transact.rs?raw";
import nodeApiRs from "./codebase/helios-0.11.1/node_api.rs?raw";
import proofDbRs from "./codebase/helios-0.11.1/proof_db.rs?raw";
import proofReceiptsRs from "./codebase/helios-0.11.1/proof_receipts.rs?raw";
import rpcProviderRs from "./codebase/helios-0.11.1/rpc_provider.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "hl-evm-transact": {
    path: "helios/ethereum/src/evm.rs",
    code: evmTransactRs,
    lang: "rust",
    highlight: [3, 58],
    desc: "EthereumEvm::transact_inner는 블록 해시를 고정하고 ProofDB를 미리 채운다. 빠진 값을 비동기로 보충한 뒤 같은 조건에서 다시 실행한다.",
    annotations: [
      { lines: [9, 21], color: "sky", note: "블록을 읽어 헤더 해시로 고정한다. ProofDB가 실행 내내 이 해시를 쓴다." },
      { lines: [29, 40], color: "amber", note: "앞선 시도에서 빠진 항목이 있으면 새 EVM을 만들기 전에 update_state를 비동기로 실행한다." },
      { lines: [42, 55], color: "emerald", note: "거래와 블록을 유지해 실행 환경을 만든 뒤 재실행하고 빠진 항목이 있는지 확인한다." },
    ],
  },
  "hl-proofdb-state": {
    path: "helios/revm-utils/src/proof_db.rs",
    code: proofDbRs,
    lang: "rust",
    highlight: [3, 212],
    desc: "ProofDB의 EvmState가 Basic과 Storage, BlockHash 중 어떤 항목이 빠졌는지 기록한다. 같은 블록의 계정과 슬롯을 보충한다.",
    annotations: [
      { lines: [3, 17], color: "sky", note: "빠진 상태의 종류와 고정한 블록, 대체 상태를 별도 항목에 담는다." },
      { lines: [37, 80], color: "emerald", note: "동기 실행을 마친 뒤 빠진 항목을 읽어 계정과 저장값, 필요한 과거 블록 해시를 보충한다." },
      { lines: [87, 127], color: "amber", note: "기본 계정이나 코드가 없으면 StateMissing을 남긴다. 대체 상태는 원래 계정을 가져온 뒤 적용한다." },
      { lines: [130, 160], color: "violet", note: "저장값이나 블록 해시가 아직 없으면 빠진 자료의 종류를 남긴다. 체인에 없다는 판정과 구분한다." },
      { lines: [182, 211], color: "rose", note: "revm의 동기 Database는 네트워크를 기다리지 않는다. EvmState를 읽거나 StateMissing을 알린다." },
    ],
  },
  "hl-execution-hint": {
    path: "helios/core/src/execution/providers/rpc.rs",
    code: rpcProviderRs,
    lang: "rust",
    highlight: [151, 216],
    desc: "RpcExecutionProvider::get_execution_hint는 createAccessList에 보낸 이와 받는 이, 블록 생산자를 더한다. 블록을 고정해 여러 계정을 동시에 가져온다.",
    annotations: [
      { lines: [154, 171], color: "sky", note: "해당 블록의 접근 목록은 원격 서버가 예상한 결과다." },
      { lines: [173, 196], color: "amber", note: "실행에 필요한 보낸 이와 받는 이, 블록 생산자를 중복 없이 더한다." },
      { lines: [198, 214], color: "emerald", note: "각 주소와 슬롯은 get_account의 증명 검사를 거쳐 미리 가져온 자료에 들어간다." },
    ],
  },
  "hl-call-estimate": {
    path: "helios/core/src/client/node.rs",
    code: nodeApiRs,
    lang: "rust",
    highlight: [3, 53],
    desc: "같은 로컬 실행 경로에서 호출은 출력 바이트를, 가스 추정은 사용한 가스를 돌려준다.",
    annotations: [
      { lines: [3, 19], color: "sky", note: "호출은 블록 시점부터 확인한다. 실제 거래에 필요한 일부 검사를 제외하고 로컬에서 transact를 실행한다." },
      { lines: [21, 29], color: "emerald", note: "Success만 출력 바이트를 돌려준다. Revert와 Halt는 오류로 구분한다." },
      { lines: [32, 52], color: "amber", note: "가스 추정도 같은 경로를 쓰며 이 릴리스에 일률적인 10% 여유분은 없다." },
    ],
  },
  "hl-log-verification": {
    path: "helios/core/src/execution/providers/rpc.rs",
    code: rpcProviderRs,
    lang: "rust",
    highlight: [3, 150],
    desc: "블록의 영수증 루트를 먼저 확인하고 로그 바이트가 해당 거래의 영수증에 있는지 대조한다.",
    annotations: [
      { lines: [18, 28], color: "sky", note: "로그가 가리키는 블록의 영수증을 모두 가져와 검증한다." },
      { lines: [30, 63], color: "emerald", note: "거래 해시마다 영수증의 로그를 RLP로 인코딩해 받은 로그가 들어 있는지 확인한다." },
      { lines: [76, 118], color: "amber", note: "영수증 한 건이나 블록의 영수증 목록은 헤더의 영수증 루트를 확인한 뒤 돌려준다." },
      { lines: [126, 148], color: "violet", note: "조회 범위를 고정하고 로그가 영수증에 있는지와 필터 조건에 맞는지 확인한다." },
    ],
  },
  "hl-receipts-root": {
    path: "helios/core/src/execution/proof.rs",
    code: proofReceiptsRs,
    lang: "rust",
    highlight: [3, 19],
    desc: "verify_block_receipts는 영수증을 규칙에 맞춰 인코딩한 뒤 순서대로 트라이 루트를 계산해 헤더의 영수증 루트와 대조한다.",
    annotations: [
      { lines: [5, 10], color: "sky", note: "영수증 순서와 표준 인코딩을 지켜 루트를 다시 계산한다." },
      { lines: [12, 18], color: "rose", note: "헤더의 루트와 다르면 영수증과 로그를 돌려주지 않는다." },
    ],
  },
  "hl-broadcast": {
    path: "helios/core/src/client/node.rs",
    code: nodeApiRs,
    lang: "rust",
    highlight: [129, 143],
    desc: "서명한 거래를 제공자에게 전달하는 일과 검증된 영수증을 조회하는 일은 따로 진행한다.",
    annotations: [
      { lines: [129, 131], color: "amber", note: "제출 시점에는 실행 제공자가 돌려준 해시를 그대로 반환한다." },
      { lines: [133, 143], color: "emerald", note: "나중에 거래 영수증과 블록 영수증 목록을 조회할 때는 제공자가 별도로 검증한다." },
    ],
  },
};
