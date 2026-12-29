import type { CodeRef } from "@/components/code/types";

import consensusCoreRs from "./codebase/helios/ethereum/consensus-core/src/consensus_core.rs?raw";
import consensusRs from "./codebase/helios/ethereum/src/consensus.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "hl-verify-update": {
    path: "helios/ethereum/consensus-core/src/consensus_core.rs",
    code: consensusCoreRs,
    lang: "rust",
    highlight: [118, 237],
    desc: "verify_generic_update가 시간과 기간, 갱신할 내용과 머클 경로를 검사한다. 마지막에 위원회와 BLS 서명을 확인한다.",
    annotations: [
      { lines: [125, 157], color: "sky", note: "참여자가 0명인지, 헤더와 시간 순서가 맞는지, 서명 기간이 저장된 상태와 이어지는지 살핀다." },
      { lines: [172, 210], color: "amber", note: "확정 헤더와 다음 위원회가 서명 대상 헤더의 상태에 포함됐는지 따로 확인한다." },
      { lines: [212, 234], color: "emerald", note: "서명 기간에 해당하는 현재 또는 다음 위원회에서 참여한 칸의 공개 키를 고른다. 해당 도메인에서 서명을 확인한다." },
    ],
  },
  "hl-apply-update": {
    path: "helios/ethereum/consensus-core/src/consensus_core.rs",
    code: consensusCoreRs,
    lang: "rust",
    highlight: [7, 114],
    desc: "apply_generic_update가 검증한 자료를 최선의 후보, 잠정 헤더와 확정 헤더, 위원회에 조건별로 반영한다.",
    annotations: [
      { lines: [11, 28], color: "sky", note: "참여 최댓값과 잠정 헤더는 확정 상태와 따로 바뀔 수 있다." },
      { lines: [45, 63], color: "amber", note: "2/3 이상이 참여해야 한다. 여기에 더 최근의 확정 기록이나 확정된 다음 위원회라는 조건이 필요하다." },
      { lines: [78, 100], color: "emerald", note: "기간이 넘어가면 다음 위원회를 현재 자리로 옮긴다. 더 최근에 확정된 헤더도 기록한다." },
    ],
  },
  "hl-sync-loop": {
    path: "helios/ethereum/src/consensus.rs",
    code: consensusRs,
    lang: "rust",
    highlight: [4, 56],
    desc: "sync가 초기 상태를 구성하고 갱신 목록을 검증해 적용한다. 그 뒤 advance가 확정 기록과 비어 있는 다음 위원회를 보충한다.",
    annotations: [
      { lines: [4, 18], color: "sky", note: "처음에는 저장 상태를 초기화하고 체크포인트, 갱신 목록, 확정 기록 순으로 진행한다." },
      { lines: [20, 29], color: "emerald", note: "동기화 중에 새 체크포인트를 얻지 못했다면 입력한 체크포인트를 채널로 알린다." },
      { lines: [34, 53], color: "amber", note: "advance는 확정 기록을 먼저 반영하고 다음 위원회가 없을 때만 갱신 자료 한 건을 더 요청한다." },
    ],
  },
};
