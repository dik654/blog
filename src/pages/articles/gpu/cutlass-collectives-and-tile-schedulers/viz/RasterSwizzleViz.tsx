import SceneShell from "./SceneShell";

/**
 * 본문 대응: #tile-scheduler — linear tile 번호 0~19를 4×5 output 격자의 (m, n)으로 푸는 순서.
 * tile (m, n)은 A의 m번째 행 조각과 B의 n번째 열 조각을 쓴다(gA(m,…), gB(n,…)).
 * 첫 wave(worker 8개 → tile 0~7)가 동시에 쓰는 서로 다른 조각 수를 센다.
 *   AlongN: 행 0 전체 + 행 1의 n 0~2 → A 2 + B 5 = 7
 *   AlongM: 열 0·1 전체 → A 4 + B 2 = 6
 *   swizzle k=2(가정, log_swizzle_size=1) + AlongN: 행 0~1 × 열 0~3 → A 2 + B 4 = 6
 *   swizzle 번호는 CUTLASS v4.8.1 PersistentTileSchedulerSm90::get_work_idx_m_and_n 의 decode를 cluster 1×1로 따른다.
 *   initialize()가 열 수 5를 2의 배수 6으로 올리므로 번호 10·11·22·23은 격자 밖 열 n=5로 풀린다.
 */
const ROWS = 4;
const COLS = 5;
/** log_swizzle_size=1 일 때 initialize()가 round_up(5, 2)로 올린 N 방향 tile 수 */
const SWIZZLE_COLS = 6;
const WAVE = 8;

type Order = (m: number, n: number) => number;

const alongN: Order = (m, n) => m * COLS + n;
const alongM: Order = (m, n) => n * ROWS + m;
const swizzled: Order = (m, n) => Math.floor(m / 2) * 2 * SWIZZLE_COLS + n * 2 + (m % 2);

const SCENES = [
  {
    label: "출력 한 칸의 입력",
    summary: "타일 (1,2) ← A1 × B2",
    order: null,
    note: "(m, n) 타일은 A의 m번째 행 조각과 B의 n번째 열 조각을 곱해 만든다. 같은 행의 타일은 A 조각을, 같은 열의 타일은 B 조각을 공유한다.",
  },
  {
    label: "N 방향(AlongN)",
    summary: "첫 차례에 A 2개와 B 5개로 총 7개",
    order: alongN,
    note: "N 방향으로 먼저 번호를 매기면 0~4번에 모두 A0이 필요하다. 블록 8개가 함께 맡은 0~7번은 A0과 A1, B0부터 B4까지 서로 다른 조각 7개를 쓴다.",
  },
  {
    label: "M 방향(AlongM)",
    summary: "첫 차례에 A 4개와 B 2개로 총 6개",
    order: alongM,
    note: "M 방향으로 먼저 번호를 매기면 0~3번이 B0을 쓴다. 0~7번은 A0부터 A3까지, B0과 B1을 쓴다. 어느 방향이 더 빠른지는 실측해야 알 수 있다.",
  },
  {
    label: "두 행씩 묶는 예",
    summary: "첫 차례에 A 2개와 B 4개로 총 6개",
    order: swizzled,
    note: "AlongN에서 log_swizzle_size를 1로 가정한다. get_work_idx_m_and_n은 번호를 둘씩 묶어 두 행을 함께 돈다. 열을 5개에서 6개로 늘려 세므로 10번과 11번은 격자 밖에 있고 셋째 행은 12번부터다. 첫 여덟 칸은 2 × 4로 모인다. 서로 다른 입력 조각이 7개에서 6개로 줄어 L2에서 다시 쓸 기회가 늘어난다. AlongM도 6개라 조각 수만으로는 두 방식의 속도를 가릴 수 없다.",
  },
] as const;

const WAVE_COLOR = "#2563eb";

export default function RasterSwizzleViz() {
  return (
    <SceneShell
      eyebrow="타일을 방문하는 순서와 스위즐"
      title="타일 20개에 번호를 붙이는 순서가 바뀌면 첫 차례에 쓰는 입력도 달라진다"
      description="왼쪽 A0~A3은 A의 행 조각이고 위쪽 B0~B4는 B의 열 조각이다. 번호를 매기면 블록 8개가 먼저 맡는 0~7번이 파랗게 보인다. 이 스위즐은 공유 메모리의 주소를 그대로 두고 타일 번호를 묶는 순서를 바꾼다."
      ariaLabel="4행 5열의 출력 타일에서 N 방향과 M 방향, 두 행씩 묶을 때 처음 여덟 칸에 쓰는 입력 조각 수"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const order = scene.order;
        const inWave = (m: number, n: number) => {
          if (order === null) return m === 1 && n === 2;
          return order(m, n) < WAVE;
        };
        const usedA = Array.from({ length: ROWS }, (_, m) => Array.from({ length: COLS }, (_, n) => inWave(m, n)).some(Boolean));
        const usedB = Array.from({ length: COLS }, (_, n) => Array.from({ length: ROWS }, (_, m) => inWave(m, n)).some(Boolean));
        return (
          <div className="mx-auto w-full max-w-lg min-w-0">
            <div className="grid min-w-0 grid-cols-[2.5rem_repeat(5,minmax(0,1fr))] gap-1.5 text-xs">
              <span />
              {usedB.map((used, n) => (
                <span
                  key={`b${n}`}
                  className={`rounded-md border py-1 text-center font-mono font-bold ${used ? "border-amber-600 text-amber-700 dark:text-amber-400" : "border-border text-muted-foreground/60"}`}
                >
                  B{n}
                </span>
              ))}
              {Array.from({ length: ROWS }, (_, m) => (
                <div key={`row${m}`} className="contents">
                  <span
                    className={`flex items-center justify-center rounded-md border font-mono font-bold ${usedA[m] ? "border-violet-600 text-violet-700 dark:text-violet-400" : "border-border text-muted-foreground/60"}`}
                  >
                    A{m}
                  </span>
                  {Array.from({ length: COLS }, (_, n) => {
                    const hot = inWave(m, n);
                    const label = order === null ? `(${m},${n})` : String(order(m, n));
                    return (
                      <span
                        key={`c${m}-${n}`}
                        className={`flex h-10 min-w-0 items-center justify-center rounded-md border font-mono transition-colors duration-300 motion-reduce:transition-none sm:h-12 ${hot ? "font-bold text-white" : "border-border bg-background"}`}
                        style={hot ? { backgroundColor: WAVE_COLOR, borderColor: WAVE_COLOR } : undefined}
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
              {order === null
                ? "(m,n) 좌표에서 파란 한 칸은 A1과 B2를 곱한다"
                : `첫 차례에 A ${usedA.filter(Boolean).length}개 + B ${usedB.filter(Boolean).length}개`}
            </p>
          </div>
        );
      }}
    />
  );
}
