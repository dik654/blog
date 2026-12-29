import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "조회", "Copy", "Summary", "Ancestor", "순서", "Replay", "신뢰 경계"] as const;

const NOTES = [
  "요청을 가리키는 값은 state root가 아니라 block root다. 이 root의 post-state를 hot LRU, epoch-boundary FIFO, DB에서 차례로 찾고, 없으면 같은 branch의 이전 state에서 다시 계산한다.",
  "요청 root 0x105…는 두 cache와 DB의 full state 어디에도 없다. Cache miss는 state가 존재하지 않는다는 판정이 아니라 replay 경로로 넘어가라는 신호다.",
  "일반 StateByRoot는 hot cache나 epoch cache에서 꺼낸 state를 Copy해 caller에게 준다. NoCopy 경로는 공유 object를 ReadOnlyBeaconState로 내주고, 초기 동기화에서 바꿔 쓰는 경로는 따로 둔 예외다.",
  "StateSummary에는 목표의 slot 105와 block root 0x105…만 있다. 시작 state나 block 배열은 담지 않으므로, 목표 slot을 확인한 뒤 ancestor 탐색을 따로 실행한다.",
  "latestAncestor는 block 105의 parent 102를 확인하고, state가 없으면 block 102의 parent 100으로 옮겨 간다. DB에서 root 0x100…의 full state를 찾으면 거기가 replay 시작점이다.",
  "Ancestry query는 descendant 105에서 parent 102로 거슬러 block을 모은 뒤 배열을 뒤집는다. Replay를 부른 쪽은 block 102, block 105 순서로 받으며, replay.go의 ‘descending’ 주석은 실제 반환 순서와 다르다.",
  "State 100을 slot 102까지 per-slot transition으로 올린 뒤 block 102를 적용하고, 다시 slot 105까지 올려 block 105를 적용한다. 이 예에서 slot 처리는 5회, block transition은 2회다.",
  "State generation은 이미 검증해 DB에 저장한 block을 전제로 한다. ProcessBlockForStateRoot는 signature 검증과 post-state root 비교를 되풀이하지 않으므로, 새로 받은 미검증 block의 validator로 쓰면 안 된다.",
] as const;

const RECEIPTS = [
  "block root → cached state | DB state | replayed state",
  "hot miss → epoch miss → DB miss → replay",
  "일반 get은 Copy · NoCopy는 읽기 전용 공유 object",
  "summary = {slot 105, block root} · anchor·경로 아님",
  "105 → parent 102 → parent 100의 저장 state",
  "역방향 수집 뒤 reverse → [block 102, block 105]",
  "5 slot steps + 2 stored-block transitions",
  "stored·verified block 전제 · signature/root 재검증 생략",
] as const;

function Cell({ label, value, detail, active, muted }: { label: string; value: string; detail: string; active?: boolean; muted?: boolean }) {
  return (
    <div className={`min-w-0 bg-background p-1.5 sm:p-3 ${active ? "ring-2 ring-inset ring-primary" : ""} ${muted ? "opacity-40" : ""}`}>
      <span className="block break-keep text-[7px] font-bold leading-3 text-muted-foreground sm:text-[9px]">{label}</span>
      <strong className={`mt-0.5 block break-keep text-[9px] leading-[0.85rem] sm:mt-1 sm:text-xs sm:leading-4 ${active ? "text-primary" : ""}`}>{value}</strong>
      <span className="mt-1 hidden break-keep text-[9px] leading-4 text-muted-foreground sm:block">{detail}</span>
    </div>
  );
}

function StatePath({ active }: { active: number }) {
  return (
    <div aria-label="요청 block root에서 cache·DB 조회와 ancestor replay를 거쳐 post-state를 만드는 과정">
      <div className="grid grid-cols-4 gap-px bg-border p-px">
        <Cell label="REQUEST" value="root 0x105…" detail="slot 105 block의 post-state" active={active === 0 || active === 1} />
        <Cell label="HOT LRU · 32" value={active === 1 ? "MISS" : "root → copied state"} detail="일반 get은 Copy" active={active === 1 || active === 2} />
        <Cell label="EPOCH FIFO · 8" value={active === 1 ? "MISS" : "epoch-start state"} detail="put과 get 모두 Copy" active={active === 1 || active === 2} />
        <Cell label="BEACON DB" value={active === 1 ? "FULL STATE MISS" : "root → full state"} detail="직접 저장 state" active={active === 1} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="STATE SUMMARY" value="slot 105 · root 0x105…" detail="목표 정보 field 두 개" active={active === 3} muted={active === 4} />
        <Cell label="LATEST ANCESTOR" value="105 → 102 → 100" detail="parent root를 따라 state 탐색" active={active === 4} />
        <Cell label="START STATE" value="post-state at slot 100" detail="root 0x100…로 DB hit" active={active === 4 || active === 6} />
      </div>

      <div className="mt-px grid grid-cols-5 gap-px bg-border p-px">
        <Cell label="S100" value="state 100" detail="stored anchor" active={active === 4 || active === 6} />
        <Cell label="SLOTS" value="100 → 102" detail="per-slot 2회" active={active === 6} />
        <Cell label="BLOCK" value="apply 102" detail="첫 stored block" active={active === 5 || active === 6} />
        <Cell label="SLOTS" value="102 → 105" detail="per-slot 3회" active={active === 6} />
        <Cell label="BLOCK" value="apply 105" detail="target block" active={active === 5 || active === 6} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="ANCESTRY RESULT" value="[block 102, block 105]" detail="뒤집은 뒤 과거→현재" active={active === 5} />
        <Cell label="RESULT" value="post-state at 105" detail="caller-owned DB/replay 결과" active={active === 0 || active === 6} />
        <Cell label="TRUST BOUNDARY" value="검증된 stored block 전제" detail="signature·state-root 재검증 없음" active={active === 7} />
      </div>
    </div>
  );
}

export default function PrysmStateCacheFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 14000, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="개념 경로 · Prysm v7.3.1"
      title="Cache miss는 같은 branch의 state replay로 이어진다"
      description="Slot 105의 block root를 요청하고 slot 100 state에서 다시 만드는 경로 하나를 따라간다."
      note="Slot과 줄여 쓴 root는 설명용 값이다. 조회 순서, cache 크기, copy, replay 방식은 Prysm v7.3.1 commit 96d418cd에서 확인했다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-prysm-state-cache-scene={active}
        tabIndex={0}
        role="group"
        aria-label="StateByRoot 조회에서 ancestor replay까지 이어지는 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div className="overflow-x-auto" aria-label="상태 재구성의 여덟 장면">
            <div className="grid min-w-[352px] grid-cols-8 gap-px bg-border p-px lg:min-w-0">
              {SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-11 bg-background px-0.5 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:min-w-0 lg:py-2 ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 sm:mt-3"><StatePath active={active} /></div>

          <div className="mt-2 grid min-h-[4.75rem] grid-cols-[0.5fr_1.5fr] gap-px bg-border p-px sm:mt-3 sm:min-h-[6.5rem] sm:grid-cols-[0.62fr_1.38fr]">
            <div className="min-w-0 bg-background p-2 sm:p-3">
              <span className="text-[9px] font-bold text-muted-foreground">현재 장면</span>
              <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[active]}</strong>
            </div>
            <div className="min-w-0 bg-background p-2 sm:p-3">
              <span className="text-[9px] font-bold text-muted-foreground">확인한 점</span>
              <strong className="mt-1 block break-keep text-[9px] leading-4 text-primary sm:text-sm sm:leading-5">{RECEIPTS[active]}</strong>
            </div>
          </div>

          <p data-scene-note className="mt-2 min-h-[5.5rem] border-l-2 border-primary/50 pl-2.5 text-[10px] leading-4 text-muted-foreground sm:mt-3 sm:min-h-[6rem] sm:pl-4 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="재생" className="mt-0 sm:mt-4" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
