import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "입력", "State Root", "Header", "Slot 31", "Epoch", "Slot 32", "Block 준비", "Cache"] as const;

const NOTES = [
  "Slot 30의 상태에서 출발해 block 33을 적용하기 직전까지 간다. Slot 31과 32에는 block이 없어도 slot마다의 처리(per-slot transition)를 빼지 않는다.",
  "ProcessSlots는 현재 30이 목표 33보다 작은지부터 확인한다. 이 엄격한 API에 같은 slot이나 과거 slot을 목표로 주면 오류다.",
  "Slot 30 상태의 hash-tree-root를 계산해 state_roots[30]에 적는다. Mainnet preset의 보관 칸 수가 8,192라서 번호는 30 mod 8,192다.",
  "latest_block_header.state_root가 zero일 때만 방금 구한 state root를 넣는다. 이어서 완성된 header의 root를 block_roots[30]에 적는다.",
  "State의 slot을 31로 올리고 같은 작업을 반복한다. 새 block이 없으니 latest block header는 그대로지만, 과거 기록을 써 넣었기 때문에 state root는 달라질 수 있다.",
  "현재 slot 31의 다음 칸은 epoch 1이 시작하는 slot 32다. ProcessEpoch는 slot을 올리기 전에 지난 epoch의 fork별 처리를 실행한다.",
  "Epoch 처리를 마치면 slot을 32로 올리고, slot 32에서 켜지는 fork가 있으면 UpgradeState가 상태 형식을 바꾼다. 다음 반복에서 slot 32의 root를 적는다.",
  "마지막으로 state.slot을 33으로 올린다. 이제 block 33의 작업을 적용할 수 있지만, 그 block의 유효성·head(체인의 맨 앞)·finality(되돌릴 수 없는 확정)까지 정해진 것은 아니다.",
  "SkipSlotCache는 시작 slot과 latest header root가 같은 계산의 중간 상태를 프로세스 메모리에서 다시 쓴다. 순서를 생략하는 장치도, 재시작 뒤에 남는 기록도 아니다.",
] as const;

const RECEIPTS = [
  "state.slot 30 → 31 → 32 → 33",
  "current 30 < target 33",
  "state_roots[30] = root(state@30)",
  "header.state_root: zero → root(state@30) · block_roots[30] 기록",
  "state.slot = 31 · state_roots[31] 기록",
  "다음 slot 32가 epoch 시작 · ProcessEpoch 실행",
  "state.slot = 32 · 필요하면 fork upgrade · slot 32 roots 기록",
  "state.slot = 33 · block 33 처리 전",
  "cache key = hash(start slot || latest header root) · in-memory LRU",
] as const;

function Cell({ label, value, active, done = false }: { label: string; value: string; active: boolean; done?: boolean }) {
  return (
    <div className={`min-w-0 bg-background p-2.5 sm:p-3 ${active ? "ring-2 ring-inset ring-primary" : done ? "text-foreground" : "text-muted-foreground"}`}>
      <span className="block break-keep font-mono text-[8px] font-black leading-3 sm:text-[9px]">{label}</span>
      <strong className="mt-1 block break-keep text-[10px] leading-4 sm:text-xs sm:leading-5">{value}</strong>
    </div>
  );
}

export default function PrysmSlotProcessingFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10500, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="개념 경로 · slot 30에서 33"
      title="빈 slot도 root·epoch·fork 순서를 따라 상태를 전진시킨다"
      description="Block 33을 받기 전에 slot 30의 상태가 어떤 순서로 slot 31·32를 지나 block을 적용할 준비를 마치는지 따라간다."
      note="30·33과 root 표기는 순서를 설명하려는 사례다. 실행 순서는 consensus-specs v1.7.0-beta.4와 Prysm v7.3.1의 source·test로 확인했고 처리 시간은 측정하지 않았다."
      canvasClassName="px-2 py-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-prysm-slot-processing-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Slot 30 상태가 빈 slot 31과 32를 지나 block 33 직전으로 전진하는 아홉 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-9 gap-px bg-border p-px" aria-label="슬롯 처리의 아홉 장면">
          {SCENES.map((scene, index) => (
            <div key={scene} className={`min-w-0 bg-background px-0.5 py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
            </div>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-px bg-border p-px sm:mt-3" aria-label="State slot이 30에서 33으로 전진하는 경로">
          <Cell label="CURRENT" value="slot 30" active={active >= 1 && active <= 3} done={active > 3} />
          <div className="flex items-center justify-center bg-background px-1 text-muted-foreground" aria-hidden>→</div>
          <Cell label="EMPTY" value="slot 31" active={active === 4 || active === 5} done={active > 5} />
          <div className="flex items-center justify-center bg-background px-1 text-muted-foreground" aria-hidden>→</div>
          <Cell label="EMPTY" value="slot 32" active={active === 6} done={active > 6} />
          <div className="flex items-center justify-center bg-background px-1 text-muted-foreground" aria-hidden>→</div>
          <Cell label="TARGET" value="block 33 전" active={active === 7} done={active > 7} />
        </div>

        <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px sm:mt-3" aria-label="각 slot에서 기록되는 historical roots">
          <Cell label="RING INDEX 30" value={active >= 3 ? "state root + block root" : active >= 2 ? "state root 기록" : "기록 전"} active={active === 2 || active === 3} done={active > 3} />
          <Cell label="RING INDEX 31" value={active >= 4 ? "state root + 같은 latest block root" : "기록 전"} active={active === 4} done={active > 4} />
          <Cell label="RING INDEX 32" value={active >= 6 ? "epoch 이후 state root + block root" : "기록 전"} active={active === 6} done={active > 6} />
        </div>

        <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px sm:mt-3" aria-label="Epoch와 fork 경계 및 skip slot cache">
          <Cell label="EPOCH GUARD" value={active >= 5 ? "(31 + 1) mod 32 = 0" : "다음 slot 검사"} active={active === 5} done={active > 5} />
          <Cell label="FORK UPGRADE" value={active >= 6 ? "SetSlot(32) 뒤 schema 확인" : "slot 증가 뒤 실행"} active={active === 6} done={active > 6} />
          <Cell label="SKIP-SLOT CACHE" value={active === 8 ? "동일 시작점의 중간 state 재사용" : "protocol 밖의 메모리 최적화"} active={active === 8} />
        </div>

        <div className="mt-2 grid grid-cols-[0.62fr_1.38fr] gap-px bg-border p-px sm:mt-3">
          <div className="min-w-0 bg-background p-3">
            <span className="text-[9px] font-bold text-muted-foreground sm:text-[10px]">현재 장면</span>
            <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[active]}</strong>
          </div>
          <div className="min-w-0 bg-background p-3">
            <span className="text-[9px] font-bold text-muted-foreground sm:text-[10px]">지금 남은 기록</span>
            <strong className="mt-1 block break-keep text-[10px] leading-4 text-primary sm:text-sm sm:leading-5">{RECEIPTS[active]}</strong>
          </div>
        </div>

        <p data-scene-note className="mt-1 min-h-[5.75rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-24 sm:pl-4 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["전체", "입력", "State Root", "Header", "Slot 31", "Epoch", "Slot 32", "Block 준비", "Cache"]}
          playLabel="재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
