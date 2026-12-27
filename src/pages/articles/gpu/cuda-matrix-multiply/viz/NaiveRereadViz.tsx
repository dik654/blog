import StepSceneShell from "./StepSceneShell";

/**
 * 본문 대응: #naive — 나이브 kernel에서 output thread마다 A row K개와 B column K개를 global memory에서 읽는다.
 * 4×4(K=4): thread 하나 8 loads, 16 threads → 128 requested loads, 서로 다른 값은 A 16 + B 16 = 32개.
 * 값 하나당 4번 요청. FP32(4 B)면 128×4 = 512 B 요청 vs 32×4 = 128 B. cache 흡수는 계산에 넣지 않는다.
 */
const N = 4;
const LOADS_PER_THREAD = 2 * N;
const THREADS = N * N;
const REQUESTED = THREADS * LOADS_PER_THREAD;
const DISTINCT = 2 * N * N;
const BYTES = 4;

type Mode = "one" | "row" | "all" | "bytes";

const SCENES = [
  {
    label: "스레드 하나",
    summary: `C[1,2] → ${LOADS_PER_THREAD} loads`,
    mode: "one" as Mode,
    note: "C[1,2]를 맡은 스레드는 A의 1번 행과 B의 2번 열에서 네 수씩 읽는다. 앞서 본 1, 2, 3, 4와 5, 6, 7, 8이다.",
  },
  {
    label: "같은 행의 스레드 4개",
    summary: "A의 1번 행에서 값마다 네 번 요청",
    mode: "row" as Mode,
    note: "C[1,0]부터 C[1,3]까지 네 스레드는 모두 A의 1번 행이 필요하다. 각자 읽으면 수 하나마다 요청이 네 번이다. B의 같은 열을 쓰는 네 스레드도 마찬가지다.",
  },
  {
    label: "스레드 16개",
    summary: `${THREADS} × ${LOADS_PER_THREAD} = ${REQUESTED} loads`,
    mode: "all" as Mode,
    note: `A와 B에 16개씩 서로 다른 값은 ${DISTINCT}개인데 읽기 요청은 ${REQUESTED}번이다. 각 칸에 요청한 스레드 수를 적었다. 캐시가 중복을 일부 흡수할 수 있다.`,
  },
  {
    label: "바이트 수 비교",
    summary: `요청 ${REQUESTED * BYTES}바이트, 입력 ${DISTINCT * BYTES}바이트`,
    mode: "bytes" as Mode,
    note: `값 하나가 4바이트라 요청은 ${REQUESTED} × 4 = ${REQUESTED * BYTES}바이트다. 실제 입력은 ${DISTINCT} × 4 = ${DISTINCT * BYTES}바이트다. 타일을 쓰면 블록에서 이 ${DISTINCT}개를 한 번씩 가져와 공유 메모리에서 나눠 쓸 수 있다.`,
  },
] as const;

const BLUE = "#2563eb";
const AMBER = "#d97706";
const TEAL = "#0f766e";

function Grid({
  title,
  color,
  cell,
}: {
  title: string;
  color: string;
  cell: (row: number, col: number) => { on: boolean; text: string };
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-center text-[11px] font-bold text-muted-foreground sm:text-xs">{title}</p>
      <div className="mx-auto grid max-w-[9.5rem] grid-cols-4 gap-0.5 sm:gap-1">
        {Array.from({ length: N * N }, (_, index) => {
          const row = Math.floor(index / N);
          const col = index % N;
          const { on, text } = cell(row, col);
          return (
            <span
              key={index}
              className="flex aspect-square items-center justify-center rounded-sm border font-mono text-[10px] font-bold sm:text-xs"
              style={{ borderColor: on ? color : "#94a3b8", backgroundColor: on ? `${color}26` : "transparent", color: on ? color : "#94a3b8" }}
            >
              {text}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function NaiveRereadViz() {
  return (
    <StepSceneShell
      eyebrow="반복 요청"
      title="서로 다른 값 32개를 총 128번 요청한다"
      description="왼쪽부터 A와 B, C다. 모두 4×4이고 행과 열 번호는 0부터 센다. 여기서는 전역 메모리에 요청한 횟수를 세고 캐시의 영향은 뺐다."
      ariaLabel="4×4 행렬곱에서 스레드마다 값 여덟 개를 요청해 총 128번을 읽는 과정"
      scenes={SCENES}
      render={(active) => {
        const mode = SCENES[active].mode;
        const aCell = (row: number) => {
          if (mode === "one") return { on: row === 1, text: row === 1 ? "1" : "" };
          if (mode === "row") return { on: row === 1, text: row === 1 ? "4" : "" };
          return { on: true, text: "4" };
        };
        const bCell = (_row: number, col: number) => {
          if (mode === "one") return { on: col === 2, text: col === 2 ? "1" : "" };
          if (mode === "row") return { on: true, text: "1" };
          return { on: true, text: "4" };
        };
        const cCell = (row: number, col: number) => {
          if (mode === "one") return { on: row === 1 && col === 2, text: row === 1 && col === 2 ? "8" : "" };
          if (mode === "row") return { on: row === 1, text: row === 1 ? "8" : "" };
          return { on: true, text: "8" };
        };
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2 sm:gap-6">
              <Grid title="A의 요청 수" color={BLUE} cell={aCell} />
              <Grid title="B의 요청 수" color={AMBER} cell={bCell} />
              <Grid title="C의 칸별 요청" color={TEAL} cell={cCell} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs leading-5 sm:text-sm">
              <div className="rounded-lg border border-border bg-background px-2 py-2">
                <span className="block text-muted-foreground">읽기 요청</span>
                <span className="block font-mono font-bold">
                  {mode === "one" ? LOADS_PER_THREAD : mode === "row" ? 4 * LOADS_PER_THREAD : mode === "all" ? REQUESTED : `${REQUESTED * BYTES} B`}
                </span>
              </div>
              <div className="rounded-lg border border-border bg-background px-2 py-2">
                <span className="block text-muted-foreground">서로 다른 값</span>
                <span className="block font-mono font-bold">
                  {mode === "one" ? LOADS_PER_THREAD : mode === "row" ? 4 + 16 : mode === "all" ? DISTINCT : `${DISTINCT * BYTES} B`}
                </span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
