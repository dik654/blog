import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #source-pipeline — simpleMultiCopy의 processWithStreams, streams_used=2를 대입한 두 회차.
 * 원문 순서: next 계산 → cudaEventSynchronize(cycleDone[next]) → kernel(current) → H2D(next) → D2H(current) → record(cycleDone[current]).
 */
type Tone = "now" | "past" | "event";
type Op = readonly [string, Tone];
type Scene = {
  label: string;
  vars: string;
  host: string;
  hostOn: boolean;
  slots: readonly [readonly Op[], readonly Op[]];
  note: string;
};

const SCENES: readonly Scene[] = [
  { label: "다음 자리 계산", vars: "current=0 · next=(0+1)%2=1", host: "호스트가 정한 순서", hostOn: false, slots: [[], []], note: "현재 슬롯이 0이면 다음은 1이다. 아직 어느 스트림에도 작업을 넣지 않았다." },
  { label: "다음 자리 대기", vars: "current=0 · next=1", host: "호스트가 cycleDone[1] 대기", hostOn: true, slots: [[], [["cycleDone[1] 확인", "event"]]], note: "1번 슬롯을 다시 쓰기 전에 호스트가 그 슬롯의 이전 회차 표식을 기다린다." },
  { label: "계산과 다음 입력", vars: "current=0 · next=1", host: "호스트가 작업 제출", hostOn: false, slots: [[["커널 계산", "now"]], [["H2D 다음 입력", "now"]]], note: "0번 슬롯의 스트림에는 계산을 넣고 1번의 스트림에는 다음 입력 전송을 넣는다." },
  { label: "결과 전송 뒤 기록", vars: "current=0 · next=1", host: "호스트가 작업 제출", hostOn: false, slots: [[["커널 계산", "past"], ["D2H 가져오기", "now"], ["record cycleDone[0]", "event"]], [["H2D 다음 입력", "past"]]], note: "0번에서 D2H 뒤에 cycleDone[0]을 기록한다. 이 표식이 완료되면 0번의 결과가 호스트에 도착한 것이다." },
  { label: "자리 교대와 대기", vars: "current=1 · next=(1+1)%2=0", host: "호스트가 cycleDone[0] 대기", hostOn: true, slots: [[["cycleDone[0] 확인", "event"]], [["H2D 다음 입력", "past"]]], note: "다음 반복에서는 current=1, next=0이다. 0번을 다시 쓰기 전에 앞서 기록한 표식이 완료되기를 기다린다." },
  { label: "반대로 반복", vars: "current=1 · next=0", host: "호스트가 작업 제출", hostOn: false, slots: [[["H2D 다음 입력", "now"]], [["커널 계산", "now"], ["D2H 가져오기", "now"], ["record cycleDone[1]", "event"]]], note: "이번에는 1번이 계산하고 0번이 다음 입력을 받는다. 1번의 완료 표식은 다음 회차에서 확인한다." },
];

const TONE: Record<Tone, string> = {
  now: "border-primary bg-primary/15 text-foreground",
  past: "border-border border-dashed text-muted-foreground",
  event: "border-amber-600 text-amber-700 dark:text-amber-400",
};

function Slot({ name, active, ops }: { name: string; active: boolean; ops: readonly Op[] }) {
  return (
    <div className={`min-w-0 rounded-lg border p-2 sm:p-3 ${active ? "border-primary" : "border-border"}`}>
      <p className="text-sm font-bold">{name}</p>
      <ol className="mt-2 space-y-2">
        {ops.map(([text, tone]) => (
          <li key={text} className={`rounded border px-2 py-1 text-xs leading-5 ${TONE[tone]}`}>{text}</li>
        ))}
      </ol>
    </div>
  );
}

export default function CycleDoneLoopViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);

  return (
    <VizFrame
      eyebrow="슬롯 교대"
      title="cycleDone은 어느 슬롯의 완료를 알릴까?"
      description="반복문에 streams_used=2를 대입했다. 각 스트림에 제출한 순서를 위에서 아래로 읽는다. 점선은 앞서 제출한 작업이다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="두 슬롯을 번갈아 쓰며 cycleDone 표식을 기록하고 기다리는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene) => {
            const current = scene.vars.startsWith("current=0") ? 0 : 1;
            return (
              <div key={scene.label}>
                <h4 className="text-base font-bold">{scene.label}</h4>
                <p className="mt-1 font-mono text-sm font-bold text-primary">{scene.vars}</p>
                <p className={`mt-3 rounded-lg border px-3 py-2 text-sm ${scene.hostOn ? "border-amber-600 text-amber-700 dark:text-amber-400" : "border-border text-muted-foreground"}`}>{scene.host}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
                  <Slot name={`slot 0${current === 0 ? " · current" : " · next"}`} active={current === 0} ops={scene.slots[0]} />
                  <Slot name={`slot 1${current === 1 ? " · current" : " · next"}`} active={current === 1} ops={scene.slots[1]} />
                </div>
                <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{scene.note}</p>
              </div>
            );
          })}
        />
        <AnimatedSceneControls {...scenes} labels={SCENES.map((scene) => scene.label)} />
        <StaticSceneList labels={SCENES.map((scene) => scene.label)} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
