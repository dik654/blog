import type { CodeRef } from "@/components/code/types";

import consensusRs from "./codebase/helios/ethereum/src/consensus.rs?raw";
import consensusCoreRs from "./codebase/helios/ethereum/consensus-core/src/consensus_core.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "hl-fetch": {
    path: "helios/ethereum/src/consensus.rs",
    code: consensusRs,
    lang: "rust",
    highlight: [4, 31],
    desc: "체크포인트 C로 받은 응답을 검증한 뒤 저장소에 반영하는 순서다.",
    annotations: [
      { lines: [6, 10], color: "sky", note: "체크포인트 C를 기준으로 초기화 자료를 요청한다." },
      { lines: [13, 22], color: "amber", note: "응답 헤더의 슬롯에서 지난 시간을 정책의 한도와 비교한다." },
      { lines: [25, 28], color: "emerald", note: "검증이 끝난 뒤에만 저장 상태를 교체한다." },
    ],
  },
  "hl-init": {
    path: "helios/ethereum/consensus-core/src/consensus_core.rs",
    code: consensusCoreRs,
    lang: "rust",
    highlight: [4, 56],
    desc: "verify_bootstrap으로 두 조건을 확인한 뒤 apply_bootstrap으로 새 상태를 만든다.",
    annotations: [
      { lines: [10, 13], color: "amber", note: "포크별 헤더 형식과 실행 자료의 증명을 확인한다." },
      { lines: [16, 23], color: "sky", note: "위원회 K가 속하는지 확인하는 경로를 검사한다." },
      { lines: [26, 36], color: "rose", note: "헤더 루트나 위원회 증명이 맞지 않으면 저장소를 바꾸지 않는다." },
      { lines: [42, 51], color: "emerald", note: "검증을 마친 응답으로 첫 저장 상태 전체를 한 번에 만든다." },
    ],
  },
};
