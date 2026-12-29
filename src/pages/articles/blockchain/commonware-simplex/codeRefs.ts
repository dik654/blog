import type { CodeRef } from "@/components/code/types";
import batcherQuorumRaw from "./codebase/commonware/batcher_quorum.rs?raw";
import certificateAssemblyRaw from "./codebase/commonware/certificate_assembly.rs?raw";
import certificationRequestRaw from "./codebase/commonware/certification_request.rs?raw";
import certificationErrorRaw from "./codebase/commonware/certification_error.rs?raw";
import finalizeGateRaw from "./codebase/commonware/finalize_gate.rs?raw";
import durableBroadcastRaw from "./codebase/commonware/durable_broadcast.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "batcher-quorum": {
    path: "consensus/src/simplex/actors/batcher/round.rs · Round::new excerpt",
    lang: "rust",
    code: batcherQuorumRaw,
    highlight: [1, 21],
    desc: "참여자 집합에서 N3f1 정족수를 계산해 표를 검사하는 검증기에 넘긴다.",
    annotations: [
      { lines: [7, 9], color: "sky", note: "n=4, f=1인 예에서 정족수는 3이다." },
      { lines: [11, 15], color: "emerald", note: "Verifier와 VoteTracker는 증서 후보를 관리하며 서명자가 겹치는지 확인한다." },
    ],
  },
  "certificate-assembly": {
    path: "consensus/src/simplex/actors/batcher/verifier.rs · try_construct_certificate excerpt",
    lang: "rust",
    code: certificateAssemblyRaw,
    highlight: [1, 61],
    desc: "검증을 마친 표가 정족수만큼 모이면 종류에 맞춰 지지·건너뛰기·확정 증서를 만든다.",
    annotations: [
      { lines: [5, 21], color: "sky", note: "지지표가 정족수에 이르면 지지 증서가 된다." },
      { lines: [24, 40], color: "amber", note: "건너뛰기 표가 정족수에 이르면 해당 뷰를 건너뛸 증서가 된다." },
      { lines: [43, 59], color: "violet", note: "확정 증서를 만들려면 확정표가 정족수만큼 모여야 한다." },
    ],
  },
  "certification-request": {
    path: "consensus/src/simplex/actors/voter/actor.rs · certification dispatch excerpt",
    lang: "rust",
    code: certificationRequestRaw,
    highlight: [1, 21],
    desc: "지지 증서가 있는 제안을 검증자마다 자기 상태 기계로 보내 판정을 요청한다.",
    annotations: [
      { lines: [1, 5], color: "amber", note: "지지 증서가 없으면 Resolver가 먼저 가져온다." },
      { lines: [6, 21], color: "emerald", note: "검증자는 저마다 자기 애플리케이션에서 같은 라운드와 제안 내용을 판정한다." },
    ],
  },
  "certification-error": {
    path: "consensus/src/simplex/actors/voter/actor.rs · process_certified excerpt",
    lang: "rust",
    code: certificationErrorRaw,
    highlight: [1, 16],
    desc: "애플리케이션이 반환한 false와 판정 채널에서 발생한 오류를 구분한다.",
    annotations: [
      { lines: [1, 7], color: "rose", note: "채널 오류는 false로 기록하지 않는다. 판정 결과가 없으면 재시작한 뒤 다시 요청한다." },
      { lines: [8, 16], color: "amber", note: "애플리케이션이 실제로 false를 보냈을 때만 판정 결과를 거절로 기록한다." },
    ],
  },
  "finalize-gate": {
    path: "consensus/src/simplex/actors/voter/round.rs · construct_finalize excerpt",
    lang: "rust",
    code: finalizeGateRaw,
    highlight: [1, 31],
    desc: "검증자 한 명이 확정표를 만들기 전에 세 가지 조건을 점검한다.",
    annotations: [
      { lines: [2, 7], color: "rose", note: "이미 확정표나 건너뛰기 표를 보냈으면 확정표를 만들지 않는다." },
      { lines: [13, 27], color: "sky", note: "서로 충돌하는 제안이 없고 지지 증서와 애플리케이션의 승인이 모두 있어야 한다." },
      { lines: [29, 31], color: "violet", note: "조건을 모두 충족한 뒤에야 확정표를 전파할 수 있다." },
    ],
  },
  "durable-broadcast": {
    path: "consensus/src/simplex/actors/voter/actor.rs · journal sync before notify excerpt",
    lang: "rust",
    code: durableBroadcastRaw,
    highlight: [1, 16],
    desc: "한 차례 처리하면서 얻은 표와 판정을 저널에 반영한 뒤 외부에 알린다.",
    annotations: [
      { lines: [1, 7], color: "emerald", note: "전파할 내용이 없어도 이번 처리를 마칠 때까지 판정 결과를 저널에 남긴다." },
      { lines: [9, 16], color: "violet", note: "저널을 동기화한 뒤 표와 증서, 애플리케이션에 보낼 보고를 전파한다." },
    ],
  },
};
