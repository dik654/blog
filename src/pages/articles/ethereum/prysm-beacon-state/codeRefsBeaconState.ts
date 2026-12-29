import type { CodeRef } from "@/components/code/types";
import stateCopyRaw from "./codebase/prysm/beacon-chain/state/state-native/state_copy.go?raw";
import balanceUpdateRaw from "./codebase/prysm/beacon-chain/state/state-native/balance_update.go?raw";
import stateRootRaw from "./codebase/prysm/beacon-chain/state/state-native/state_root.go?raw";
import fieldTrieRaw from "./codebase/prysm/beacon-chain/state/fieldtrie/recompute.go?raw";
import altairUpgradeRaw from "./codebase/prysm/beacon-chain/core/altair/upgrade.go?raw";

export const beaconStateCodeRefs: Record<string, CodeRef> = {
  "state-copy": {
    path: "beacon-chain/state/state-native/state_trie.go — Copy()",
    lang: "go",
    code: stateCopyRaw,
    highlight: [15, 42],
    desc: "Prysm v7.3.1은 큰 field와 FieldTrie를 함께 쓸 수 있는 view로 복사하고 새 state ID를 붙인다.",
    annotations: [
      { lines: [15, 21], color: "sky", note: "큰 목록은 복사하는 시점에 같은 multi-value container를 가리킨다." },
      { lines: [23, 26], color: "amber", note: "새 view는 자기 dirty field·index와 trie map을 따로 가진다." },
      { lines: [29, 33], color: "emerald", note: "함께 쓰는 값을 읽을 쪽으로 새 state ID를 등록한다." },
      { lines: [40, 42], color: "violet", note: "FieldTrie도 CopyTrie로 view를 따로 만든다." },
    ],
  },
  "balance-update": {
    path: "setters_validator.go + multi_value_slice.go — UpdateBalancesAtIndex()",
    lang: "go",
    code: balanceUpdateRaw,
    highlight: [5, 18],
    desc: "한 state view의 balance만 바꾸고 Balances field와 element index를 dirty로 적는다.",
    annotations: [
      { lines: [9, 11], color: "sky", note: "Multi-value slice가 이 state ID의 값을 따로 떼어 둔다." },
      { lines: [16, 17], color: "amber", note: "바뀐 field와 실제 element index를 함께 적는다." },
      { lines: [26, 34], color: "rose", note: "범위를 벗어난 index는 거부하고, 원본 구간과 덧붙인 구간을 구분한다." },
    ],
  },
  "state-root": {
    path: "beacon-chain/state/state-native/state_trie.go — HashTreeRoot()",
    lang: "go",
    code: stateRootRaw,
    highlight: [4, 30],
    desc: "Dirty field root를 다시 계산한 뒤 맨 위 Merkle path만 올려 새 BeaconState root를 얻는다.",
    annotations: [
      { lines: [8, 16], color: "sky", note: "처음 layer가 없으면 만들고, dirty field를 반영한 맨 위 root를 돌려준다." },
      { lines: [19, 29], color: "emerald", note: "Dirty field마다 새 root를 leaf에 넣고 그 field의 조상 path만 갱신한다." },
      { lines: [33, 46], color: "violet", note: "FieldTrie가 element 단위의 dirty index를 받아 field root를 만든 뒤 목록을 비운다." },
    ],
  },
  "field-trie-recompute": {
    path: "beacon-chain/state/fieldtrie/field_trie.go — RecomputeTrie()",
    lang: "go",
    code: fieldTrieRaw,
    highlight: [4, 23],
    desc: "함께 쓰는 FieldTrie는 먼저 갈라낸 뒤, dirty element를 chunk 좌표로 바꿔 갱신한다.",
    annotations: [
      { lines: [8, 10], color: "sky", note: "겹치는 element index를 먼저 없앤다." },
      { lines: [15, 18], color: "amber", note: "공유 trie라면 원본은 두고 overlay를 갈라낸다." },
      { lines: [25, 48], color: "emerald", note: "CompressedArray는 element index를 chunk index로 바꾸고 겹치는 chunk를 합친다." },
    ],
  },
  "altair-upgrade": {
    path: "beacon-chain/core/altair/upgrade.go — UpgradeToAltair()",
    lang: "go",
    code: altairUpgradeRaw,
    highlight: [8, 67],
    desc: "Fork upgrade는 공통 field를 옮기고 새 field를 초기화한 다음 participation과 sync committee를 계산한다.",
    annotations: [
      { lines: [12, 16], color: "sky", note: "이전·현재 fork version과 activation epoch를 새 state에 적는다." },
      { lines: [17, 34], color: "emerald", note: "공통 field는 남기고 Altair의 새 field를 validator 수에 맞춰 초기화한다." },
      { lines: [49, 56], color: "amber", note: "과거 attestation을 participation bit로 번역한다." },
      { lines: [57, 65], color: "violet", note: "현재·다음 sync committee는 helper가 계산한 결과로 채운다." },
    ],
  },
};
