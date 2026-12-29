import type { CodeRef, ProjectMeta } from "@/components/code/types";
import validationRs from "./codebase/reth-v2.8.1/validate/eth.rs?raw";
import stateRs from "./codebase/reth-v2.8.1/pool/state.rs?raw";
import orderingRs from "./codebase/reth-v2.8.1/ordering.rs?raw";
import bestRs from "./codebase/reth-v2.8.1/pool/best.rs?raw";
import addRs from "./codebase/reth-v2.8.1/pool/add.rs?raw";
import maintainRs from "./codebase/reth-v2.8.1/maintain.rs?raw";

export const RETH_TXPOOL_PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
};

export const rethTxpoolCodeRefs: Record<string, CodeRef> = {
  "validation-pipeline": {
    path: "reth-v2.8.1/crates/transaction-pool/src/validate/eth.rs",
    code: validationRs,
    lang: "rust",
    highlight: [4, 39],
    desc: "Reth v2.8.1의 eth.rs L401–435와 L661–730에서 거래 자체 검사와 상태 조회, 계정 검사와 반환을 잇는 부분이다. 중간의 개별 검사와 긴 주석은 생략했다.",
    annotations: [
      { lines: [15, 39], color: "sky", note: "거래 자체를 검사한 뒤 최신 상태를 열어 계정을 확인한다." },
      { lines: [51, 77], color: "amber", note: "조회 오류와 거래 순번, 잔액, 블롭 규칙 위반을 구분한다." },
      { lines: [89, 109], color: "emerald", note: "Valid에는 확인한 잔액과 순번, 거래를 전파할지도 남긴다." },
    ],
  },
  "validation-outcome": {
    path: "reth-v2.8.1/crates/transaction-pool/src/pool/add.rs",
    code: addRs,
    lang: "rust",
    highlight: [4, 58],
    desc: "Reth v2.8.1의 pool/mod.rs L571–637에서 Valid만 내부 대기열 삽입 절차로 넘긴다. Invalid와 Error는 서로 다른 이벤트와 오류를 남긴다. 블롭 디버깅 검사와 일부 주석은 줄였다.",
    annotations: [
      { lines: [12, 47], color: "emerald", note: "검사를 통과하면 발신자와 순번을 묶은 식별자, 거래가 들어온 경로를 기록한다." },
      { lines: [48, 58], color: "rose", note: "규칙 위반과 조회 오류는 모두 삽입하지 않는다." },
    ],
  },
  "subpool-state": {
    path: "reth-v2.8.1/crates/transaction-pool/src/pool/state.rs",
    code: stateRs,
    lang: "rust",
    highlight: [4, 41],
    desc: "Reth v2.8.1의 state.rs L3–48과 L143–205에서 상태 비트를 대기 위치로 바꾸는 코드다. 설명과 대기 사유를 읽는 보조 함수는 줄였다.",
    annotations: [
      { lines: [15, 32], color: "sky", note: "순번과 잔액, 가스, 기본 수수료와 블롭 수수료 조건을 비트로 남긴다." },
      { lines: [72, 94], color: "emerald", note: "실행할 수 있는 거래와 대기하는 거래를 네 곳으로 나눈다." },
    ],
  },
  "ordering-policy": {
    path: "reth-v2.8.1/crates/transaction-pool/src/ordering.rs",
    code: orderingRs,
    lang: "rust",
    highlight: [6, 39],
    desc: "Reth v2.8.1의 ordering.rs L39–85에서 거래 하나의 우선순위를 계산한다. 같은 사람이 보낸 거래의 순번은 별도 코드에서 지킨다.",
    annotations: [
      { lines: [6, 17], color: "sky", note: "두 거래를 비교할 기준은 바꿀 수 있다." },
      { lines: [25, 39], color: "emerald", note: "기본 설정에서는 현재 기본 수수료를 뺀 뒤 실제로 낼 수 있는 팁을 본다." },
    ],
  },
  "sender-head-order": {
    path: "reth-v2.8.1/crates/transaction-pool/src/pool/best.rs",
    code: bestRs,
    lang: "rust",
    highlight: [4, 58],
    desc: "Reth v2.8.1의 best.rs L87–120과 L206–248에서 보낸 사람별 첫 거래를 고른다. 구조체 설명을 줄이고 앞선 거래가 나가면 다음 순번 N+1을 더하는 코드를 남겼다.",
    annotations: [
      { lines: [9, 20], color: "sky", note: "Pending 전체와 지금 비교할 첫 거래의 집합을 따로 관리한다." },
      { lines: [28, 45], color: "emerald", note: "우선순위가 가장 높은 거래를 꺼낸 뒤 같은 발신자의 다음 순번을 후보로 올린다." },
      { lines: [46, 58], color: "amber", note: "현재 거래가 유효하지 않으면 그 뒤에 딸린 거래도 보내지 않는다." },
    ],
  },
  "reorg-reinjection": {
    path: "reth-v2.8.1/crates/transaction-pool/src/maintain.rs",
    code: maintainRs,
    lang: "rust",
    highlight: [4, 41],
    desc: "Reth v2.8.1의 maintain.rs L382–435에서 새 갈래에 포함된 거래를 먼저 반영한다. 이전 갈래에만 있던 거래는 add_external_transactions로 다시 검사한다.",
    annotations: [
      { lines: [4, 25], color: "amber", note: "이전 갈래에만 있던 거래와 블롭 첨부 자료를 복원할 준비를 한다." },
      { lines: [27, 37], color: "sky", note: "새 기준 체인의 상태와 포함된 거래를 먼저 반영한다." },
      { lines: [39, 41], color: "emerald", note: "이전 갈래에서 빠진 거래도 외부에서 받은 거래처럼 다시 검사한다." },
    ],
  },
};
