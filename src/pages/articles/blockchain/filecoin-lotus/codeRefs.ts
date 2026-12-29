import type { CodeRef } from "@/components/code/types";

import filecoinGo from "./codebase/lotus/chain/consensus/filcns/filecoin.go?raw";
import weightGo from "./codebase/lotus/chain/consensus/filcns/weight.go?raw";
import mineGo from "./codebase/lotus/chain/consensus/filcns/mine.go?raw";
import storeGo from "./codebase/lotus/chain/store/store.go?raw";
import stmgrGo from "./codebase/lotus/chain/stmgr/stmgr.go?raw";
import harmonyTaskGo from "./codebase/curio/harmony/harmonytask/harmonytask.go?raw";
import taskTypeHandlerGo from "./codebase/curio/harmony/harmonytask/task_type_handler.go?raw";

export const codeRefs: Record<string, CodeRef> = {
  "curio-task-interface": {
    path: "curio/harmony/harmonytask/harmonytask.go",
    code: harmonyTaskGo,
    lang: "go",
    highlight: [118, 165],
    desc: "Curio v1.29.0의 TaskInterface는 작업을 어떻게 실행하고 받아들일지, 비용을 어떻게 계산하고 작업을 어떻게 등록할지 정한다. 실제 배정과 재시도 상태는 HarmonyTask와 HarmonyDB가 관리한다.",
    annotations: [
      {
        lines: [118, 128],
        color: "sky",
        note: "Do를 실행할 때 파일을 바꾸거나 메시지를 보내기 전에 stillOwned로 실행 권한을 다시 확인한다.",
      },
      {
        lines: [130, 138],
        color: "emerald",
        note: "CanAccept와 TypeDetails로 이 장비가 작업을 맡을 수 있는지 판단한다.",
      },
      {
        lines: [140, 165],
        color: "amber",
        note: "Adder는 작업을 직접 실행하지 않고 DB에 등록한다.",
      },
    ],
  },

  "curio-task-claim": {
    path: "curio/harmony/harmonytask/task_type_handler.go",
    code: taskTypeHandlerGo,
    lang: "go",
    highlight: [82, 102],
    desc: "Curio v1.29.0에서 자원과 CanAccept 조건을 통과한 노드 중 한 곳만 SQL로 작업을 맡는다. 성공·실패·선점 결과를 DB에 기록한다.",
    annotations: [
      {
        lines: [82, 101],
        color: "sky",
        note: "동시 실행 한도와 자원, 작업별 수용 조건을 확인한다. DB에서 작업을 맡고 저장 경로를 정한 뒤 실행한다.",
      },
      {
        lines: [166, 182],
        color: "emerald",
        note: "FOR UPDATE SKIP LOCKED로 행을 잠그고 owner_id를 갱신해 노드 한 곳만 작업을 맡는다.",
      },
      {
        lines: [396, 406],
        color: "amber",
        note: "성공한 작업은 표에서 지우고 이력에 남긴다. 실패하면 담당자를 해제하고 재시도하거나 영구 실패로 처리한다.",
      },
      {
        lines: [448, 490],
        color: "violet",
        note: "작업 상태가 DB에서 바뀌고 이력에 남는 과정을 본다.",
      },
    ],
  },

  "lotus-filecoin-ec": {
    path: "lotus/chain/consensus/filcns/filecoin.go",
    code: filecoinGo,
    lang: "go",
    highlight: [44, 57],
    desc: "Lotus v1.38.3의 FilecoinEC는 ChainStore, StateManager, Beacon, Verifier를 함께 써서 블록을 검증하고 리더를 뽑는다.",
    annotations: [
      {
        lines: [44, 57],
        color: "sky",
        note: "FilecoinEC 구조체에 store, beacon, sm, verifier가 있다.",
      },
      {
        lines: [98, 112],
        color: "emerald",
        note: "NewFilecoinExpectedConsensus가 합의 엔진을 초기화한다.",
      },
      {
        lines: [114, 155],
        color: "amber",
        note: "ValidateBlock은 블록 높이와 타임스탬프를 읽고 미래 시점의 블록인지 검사한다.",
      },
      {
        lines: [180, 232],
        color: "violet",
        note: "winnerCheck는 VRF를 검증하고 파워에 따른 WinCount를 확인한다.",
      },
    ],
  },

  "lotus-weight": {
    path: "lotus/chain/consensus/filcns/weight.go",
    code: weightGo,
    lang: "go",
    highlight: [22, 83],
    desc: "Weight 함수는 부모 가중치에 log2(총 파워)와 WinCount에 비례한 보너스를 더해 Filecoin 체인의 가중치를 구한다. 이 값이 가장 큰 체인을 선택한다.",
    annotations: [
      {
        lines: [22, 26],
        color: "sky",
        note: "Weight 함수의 선언과 체인 가중치 공식을 확인한다.",
      },
      {
        lines: [32, 56],
        color: "emerald",
        note: "totalPower를 읽기 위해 PowerActor에서 QualityAdjPower를 조회한다.",
      },
      {
        lines: [58, 66],
        color: "amber",
        note: "log2P는 파워의 비트 길이로 로그값을 근사한다.",
      },
      {
        lines: [70, 82],
        color: "violet",
        note: "eWeight는 WinCount × log2P × wRatio로 계산한 보너스다.",
      },
    ],
  },

  "lotus-mine": {
    path: "lotus/chain/consensus/filcns/mine.go",
    code: mineGo,
    lang: "go",
    highlight: [14, 46],
    desc: "CreateBlock은 부모 TipSet에서 Lookback 상태를 구하고 워커 주소로 서명한다. 이어 BLS/Secpk 메시지를 담은 FullBlock을 반환한다.",
    annotations: [
      {
        lines: [14, 18],
        color: "sky",
        note: "CreateBlock 함수의 선언에서 Wallet과 BlockTemplate을 확인한다.",
      },
      {
        lines: [20, 28],
        color: "emerald",
        note: "Lookback TipSet과 워커 주소를 조회한다.",
      },
      {
        lines: [30, 33],
        color: "amber",
        note: "CreateBlockHeader는 메시지를 처리하고 헤더를 만든다.",
      },
      {
        lines: [39, 46],
        color: "violet",
        note: "Header, BLS와 Secpk를 합쳐 FullBlock을 만든다.",
      },
    ],
  },

  "lotus-chainstore": {
    path: "lotus/chain/store/store.go",
    code: storeGo,
    lang: "go",
    highlight: [100, 134],
    desc: "ChainStore를 통해 체인 데이터를 읽는다. ChainStore는 체인과 상태를 담는 Blockstore, TipSet과 MsgMeta를 위한 ARC 캐시, 체인 재구성 알림 채널을 관리한다.",
    annotations: [
      {
        lines: [91, 99],
        color: "sky",
        note: "ChainStore 주석은 ARC 캐시 두 개를 설명한다.",
      },
      {
        lines: [100, 134],
        color: "emerald",
        note: "ChainStore 구조체에서 Blockstore, heaviest와 cindex를 확인한다.",
      },
      {
        lines: [136, 158],
        color: "amber",
        note: "NewChainStore는 ARC 캐시와 체인 재구성 처리기를 초기화한다.",
      },
    ],
  },

  "lotus-statemgr": {
    path: "lotus/chain/stmgr/stmgr.go",
    code: stmgrGo,
    lang: "go",
    highlight: [125, 167],
    desc: "StateManager는 상태 조회와 이전을 관리한다. 네트워크 버전별 이전 절차를 담은 맵과 실행 기록 캐시, Executor 인터페이스를 사용해 TipSet을 실행한다.",
    annotations: [
      {
        lines: [120, 123],
        color: "sky",
        note: "Executor 인터페이스에서 ExecuteTipSet 메서드를 확인한다.",
      },
      {
        lines: [125, 140],
        color: "emerald",
        note: "StateManager 구조체에 ChainStore, networkVersions와 migrations가 있다.",
      },
      {
        lines: [142, 167],
        color: "amber",
        note: "캐시 필드에는 stCache, execTraceCache, beacon 등이 있다.",
      },
    ],
  },
};
