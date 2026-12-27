import SceneShell from "./ArchSceneShell";

/**
 * 본문 대응: #host-device-execution-trace — SAXPY 1,048,576개 원소, block당 256 threads, warp 32 lanes.
 * 1,048,576 ÷ 256 = 4,096 blocks, 256 ÷ 32 = 8 warps, block 0의 warp 0은 i = 0…31을 맡는다.
 * SM 개수와 block이 놓이는 SM은 글에 정해져 있지 않아 SM 네 칸은 그림용 가정이다.
 */
const ELEMENTS = 1048576;
const BLOCK_THREADS = 256;
const WARP = 32;
const BLOCKS = ELEMENTS / BLOCK_THREADS;
const WARPS_PER_BLOCK = BLOCK_THREADS / WARP;

const SCENES = [
  {
    label: "1. 원소를 256개씩 묶는다",
    summary: `1,048,576 ÷ 256 = ${BLOCKS.toLocaleString("en-US")}블록`,
    note: "그리드와 블록은 프로그램에서 정한 일의 단위다. 스레드 하나에 원소 하나를 맡기면 스레드 256개씩 총 4,096개 블록이 생긴다.",
  },
  {
    label: "2. GPU가 블록 하나를 SM에 배치한다",
    summary: "SM 번호와 배치 시점은 미정",
    note: "블록 0은 실행되는 동안 한 SM에 머문다. 어느 SM에 언제 배치할지는 하드웨어가 정한다. 그림의 위치는 예시다.",
  },
  {
    label: "3. SM이 스레드를 워프로 묶는다",
    summary: `256 ÷ 32 = ${WARPS_PER_BLOCK}워프`,
    note: "스레드 256개가 레인 32개씩 총 8개 워프로 나뉜다. 워프 단위로 명령을 내보내며 특정 CUDA 코어를 한 스레드에 고정하지 않는다.",
  },
  {
    label: "4. 워프 0이 읽기를 요청한다",
    summary: "레인 0~31 → x와 y의 0~31번",
    note: "블록 0의 워프 0에서는 레인 번호가 원소 번호 i와 같다. 같은 읽기 명령으로 32개 레인이 x에서 값 하나씩을 읽고 y에서도 하나씩 읽는다. 워프 0이 결과를 기다리는 동안 SM은 그 안에 머물던 다른 워프를 실행할 수 있다.",
  },
  {
    label: "5. 계산한 결과 32개를 저장한다",
    summary: "y[i] = a × x[i] + y[i], i = 0…31",
    note: "값이 도착하면 32개 레인이 같은 명령에 따라 각자 곱셈과 덧셈을 하고 결과를 y에 저장한다.",
  },
] as const;

const STAGES = ["load x[i] · y[i]", "a × x[i] + y[i]", "store y[i]"] as const;

function Cell({ on, strong, label }: { on: boolean; strong?: boolean; label: string }) {
  return (
    <div
      className={`flex h-8 min-w-0 items-center justify-center rounded-md border px-1 text-center font-mono text-[11px] leading-4 ${
        strong ? "border-primary bg-primary/15 font-bold text-primary" : on ? "border-border bg-background" : "border-border/50 text-muted-foreground/70"
      }`}
    >
      {label}
    </div>
  );
}

export default function SaxpyTraceViz() {
  return (
    <SceneShell
      eyebrow="SAXPY 계산 순서"
      title="원소 1,048,576개 중 첫 워프가 32개를 맡는다"
      description="SAXPY 커널은 원소마다 y[i] = a × x[i] + y[i]를 계산한다. 그리드와 SM, 블록 0과 워프 0을 차례로 살핀다. 그림에서는 SM 네 개 중 하나에 블록 0을 배치했다고 가정한다."
      ariaLabel="SAXPY의 그리드에서 첫 블록의 워프와 레인을 찾는 다섯 단계"
      scenes={SCENES}
      render={(active) => {
        const gridBlocks = ["0", "1", "2", "3", "…", `${BLOCKS - 1}`];
        return (
          <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6">
            <div className="min-w-0 space-y-4">
            <div className="min-w-0">
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">그리드 · 스레드 1,048,576개 · 블록 번호</p>
              <div className="grid grid-cols-6 gap-1.5">
                {gridBlocks.map((name, index) => (
                  <Cell key={name} label={name} on={active === 0} strong={index === 0 && active >= 1} />
                ))}
              </div>
            </div>

            <div className="min-w-0">
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">SM 네 개를 그린 예</p>
              <div className="grid grid-cols-4 gap-1.5">
                {[0, 1, 2, 3].map((sm) => {
                  const holds = sm === 2 && active >= 1;
                  return (
                    <div
                      key={sm}
                      className={`flex h-12 min-w-0 flex-col items-center justify-center rounded-md border text-center text-[11px] leading-4 ${
                        holds ? "border-primary bg-primary/10" : active === 1 ? "border-dashed border-border" : "border-border/50"
                      }`}
                    >
                      <span className="font-semibold">SM</span>
                      <span className={holds ? "font-mono font-bold text-primary" : "text-muted-foreground/70"}>
                        {holds ? "block 0" : active === 1 ? "?" : "·"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            </div>
            <div className="min-w-0 space-y-4">
            <div className="min-w-0">
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">블록 0 · 워프 8개 × 레인 32개</p>
              <div className={`space-y-0.5 ${active >= 2 ? "" : "opacity-35"}`}>
                {Array.from({ length: WARPS_PER_BLOCK }, (_, warp) => {
                  const hot = warp === 0 && active >= 3;
                  return (
                    <div key={warp} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2">
                      <span className={`font-mono text-[11px] ${hot ? "font-bold text-primary" : "text-muted-foreground"}`}>
                        warp {warp}
                      </span>
                      <div className="grid min-w-0 grid-cols-[repeat(32,minmax(0,1fr))] gap-px">
                        {Array.from({ length: WARP }, (_, lane) => (
                          <span
                            key={lane}
                            className={`block h-2.5 rounded-[2px] ${hot ? "bg-[#4f46e5]" : active >= 2 ? "bg-[#a1a1aa]" : "bg-[#d4d4d8]"}`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
                <p className="pl-[4rem] font-mono text-[11px] text-muted-foreground">
                  {active >= 3 ? "워프 0 = 스레드 0~31 = 원소 0~31" : "스레드 0~255"}
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">워프 0의 명령 순서</p>
              <div className="grid grid-cols-3 gap-1.5">
                {STAGES.map((name, index) => {
                  const done = active === 4;
                  const now = active === 3 && index === 0;
                  return (
                    <div
                      key={name}
                      className={`flex h-10 min-w-0 items-center justify-center rounded-md border px-1 text-center font-mono text-[11px] leading-4 ${
                        now || done ? "border-primary bg-primary/10 font-bold text-primary" : "border-border/50 text-muted-foreground/70"
                      }`}
                    >
                      {name}
                    </div>
                  );
                })}
              </div>
            </div>
            </div>
          </div>
        );
      }}
    />
  );
}
