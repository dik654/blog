import type { CodeRef } from "@/components/code/types";
import storeContract from "./codebase/reth-v2.8.1/store-contract.rs?raw";
import diskPath from "./codebase/reth-v2.8.1/disk-path.rs?raw";
import poolBoundary from "./codebase/reth-v2.8.1/pool-boundary.rs?raw";
import finalityCleanup from "./codebase/reth-v2.8.1/finality-cleanup.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "store-contract": {
    path: "reth-v2.8.1/transaction-pool/blobstore/mod.rs · BlobStore trait",
    code: storeContract,
    lang: "rust",
    highlight: [7, 27],
    desc: "v2.8.1은 거래 해시로 PooledBlobSidecar를 받아 저장한다. BlobStore는 등록과 조회, 일괄 조회, 삭제와 정리, 누락과 형식 해석, 입출력 오류를 구분한다. 요약값이나 기록 세대가 담긴 영수증은 저장하지 않는다.",
    annotations: [
      { lines: [7, 10], color: "sky", note: "거래 해시 H₀로 PooledBlobSidecar S₀ 등록" },
      { lines: [12, 15], color: "emerald", note: "get이 누락과 오류를 나누는 곳" },
      { lines: [17, 19], color: "amber", note: "get_exact에서 하나라도 없으면 MissingSidecar" },
      { lines: [29, 43], color: "violet", note: "누락, 해석 실패, 저장소 오류를 구분하는 형식" },
    ],
  },
  "disk-path": {
    path: "reth-v2.8.1/transaction-pool/blobstore/disk.rs · open/insert/get",
    code: diskPath,
    lang: "rust",
    highlight: [6, 72],
    desc: "open은 이전 디렉터리를 지운다. insert_one은 색인과 캐시를 갱신한 뒤 파일을 쓴다. get_one은 캐시에서 못 찾았을 때 파일을 읽어 해석한다.",
    annotations: [
      { lines: [11, 15], color: "rose", note: "저장소를 열 때 기존 블롭 디렉터리 삭제" },
      { lines: [23, 35], color: "sky", note: "형식 변환과 색인, 캐시, 파일 순으로 기록" },
      { lines: [41, 55], color: "emerald", note: "캐시에서 못 찾을 때만 파일 확인" },
      { lines: [57, 72], color: "amber", note: "파일이 없으면 None, 형식을 해석하지 못하면 DecodeError" },
    ],
  },
  "pool-boundary": {
    path: "reth-v2.8.1/transaction-pool/pool/mod.rs · on_added_transaction/insert_blob",
    code: poolBoundary,
    lang: "rust",
    highlight: [6, 27],
    desc: "대기열의 쓰기 잠금을 푼 뒤 사이드카를 저장한다. 이때 저장에 실패하면 경고를 남기고 실패 횟수를 센다. 대기열에 이미 등록한 거래를 이 함수가 되돌리지는 않는다.",
    annotations: [
      { lines: [6, 13], color: "sky", note: "등록 결과에서 S₀를 꺼내 BlobStore에 전달" },
      { lines: [15, 18], color: "amber", note: "교체로 밀려난 사이드카를 삭제 대상으로 지정" },
      { lines: [21, 27], color: "rose", note: "저장에 실패하면 대기열 등록을 유지하고 실패 기록을 남기는 곳" },
    ],
  },
  "finality-cleanup": {
    path: "reth-v2.8.1/transaction-pool · tracker/maintain/disk cleanup",
    code: finalityCleanup,
    lang: "rust",
    highlight: [6, 52],
    desc: "블록에 포함된 뒤에도 체인이 바뀌면 이전 갈래의 거래를 다시 등록할 수 있어야 한다. 확정한 높이 이하의 거래 해시만 추적기에서 꺼낸다. 디스크 방식은 삭제를 예약하고 뒤에서 파일을 정리한다.",
    annotations: [
      { lines: [6, 23], color: "sky", note: "확정한 높이 이하의 거래 해시만 추적기에서 꺼내는 곳" },
      { lines: [26, 37], color: "emerald", note: "삭제 대기 목록과 정리 작업을 연결하는 곳" },
      { lines: [39, 52], color: "amber", note: "파일이 이미 없는 NotFound도 성공으로 세는 곳" },
    ],
  },
};
