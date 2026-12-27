import SceneShell from "./SceneShell";

/**
 * 본문 대응: #placement — block을 올릴 때 여러 한도를 함께 만족해야 하고, 먼저 닿는 한도가 수를 정한다.
 * 칸 수는 모두 설명용 가정이며 실제 한도가 아니다. 12칸 자원 세 개와 block 개수 6칸.
 * 보통: thread 3 → 4 block / register 무거움: 6 → 2 block / shared 무거움: 6 → 2 block / 작은 block: 1칸씩 → 개수 한도 6.
 * occupancy 장면: 머무는 warp 10칸 / 전체 12칸(가정), 그중 준비된 warp 2.
 */
interface LimitScene {
  label: string;
  summary: string;
  note: string;
  blocks: number;
  thread: number;
  register: number;
  shared: number;
  limiter: string | null;
}

const SCENES: readonly LimitScene[] = [
  { label: "기준 블록", summary: "블록 4개 · 스레드 한도 도달", blocks: 4, thread: 3, register: 2, shared: 2, limiter: "스레드 수", note: "블록을 배치할 때 스레드 수와 레지스터, 공유 메모리와 블록 수를 함께 센다. 비교를 위해 정한 이 예에서는 블록 4개를 올리면 스레드 자리가 먼저 찬다." },
  { label: "레지스터를 많이 쓰면?", summary: "블록 4개 → 2개", blocks: 2, thread: 3, register: 6, shared: 2, limiter: "레지스터", note: "블록 하나의 스레드 수가 같아도 레지스터를 많이 쓰면 같은 SM에 머무는 블록 수가 줄 수 있다. 각 블록이 장치 한도를 만족해도 마찬가지다." },
  { label: "공유 메모리를 많이 쓰면?", summary: "블록 4개 → 2개", blocks: 2, thread: 3, register: 2, shared: 6, limiter: "공유 메모리", note: "공유 메모리가 먼저 찰 수도 있다. 실제로 어느 자원이 먼저 찰지는 장치와 커널에서 확인해야 한다." },
  { label: "아주 작은 블록은?", summary: "블록 수 한도 도달", blocks: 6, thread: 1, register: 1, shared: 1, limiter: "블록 수", note: "블록이 작을 때는 스레드 자리와 저장 공간이 남아도 SM이 수용하는 블록 수의 한도에 먼저 닿을 수 있다." },
  { label: "머무는 워프와 실행할 워프", summary: "점유율 10/12 · 준비 2개 가정", blocks: 0, thread: 0, register: 0, shared: 0, limiter: null, note: "점유율은 동시에 머무는 워프 수를 최대 상주 워프 수로 나눈 값이다. 높아도 입력을 기다리면 일을 내보내지 못한다. 다음 명령을 실행할 준비가 된 워프 수는 분석 도구에서 eligible warps로 확인한다." },
];

const WARPS = 12;
const RESIDENT = 10;
const READY = 2;

function Gauge({ name, used, cap, hit, color }: { name: string; used: number; cap: number; hit: boolean; color: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-xs">
      <span className={hit ? "font-bold" : "text-muted-foreground"}>{name}</span>
      <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(12, minmax(0, 1fr))` }}>
        {Array.from({ length: 12 }, (_, cell) => {
          const inCap = cap === 12 || cell < cap;
          return (
            <span
              key={cell}
              className="h-4 rounded-[1px] border"
              style={{
                backgroundColor: cell < used ? color : "transparent",
                borderColor: !inCap ? "transparent" : cell < used ? color : "#94a3b8",
              }}
            />
          );
        })}
      </div>
      <span className={`text-right font-mono ${hit ? "font-bold" : "text-muted-foreground"}`}>{used}/{cap}</span>
    </div>
  );
}

function Resources({ scene }: { scene: LimitScene }) {
  const rows = [
    { name: "스레드 수", used: scene.thread * scene.blocks, cap: 12 },
    { name: "레지스터", used: scene.register * scene.blocks, cap: 12 },
    { name: "공유 메모리", used: scene.shared * scene.blocks, cap: 12 },
    { name: "블록 수", used: scene.blocks, cap: 6 },
  ];
  return (
    <div>
      <p className="mb-2 text-xs font-semibold">
        SM에 올린 블록 {scene.blocks}개 · 블록마다 쓴 자원을 더한 양
      </p>
      <div className="space-y-2">
        {rows.map((row) => (
          <Gauge key={row.name} {...row} hit={row.name === scene.limiter} color={row.name === scene.limiter ? "#d97706" : "#64748b"} />
        ))}
      </div>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">주황색 줄이 먼저 찬 자원이다. ({scene.limiter})</p>
    </div>
  );
}

function Occupancy() {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold">SM의 워프 자리 12칸을 가정한다</p>
      <div className="grid grid-cols-6 gap-1">
        {Array.from({ length: WARPS }, (_, cell) => {
          const ready = cell < READY;
          const resident = cell < RESIDENT;
          return (
            <span
              key={cell}
              className={`flex h-10 items-center justify-center rounded border text-xs ${ready ? "border-emerald-600 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100" : resident ? "border-amber-600 text-amber-700 dark:text-amber-400" : "border-dashed border-border text-muted-foreground"}`}
            >
              {ready ? "준비" : resident ? "대기" : "빈"}
            </span>
          );
        })}
      </div>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">다음 명령을 실행할 수 있는 워프는 2개, 입력을 기다리는 워프는 8개다. 합하면 10개가 머문다. 빈칸에는 워프가 없다.</p>
    </div>
  );
}

export default function SmLimitViz() {
  return (
    <SceneShell
      eyebrow="SM에 올리는 한도"
      title="먼저 한도에 닿은 자원이 SM에 머무는 블록 수를 정한다"
      description="SM은 블록을 실행하는 처리 구역이다. 네 줄 중 하나라도 차면 이 SM에 블록을 더 올릴 수 없다고 가정했다."
      note="칸 수와 블록당 사용량은 비교를 위한 예다. 실제 한도는 장치에서 조회하고 분석 도구로 확인한다."
      ariaLabel="스레드 수와 레지스터, 공유 메모리와 블록 수 한도가 점유율에 미치는 영향"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return scene.limiter ? <Resources scene={scene} /> : <Occupancy />;
      }}
    />
  );
}
