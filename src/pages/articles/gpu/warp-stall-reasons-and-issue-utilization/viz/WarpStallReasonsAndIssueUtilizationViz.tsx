import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: scheduler 하나의 warp 4개가 clock 마다 어떤 상태(selected · not selected ·
 * long scoreboard · short scoreboard · barrier)에 있는지와, sampler 가 그 상태를 표본으로
 * 쌓아 stall reason 분포가 되는 과정. 장면 = clock 하나. stage 높이 고정, control row 는 아래 고정.
 */
const SCENES = [
  "1클록 · W0 선택",
  "2클록 · W1 선택",
  "3클록 · 후보 없음",
  "4클록 · W0 복귀",
  "5클록 · W2 복귀",
  "6클록 · W3 선택",
] as const;

const CONTROL_LABELS = ["W0 선택", "W1 선택", "후보 없음", "W0 복귀", "W2 복귀", "W3 선택"] as const;

type State = "sel" | "elig" | "long" | "short" | "bar";

const WARPS = ["W0", "W1", "W2", "W3"] as const;

/** 각 clock 에서 warp 4개의 상태. 열 = warp, 행 = clock. */
const CLOCKS: readonly (readonly State[])[] = [
  ["sel", "elig", "long", "long"],
  ["short", "sel", "long", "long"],
  ["short", "bar", "long", "long"],
  ["sel", "bar", "long", "long"],
  ["bar", "bar", "sel", "elig"],
  ["bar", "bar", "bar", "sel"],
];

const LABEL: Record<State, string> = {
  sel: "발행",
  elig: "차례 양보",
  long: "전역 대기",
  short: "공유 대기",
  bar: "동기화 대기",
};

const CLASS: Record<State, string> = {
  sel: "border-primary bg-primary/25 text-foreground",
  elig: "border-emerald-600 bg-emerald-500/10 text-foreground",
  long: "border-dashed border-amber-600 bg-amber-500/10 text-muted-foreground",
  short: "border-dashed border-sky-600 bg-sky-500/10 text-muted-foreground",
  bar: "border-dashed border-border bg-muted/50 text-muted-foreground",
};

const ORDER: readonly State[] = ["sel", "elig", "long", "short", "bar"];

const NOTES = [
  "W0과 W1이 명령을 낼 준비를 마쳤다. W0이 공유 메모리를 읽는 동안 W1은 차례를 양보한다. W2와 W3는 전역 메모리에서 읽은 값을 기다린다.",
  "W0은 공유 메모리에서 읽은 값을 기다린다. 후보는 W1뿐이다. 이때 W1을 뽑으면 selected, W0을 뽑으면 short scoreboard가 한 건 늘어난다.",
  "W1은 __syncthreads()에서 다른 워프를 기다린다. W0은 공유 메모리, W2와 W3는 전역 메모리의 값을 기다린다. 후보가 하나도 없어 발행 기회가 빈다.",
  "공유 메모리에서 값이 도착해 W0의 표시가 지워진다. W0이 다시 명령을 내는 동안 W2와 W3는 여전히 기다린다.",
  "W2와 W3가 전역 메모리에서 값을 받는다. W2가 명령을 내고 W3는 차례를 양보한다. W0과 W1은 동기화 지점에서 두 워프를 기다린다.",
  "W3가 명령을 내고 나머지 셋은 기다린다. 6클록 중 5번, 약 83%에서 명령을 냈다. 전체 24칸 중 발행은 5칸, 차례 양보는 2칸, 전역 메모리 대기는 8칸, 공유 메모리 대기는 2칸, 동기화 대기는 7칸이다. 가장 큰 대기가 실제 병목인지는 더 확인해야 한다.",
] as const;

export default function WarpStallReasonsAndIssueUtilizationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2800);
  const current = CLOCKS[scenes.active];
  const eligible = current.filter((state) => state === "sel" || state === "elig").length;
  const tally = ORDER.map((state) => ({
    state,
    count: CLOCKS.slice(0, scenes.active + 1).reduce(
      (sum, clock) => sum + clock.filter((value) => value === state).length,
      0,
    ),
  }));
  const issued = CLOCKS.slice(0, scenes.active + 1).filter((clock) => clock.includes("sel")).length;

  return (
    <VizFrame
      documentFlow
      eyebrow="Warp state sampling · stall reason"
      title="워프 넷이 번갈아 기다리는 동안 스케줄러는 여섯 번 중 다섯 번 명령을 낸다"
      description="한 스케줄러가 워프 4개를 맡는다. 위 표에 클록마다 상태를 표시하고 아래에 누적 분포와 발행한 클록 수를 모았다."
      note="실제 장치는 수십에서 수천 클록 간격으로 워프 하나를 뽑는다. 그림에서는 비교를 위해 모든 워프의 상태를 매 클록 적었다. 각 지연 시간은 예시다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="워프 4개의 여섯 클록을 기록한 표와 발행 여부, 두 가지 메모리 대기와 동기화 대기 분포"
        onKeyDown={scenes.onKeyDown}
        className="flex h-auto min-h-0 min-w-0 flex-col overflow-visible outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary sm:h-[min(36rem,calc(100svh-15rem))] sm:min-h-[29rem] sm:overflow-y-auto"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(scenes.active + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[scenes.active]}</h4>

          <div className="mt-5 min-w-0 overflow-visible sm:overflow-x-auto">
            <div className="grid min-w-0 grid-cols-[2.5rem_repeat(4,minmax(0,1fr))] gap-1 font-mono text-[9px] sm:min-w-[20rem] sm:grid-cols-[3.25rem_repeat(4,minmax(0,1fr))] sm:text-[10px]">
              <div className="flex h-6 items-center text-muted-foreground">클록</div>
              {WARPS.map((name) => (
                <div key={name} className="flex h-6 items-center justify-center font-bold text-muted-foreground">
                  {name}
                </div>
              ))}
              {CLOCKS.map((clock, clockIndex) => {
                const isActive = clockIndex === scenes.active;
                const isPast = clockIndex < scenes.active;
                return [
                  <div
                    key={`c${clockIndex}`}
                    className={`flex h-12 items-center sm:h-9 ${isActive ? "font-bold text-foreground" : "text-muted-foreground"}`}
                  >
                    c{clockIndex + 1}
                    {isActive ? " ◀" : ""}
                  </div>,
                  ...clock.map((state, warpIndex) => (
                    <div
                      key={`c${clockIndex}w${warpIndex}`}
                      className={`flex h-12 min-w-0 items-center justify-center overflow-hidden border px-0.5 text-center leading-[0.68rem] sm:h-9 sm:px-1 sm:leading-3 ${
                        isActive || isPast ? CLASS[state] : "border-border/40 text-transparent"
                      } ${isActive ? "outline outline-1 outline-primary" : ""}`}
                    >
                      {isActive || isPast ? LABEL[state] : "·"}
                    </div>
                  )),
                ];
              })}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr]">
            <div className="border border-border p-3">
              <p className="text-[11px] font-bold text-muted-foreground">
                이번 클록의 후보 수 {eligible} · {eligible > 0 ? "발행 1회" : "발행 안 함"}
              </p>
              <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                후보가 있으면 그중 하나만 명령을 내고 나머지는 차례를 양보한다. 후보가 없으면 발행 기회가 빈다.
              </p>
              <p className="mt-2 font-mono text-[11px]">
                발행한 클록 {issued} / {scenes.active + 1}
              </p>
            </div>
            <div className="border border-border p-3">
              <p className="text-[11px] font-bold text-muted-foreground">
                전체 상태 · {(scenes.active + 1) * WARPS.length}개
              </p>
              <div className="mt-2 flex flex-col gap-1">
                {tally.map(({ state, count }) => (
                  <div key={state} className="flex items-center gap-2 font-mono text-[10px]">
                    <span className={`inline-block h-2.5 w-2.5 shrink-0 border ${CLASS[state]}`} />
                    <span className="w-28 shrink-0">{LABEL[state]}</span>
                    <span className="flex h-2.5 min-w-0 flex-1 items-center">
                      <span
                        className={`block h-2.5 border ${CLASS[state]}`}
                        style={{ width: `${Math.max(0, (count / ((scenes.active + 1) * WARPS.length)) * 100)}%` }}
                      />
                    </span>
                    <span className="w-5 text-right">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-4 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[scenes.active]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={CONTROL_LABELS} />
      </div>
    </VizFrame>
  );
}
