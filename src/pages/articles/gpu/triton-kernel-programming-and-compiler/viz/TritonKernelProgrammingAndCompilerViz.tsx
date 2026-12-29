import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: program instance 가 BLOCK_SIZE 만큼의 원소를 하나씩 맡고,
 * 마지막 instance 의 mask 가 N 을 넘는 lane 을 잘라 내는 과정.
 * 장면 = grid 계산 → pid 0 의 block → pid 96 의 경계 block → masked load/store.
 * stage 높이는 고정, control row 는 아래 고정 row.
 */
const N = 98432;
const BLOCK = 1024;
const NUM_PROGRAMS = Math.ceil(N / BLOCK); // 97
const LAST_PID = NUM_PROGRAMS - 1; // 96
const LAST_VALID = N - LAST_PID * BLOCK; // 128
const CELLS = 32; // block 하나를 32칸으로 표시 (칸당 32 원소)
const ELEMS_PER_CELL = BLOCK / CELLS;

const SCENES = [
  "격자 · cdiv(N, BLOCK) = 97",
  "pid 0 · 위치 0…1023",
  "pid 96 · 마지막 묶음과 마스크",
  "읽고 쓸 때 마스크를 적용한다",
] as const;

const NOTES = [
  "98,432 ÷ 1,024 = 96.125다. 올림하면 인스턴스 97개가 필요하다. 각 인스턴스는 자기 번호인 pid를 받는다.",
  "pid가 0이면 시작은 0 × 1,024다. arange(0, 1024)를 더해 0번부터 1,023번까지 맡는다. 모든 위치가 N보다 작아 마스크가 전부 참이다.",
  "pid가 96이면 98,304번부터 99,327번까지 맡는다. 처음 128개만 N보다 작다. 나머지 896자리의 마스크는 거짓이다.",
  "tl.load는 거짓인 자리를 읽지 않고 other로 지정한 값을 채운다. tl.store는 그 자리에 쓰지 않는다. 블록의 읽기와 쓰기에 조건을 넘기면 따로 분기할 필요가 없다.",
] as const;

const PROGRAM_STRIP: (number | "gap")[] = [0, 1, 2, 3, "gap", 94, 95, 96];

function ProgramStrip({ highlight }: { highlight: number | null }) {
  return (
    <div className="flex min-w-0 items-center gap-0.5 sm:gap-1" aria-label={`프로그램 인스턴스 ${NUM_PROGRAMS}개`}>
      {PROGRAM_STRIP.map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="px-0.5 font-mono text-[11px] text-muted-foreground sm:px-1">
            …
          </span>
        ) : (
          <span
            key={item}
            className={`flex h-9 w-8 min-w-0 items-center justify-center border font-mono text-[10px] sm:w-11 sm:text-[11px] ${
              highlight === item
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border bg-muted/40 text-muted-foreground"
            }`}
          >
            {item}
          </span>
        ),
      )}
    </div>
  );
}

function BlockLane({ validCells, showAccess }: { validCells: number; showAccess: boolean }) {
  return (
    <div className="flex h-8 w-full border border-border" aria-label={`한 묶음의 ${CELLS}칸`}>
      {Array.from({ length: CELLS }).map((_, index) => {
        const valid = index < validCells;
        return (
          <div
            key={index}
            className={`h-full flex-1 border-r border-background ${
              valid ? "bg-primary/35" : showAccess ? "bg-muted/40" : "bg-amber-500/45"
            }`}
          />
        );
      })}
    </div>
  );
}

export default function TritonKernelProgrammingAndCompilerViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2800);
  const active = scenes.active;
  const pid = active === 0 ? null : active === 1 ? 0 : LAST_PID;
  const validCells = pid === LAST_PID ? LAST_VALID / ELEMS_PER_CELL : CELLS;
  const start = pid === null ? null : pid * BLOCK;
  const validCount = pid === LAST_PID ? LAST_VALID : BLOCK;

  return (
    <VizFrame
      documentFlow
      eyebrow="트라이튼의 블록"
      title="인스턴스마다 한 묶음을 맡고 마스크로 끝을 가린다"
      description="원소 98,432개를 1,024개씩 나눠 벡터를 더한다. 윗줄은 격자 위의 인스턴스다. 아래 막대는 선택한 인스턴스의 1,024자리를 32칸으로 나눈 모습이다."
      note="한 칸은 원소 32개다. 워프 배치와 메모리 접근을 묶는 과정, 실제 전송은 생략했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="인스턴스마다 한 묶음의 위치를 구하고 마스크로 경계를 표시하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex h-auto min-h-0 min-w-0 flex-col overflow-visible outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary sm:h-[min(32rem,calc(100svh-15rem))] sm:min-h-[26rem] sm:overflow-y-auto"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(active + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[active]}</h4>

          <div className="mt-5 border border-border p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
              <span>grid = (cdiv({N}, {BLOCK}),) = ({NUM_PROGRAMS},)</span>
              <span>program_id(axis=0)</span>
            </div>
            <div className="mt-2">
              <ProgramStrip highlight={pid} />
            </div>
          </div>

          <div className="mt-4 min-h-[8.5rem] border border-border p-3">
            {pid === null ? (
              <div className="flex h-full min-h-[7rem] flex-col justify-center font-mono text-[11px] text-muted-foreground">
                <p>96 × 1,024 = 98,304다. 98,432개를 다루려면 128개가 더 남는다.</p>
                <p className="mt-1">97번째 인스턴스가 남은 128개를 맡고 896자리는 마스크로 거른다.</p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                  <span>pid {pid} · 위치 {start}…{(start ?? 0) + BLOCK - 1}</span>
                  <span>유효한 자리 {validCount} / {BLOCK}</span>
                </div>
                <div className="mt-2">
                  <BlockLane validCells={validCells} showAccess={active === 3} />
                </div>
                <div className="mt-2 flex flex-wrap gap-4 font-mono text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2 w-2 bg-primary/35" /> offsets &lt; N
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2 w-2 bg-amber-500/45" /> offsets ≥ N (마스크 거짓)
                  </span>
                  {active === 3 && (
                    <span className="flex items-center gap-1">
                      <span className="inline-block h-2 w-2 bg-muted/40" /> 읽기는 other, 쓰기는 생략
                    </span>
                  )}
                </div>
                <p className="mt-3 break-all font-mono text-[11px] text-primary">
                  {active === 3
                    ? `tl.load(x_ptr + offsets, mask=mask, other=0.0) · tl.store(out_ptr + offsets, y, mask=mask)`
                    : `mask = offsets < ${N}`}
                </p>
              </>
            )}
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[active]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
