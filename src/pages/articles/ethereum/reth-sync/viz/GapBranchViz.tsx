import type { ReactNode } from "react";
import SyncSceneShell from "./SyncSceneShell";

/**
 * 본문 대응: #short-gap · #backfill-sync · #live-sync — 부모가 빈 target을 받은 뒤의 갈림길.
 * 거리(missing parent ↔ canonical tip)를 활성 설정의 threshold와 비교한다.
 * 짧으면 block_range 또는 한 block씩, 크고 target이 저장소에 없으면 backfill.
 * Backfill이 끝나면 간격을 다시 재고 같은 갈림길로 돌아온다. threshold 값은 글이 정하지 않으므로 숫자로 그리지 않는다.
 */
type NodeId = "start" | "judge" | "range" | "single" | "tree" | "bf-start" | "pending" | "active" | "finished";

const SCENES = [
  {
    label: "갈림길",
    summary: "거리와 설정값 비교",
    active: ["start", "judge"],
    note: "1,008을 받았는데 1,001–1,007이 없다고 하자. 기준 체인의 끝에서 빠진 부모까지 거리를 본다. 백필 목표의 높이를 알면 그 높이도 고려한다. 설정값이 없어 이 숫자만으로 경로를 정할 수 없다.",
  },
  {
    label: "짧은 연속 구간",
    summary: "DownloadRequest::block_range",
    active: ["judge", "range"],
    note: "거리가 설정값보다 작고 높이로 연속 범위를 정할 수 있으면 그 범위의 부모 블록을 요청한다.",
  },
  {
    label: "Side branch",
    summary: "한 블록씩 요청",
    active: ["judge", "single"],
    note: "거리가 짧아도 다른 갈래처럼 높이만으로 구간을 정할 수 없다면 한 블록씩 요청한다.",
  },
  {
    label: "받은 뒤 검증",
    summary: "자료를 받은 뒤 검증이 남는다",
    active: ["range", "single", "tree"],
    note: "받은 블록을 엔진 트리가 실행하고 검증한다. 부모부터 유효하게 이어진 갈래만 합의 측의 선택에 따라 기준 체인에 반영할 수 있다.",
  },
  {
    label: "큰 구간",
    summary: "BackfillAction::Start",
    active: ["judge", "bf-start"],
    note: "엔진 트리가 BackfillAction::Start(PipelineTarget::Sync)를 보낸다. 체인 처리를 조정하는 코드가 PipelineSync에 이를 전달하고 시작과 종료를 다시 알린다.",
  },
  {
    label: "기다린 뒤 재확인",
    summary: "대기 중 필요하면 목표 재확인",
    active: ["bf-start", "pending"],
    note: "저장 작업이나 블록 조립 작업이 데이터베이스를 사용 중이면 PendingRevalidation에서 기다린다. 끝 블록이 바뀌었을 수 있어 그 뒤 목표를 다시 확인한다.",
  },
  {
    label: "파이프라인만 기록",
    summary: "forkchoiceUpdated → SYNCING · newPayload → buffer",
    active: ["pending", "active"],
    note: "파이프라인 실행 중에는 체인 선택 요청에 SYNCING으로 답하고 최신 목표와 확정 해시만 전한다. 새 블록은 따로 보관해 동시에 기록하는 일을 막는다.",
  },
  {
    label: "끝난 뒤 다시 갈림길",
    summary: "크면 백필 반복 · 작으면 나머지 요청",
    active: ["finished", "judge", "bf-start", "range"],
    note: "완료 높이의 해시로 엔진 트리와 저장소의 끝을 맞춘다. 목표가 바뀌어 간격이 여전히 크면 백필을 반복한다. 작으면 남은 구간을 받아 보관한 자식 블록을 잇는다.",
  },
] as const satisfies ReadonlyArray<{ label: string; summary: string; active: readonly NodeId[]; note: string }>;

const NODE_TEXT: Record<NodeId, { eyebrow: string; title: string; detail: string }> = {
  start: { eyebrow: "입력", title: "목표 블록 수신", detail: "이 노드에는 부모 블록이 없음" },
  judge: { eyebrow: "판단", title: "거리와 기준", detail: "현재 끝에서 목표까지의 거리와 설정값 비교" },
  range: { eyebrow: "연속 범위", title: "구간 요청", detail: "높이로 빠진 구간을 정할 때" },
  single: { eyebrow: "범위 불명", title: "한 블록씩 요청", detail: "다른 갈래처럼 구간을 정하지 못할 때" },
  tree: { eyebrow: "검증", title: "엔진 트리에서 실행", detail: "유효한 갈래만 기준 체인에 반영" },
  "bf-start": { eyebrow: "시작", title: "BackfillAction::Start", detail: "orchestrator → PipelineSync" },
  pending: { eyebrow: "Pending", title: "기록 전환 대기", detail: "저장소 사용을 마치면 목표를 다시 확인" },
  active: { eyebrow: "Active", title: "파이프라인만 기록", detail: "forkchoiceUpdated → SYNCING · newPayload → buffer" },
  finished: { eyebrow: "Finished → Idle", title: "저장 위치 확인", detail: "새 간격을 다시 판단" },
};

function Node({ id, on }: { id: NodeId; on: boolean }) {
  const text = NODE_TEXT[id];
  return (
    <div
      data-gap-node={id}
      className={`min-w-0 rounded-lg border bg-background px-2 py-1.5 transition-opacity duration-300 motion-reduce:transition-none sm:px-2.5 ${
        on ? "border-primary ring-1 ring-inset ring-primary" : "border-border opacity-40"
      }`}
    >
      <span className="block font-mono text-[9px] font-black leading-3 text-primary">{text.eyebrow}</span>
      <strong className="mt-0.5 block break-keep text-[11px] leading-4">{text.title}</strong>
      <span className="mt-0.5 hidden break-keep text-[10px] leading-[0.875rem] text-muted-foreground sm:block">{text.detail}</span>
    </div>
  );
}

function Lane({ label, on, loop, children }: { label: string; on: boolean; loop?: boolean; children: ReactNode }) {
  return (
    <div className={`min-w-0 border-l-2 pl-2 sm:pl-3 ${on ? "border-primary" : "border-border"}`}>
      <span className={`mb-1 block break-keep text-[10px] font-bold leading-4 ${on ? "text-foreground" : "text-muted-foreground/60"}`}>{label}</span>
      {children}
      {loop !== undefined ? (
        <span aria-hidden={!loop} className={`mt-1 block break-keep text-[10px] font-bold leading-4 text-primary ${loop ? "" : "invisible"}`}>
          ↺ 실행을 마치면 거리를 다시 확인한다
        </span>
      ) : null}
    </div>
  );
}

export default function GapBranchViz() {
  return (
    <SyncSceneShell
      eyebrow="이웃에게 요청할 때와 백필로 처리할 때"
      title="끝 블록과 목표 사이의 거리로 경로를 고른다"
      description="칸마다 한 가지 일이나 판단이 있다. 이웃에게 블록을 받으면 거리를 본다. 위쪽은 간격이 짧을 때다. 아래쪽은 설정값을 초과하고 목표가 저장소에 없어 조정 코드가 파이프라인을 시작할 때다."
      note="Reth v2.8.1에서 각 작업의 담당을 확인했다. 블록 번호는 예시이며 설정값을 가정하지 않았다."
      ariaLabel="자료를 구간으로 받거나 하나씩 받거나 백필로 처리한 뒤 다시 거리를 확인하는 여덟 장면"
      scenes={SCENES}
      render={(activeIndex) => {
        const on = new Set<NodeId>(SCENES[activeIndex].active);
        const leftOn = on.has("range") || on.has("single") || on.has("tree");
        const rightOn = on.has("bf-start") || on.has("pending") || on.has("active") || on.has("finished");
        const loop = activeIndex === SCENES.length - 1;
        return (
          <div className="min-w-0 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Node id="start" on={on.has("start")} />
              <Node id="judge" on={on.has("judge")} />
            </div>
            <Lane label="↓ 설정값보다 짧을 때" on={leftOn}>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                <Node id="range" on={on.has("range")} />
                <Node id="single" on={on.has("single")} />
                <div className="col-span-2 sm:col-span-1">
                  <Node id="tree" on={on.has("tree")} />
                </div>
              </div>
            </Lane>
            <Lane label="↓ 설정값을 넘고 목표가 저장소에 없을 때" on={rightOn} loop={loop}>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                <Node id="bf-start" on={on.has("bf-start")} />
                <Node id="pending" on={on.has("pending")} />
                <Node id="active" on={on.has("active")} />
                <Node id="finished" on={on.has("finished")} />
              </div>
            </Lane>
          </div>
        );
      }}
    />
  );
}
