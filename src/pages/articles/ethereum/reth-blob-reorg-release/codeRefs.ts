import type { CodeRef } from "@/components/code/types";
import reorgMaintain from "./codebase/reth-v2.8.1/maintain-reorg.rs?raw";
import finalityMaintain from "./codebase/reth-v2.8.1/maintain-finality.rs?raw";
import tracker from "./codebase/reth-v2.8.1/tracker.rs?raw";
import validateMissing from "./codebase/reth-v2.8.1/validate-missing.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "reorg-maintain": {
    path: "reth v2.8.1 · crates/transaction-pool/src/maintain.rs:382-438",
    code: reorgMaintain,
    lang: "rust",
    highlight: [7, 56],
    desc: "Reth는 이전 갈래에만 있는 거래를 고른다. 블롭 거래라면 BlobStore에서 사이드카를 찾아 본문에 붙인다. 대기열에 새 상태를 적용한 뒤 외부 거래로 등록을 시도한다.",
    annotations: [
      { lines: [1, 4], color: "sky", note: "새 갈래에 들어간 거래 해시의 집합" },
      { lines: [7, 31], color: "emerald", note: "차집합에서 거래를 고르고 사이드카를 다시 붙이는 곳" },
      { lines: [34, 43], color: "amber", note: "대기열에 새 기준 상태를 먼저 적용하는 곳" },
      { lines: [45, 53], color: "violet", note: "다시 만든 후보를 외부 거래로 등록하는 곳" },
      { lines: [55, 56], color: "sky", note: "같은 높이의 추적 기록을 새 갈래에 맞춰 바꾸는 곳" },
    ],
  },
  "validate-missing": {
    path: "reth v2.8.1 · crates/transaction-pool/src/validate/eth.rs:806-835",
    code: validateMissing,
    lang: "rust",
    highlight: [11, 29],
    desc: "거래 검증 중 Missing이면 BlobStore에 같은 거래 해시가 있는지 확인한다. 있으면 이전에 검증한 것으로 본다. 없으면 MissingEip4844BlobSidecar로 거절한다. 이 코드에서 별도 영수증을 조회하거나 다른 노드에 자료를 요청하지 않는다.",
    annotations: [
      { lines: [11, 16], color: "sky", note: "거래에서 사이드카 상태를 꺼내는 곳" },
      { lines: [17, 22], color: "emerald", note: "Missing이면 BlobStore의 contains 호출" },
      { lines: [23, 29], color: "rose", note: "보관 자료가 없을 때 돌려주는 검증 오류" },
    ],
  },
  tracker: {
    path: "reth v2.8.1 · crates/transaction-pool/src/blobstore/tracker.rs:1-77",
    code: tracker,
    lang: "rust",
    highlight: [9, 75],
    desc: "BTreeMap에 블록 높이별로 블롭 거래 해시를 기록한다. 기준 체인이 바뀌면 같은 높이의 내용을 교체한다. 확정한 높이 이하의 해시는 오래된 순서로 내보낸다.",
    annotations: [
      { lines: [9, 14], color: "sky", note: "Block number → Blob transaction hashes" },
      { lines: [16, 34], color: "emerald", note: "같은 높이에 새 기록을 넣으면 이전 기록을 교체" },
      { lines: [36, 54], color: "amber", note: "새 갈래에서 EIP-4844 거래의 해시만 수집" },
      { lines: [56, 75], color: "violet", note: "확정한 높이 이하의 해시를 차례로 반환" },
    ],
  },
  "finality-maintain": {
    path: "reth v2.8.1 · crates/transaction-pool/src/maintain.rs:233-247",
    code: finalityMaintain,
    lang: "rust",
    highlight: [1, 15],
    desc: "추적기가 Finalized에 담은 해시를 delete_blobs에 넘기고 별도 작업에서 cleanup_blobs를 실행한다. 이 노드의 정리 절차가 합의 계층의 자료 제공이나 영구 보관을 정하지는 않는다.",
    annotations: [
      { lines: [1, 6], color: "sky", note: "새 확정 높이에서 추적기 갱신" },
      { lines: [7, 9], color: "emerald", note: "삭제 지표 기록과 BlobStore 삭제 요청" },
      { lines: [10, 15], color: "amber", note: "별도 정리 작업 실행" },
    ],
  },
};
