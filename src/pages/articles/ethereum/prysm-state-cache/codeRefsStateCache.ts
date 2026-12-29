import type { CodeRef } from "@/components/code/types";
import hotCacheRaw from "./codebase/prysm/beacon-chain/state/stategen/hot_state_cache.go?raw";
import epochCacheRaw from "./codebase/prysm/beacon-chain/state/stategen/epoch_boundary_state_cache.go?raw";
import getterRaw from "./codebase/prysm/beacon-chain/state/stategen/getter.go?raw";
import replayRaw from "./codebase/prysm/beacon-chain/state/stategen/replay.go?raw";
import setterRaw from "./codebase/prysm/beacon-chain/state/stategen/setter.go?raw";
import ancestryRaw from "./codebase/prysm/beacon-chain/db/kv/blocks.go?raw";
import transitionRaw from "./codebase/prysm/beacon-chain/core/transition/transition_no_verify_sig.go?raw";

export const stateCacheCodeRefs: Record<string, CodeRef> = {
  "lookup-ladder": {
    path: "beacon-chain/state/stategen/getter.go — loadStateByRoot()",
    lang: "go",
    code: getterRaw,
    highlight: [4, 18],
    desc: "목표 block root를 hot cache, epoch-boundary cache, DB·replay 순서로 찾는다.",
    annotations: [
      { lines: [8, 10], color: "sky", note: "Hot LRU hit는 Copy를 반환한다." },
      { lines: [11, 17], color: "emerald", note: "Epoch-boundary FIFO도 복사한 state를 반환한다." },
      { lines: [18, 18], color: "amber", note: "두 cache가 miss면 DB나 replay로 넘어간다." },
    ],
  },
  "db-or-replay": {
    path: "beacon-chain/state/stategen/getter.go — loadStateByRootFromDBOrReplay()",
    lang: "go",
    code: getterRaw,
    highlight: [21, 46],
    desc: "직접 저장한 state가 없으면 목표 summary, 가장 가까운 ancestor state, ancestry block을 엮는다.",
    annotations: [
      { lines: [25, 29], color: "sky", note: "Full state가 DB에 있으면 replay하지 않는다." },
      { lines: [31, 38], color: "emerald", note: "Summary는 목표 slot을, latestAncestor는 시작 state를 구한다." },
      { lines: [39, 45], color: "amber", note: "같은 branch의 block을 불러 replay한다." },
    ],
  },
  "summary-and-ancestor": {
    path: "beacon-chain/state/stategen/getter.go — recoverStateSummary() · latestAncestor()",
    lang: "go",
    code: getterRaw,
    highlight: [48, 92],
    desc: "Summary에 실제로 있는 field 두 개와 parent root를 따르는 ancestor 탐색을 나눠 보여 준다.",
    annotations: [
      { lines: [57, 61], color: "sky", note: "Summary는 target block의 Slot·Root만 저장한다." },
      { lines: [74, 86], color: "emerald", note: "Anchor는 parent root를 따라가며 cache와 DB에서 따로 찾는다." },
      { lines: [87, 90], color: "amber", note: "State가 없으면 parent block을 읽고 계속 거슬러 간다." },
    ],
  },
  "hot-copy-boundary": {
    path: "beacon-chain/state/stategen/hot_state_cache.go — get() · getWithoutCopy() · put()",
    lang: "go",
    code: hotCacheRaw,
    highlight: [4, 32],
    desc: "Hot cache는 block root를 key로 쓰며, 조회 중에서는 일반 get만 Copy를 호출한다.",
    annotations: [
      { lines: [4, 4], color: "sky", note: "v7.3.1의 hot LRU는 entry를 최대 32개 담는다." },
      { lines: [7, 15], color: "emerald", note: "일반 조회는 cache의 state를 복사한다." },
      { lines: [18, 25], color: "amber", note: "NoCopy는 같은 object를 읽기 전용으로 내준다." },
      { lines: [28, 31], color: "rose", note: "put은 Copy를 호출하지 않는다." },
    ],
  },
  "epoch-cache": {
    path: "beacon-chain/state/stategen/epoch_boundary_state_cache.go — copied FIFO",
    lang: "go",
    code: epochCacheRaw,
    highlight: [4, 30],
    desc: "Epoch-boundary cache는 최대 8개를 담는 FIFO이며 put과 일반 get 양쪽에서 Copy한다.",
    annotations: [
      { lines: [4, 4], color: "sky", note: "Epoch-boundary entry는 최대 8개다." },
      { lines: [7, 16], color: "emerald", note: "일반 root 조회는 Copy를 반환한다." },
      { lines: [19, 29], color: "amber", note: "Put도 복사한 state를 넣고 FIFO를 잘라 크기를 맞춘다." },
    ],
  },
  "ancestry-order": {
    path: "beacon-chain/db/kv/blocks.go — blocksAncestryQuery()",
    lang: "go",
    code: ancestryRaw,
    highlight: [14, 48],
    desc: "Descendent에서 parent로 거슬러 모은 block 목록을 마지막에 뒤집어 replay 순서로 반환한다.",
    annotations: [
      { lines: [19, 38], color: "sky", note: "Descendent부터 parent chain을 거꾸로 모은다." },
      { lines: [46, 47], color: "emerald", note: "반환 직전에 과거→현재 순서로 뒤집는다." },
    ],
  },
  "replay": {
    path: "beacon-chain/state/stategen/replay.go — replayBlocks() · executeStateTransitionStateGen()",
    lang: "go",
    code: replayRaw,
    highlight: [4, 49],
    desc: "저장 block마다 그 slot까지 빈 slot transition을 먼저 적용하고 block transition을 실행한다.",
    annotations: [
      { lines: [10, 23], color: "sky", note: "Block 배열을 과거→현재 순서로 읽는다." },
      { lines: [31, 36], color: "emerald", note: "Ancestry query는 target root와 slot 범위를 함께 정한다." },
      { lines: [44, 48], color: "amber", note: "ProcessSlots 다음에 ProcessBlockForStateRoot를 호출한다." },
    ],
  },
  "save-boundary": {
    path: "beacon-chain/state/stategen/setter.go — saveStateByRoot()",
    lang: "go",
    code: setterRaw,
    highlight: [4, 25],
    desc: "Epoch cache, DB에 남는 summary, hot cache를 갱신하는 순서를 보여 준다.",
    annotations: [
      { lines: [9, 13], color: "sky", note: "Epoch 시작 state는 먼저 복사본이 FIFO에 들어간다." },
      { lines: [15, 20], color: "emerald", note: "Summary 저장이 성공해야 다음으로 넘어간다." },
      { lines: [22, 24], color: "amber", note: "Hot put은 object를 다시 Copy하지 않는다." },
    ],
  },
  "replay-trust": {
    path: "beacon-chain/core/transition/transition_no_verify_sig.go — ProcessBlockForStateRoot()",
    lang: "go",
    code: transitionRaw,
    highlight: [4, 26],
    desc: "State generation의 block transition은 저장·검증된 block을 전제로 일부 검증을 되풀이하지 않는다.",
    annotations: [
      { lines: [16, 18], color: "sky", note: "Header 처리 함수도 NoVerify 경로다." },
      { lines: [23, 26], color: "amber", note: "Signature 검증과 post-state root 비교가 이 함수에는 없다." },
    ],
  },
};
