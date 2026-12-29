import type { CodeRef } from "@/components/code/types";

import proofRs from "./codebase/helios/execution/src/proof.rs?raw";
import rpcAccountRs from "./codebase/helios/execution/src/rpc_account.rs?raw";
import stateCacheRs from "./codebase/helios/execution/src/state_cache.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "hl-account-proof": {
    path: "helios/core/src/execution/proof.rs",
    code: proofRs,
    lang: "rust",
    highlight: [10, 25],
    desc: "verify_account_proof는 RPC의 항목으로 TrieAccount를 만들고 검증된 블록 헤더의 상태 루트에 accountProof를 대조한다.",
    annotations: [
      {
        lines: [15, 21],
        color: "sky",
        note: "응답의 논스와 잔액, 저장소 해시와 코드 해시를 모아 기대하는 계정 값을 구성한다.",
      },
      {
        lines: [23, 24],
        color: "emerald",
        note: "상태 루트 아래에 주소와 기대한 계정 값이 함께 들어 있는지 accountProof로 확인한다.",
      },
    ],
  },
  "hl-storage-proof": {
    path: "helios/core/src/execution/proof.rs",
    code: proofRs,
    lang: "rust",
    highlight: [27, 38],
    desc: "verify_storage_proof는 계정의 저장소 해시를 루트로 삼아 슬롯별로 키와 값, 증명을 확인한다.",
    annotations: [
      {
        lines: [29, 31],
        color: "sky",
        note: "각 저장소 증명에서 원래 슬롯 키와 RPC가 제시한 값을 읽는다.",
      },
      {
        lines: [33, 34],
        color: "emerald",
        note: "앞에서 계정 증명으로 확인한 저장소 해시를 기준으로 같은 트라이 검증 함수를 호출한다.",
      },
    ],
  },
  "hl-verify-proof": {
    path: "helios/core/src/execution/proof.rs",
    code: proofRs,
    lang: "rust",
    highlight: [61, 98],
    desc: "verify_mpt_proof가 원래 키와 자료형에 맞게 읽은 값을 표준 경로와 RLP로 바꾼다. 값이 비었으면 부재를 확인한다.",
    annotations: [
      {
        lines: [64, 71],
        color: "sky",
        note: "키에 Keccak-256을 적용해 니블 경로를 만들고 값은 RLP 바이트로 나타낸다.",
      },
      {
        lines: [73, 79],
        color: "emerald",
        note: "빈 계정과 빈 슬롯은 None을, 나머지는 Some(value)를 기대값으로 Alloy 트라이 검증기에 보낸다.",
      },
      {
        lines: [83, 97],
        color: "amber",
        note: "빈 계정의 두 표현과 빈 슬롯을 나타내는 RLP 0x80은 부재를 확인할 대상이다.",
      },
    ],
  },
  "hl-rpc-account": {
    path: "helios/core/src/execution/providers/rpc.rs",
    code: rpcAccountRs,
    lang: "rust",
    highlight: [1, 45],
    desc: "RpcExecutionProvider::get_account는 블록부터 정한다. 같은 헤더 해시로 getProof를 요청하고 계정과 저장소, 코드를 차례로 검증한다.",
    annotations: [
      {
        lines: [8, 17],
        color: "sky",
        note: "선택한 블록의 헤더 해시를 eth_getProof의 블록 식별자로 쓴다.",
      },
      {
        lines: [19, 20],
        color: "emerald",
        note: "계정은 헤더의 상태 루트, 저장소는 계정의 저장소 루트에 대조한다.",
      },
      {
        lines: [22, 28],
        color: "amber",
        note: "코드가 필요하면 바이트코드의 해시도 증명 안의 코드 해시와 맞춰 본다.",
      },
      {
        lines: [34, 44],
        color: "violet",
        note: "모든 확인이 끝나야 Account를 만들어 돌려준다.",
      },
    ],
  },
  "hl-state-cache": {
    path: "helios/core/src/execution/cache/state.rs",
    code: stateCacheRs,
    lang: "rust",
    highlight: [1, 54],
    desc: "블록마다 달라질 수 있는 계정은 주소와 블록 해시로, 저장소와 코드는 내용을 식별하는 해시로 구분한다. 검증한 응답만 나눠 저장한다.",
    annotations: [
      {
        lines: [1, 12],
        color: "sky",
        note: "계정과 저장소, 코드가 언제 바뀌는지에 따라 캐시 키를 세 종류로 나눈다.",
      },
      {
        lines: [16, 23],
        color: "emerald",
        note: "캐시 삽입 함수에는 검증을 마친 계정 증명 응답만 넘긴다.",
      },
      {
        lines: [25, 45],
        color: "amber",
        note: "저장소는 루트별로 나눠 슬롯에 따라 보관한다. 코드는 코드 해시로 구분한다.",
      },
      {
        lines: [47, 53],
        color: "violet",
        note: "계정 증명에서 저장소 증명을 분리한 뒤 주소와 블록 해시로 저장한다.",
      },
    ],
  },
};
