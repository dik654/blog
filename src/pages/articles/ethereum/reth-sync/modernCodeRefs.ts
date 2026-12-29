import type { CodeRef } from "@/components/code/types";
import enginePath from "./codebase/reth-v2.8.1/engine-path.rs?raw";
import backfillControl from "./codebase/reth-v2.8.1/backfill-control.rs?raw";
import pipeline from "./codebase/reth-v2.8.1/pipeline.rs?raw";

export const RETH_SYNC_PROJECT_META = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · d763342f",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
} as const;

export const rethSyncCodeRefs: Record<string, CodeRef> = {
  "engine-path": {
    path: "reth-v2.8.1/crates/engine/tree/src/tree/mod.rs",
    lang: "rust",
    highlight: [4, 77],
    desc: "모르는 블록에 SYNCING으로 답하고 빠진 자료를 받을 방법을 고르는 코드다.",
    annotations: [
      { lines: [9, 18], color: "sky", note: "기준 체인과 다른 갈래에서 먼저 찾는다. 없으면 동기화를 시작한다." },
      { lines: [35, 45], color: "amber", note: "모르는 끝 블록에는 SYNCING과 DownloadRequest를 함께 돌려준다." },
      { lines: [55, 64], color: "rose", note: "간격이 크고 목표가 없으면 BackfillAction::Start를 보낸다." },
      { lines: [66, 77], color: "emerald", note: "짧은 구간은 부모 블록을 이어서 받는다." },
    ],
    code: enginePath,
  },
  "backfill-control": {
    path: "reth-v2.8.1/crates/engine/tree/src/backfill.rs + tree/mod.rs",
    lang: "rust",
    highlight: [4, 61],
    desc: "과거 구간을 채우는 경로와 실시간 경로가 동시에 쓰는 일을 막는다.",
    annotations: [
      { lines: [4, 13], color: "sky", note: "Idle과 Pending, PendingRevalidation과 Active를 구분한다." },
      { lines: [25, 40], color: "amber", note: "파이프라인 실행 중에는 최신 목표를 전달하고 체인 선택 요청에 SYNCING으로 답한다." },
      { lines: [44, 52], color: "emerald", note: "Idle일 때 새 블록을 실행한다. 그 밖에는 임시로 둔다." },
      { lines: [56, 61], color: "rose", note: "시작 신호를 보낼 때 대기 상태로 바꿔 중복 기록을 막는다." },
    ],
    code: backfillControl,
  },
  pipeline: {
    path: "reth-v2.8.1/crates/stages/api/src/pipeline/mod.rs",
    lang: "rust",
    highlight: [4, 72],
    desc: "각 단계를 순서대로 실행하고 검증에 실패하면 반대 순서로 되돌린다.",
    annotations: [
      { lines: [11, 18], color: "sky", note: "이전 완료 위치에서 이어서 각 단계를 실행한다." },
      { lines: [20, 32], color: "rose", note: "되돌림 요청이 오면 파이프라인 전체를 안전한 지점으로 돌린다." },
      { lines: [47, 48], color: "amber", note: "실행한 순서와 반대로 진행한다." },
      { lines: [57, 68], color: "emerald", note: "단계별 결과와 완료 위치를 함께 되돌린다." },
    ],
    code: pipeline,
  },
};
