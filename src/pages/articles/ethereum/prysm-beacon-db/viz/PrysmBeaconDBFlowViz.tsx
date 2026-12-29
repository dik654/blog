import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "두 Block", "준비", "Block commit", "조회", "별도 commit", "Cache", "Prune"] as const;

const NOTES = [
  "BeaconDB는 합의 상태 전부를 거대한 commit 하나로 바꾸지 않는다. 블록, 상태, finalized checkpoint는 저마다 다른 함수와 bbolt transaction으로 저장된다. 먼저 블록 한 건의 원본과 색인이 어디까지 함께 움직이는지부터 본다.",
  "설명용 slot 64에 root가 0x8a…31과 0x2f…b9인 경쟁 블록 두 개가 있다. root는 원본 바이트의 주소이고 slot은 후보를 묶어 찾는 조회 기준이라, slot이 같다고 한쪽을 덮어쓰지 않는다.",
  "prepareBlockBatch는 쓰기 transaction을 열기 전에 root, slot·parent 색인 값, 저장할 블록 표현과 encode한 바이트를 계산한다. 비싼 변환과 encode가 한 번에 하나만 열리는 쓰기 transaction을 오래 붙잡지 않게 하려는 것이다.",
  "SaveROBlocks의 db.Update 하나에서 root→encode한 블록을 blocks bucket에 쓰고, 같은 root를 slot·parent 색인에 더한다. 둘 중 하나가 오류를 돌려주면 transaction 전체가 commit되지 않는다. 상태와 checkpoint는 이 transaction에 들어 있지 않다.",
  "root로 조회하면 원본 기록을 바로 찾고, slot으로 조회하면 db.View 하나에서 slot 색인의 root 목록을 읽는다. slot 64는 경쟁하는 root 두 개를 돌려줄 수 있는데, 이 목록은 정식 head 하나를 고르는 fork choice의 결과가 아니다.",
  "SaveStates는 상태 바이트와 상태 slot 색인을 자기 db.Update에서 저장한다. SaveFinalizedCheckpoint도 상태나 상태 요약이 있는지 확인한 뒤 checkpoint와 finalized-root 색인을 자기 db.Update에서 저장한다. 호출 순서와 실패 복구는 상위 service가 맡아야 한다.",
  "블록 cache는 cache 인자가 true일 때 db.Update 호출이 돌아온 뒤에 갱신된다. 그런데 현재 v7.3.1 함수는 그 경우 err가 있어도 cache 반복문에 들어갈 수 있으므로, ‘commit이 성공한 뒤에만 cache를 갱신한다’고 소스보다 강하게 말할 수 없다. updated 표시는 callback 안에서 Put과 색인 갱신이 끝난 뒤 켜진다.",
  "DeleteHistoricalDataBeforeSlot은 지울 slot·root를 먼저 읽고, 쓰기 transaction 하나에서 블록·상태·요약·관련 색인을 지운다. Gloas의 execution payload envelope는 beacon block root가 아니라 payload block hash를 key로 써서 이 반복문에서 지울 수 없고, 별도의 pruning이 필요하다는 TODO가 남아 있다.",
] as const;

const RECEIPTS = [
  "block transaction ≠ state transaction ≠ checkpoint transaction",
  "slot 64 → {0x8a…31, 0x2f…b9}",
  "root · indices · encoded bytes를 transaction 밖에서 계산",
  "blocks bucket + slot index + parent index만 한 write transaction",
  "root는 원본 조회 · slot은 후보 root 목록 조회",
  "state와 finalized checkpoint는 각자 별도 db.Update",
  "DB callback의 updated 표식과 cache publication 경계를 분리",
  "선택한 historical record는 함께 삭제 · payload envelope는 별도 과제",
] as const;

function Cell({
  label,
  value,
  detail,
  active,
  muted,
}: {
  label: string;
  value: string;
  detail: string;
  active?: boolean;
  muted?: boolean;
}) {
  return (
    <div className={`min-w-0 bg-background p-1.5 sm:p-3 ${active ? "ring-2 ring-inset ring-primary" : ""} ${muted ? "opacity-45" : ""}`}>
      <span className="block break-keep text-[7px] font-bold leading-3 text-muted-foreground sm:text-[9px]">{label}</span>
      <strong className={`mt-0.5 block break-keep text-[8px] leading-3 sm:mt-1 sm:text-xs sm:leading-4 ${active ? "text-primary" : ""}`}>{value}</strong>
      <span className="mt-1 hidden break-keep text-[9px] leading-4 text-muted-foreground sm:block">{detail}</span>
    </div>
  );
}

function BeaconDBMap({ active }: { active: number }) {
  const txActive = active === 3;
  const separateActive = active === 5;
  const pruneActive = active === 7;
  return (
    <div aria-label="두 경쟁 block의 준비·저장·조회·별도 상태 저장·pruning 경로">
      <div className="grid grid-cols-4 gap-px bg-border p-px">
        <Cell label="Block A" value="root 0x8a…31" detail="slot 64 · encoded bytes A" active={active === 1} />
        <Cell label="Block B" value="root 0x2f…b9" detail="slot 64 · encoded bytes B" active={active === 1} />
        <Cell label="prepareBlockBatch" value="transaction 밖" detail="root · index · encode 계산" active={active === 2} />
        <Cell label="SaveROBlocks" value="db.Update" detail="block 원본과 두 index" active={txActive} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="Primary" value={pruneActive ? "두 root 삭제 후보" : "root → block bytes"} detail="blocksBucket" active={txActive || active === 4 || pruneActive} />
        <Cell label="Slot index" value={pruneActive ? "slot key 삭제" : "64 → {A, B}"} detail="한 slot에 여러 root" active={txActive || active === 4 || pruneActive} />
        <Cell label="Parent index" value={pruneActive ? "matching root 정리" : "parent → child roots"} detail="branch 조회 축" active={txActive || pruneActive} />
      </div>

      <div className="mt-px grid grid-cols-4 gap-px bg-border p-px">
        <Cell label="Root read" value="Block(root)" detail="primary를 직접 조회" active={active === 4} />
        <Cell label="Slot 조회" value="Slot 64로 A·B 조회" detail="BlockRootsBySlot · root 목록" active={active === 4} />
        <Cell label="State 저장" value="별도 commit" detail="SaveStates · state와 slot index" active={separateActive} muted={txActive} />
        <Cell label="Checkpoint 저장" value="별도 commit" detail="SaveFinalizedCheckpoint · finalized root" active={separateActive} muted={txActive} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="Block cache" value={active === 6 ? "updated entry Set" : "process-local read cache"} detail="db.Update 반환 뒤 loop" active={active === 6} />
        <Cell label="Historical prune" value={pruneActive ? "block·state·index 삭제" : "cutoff slot 이전 선택"} detail="별도 write transaction" active={pruneActive} />
        <Cell label="남은 경계" value={pruneActive ? "payload envelope 별도" : "전역 commit 없음"} detail={pruneActive ? "Gloas TODO" : "상위 service가 호출 순서 소유"} active={pruneActive || active === 0} />
      </div>
    </div>
  );
}

export default function PrysmBeaconDBFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 14000, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="개념 경로 · Prysm v7.3.1"
      title="블록·색인은 함께, 상태·checkpoint는 따로 확정한다"
      description="같은 slot의 두 블록이 저장·조회·삭제되는 길을 따라 transaction의 경계를 본다."
      note="slot 64와 줄여 적은 root는 설명용 값이다. 함수·bucket·transaction의 경계는 Prysm v7.3.1 commit 96d418cd에서 확인했다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-prysm-beacon-db-scene={active}
        tabIndex={0}
        role="group"
        aria-label="경쟁 block 저장에서 historical pruning까지 이어지는 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div className="overflow-x-auto" aria-label="BeaconDB의 여덟 장면">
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

          <div className="mt-2 sm:mt-3"><BeaconDBMap active={active} /></div>

          <div className="mt-2 grid min-h-[4.75rem] grid-cols-[0.5fr_1.5fr] gap-px bg-border p-px sm:mt-3 sm:min-h-[6.5rem] sm:grid-cols-[0.62fr_1.38fr]">
            <div className="min-w-0 bg-background p-2 sm:p-3">
              <span className="text-[9px] font-bold text-muted-foreground">현재 장면</span>
              <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[active]}</strong>
            </div>
            <div className="min-w-0 bg-background p-2 sm:p-3">
              <span className="text-[9px] font-bold text-muted-foreground">확인한 경계</span>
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
