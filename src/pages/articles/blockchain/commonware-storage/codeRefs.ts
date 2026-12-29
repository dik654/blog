import type { CodeRef } from "@/components/code/types";

import lifecycle from "./codebase/commonware/qmdb_lifecycle.rs?raw";
import durability from "./codebase/commonware/qmdb_durability.rs?raw";
import stale from "./codebase/commonware/qmdb_stale.rs?raw";
import mmr from "./codebase/commonware/mmr_mod.rs?raw";
import proof from "./codebase/commonware/current_proof.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "qmdb-lifecycle": {
    path: "storage/src/qmdb/any/mod.rs",
    code: lifecycle,
    lang: "rust",
    highlight: [4, 22],
    desc: "QMDB의 변경 묶음이 new_batch, write, merkleize, validate, apply, commit을 거치는 과정이다. v2026.9.0 공식 모듈 예시에 한국어 설명 주석을 달았다.",
    annotations: [
      { lines: [4, 10], color: "sky", note: "변경 내용은 우선 임시 묶음에만 쌓인다." },
      { lines: [12, 15], color: "emerald", note: "merkleize가 루트 후보를 계산한다." },
      { lines: [15, 16], color: "amber", note: "validate_batch가 현재 이력을 잇는 묶음인지 먼저 확인한다." },
      { lines: [18, 22], color: "violet", note: "묶음을 적용한 뒤에도 영구 저장을 위해 commit이 남아 있다." },
    ],
  },
  "qmdb-durability": {
    path: "storage/src/qmdb/current/db.rs",
    code: durability,
    lang: "rust",
    highlight: [3, 42],
    desc: "Current QMDB v2026.9.0의 commit, sync, validate_batch, apply_batch가 적용과 영구 저장을 어떻게 처리하는지 보여 주는 핵심 코드다.",
    annotations: [
      { lines: [3, 7], color: "sky", note: "commit은 적용한 저널 상태를 영구 저장한다." },
      { lines: [9, 19], color: "emerald", note: "sync는 메타데이터까지 기록해 다음 시작 때 별도 복구가 필요 없게 한다." },
      { lines: [21, 28], color: "amber", note: "validate_batch는 핸들을 넘기기 전에 이력이 어긋난 묶음을 가려낸다." },
      { lines: [30, 42], color: "violet", note: "apply_batch는 조회 값과 기준 루트를 바꾼다. 영구 저장은 따로 해야 한다." },
    ],
  },
  "qmdb-stale": {
    path: "storage/src/qmdb/any/mod.rs · storage/src/qmdb/batch_chain.rs",
    code: stale,
    lang: "rust",
    highlight: [3, 22],
    desc: "같은 부모에서 갈라진 두 묶음 중 하나를 적용하면 다른 하나에 StaleBatch 오류가 난다. v2026.9.0 문서와 구현에서 해당 부분을 발췌했다.",
    annotations: [
      { lines: [3, 13], color: "sky", note: "fork_a와 fork_b의 부모는 같다." },
      { lines: [15, 19], color: "emerald", note: "fork_a를 적용하면 데이터베이스는 이 갈래의 이력을 따른다." },
      { lines: [20, 22], color: "rose", note: "fork_b는 그 이력을 잇지 못해 StaleBatch 오류가 난다." },
    ],
  },
  "mmr-family": {
    path: "storage/src/merkle/mmr/mod.rs",
    code: mmr,
    lang: "rust",
    highlight: [14, 41],
    desc: "MMR에서 잎이 11개인 구조와 번호를 바꾸는 location_to_position을 v2026.9.0 소스에서 발췌했다.",
    annotations: [
      { lines: [14, 18], color: "sky", note: "Position은 자식부터 부모 순서로 붙인 노드 번호다. Location은 잎을 붙인 순서다." },
      { lines: [23, 26], color: "emerald", note: "Family는 노드와 잎의 최대 개수를 제한한다." },
      { lines: [28, 36], color: "amber", note: "2N-popcount(N)으로 잎 번호 N을 노드 번호로 바꾼다." },
    ],
  },
  "current-proof": {
    path: "storage/src/qmdb/current/proof/mod.rs",
    code: proof,
    lang: "rust",
    highlight: [3, 32],
    desc: "OperationProof는 활성 비트와 범위 증명을 함께 확인한다. v2026.9.0 소스에 한국어 설명 주석을 달았다.",
    annotations: [
      { lines: [3, 13], color: "sky", note: "증명은 위치 loc와 비트맵 조각, 범위 증명을 함께 담는다." },
      { lines: [17, 27], color: "rose", note: "활성 비트가 0이면 현재 값 검증에 즉시 실패한다." },
      { lines: [28, 31], color: "emerald", note: "비트가 1이면 연산과 비트맵 조각으로 루트를 다시 계산해 기대한 루트와 비교한다." },
    ],
  },
};
