import type { CodeRef } from "@/components/code/types";

import aggregationChecksRs from "./codebase/current/aggregation_checks.rs?raw";
import batchCircuitRs from "./codebase/current/batch_circuit.rs?raw";
import bundleInfoRs from "./codebase/current/bundle_info.rs?raw";
import chunkExecuteRs from "./codebase/current/chunk_execute.rs?raw";
import chunkGuestRs from "./codebase/current/chunk_guest.rs?raw";
import chunkPublicInputRs from "./codebase/current/chunk_public_input.rs?raw";
import chunkValidateRs from "./codebase/current/chunk_validate.rs?raw";
import provingTaskRs from "./codebase/current/proving_task.rs?raw";
import verifierBindingRs from "./codebase/current/verifier_binding.rs?raw";

export const SCROLL_ZKVM_VERSION = "v0.9.1";
export const SCROLL_ZKVM_COMMIT = "bf887150bb671af9b17dd53e92b7f2bbf01ec745";

export const currentCodeRefs: Record<string, CodeRef> = {
  "scroll-chunk-guest": {
    path: "crates/circuits/chunk-circuit/src/main.rs · lines 14–28",
    code: chunkGuestRs,
    lang: "rust",
    highlight: [9, 13],
    desc: "청크 프로그램이 입력 바이트를 읽어 복원하고 실행을 검증해 공개 입력을 만든다. 그중 Keccak-256 요약값만 OpenVM에 공개한다.",
    annotations: [
      { lines: [9, 10], color: "sky", note: "게스트 입력에서 비공개 실행 자료를 읽음" },
      { lines: [11, 12], color: "amber", note: "지정한 포크로 실행을 검증해 ChunkInfo 생성" },
      { lines: [14, 14], color: "emerald", note: "32바이트 PI 해시 공개" },
    ],
  },
  "scroll-chunk-validate": {
    path: "crates/circuits/chunk-circuit/src/circuit.rs · lines 27–49",
    code: chunkValidateRs,
    lang: "rust",
    highlight: [17, 22],
    desc: "버전 바이트로 고른 포크와 입력의 fork_name을 대조한다. ChunkWitness를 실행해 VersionedChunkInfo로 바꾼다.",
    annotations: [
      { lines: [2, 3], color: "sky", note: "입력과 공개 출력의 자료형" },
      { lines: [18, 19], color: "rose", note: "포크 이름이 다르면 거절" },
      { lines: [21, 22], color: "emerald", note: "실행 결과와 버전을 함께 반환" },
    ],
  },
  "scroll-chunk-execute": {
    path: "crates/types/chunk/src/scroll/execute.rs · lines 21–91",
    code: chunkExecuteRs,
    lang: "rust",
    highlight: [11, 70],
    desc: "포크가 정한 체인 규칙으로 블록을 다시 실행한다. 실행 전후의 상태 루트, 거래 요약값, 메시지 대기열 해시, 블록 정보를 ChunkInfo에 넣는다.",
    annotations: [
      { lines: [11, 22], color: "sky", note: "입력에 명시된 포크 규칙 선택" },
      { lines: [24, 33], color: "amber", note: "sbv 검증기로 블록을 실행해 전후 루트 계산" },
      { lines: [38, 48], color: "violet", note: "거래 데이터와 L1 메시지 대기열의 식별값 계산" },
      { lines: [50, 69], color: "emerald", note: "공개할 내용의 바탕이 되는 ChunkInfo 구성" },
    ],
  },
  "scroll-chunk-public-input": {
    path: "crates/types/base/src/public_inputs/scroll/chunk.rs · ChunkInfo, pi_galileo",
    code: chunkPublicInputRs,
    lang: "rust",
    highlight: [1, 64],
    desc: "Galileo 계열은 두 루트 외에 포크 버전과 체인, 출금, 거래 자료와 대기열, 첫 블록 번호와 블록 정보도 정해진 순서로 요약한다.",
    annotations: [
      { lines: [1, 32], color: "sky", note: "ChunkInfo에서 공개할 내용의 구성 요소" },
      { lines: [36, 45], color: "amber", note: "버전부터 체인, 루트, 데이터, 대기열 순으로 배열" },
      { lines: [46, 53], color: "emerald", note: "첫 블록 번호와 모든 블록 정보 포함" },
    ],
  },
  "scroll-aggregation-checks": {
    path: "crates/types/circuit/src/lib.rs · lines 107–126; public_inputs/scroll/chunk.rs · lines 293–299",
    code: aggregationChecksRs,
    lang: "rust",
    highlight: [5, 25],
    desc: "청크를 모을 때는 체인과 상태, 메시지 대기열이 이어지는지 확인한다. 이어 실행 자료에서 구한 PI 해시를 각 하위 증명의 공개값과 대조한다.",
    annotations: [
      { lines: [5, 9], color: "rose", note: "빈 목록과 앞뒤 기록이 끊긴 경우 거절" },
      { lines: [11, 18], color: "emerald", note: "실행 자료의 PI 해시와 하위 증명의 공개값 대조" },
      { lines: [22, 25], color: "sky", note: "상태 루트와 L1 메시지 대기열의 연결" },
    ],
  },
  "scroll-batch-circuit": {
    path: "crates/circuits/batch-circuit/src/circuit.rs · lines 51–94",
    code: batchCircuitRs,
    lang: "rust",
    highlight: [4, 40],
    desc: "배치 프로그램은 빌드할 때 정한 청크 EXE와 VM 식별값을 확인한다. 각 청크의 PI 해시도 증명의 공개값과 대조한다.",
    annotations: [
      { lines: [4, 19], color: "rose", note: "허용한 청크 프로그램과 VM의 식별값만 수용" },
      { lines: [21, 30], color: "sky", note: "같은 버전으로 청크 정보 구성" },
      { lines: [32, 43], color: "emerald", note: "하위 증명이 공개한 값 32개를 PI 해시로 복원" },
    ],
  },
  "scroll-bundle-info": {
    path: "crates/types/bundle/src/witness.rs · lines 26–62",
    code: bundleInfoRs,
    lang: "rust",
    highlight: [2, 24],
    desc: "번들은 첫 배치의 시작부터 마지막 배치의 끝까지를 한 번에 확정할 수 있게 묶는다.",
    annotations: [
      { lines: [2, 2], color: "rose", note: "빈 번들 거절" },
      { lines: [4, 5], color: "sky", note: "첫 배치와 마지막 배치 선택" },
      { lines: [8, 23], color: "emerald", note: "이전 루트와 해시, 최종 루트와 해시를 함께 공개" },
    ],
  },
  "scroll-verifier-binding": {
    path: "crates/verifier/src/verifier.rs · lines 120–140",
    code: verifierBindingRs,
    lang: "rust",
    highlight: [6, 30],
    desc: "EVM이 번들 증명을 검증하기 전에 앱의 EXE와 VM 식별값이 신뢰하는 vk 바이트와 일치하는지 살핀다. 프로그램이 다르면 증명 자체가 유효해도 거절한다.",
    annotations: [
      { lines: [6, 14], color: "sky", note: "증명에서 앱 식별값 추출" },
      { lines: [16, 21], color: "rose", note: "예상한 프로그램이나 VM과 다르면 거절" },
      { lines: [23, 27], color: "emerald", note: "대조를 마친 뒤 EVM 검증기 바이트코드 실행" },
    ],
  },
  "scroll-proving-task": {
    path: "crates/types/src/task.rs · lines 7–24",
    code: provingTaskRs,
    lang: "rust",
    highlight: [1, 18],
    desc: "조정자와 증명자가 주고받는 작업에는 실행 자료와 하위 증명, 포크, 검증 키, 고정 식별자와 나중에 검증할 증명의 식별값이 들어간다.",
    annotations: [
      { lines: [2, 6], color: "sky", note: "게스트 입력과 집계할 하위 증명" },
      { lines: [7, 12], color: "amber", note: "포크와 검증 키를 기준으로 파일 호환성 판단" },
      { lines: [13, 18], color: "emerald", note: "재시도할 작업과 나중에 검증할 증명의 식별값" },
    ],
  },
};
