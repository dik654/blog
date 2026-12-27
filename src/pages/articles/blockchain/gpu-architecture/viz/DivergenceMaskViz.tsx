import SceneShell from "./ArchSceneShell";

/**
 * 본문 대응: #warp 끝 divergence 문단 — 같은 warp 안 branch가 갈리면 active mask로 경로를 나눠 실행할 수 있다.
 * lane 0–19가 A, lane 20–31이 B로 가는 분할은 그림용 가정이다.
 */
const WARP = 32;
const SPLIT = 20;

const SCENES = [
  {
    label: "1. 분기 전",
    summary: "레인 32개 모두 실행",
    mode: "all",
    note: "분기 전에는 워프의 레인 32개가 같은 명령을 함께 실행한다.",
  },
  {
    label: "2. A 경로에 속한 레인만 실행한다",
    summary: "레인 20개 실행 · 12개 대기",
    mode: "a",
    note: "분기 조건의 참과 거짓이 레인마다 다르면 활성 마스크로 A를 택한 레인만 골라 실행할 수 있다. 나머지 레인은 그동안 쉰다.",
  },
  {
    label: "3. B 경로에 속한 레인만 실행한다",
    summary: "레인 12개 실행 · 20개 대기",
    mode: "b",
    note: "이번에는 마스크를 뒤집어 B를 택한 레인만 실행한다. 두 경로를 차례로 실행하는 동안 쉬는 레인이 생겨 레인 활용률이 낮아진다.",
  },
  {
    label: "4. 두 경로가 다시 합쳐질 수 있다",
    summary: "경로가 갈려도 결과는 맞을 수 있다",
    mode: "all",
    note: "레인마다 자신의 경로에서 올바른 결과를 얻을 수 있다. 짧은 분기를 없애려다 명령이 늘 수도 있으므로 실행 가능한 워프 수와 대기 원인, 분기 효율, 커널 시간을 함께 살핀다. Volta부터는 다시 합쳐지는 시점이 보장되지 않는다. 레인 사이에 동기화가 필요할 때는 참여 범위에 맞게 __syncwarp()를 쓴다.",
  },
] as const;

export default function DivergenceMaskViz() {
  return (
    <SceneShell
      eyebrow="워프 내 분기"
      title="한 워프가 두 경로를 차례로 실행할 수 있다"
      description="한 칸은 레인 하나다. 이번 명령을 실행할 레인만 활성 마스크로 표시한다. 여기서는 0~19번이 A로, 20~31번이 B로 간다고 가정한다."
      ariaLabel="레인 32개가 활성 마스크에 따라 A와 B 경로를 나눠 실행하는 네 단계"
      scenes={SCENES}
      render={(active) => {
        const mode = SCENES[active].mode;
        return (
          <div className="min-w-0 space-y-4">
            <div className="grid min-w-0 grid-cols-8 gap-1 sm:grid-cols-16">
              {Array.from({ length: WARP }, (_, lane) => {
                const inA = lane < SPLIT;
                const on = mode === "all" || (mode === "a" && inA) || (mode === "b" && !inA);
                const fill = !on ? "#ffffff00" : mode === "all" ? "#4f46e5" : inA ? "#0d9488" : "#d97706";
                return (
                  <div
                    key={lane}
                    className={`flex h-8 min-w-0 items-center justify-center rounded-[4px] border font-mono text-[10px] ${on ? "border-transparent text-white" : "border-dashed border-border text-muted-foreground/60"}`}
                    style={{ backgroundColor: fill }}
                  >
                    {active === 0 ? lane : inA ? "A" : "B"}
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-2 gap-y-1 text-xs">
              {(["all", "a", "b", "all"] as const).map((step, index) => (
                <div key={index} className="contents">
                  <span className={`font-mono ${index === active ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    {index === 0 ? "분기 전" : index === 3 ? "합류 가능" : step === "a" ? "A 경로" : "B 경로"}
                  </span>
                  <div className="flex h-3.5 min-w-0 overflow-hidden rounded-sm bg-muted/40">
                    <span
                      className="block h-full"
                      style={{
                        width: step === "b" ? `${((WARP - SPLIT) / WARP) * 100}%` : step === "a" ? `${(SPLIT / WARP) * 100}%` : "100%",
                        marginLeft: step === "b" ? `${(SPLIT / WARP) * 100}%` : 0,
                        backgroundColor: index === active ? (step === "a" ? "#0d9488" : step === "b" ? "#d97706" : "#4f46e5") : "#cbd5e1",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">아래 띠는 시간 순서대로 읽는다. 색을 칠한 칸은 실행 중인 레인이고 빈칸은 쉬는 레인이다.</p>
          </div>
        );
      }}
    />
  );
}
