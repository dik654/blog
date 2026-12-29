import type { CodeRef } from "@/components/code/types";
import checkpointSol from "./codebase/ipc/CheckpointingFacet.sol?raw";
import topDownFinalitySol from "./codebase/ipc/TopDownFinalityFacet.sol?raw";
import libGatewaySol from "./codebase/ipc/LibGateway.sol?raw";
import finalityWithNullRs from "./codebase/ipc/FinalityWithNull.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "ipc-subnet": {
    path: "contracts/contracts/gateway/router/CheckpointingFacet.sol · bcd7c0d excerpt",
    code: checkpointSol,
    lang: "solidity",
    highlight: [17, 77],
    desc: "실제 IPC CheckpointingFacet에서 체크포인트를 기록하는 부분과 메시지를 실행하는 부분의 경계를 발췌했다. 정족수 검증은 system actor로 호출하는 경로가 맡는다.",
    annotations: [
      {
        lines: [5, 9],
        color: "sky",
        note: "체크포인트는 상태 약속, bottom-up 메시지, 활동 기록을 한데 묶는다.",
      },
      {
        lines: [17, 24],
        color: "emerald",
        note: "systemActorOnly가 있어 이미 검증된 체크포인트만 상태를 바꾸는 경계를 넘는다.",
      },
      {
        lines: [26, 40],
        color: "amber",
        note: "상태 약속, 메시지 묶음, 활동 기록을 이벤트로 남기고 최신 높이를 갱신한다.",
      },
      {
        lines: [42, 77],
        color: "violet",
        note: "메시지의 실제 효과는 별도의 execBottomUpMsgBatch가 잔액을 확인한 뒤 적용한다.",
      },
    ],
  },
  "ipc-finality": {
    path: "contracts/contracts/gateway/router/TopDownFinalityFacet.sol · bcd7c0d excerpt",
    code: topDownFinalitySol,
    lang: "solidity",
    highlight: [5, 68],
    desc: "같은 facet 안에서도 부모 최종성을 저장하는 호출과 검증자 변경 추적기를 적용하는 일이 서로 다른 함수임을 보여 주는 발췌다.",
    annotations: [
      {
        lines: [5, 15],
        color: "sky",
        note: "facet은 저장을 LibGateway에 맡기고 직전 최종성을 호출자에게 돌려준다.",
      },
      {
        lines: [17, 22],
        color: "amber",
        note: "부모의 검증자 변경은 먼저 추적기(tracker)에 쌓인다.",
      },
      {
        lines: [24, 68],
        color: "emerald",
        note: "확인된 구성만 자식 체인의 구성원에 적용하는 단계로 넘어간다.",
      },
    ],
  },
  "ipc-finality-provider": {
    path: "fendermint/vm/topdown/src/finality/null.rs · bcd7c0d excerpt",
    code: finalityWithNullRs,
    lang: "rust",
    highlight: [5, 50],
    desc: "자식 체인의 검증자가 부모 최종성 제안의 높이 범위와 블록 해시를 로컬 cache에 대조하는 실제 Fendermint 검사 발췌다.",
    annotations: [
      {
        lines: [9, 20],
        color: "amber",
        note: "비교 기준인 마지막 commit 최종성이 없거나 이미 처리한 높이면 거절한다.",
      },
      {
        lines: [22, 28],
        color: "sky",
        note: "믿는 부모 cache가 실제로 본 높이까지만 제안 후보가 된다.",
      },
      {
        lines: [31, 40],
        color: "emerald",
        note: "같은 높이에서 관찰한 해시와 제안의 해시를 직접 비교한다.",
      },
      {
        lines: [42, 50],
        color: "violet",
        note: "높이 조건을 먼저 통과해야 해시 조건을 검사한다.",
      },
    ],
  },
  "ipc-finality-storage": {
    path: "contracts/contracts/lib/LibGateway.sol · bcd7c0d excerpt",
    code: libGatewaySol,
    lang: "solidity",
    highlight: [5, 22],
    desc: "저장 함수가 직접 검사하는 것은 높이가 늘기만 하는지까지이고, 해시가 앞 블록에서 이어지는지는 바깥 계층이 책임진다는 것을 보여 준다.",
    annotations: [
      {
        lines: [5, 16],
        color: "amber",
        note: "같은 높이와 과거 높이는 거절하지만, 블록이 이어지는지 따지는 조건은 이 함수에 없다.",
      },
      {
        lines: [18, 22],
        color: "sky",
        note: "직전 최종성을 돌려주고 새 높이와 해시를 저장한다.",
      },
    ],
  },
};
