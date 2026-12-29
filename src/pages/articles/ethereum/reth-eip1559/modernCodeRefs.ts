import type { CodeRef, ProjectMeta } from "@/components/code/types";
import chainSpecRs from "./codebase/reth-v2.8.1/chainspec-api.rs?raw";
import headerValidationRs from "./codebase/reth-v2.8.1/header-validation.rs?raw";
import consumersRs from "./codebase/reth-v2.8.1/consumers.rs?raw";
import helpersRs from "./codebase/alloy-v2.5.0/eip1559-helpers.rs?raw";
import transactionRs from "./codebase/alloy-v2.5.0/transaction.rs?raw";

export const RETH_EIP1559_PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
  alloy: {
    id: "alloy",
    label: "Alloy v2.5.0 · Rust",
    badgeClass: "bg-sky-500/10 border-sky-500 text-sky-700",
  },
};

export const rethEip1559CodeRefs: Record<string, CodeRef> = {
  "chain-params": {
    path: "reth-v2.8.1/crates/chainspec/src/api.rs",
    code: chainSpecRs,
    lang: "rust",
    highlight: [7, 19],
    desc: "Reth는 다음 블록 시각에 맞는 BaseFeeParams를 ChainSpec에서 고른다. 이 값과 부모 블록 헤더를 Alloy 계산에 넘긴다.",
    annotations: [
      {
        lines: [7, 7],
        color: "sky",
        note: "포크와 블록 시각에 따라 달라지는 계수",
      },
      {
        lines: [10, 19],
        color: "emerald",
        note: "부모 블록 헤더와 다음 블록 시각을 함께 쓰는 곳",
      },
    ],
  },
  "base-fee-calculation": {
    path: "alloy-v2.5.0/crates/eips/src/eip1559/helpers.rs",
    code: helpersRs,
    lang: "rust",
    highlight: [1, 37],
    desc: "Reth v2.8.1이 쓰는 alloy-eips v2.5.0에서 다음 기본 수수료를 계산한다. 증가·유지·감소 규칙과 증가할 때만 적용하는 최소 1 wei를 확인한다.",
    annotations: [
      {
        lines: [7, 16],
        color: "sky",
        note: "계수나 목표가 0인 경우의 처리",
      },
      {
        lines: [19, 29],
        color: "emerald",
        note: "목표를 넘을 때 u128로 계산하는 중간 곱과 최소 1 wei 증가",
      },
      {
        lines: [30, 36],
        color: "amber",
        note: "목표에 못 미칠 때 정수로 내리고 0 아래로 내려가지 않게 빼는 곳",
      },
    ],
  },
  "effective-tip": {
    path: "alloy-v2.5.0/crates/consensus/src/transaction/mod.rs",
    code: transactionRs,
    lang: "rust",
    highlight: [6, 22],
    desc: "가격 상한으로 기본 수수료를 낼 수 있는지 먼저 확인한다. 남은 한도와 팁 상한 중에서 작은 값이 실제 팁이다.",
    annotations: [
      {
        lines: [13, 16],
        color: "amber",
        note: "가격 상한이 기본 수수료보다 작은 경우",
      },
      {
        lines: [19, 21],
        color: "emerald",
        note: "변동 수수료 거래와 기존 거래에서 팁을 구하는 방법",
      },
    ],
  },
  "header-validation": {
    path: "reth-v2.8.1/crates/consensus/common/src/validation.rs",
    code: headerValidationRs,
    lang: "rust",
    highlight: [1, 17],
    desc: "런던 전환 블록에서는 초기 기본 수수료를 쓴다. 이후에는 부모 블록에서 구한 값과 받은 헤더의 값을 대조한다.",
    annotations: [
      {
        lines: [1, 9],
        color: "sky",
        note: "포크가 시작되는 블록과 이후 블록의 계산 구분",
      },
      {
        lines: [12, 17],
        color: "amber",
        note: "기본 수수료가 1 wei라도 다르면 헤더 검증 실패",
      },
    ],
  },
  "shared-consumers": {
    path: "reth-v2.8.1/crates/{ethereum/evm,transaction-pool}/src",
    code: consumersRs,
    lang: "rust",
    highlight: [1, 10],
    desc: "다음 블록의 실행 환경과 거래 대기열이 같은 ChainSpec 함수를 호출한다. 실행 환경과 대기열은 서로 다른 곳에서 관리한다.",
    annotations: [
      {
        lines: [1, 4],
        color: "emerald",
        note: "다음 후보 블록의 실행 환경에 넣을 기본 수수료",
      },
      {
        lines: [6, 10],
        color: "sky",
        note: "거래 대기열에서 분류에 쓸 예상 기본 수수료",
      },
    ],
  },
};
