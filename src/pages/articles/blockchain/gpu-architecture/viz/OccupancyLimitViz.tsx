import SceneShell from "./ArchSceneShell";

/**
 * 본문 대응: #warp 아래 resident block 식 — 글의 예시 숫자를 그대로 쓴다.
 * 130 threads ÷ 32 = 4.06 → 올림 5 warps(마지막 warp는 2 lanes만 참).
 * B_max 16 · B_T 8 · B_W 6 · B_R 3 · B_S 5 → min = 3(register). Register를 줄여 B_R = 4가 되면 min = 4.
 */
const LIMITS = [
  { key: "B_max", name: "장치 한도", value: 16 },
  { key: "B_T", name: "스레드", value: 8 },
  { key: "B_W", name: "워프", value: 6 },
  { key: "B_R", name: "레지스터", value: 3 },
  { key: "B_S", name: "공유 메모리", value: 5 },
] as const;

const THREADS = 130;
const WARP = 32;
const WARPS = Math.ceil(THREADS / WARP);
const SCALE = 16;

const SCENES = [
  {
    label: "1. 덜 찬 워프도 한 자리를 쓴다",
    summary: "130 ÷ 32 → 올림하면 5워프",
    note: "스레드 130개를 32개씩 묶으면 워프 4개를 채우고 2개가 남는다. 남은 2개도 워프 한 자리를 차지하므로 이 블록에는 워프 5개가 필요하다.",
  },
  {
    label: "2. 다섯 조건이 각각 몇 블록을 허용할까?",
    summary: "16 · 8 · 6 · 3 · 5",
    note: "별도의 예에서 SM의 스레드, 워프, 레지스터, 공유 메모리 한도를 블록 하나의 사용량으로 나눈다. 각 자원이 허용하는 블록 수를 SM 자체의 블록 수 한도와 비교한다.",
  },
  {
    label: "3. 가장 짧은 막대가 상한을 정한다",
    summary: "최솟값 3 · 레지스터 한도",
    note: "레지스터가 블록 3개를 실행할 만큼만 남으면 다른 자원이 아무리 넉넉해도 SM에 동시에 머무는 블록은 최대 3개다.",
  },
  {
    label: "4. 레지스터를 덜 써서 상한을 4개로 늘린다",
    summary: "최솟값 4 · 속도는 별도로 확인",
    note: "레지스터가 블록 4개를 허용하면 전체 상한도 4개로 늘어난다. 그만큼 대기를 숨길 기회는 커지지만 스필로 전송량이 늘면 오히려 더 오래 걸릴 수 있다.",
  },
] as const;

export default function OccupancyLimitViz() {
  return (
    <SceneShell
      eyebrow="SM당 블록 수"
      title="블록 3개만큼의 레지스터가 있으면 4개를 올릴 수 없다"
      description="한 SM에 동시에 머물 수 있는 블록 수를 계산한다. 처음에 스레드 130개를 묶는 예와 이어서 다섯 조건을 비교하는 예는 별개다."
      ariaLabel="스레드 130개를 워프 5개로 묶는 예와 다섯 조건의 최솟값으로 SM당 블록 수의 상한을 구하는 예"
      scenes={SCENES}
      render={(active) => {
        const values = LIMITS.map((limit) => (active === 3 && limit.key === "B_R" ? 4 : limit.value));
        const min = Math.min(...values);
        return (
          <div className="grid min-w-0 gap-5 md:grid-cols-2 md:gap-6">
            <div className={`min-w-0 ${active === 0 ? "" : "opacity-40"}`}>
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">블록 하나에 스레드 130개</p>
              <div className="space-y-1">
                {Array.from({ length: WARPS }, (_, warp) => {
                  const filled = Math.min(WARP, THREADS - warp * WARP);
                  return (
                    <div key={warp} className="grid grid-cols-[3.5rem_minmax(0,1fr)_3rem] items-center gap-2">
                      <span className="font-mono text-[11px] text-muted-foreground">warp {warp}</span>
                      <div className="grid min-w-0 grid-cols-[repeat(32,minmax(0,1fr))] gap-px rounded-[3px] border border-border p-px">
                        {Array.from({ length: WARP }, (_, lane) => (
                          <span key={lane} className={`block h-2.5 rounded-[2px] ${lane < filled ? "bg-[#4f46e5]" : "bg-transparent"}`} />
                        ))}
                      </div>
                      <span className={`text-right font-mono text-[11px] ${filled < WARP ? "font-bold text-[#b45309]" : "text-muted-foreground"}`}>
                        {filled}/32
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={`min-w-0 space-y-2 ${active === 0 ? "opacity-40" : ""}`}>
              <p className="text-xs font-semibold text-muted-foreground">각 조건이 허용하는 블록 수</p>
              {LIMITS.map((limit, index) => {
                const value = values[index];
                const isMin = active >= 2 && value === min;
                const changed = active === 3 && limit.key === "B_R";
                return (
                  <div key={limit.key} className="grid grid-cols-[8.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-xs">
                    <span className={isMin ? "font-bold" : "text-muted-foreground"}>
                      <span className="font-mono">{limit.key}</span> {limit.name}
                    </span>
                    <div className="relative h-4 min-w-0 rounded-sm bg-muted/40">
                      <div
                        className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none"
                        style={{ width: `${(value / SCALE) * 100}%`, backgroundColor: isMin ? "#dc2626" : "#94a3b8" }}
                      />
                    </div>
                    <span className={`text-right font-mono ${isMin ? "font-bold text-[#b91c1c]" : ""}`}>
                      {changed ? "3→4" : value}
                    </span>
                  </div>
                );
              })}
              <p className={`pt-1 text-sm font-semibold ${active >= 2 ? "" : "invisible"}`}>
                SM당 최대 블록 수 = min(…) = <span className="font-mono text-[#b91c1c]">{min}개</span>
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
