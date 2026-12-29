import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #pool-insertion — validator의 Valid 뒤에도 Pool 규칙과 capacity가 남는다.
 * 칸 = Pool에 들어 있는 후보. 상한 4칸은 설명용 가정이다(실제 size limit은 node 설정).
 * A~D = 이미 Pool에 있던 다른 후보(가정). 어느 후보가 worst인지는 가정으로 정한다.
 */

type SlotState = "kept" | "new" | "worst" | "gone";

interface Slot {
  name: string;
  state: SlotState;
}

interface Scene {
  label: string;
  summary: string;
  note: string;
  count: string;
  slots: readonly Slot[];
  sidecar: readonly [string, string];
}

const BASE: readonly Slot[] = [
  { name: "A", state: "kept" },
  { name: "B", state: "kept" },
  { name: "C", state: "kept" },
  { name: "D", state: "kept" },
];

const SCENES: readonly Scene[] = [
  {
    label: "검증 통과",
    summary: "삽입 시도 자격만 얻음",
    count: "4 / 4",
    slots: [...BASE, { name: "T₀", state: "gone" }],
    sidecar: ["Sidecar", "저장 전"],
    note: "T₀의 검증 결과는 ValidWithSidecar다. Reth는 거래와 사이드카를 다시 나누고 거래만 대기열에 넣으려 한다. 대기열은 이미 가득 찼다고 하자.",
  },
  {
    label: "Insert",
    summary: "등록 성공 · 5 / 4",
    count: "5 / 4",
    slots: [...BASE, { name: "T₀", state: "new" }],
    sidecar: ["Sidecar", "저장 전"],
    note: "대기열의 등록 함수는 보낸 사람의 거래 순번과 중복, 교체 규칙을 확인한다. 여기서 거절할 수도 있다. T₀가 통과하면 다섯 칸이 차서 한도를 한 칸 넘긴다.",
  },
  {
    label: "다른 후보가 빠질 때",
    summary: "discard_worst → C 제거",
    count: "5 → 4",
    slots: [
      { name: "A", state: "kept" },
      { name: "B", state: "kept" },
      { name: "T₀", state: "new" },
      { name: "D", state: "kept" },
      { name: "C", state: "worst" },
    ],
    sidecar: ["Sidecar", "T₀는 남고 사이드카는 다음 단계로 이동"],
    note: "한 묶음을 넣은 뒤 한도를 넘었다. discard_worst는 노드의 기준에 따라 우선순위가 낮은 후보를 뺀다. C가 빠졌다고 하자. T₀는 대기열에 남는다.",
  },
  {
    label: "T₀가 빠질 때",
    summary: "discard_worst → T₀ 제거",
    count: "5 → 4",
    slots: [...BASE, { name: "T₀", state: "worst" }],
    sidecar: ["Sidecar", "T₀ = DiscardedOnInsert"],
    note: "방금 넣은 T₀가 빠질 수도 있다. 이때 등록 결과는 DiscardedOnInsert다. T₀는 검증을 통과했지만 대기열에는 남지 않는다.",
  },
  {
    label: "잠금을 푼 뒤 보관",
    summary: "새 자료 저장 → 빠진 자료 삭제",
    count: "4 / 4",
    slots: [
      { name: "A", state: "kept" },
      { name: "B", state: "kept" },
      { name: "T₀", state: "kept" },
      { name: "D", state: "kept" },
      { name: "빈칸", state: "gone" },
    ],
    sidecar: ["BlobStore", "새 사이드카 전달 → 빠진 후보의 블롭 삭제"],
    note: "C가 빠진 경우를 이어 그렸다. T₀를 네 칸 안으로 옮긴다. 대기열을 고치는 동안 다른 곳에서 쓰지 못하게 한 잠금을 푼 뒤 새 사이드카를 구독자와 BlobStore에 넘긴다. 그다음 빠진 후보의 블롭을 지운다.",
  },
];

const LABELS = SCENES.map((scene) => scene.label);
const NOTES = SCENES.map((scene) => scene.note);

function SlotBox({ slot }: { slot: Slot }) {
  const tone =
    slot.state === "new"
      ? "border-primary bg-primary/10 text-foreground"
      : slot.state === "worst"
        ? "border-dashed border-rose-600 text-rose-700 dark:text-rose-400"
        : slot.state === "gone"
          ? "border-dashed border-border/60 text-muted-foreground/40"
          : "border-border bg-background text-foreground";
  const tag =
    slot.state === "new" ? "방금 등록" : slot.state === "worst" ? "제거 대상" : slot.state === "gone" ? "빈칸" : "보유";
  return (
    <div className={`flex min-w-0 flex-col items-center justify-center rounded-lg border px-1 py-2 text-center ${tone}`}>
      <strong className={`font-mono text-sm ${slot.state === "worst" ? "line-through" : ""}`}>{slot.state === "gone" ? "·" : slot.name}</strong>
      <span className="mt-1 block break-keep text-[10px] leading-4">{tag}</span>
    </div>
  );
}

export default function PoolCapacityViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="대기열 등록과 용량"
      title="검증을 통과한 T₀도 대기열에서 빠질 수 있다"
      description="한 칸이 후보 한 건이다. 점선 오른쪽에 후보가 남아 있으면 용량을 넘긴 상태다. A부터 D까지는 기존 후보들이다."
      note="한도 네 칸과 후보 A~D, 어떤 후보를 뺄지는 설명하려고 정한 예다. 실제 한도는 노드가 정한다. 제거할 후보를 고르는 기준은 여기서 다루지 않는다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="T₀가 대기열에 들어간 뒤 용량을 확인하고 사이드카를 보관하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />

        <div className="mt-4 min-w-0">
          <div className="flex items-baseline justify-between text-xs text-muted-foreground">
            <span>Transaction Pool</span>
            <span className="font-mono font-bold text-foreground">{scene.count}</span>
          </div>
          <div className="mt-2 grid grid-cols-[repeat(4,minmax(0,1fr))_0.25rem_minmax(0,1fr)] items-stretch gap-1.5 sm:gap-2">
            {scene.slots.slice(0, 4).map((slot) => (
              <SlotBox key={slot.name} slot={slot} />
            ))}
            <div className="flex justify-center" aria-hidden>
              <span className="h-full border-l border-dashed border-rose-600" />
            </div>
            <SlotBox slot={scene.slots[4]} />
          </div>
          <div className="mt-1 grid grid-cols-[repeat(4,minmax(0,1fr))_0.25rem_minmax(0,1fr)] gap-1.5 text-[10px] text-muted-foreground sm:gap-2">
            <span className="col-span-4 text-center">상한 4칸 (가정)</span>
            <span />
            <span className="text-center">5번째 칸</span>
          </div>

          <div className="mt-4 grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs sm:grid-cols-[7rem_minmax(0,1fr)]">
            <span className="font-bold text-primary">{scene.sidecar[0]}</span>
            <span className="break-keep text-muted-foreground">{scene.sidecar[1]}</span>
          </div>
        </div>

        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={LABELS} />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
