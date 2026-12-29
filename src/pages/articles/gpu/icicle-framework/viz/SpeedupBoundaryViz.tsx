import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release-gate — S_e2e 예시.
 * Reference 12ms(load+run+verify, 내역은 본문에 없음).
 * Candidate: load 2 + H2D 2 + kernel 1 + D2H 1 + sync 1 + verify 2 = 9ms → 12/9 ≈ 1.33배.
 */
const REF_MS = 12;
const SCALE = 12;

const PARTS = [
  { name: "준비", ms: 2, color: "#64748b" },
  { name: "송신", ms: 2, color: "#7c3aed" },
  { name: "커널", ms: 1, color: "#2563eb" },
  { name: "수신", ms: 1, color: "#a855f7" },
  { name: "동기화", ms: 1, color: "#0891b2" },
  { name: "검증", ms: 2, color: "#d97706" },
] as const;

const CAND_MS = PARTS.reduce<number>((sum, p) => sum + p.ms, 0);

const SCENES = [
  {
    label: "커널만 비교하면",
    summary: "12÷1로 열두 배처럼 보인다",
    note: "기존 전체 시간 12ms를 새 구현의 커널 시간 1ms로 나누면 열두 배다. 두 시간이 서로 다른 작업 범위를 포함해 실제 속도 향상을 알 수 없다.",
  },
  {
    label: "같은 경계로 더하면",
    summary: `12 ÷ ${CAND_MS} ≈ ${(REF_MS / CAND_MS).toFixed(2)}배`,
    note: "커널 1ms에 준비 2ms, 송신 2ms, 수신 1ms, 동기화 1ms와 검증 2ms를 더하면 9ms다. 같은 범위로 비교하면 약 1.33배다.",
  },
] as const;

export default function SpeedupBoundaryViz() {
  return (
    <SceneShell
      eyebrow="같은 시간 경계"
      title="커널은 1ms에 끝나고 전체는 9ms가 걸린다"
      description="막대 길이는 밀리초 단위 시간이다. 기존 구현의 12ms에는 준비와 실행, 검증이 들어간다. 세부 시간이 없어 한 막대로 나타냈다. 새 구현은 단계별 시간과 입출력 전송을 나눠 그렸다."
      ariaLabel="커널만 잰 경우와 같은 범위에서 전체 시간을 잰 경우의 비교"
      scenes={SCENES}
      render={(active) => {
        const shown = active === 0 ? PARTS.filter((p) => p.name === "커널") : PARTS;
        const total = shown.reduce<number>((sum, p) => sum + p.ms, 0);
        return (
          <div className="min-w-0 space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-3 text-xs sm:text-sm">
                <span className="text-muted-foreground">기존 구현 (준비·실행·검증)</span>
                <span className="shrink-0 font-mono font-bold">{REF_MS}ms</span>
              </div>
              <div className="mt-1 flex h-6 min-w-0 overflow-hidden rounded-sm bg-muted/40">
                <div className="h-full" style={{ width: "100%", backgroundColor: "#94a3b8" }} />
              </div>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-3 text-xs sm:text-sm">
                <span className="font-bold">새 구현 {active === 0 ? "(커널만)" : "(전체)"}</span>
                <span className="shrink-0 font-mono font-bold">{total}ms</span>
              </div>
              <div className="mt-1 flex h-6 min-w-0 overflow-hidden rounded-sm bg-muted/40">
                {shown.map((p) => (
                  <div key={p.name} className="h-full border-r border-white/70 last:border-r-0" style={{ width: `${(p.ms / SCALE) * 100}%`, backgroundColor: p.color }} />
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
              {PARTS.map((p) => {
                const on = shown.some((q) => q.name === p.name);
                return (
                  <span key={p.name} className={`inline-flex items-center gap-1.5 ${on ? "" : "opacity-35"}`}>
                    <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: p.color }} />
                    {p.name} {p.ms}ms
                  </span>
                );
              })}
            </div>
            <div className="flex justify-between font-mono text-xs text-muted-foreground">
              <span>0</span>
              <span>6</span>
              <span>12ms</span>
            </div>
          </div>
        );
      }}
    />
  );
}
