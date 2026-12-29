import type { CodeRef, ProjectMeta } from "@/components/code/types";
import engineHandoff from "./codebase/reth-v2.8.1/engine-handoff.rs?raw";
import payloadId from "./codebase/reth-v2.8.1/payload-id.rs?raw";
import jobLifecycle from "./codebase/reth-v2.8.1/job-lifecycle.rs?raw";
import gasSelection from "./codebase/reth-v2.8.1/gas-selection.rs?raw";
import executionSelection from "./codebase/reth-v2.8.1/execution-selection.rs?raw";
import jobPoll from "./codebase/reth-v2.8.1/job-poll.rs?raw";
import resolve from "./codebase/reth-v2.8.1/resolve.rs?raw";

export const RETH_PAYLOAD_BUILDER_PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
};

export const rethPayloadBuilderCodeRefs: Record<string, CodeRef> = {
  "engine-handoff": {
    path: "reth v2.8.1 · crates/engine/tree/src/tree/mod.rs:3580-3634",
    code: engineHandoff,
    lang: "rust",
    highlight: [1, 33],
    desc: "기준 체인을 갱신했더라도 새 후보를 만들 수 없는 경우가 있다. 현재 끝 블록을 기준으로 속성을 확인한 뒤에야 조립에 쓸 자원을 준비한다. PayloadBuilderHandle이 부모와 속성, 자원 사용 기간을 함께 받는다.",
    annotations: [
      { lines: [7, 12], color: "amber", note: "현재 끝 블록에 맞지 않는 속성을 거절한다." },
      { lines: [14, 24], color: "sky", note: "엔진이 자원과 사용 기간을 준비한다." },
      { lines: [26, 33], color: "emerald", note: "서비스에 작업을 요청하고 응답에 번호를 연결한다." },
    ],
  },
  "payload-id": {
    path: "reth v2.8.1 · crates/payload/primitives/src/traits.rs:194-223",
    code: payloadId,
    lang: "rust",
    highlight: [1, 31],
    desc: "부모 해시와 포크별 속성으로 SHA-256을 계산한다. 결과의 앞 8바이트가 후보를 찾을 때 쓰는 PayloadId다.",
    annotations: [
      { lines: [6, 11], color: "sky", note: "부모 해시와 시각, 난수, 수수료 수취인은 늘 쓴다." },
      { lines: [12, 25], color: "violet", note: "인출 목록과 비콘 루트, 슬롯과 목표 가스는 포크에 따라 반영한다." },
      { lines: [27, 31], color: "emerald", note: "SHA-256 결과에서 앞 8바이트를 취한다." },
    ],
  },
  "job-lifecycle": {
    path: "reth v2.8.1 · crates/payload/basic/src/lib.rs:163-213",
    code: jobLifecycle,
    lang: "rust",
    highlight: [1, 49],
    desc: "번호에 대응하는 작업이 부모 헤더와 속성, 마감 시각과 캐시, 빌린 자원을 관리한다. 작업을 만들면 첫 조립을 시작한다.",
    annotations: [
      { lines: [6, 20], color: "sky", note: "부모 헤더를 찾지 못하면 작업을 만들 수 없다." },
      { lines: [26, 29], color: "amber", note: "블록 시각을 기준으로 마감을 정한다." },
      { lines: [31, 45], color: "violet", note: "최선의 후보를 보관하고 자원을 관리한다." },
      { lines: [47, 49], color: "emerald", note: "첫 조립을 곧바로 시작한다." },
    ],
  },
  "gas-selection": {
    path: "reth v2.8.1 · crates/ethereum/payload/src/lib.rs:263-300 · exact excerpt",
    code: gasSelection,
    lang: "rust",
    highlight: [1, 35],
    desc: "조립할 거래를 골라 남은 가스와 비교한다. Amsterdam 규칙에서는 일반 가스와 상태 가스를 나누고 이전 규칙에서는 누적 실행 가스를 쓴다.",
    annotations: [
      { lines: [2, 18], color: "sky", note: "현재 적용하는 규칙으로 남은 가스를 계산한다." },
      { lines: [20, 31], color: "amber", note: "한도를 넘는 거래와 그 뒤에만 실행할 수 있는 거래를 이번 탐색에서 뺀다." },
      { lines: [33, 35], color: "rose", note: "취소 신호가 오면 부분 결과를 돌려주지 않고 시도를 끝낸다." },
    ],
  },
  "execution-selection": {
    path: "reth v2.8.1 · crates/ethereum/payload/src/lib.rs:374-420,435-455 · exact excerpts",
    code: executionSelection,
    lang: "rust",
    highlight: [1, 52],
    desc: "EVM에서 거래를 실행한다. 오류 종류에 따라 어떤 거래까지 건너뛸지 정한다. 실제 사용량과 유효 팁으로 수수료를 더한 뒤 기존 후보와 비교한다.",
    annotations: [
      { lines: [5, 10], color: "emerald", note: "임시 상태와 영수증은 EVM 실행 결과에서 얻는다." },
      { lines: [11, 38], color: "amber", note: "거래 순번이 너무 낮은 경우와 뒤따르는 거래도 무효인 경우를 구분한다." },
      { lines: [41, 47], color: "sky", note: "실제로 쓴 가스와 유효 팁으로 후보의 가치를 계산한다." },
      { lines: [49, 52], color: "violet", note: "기존 후보보다 나을 때만 바꾼다." },
    ],
  },
  "job-poll": {
    path: "reth v2.8.1 · crates/payload/basic/src/lib.rs:476-530 · exact excerpt",
    code: jobPoll,
    lang: "rust",
    highlight: [1, 45],
    desc: "조립 결과가 Better인지 Freeze인지 Aborted인지에 따라 후보를 관리한다. 후보를 고정하지 않았다면 다음 주기에 다시 조립한다. 시도 중 오류가 나도 다음 신호를 기다린다.",
    annotations: [
      { lines: [1, 4], color: "rose", note: "마감이 오면 작업을 끝낸다." },
      { lines: [8, 27], color: "emerald", note: "결과에 따라 최선의 후보를 바꾼다." },
      { lines: [28, 34], color: "amber", note: "한 번의 실패를 기록하고 작업은 유지한다." },
      { lines: [41, 45], color: "sky", note: "주기마다 대기열을 다시 읽어 후보를 만든다." },
    ],
  },
  resolve: {
    path: "reth v2.8.1 · crates/payload/builder/src/service.rs:316-370 · exact excerpt",
    code: resolve,
    lang: "rust",
    highlight: [1, 50],
    desc: "번호로 잠시 보관한 결과나 진행 중인 작업을 찾는다. 없으면 None을 돌려주고 Engine API가 UnknownPayload로 응답한다. 처리한 결과와 시각은 잠시 보관한다.",
    annotations: [
      { lines: [8, 14], color: "sky", note: "같은 번호로 조회한 결과가 남아 있으면 돌려준다." },
      { lines: [16, 20], color: "rose", note: "번호가 없으면 None을 거쳐 UnknownPayload로 응답한다." },
      { lines: [21, 29], color: "amber", note: "요청을 처리할 때 작업을 목록에서 뺄지 정한다." },
      { lines: [36, 48], color: "emerald", note: "조회 결과와 시각, 수익을 기록한다." },
    ],
  },
};
