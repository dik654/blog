import type { CodeRef } from "@/components/code/types";

import prefixSetRs from "./codebase/reth/prefix_set.rs?raw";
import stateRootRs from "./codebase/reth/state_root.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "prefix-set": {
    path: "reth/crates/trie/trie/src/prefix_set.rs",
    code: prefixSetRs,
    lang: "rust",
    highlight: [13, 17],
    desc: "설명용 PrefixSet 코드다. 바뀐 키를 정렬하고 공통 경로가 있는지 찾는다. 이 판본의 실제 구현은 키를 벡터에 담는다. 주석의 타 구현 비교는 측정 근거가 없다.",
    annotations: [
      {
        lines: [14, 14],
        color: "sky",
        note: "이 예에서는 니블로 나눈 키를 정렬된 집합에 둔다.",
      },
      {
        lines: [24, 27],
        color: "emerald",
        note: "insert로 실행 중 바뀐 키를 모은다.",
      },
      {
        lines: [28, 35],
        color: "amber",
        note: "contains로 주어진 앞부분을 공유하는 키가 있는지 확인한다.",
      },
    ],
  },
  "state-root": {
    path: "reth/crates/trie/trie/src/state_root.rs",
    code: stateRootRs,
    lang: "rust",
    highlight: [10, 18],
    desc: "설명용 StateRoot 코드다. 기존 트라이와 바뀐 값, 다시 계산할 경로를 합친다. 병렬 함수는 본문이 생략된 예다.",
    annotations: [
      {
        lines: [11, 12],
        color: "sky",
        note: "tx로 기존 트라이에서 읽는다.",
      },
      {
        lines: [13, 18],
        color: "emerald",
        note: "계정과 저장 칸의 변경 경로를 따로 둔다. 해시한 키를 쓰는 상태 자료도 함께 받는다.",
      },
      {
        lines: [22, 34],
        color: "amber",
        note: "overlay_root에서 바뀐 경로만 다시 계산하는 순서를 확인한다.",
      },
    ],
  },
};
