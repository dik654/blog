import SceneShell from "./SceneShell";

/**
 * 본문 대응: #runtime-blocks — AR은 확정 prefix를 cache, full diffusion은 매 step 전체를 다시 읽고,
 * block diffusion은 완료 block을 causal prefix로 cache하고 현재 block 안에서만 고친다.
 * 행 = reverse step(또는 AR decode step) 3번, 열 = 응답 위치 8칸. 위치 수·step 수·block 크기 4는 예시(가정).
 * 칸 상태: cache = 이전에 확정해 K/V를 다시 쓰는 칸, work = 이번 forward에서 다시 계산하는 칸, none = 아직 다루지 않는 칸.
 */
type Cell = "cache" | "work" | "none";

const POSITIONS = 8;
const STEPS = 3;

const arRow = (step: number): Cell[] =>
  Array.from({ length: POSITIONS }, (_, pos) => (pos < step ? "cache" : pos === step ? "work" : "none"));
const fullRow = (): Cell[] => Array.from({ length: POSITIONS }, () => "work");
const blockRow = (step: number): Cell[] =>
  Array.from({ length: POSITIONS }, (_, pos) => {
    const currentBlock = step < 2 ? 0 : 1;
    const block = Math.floor(pos / 4);
    if (block < currentBlock) return "cache";
    return block === currentBlock ? "work" : "none";
  });

const SCENES = [
  {
    label: "Autoregressive",
    summary: "step마다 새 위치 1칸만 계산",
    rows: Array.from({ length: STEPS }, (_, step) => arRow(step)),
    note: "왼쪽 prefix는 한번 정해지면 바뀌지 않으므로 그 K/V를 cache에서 다시 쓴다. forward 한 번에 나오는 위치는 하나뿐이지만 cache와 streaming이 단순하다.",
  },
  {
    label: "Full-sequence diffusion",
    summary: "step마다 8칸 전체를 다시 계산",
    rows: Array.from({ length: STEPS }, () => fullRow()),
    note: "forward 한 번에 여러 위치를 채울 수 있지만, 다음 step에서는 여러 위치의 token이 바뀐다. “앞부분은 영영 바뀌지 않는다”고 기댈 수 없으니 sequence 전체의 attention을 다시 계산하는 것이 기본이다.",
  },
  {
    label: "Block diffusion",
    summary: "현재 block 4칸만 계산 · 이전 block은 cache",
    rows: Array.from({ length: STEPS }, (_, step) => blockRow(step)),
    note: "block 1을 두 step 동안 고쳐 확정하고 나면, step 3부터는 block 1을 causal prefix로 cache해 두고 block 2 안에서만 diffusion으로 고친다. 그 대신 block 2의 문맥을 보고 block 1을 다시 고치는 길은 닫힌다.",
  },
] as const;

const STYLE: Record<Cell, { box: string; text: string; label: string }> = {
  cache: { box: "border-border bg-muted/60", text: "text-muted-foreground", label: "캐시" },
  work: { box: "border-blue-600 bg-blue-500/10", text: "text-blue-800 dark:text-blue-300", label: "계산" },
  none: { box: "border-dashed border-border/60 bg-transparent", text: "text-muted-foreground/50", label: "·" },
};

export default function RuntimeCacheViz() {
  return (
    <SceneShell
      eyebrow="Runtime 비교"
      title="같은 세 step 동안 무엇을 다시 계산하고 무엇을 cache에서 꺼내 쓰는가"
      description="한 줄이 step 하나의 forward이고, 한 칸이 응답의 한 위치다. 파란 ‘계산’ 칸은 이번 forward에서 다시 계산하는 위치이고, 회색 ‘캐시’ 칸은 이미 확정해 둔 값을 cache(앞서 계산한 key/value를 저장해 두고 다시 쓰는 것)에서 읽는 위치다. 위치 8칸, step 3번, block 크기 4는 예시다(가정)."
      note="칸 수는 어느 위치를 다시 계산하는지만 보여 준다. 실제 속도는 sequence length, step 수, block size, forward latency, remask 비율, quality를 함께 재야 알 수 있고, 이 그림으로는 판정하지 않는다."
      ariaLabel="Autoregressive, full diffusion, block diffusion이 step마다 다시 계산하는 위치 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-2 gap-y-1.5">
              <span />
              <div className="grid grid-cols-8 gap-1 text-center text-[10px] text-muted-foreground">
                {Array.from({ length: POSITIONS }, (_, pos) => (
                  <span key={pos}>{pos + 1}</span>
                ))}
              </div>
              {scene.rows.map((row, step) => (
                <div key={step} className="contents">
                  <span className="self-center text-xs font-semibold text-muted-foreground">step {step + 1}</span>
                  <div className="grid grid-cols-8 gap-1">
                    {row.map((cell, pos) => (
                      <div key={pos} className={`flex h-9 items-center justify-center rounded border text-[9px] font-semibold sm:text-[10px] ${STYLE[cell].box} ${STYLE[cell].text}`}>
                        {STYLE[cell].label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-2">
              <span />
              <div className="grid grid-cols-2 gap-1 text-center text-[10px] text-muted-foreground">
                <span className={active === 2 ? "rounded border border-border/70 py-0.5 font-semibold" : "py-0.5 opacity-0"}>block 1</span>
                <span className={active === 2 ? "rounded border border-border/70 py-0.5 font-semibold" : "py-0.5 opacity-0"}>block 2</span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-blue-600 bg-blue-500/10 align-middle" />계산 = 이번 forward에서 다시 계산</span>
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-border bg-muted/60 align-middle" />캐시 = 확정돼 저장한 key/value 재사용</span>
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-dashed border-border/60 align-middle" />· = 이 step에서 아직 다루지 않음</span>
            </div>
          </div>
        );
      }}
    />
  );
}
