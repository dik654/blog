import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "FCU", "자료 찾기", "짧은 구간", "Backfill", "검증 실패", "실시간 복귀", "외부 알림"] as const;

const NOTES = [
  "합의 클라이언트에서 저장소까지 살펴본다. 엔진 트리와 파이프라인 중 한 번에 한 곳만 기준 체인을 바꾼다.",
  "forkchoiceUpdated에 담긴 끝 블록을 모르면 SYNCING으로 답한다. 끝 블록과 안전한 블록, 확정한 블록의 해시를 자료 수집과 검증의 기준으로 남긴다.",
  "엔진 트리가 필요한 블록의 해시를 보낸다. 이웃에게 한 개나 연속 구간을 요청해 자료를 받는다. 기준 체인에 반영할지는 아직 모른다.",
  "빈 구간이 짧으면 엔진 트리가 부모부터 실행하고 검증한다. 목표까지 이어지면 합의 측의 선택을 반영해 메모리에서 기준 체인을 갱신한다.",
  "큰 구간을 백필로 채울 때는 파이프라인이 쓰기 잠금을 갖는다. 새 블록은 실행하지 않고 보관한다. 체인 선택 요청에는 SYNCING으로 답한다.",
  "잘못된 블록이나 루트 불일치를 찾으면 마지막 단계부터 거꾸로 되돌린다. 내려받은 높이를 실행과 검증이 끝난 위치로 보고하지 않는다.",
  "목표에 이르면 저장한 끝 블록을 맞춘다. 남은 구간이 짧다면 필요한 블록을 받아 임시로 보관한 블록을 잇는다. 엔진 트리가 다시 기록을 맡는다.",
  "기준 체인이 바뀌면 ExEx로 블록 추가와 체인 재구성을 알릴 수 있다. 외부에서 색인을 만드는 쪽은 자기 처리 위치를 따로 기록하고 필요하면 다시 처리한다.",
] as const;

const NODES = [
  { id: "cl", layer: "입력", title: "합의 클라이언트", detail: "forkchoiceUpdated · newPayload" },
  { id: "api", layer: "경계", title: "엔진 API", detail: "요청 순서와 응답 상태" },
  { id: "tree", layer: "제어", title: "엔진 트리", detail: "거리 판단과 실행, 임시 보관" },
  { id: "downloader", layer: "자료", title: "이웃과 통신", detail: "개별 블록과 연속 구간" },
  { id: "orchestrator", layer: "제어", title: "체인 처리 조정", detail: "과거 구간 단독 처리" },
  { id: "pipeline", layer: "실행", title: "파이프라인", detail: "단계별 위치와 되돌림" },
  { id: "store", layer: "상태", title: "저장소", detail: "검증한 기준 체인" },
  { id: "exex", layer: "소비", title: "실행 확장 기능", detail: "추가와 재구성 알림" },
] as const;

const ACTIVE: ReadonlyArray<readonly string[]> = [
  NODES.map((node) => node.id),
  ["cl", "api", "tree"],
  ["tree", "downloader"],
  ["downloader", "tree", "store"],
  ["tree", "orchestrator", "pipeline", "store"],
  ["pipeline", "store"],
  ["pipeline", "store", "tree"],
  ["tree", "store", "exex"],
];

const STATE = [
  ["기록", "엔진 트리 또는 파이프라인"],
  ["응답", "SYNCING · 목표 보관"],
  ["출력", "자료 요청 · 검증 전"],
  ["기록", "엔진 트리 · 짧은 구간"],
  ["기록", "파이프라인 · 새 블록 보관"],
  ["복구", "뒤에서부터 위치 복원"],
  ["인계", "저장 위치 확인 후 복귀"],
  ["경계", "기준 체인 변경 알림"],
] as const;

function FlowRail({ active }: { active: number }) {
  return (
    <div className="grid grid-cols-8 gap-px bg-border p-px" aria-label="Reth 동기화의 여덟 장면">
      {SCENES.map((scene, index) => (
        <div key={scene} className={`min-w-0 bg-background px-0.5 py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
          <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
          <strong className="mt-1 hidden break-keep text-[8px] leading-3 sm:block lg:text-[9px]">{scene}</strong>
        </div>
      ))}
    </div>
  );
}

function Architecture({ active }: { active: number }) {
  const activeIds = new Set(ACTIVE[active]);
  return (
    <div className="mt-2 grid grid-cols-2 gap-px bg-border p-px sm:mt-3 lg:grid-cols-4" aria-label="합의 클라이언트에서 저장소와 ExEx까지 이어지는 구성 요소">
      {NODES.map((node) => {
        const selected = activeIds.has(node.id);
        return (
          <div
            key={node.id}
            className={`min-w-0 bg-background p-3 sm:block sm:p-4 ${selected ? "ring-2 ring-inset ring-primary" : "hidden opacity-55"}`}
          >
            <span className="font-mono text-[9px] font-black text-primary">{node.layer}</span>
            <strong className="mt-1 block break-keep text-xs sm:text-sm">{node.title}</strong>
            <span className="mt-1.5 block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px] sm:leading-5">{node.detail}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function RethSyncFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      eyebrow="처음 보는 끝 블록 한 건"
      title="자료를 받아도 기준 체인에 쓰기 전 검증이 남는다"
      description="부모가 없을 때 SYNCING으로 답하고 빠진 구간을 채워 실시간 처리로 돌아오는 과정을 따라간다."
      note="Reth v2.8.1의 커밋 d763342f를 기준으로 한다. 실제 장비에서 처리량과 걸린 시간을 아직 재지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-sync-scene={active}
        tabIndex={0}
        role="group"
        aria-label="모르는 블록을 받은 뒤 빈 구간을 채우고 실시간 처리로 돌아오는 여덟 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <FlowRail active={active} />
        <Architecture active={active} />
        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <div key={step} className="mt-2 grid grid-cols-[0.7fr_1.3fr] gap-px bg-border p-px sm:mt-3">
              <div className="min-w-0 bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">현재 장면</span>
                <strong className="mt-1 block break-keep text-xs sm:text-sm">{SCENES[step]}</strong>
              </div>
              <div className="min-w-0 bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">처리 결과</span>
                <strong className="mt-1 block break-keep text-xs text-primary sm:text-sm">{STATE[step][0]} · {STATE[step][1]}</strong>
              </div>
            </div>
          ))}
        />
        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => {
            const content = NOTES[step];
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-[5.5rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-[5.5rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["전체", "FCU", "자료", "짧은 구간", "큰 구간", "검증 실패", "Live", "ExEx"]}
          playLabel="동기화 흐름 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
