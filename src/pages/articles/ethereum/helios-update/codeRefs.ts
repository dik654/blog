import type { CodeRef } from "@/components/code/types";

import applyRs from "../helios-consensus/codebase/helios/ethereum/consensus-core/src/consensus_core.rs?raw";
import orderingRs from "./codebase/helios/ethereum/consensus-core/src/update_ordering.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "hl-apply-update": {
    path: "helios/ethereum/consensus-core/src/consensus_core.rs",
    code: applyRs,
    lang: "rust",
    highlight: [7, 114],
    desc: "apply_generic_update가 갱신 자료를 후보와 참여 최댓값, 잠정 헤더와 확정 헤더, 위원회와 체크포인트에 조건별로 반영한다.",
    annotations: [
      { lines: [11, 28], color: "sky", note: "후보와 현재 참여 최댓값을 먼저 적는다. 안전 기준을 넘고 슬롯이 더 최근일 때 잠정 헤더를 바꾼다." },
      { lines: [42, 63], color: "amber", note: "2/3 이상 참여했는지 확인한다. 더 최근에 확정한 헤더나 확정된 다음 위원회도 있어야 적용 단계로 넘어간다." },
      { lines: [76, 100], color: "emerald", note: "기간이 바뀌면 두 위원회와 참여 최댓값을 옮긴다. 더 최근의 확정 헤더도 기록한다." },
      { lines: [102, 111], color: "violet", note: "새 확정 슬롯이 에포크의 시작이면 헤더의 트리 해시 루트를 체크포인트로 돌려준다." },
    ],
  },
  "hl-best-update": {
    path: "helios/ethereum/consensus-core/src/consensus_core.rs",
    code: orderingRs,
    lang: "rust",
    highlight: [43, 116],
    desc: "is_better_update가 검증된 두 후보의 참여 비율과 참여 수, 위원회와 확정 기록, 슬롯을 비교한다.",
    annotations: [
      { lines: [47, 59], color: "sky", note: "2/3 이상이 참여했는지 먼저 본다. 둘 다 미달이면 참여한 칸이 더 많은 후보를 고른다." },
      { lines: [61, 101], color: "amber", note: "해당 기간에 필요한 다음 위원회와 확정 기록, 서명 대상과 같은 기간의 확정 기록 순으로 비교한다." },
      { lines: [104, 115], color: "emerald", note: "나머지가 같으면 참여 수가 많은 쪽, 서명 대상 슬롯이 오래된 쪽, 서명 슬롯이 이른 쪽 순으로 결정한다." },
    ],
  },
  "hl-force-update": {
    path: "helios/ethereum/consensus-core/src/consensus_core.rs",
    code: orderingRs,
    lang: "rust",
    highlight: [4, 24],
    desc: "force_update는 확정 기록이 위원회 한 기간보다 오래 멈춘 뒤의 예외다. 정족수에 못 미치는 후보도 남을 수 있다.",
    annotations: [
      { lines: [4, 5], color: "rose", note: "서명 수가 정족수에 미달할 수 있어 유효한 자료가 검열됐을 가능성이 없어야 한다는 경고가 있다." },
      { lines: [7, 20], color: "amber", note: "정체 기간과 후보의 유무를 살핀다. 더 최근의 확정 기록이 없다면 서명 대상 헤더가 확정 자리에 남을 수 있다." },
      { lines: [20, 22], color: "sky", note: "일반적인 2/3 정족수가 보장되지 않는 결과다. 적용 뒤 후보 자리는 빈다." },
    ],
  },
};
