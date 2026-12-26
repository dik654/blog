import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #release-boundary — 2개/회 × 8회/장치 × 4장치 = 64개 (가정).
 * 칸 하나가 한 묶음(자료 2개), 가로가 누적 횟수, 세로가 장치.
 */
const SCENES: readonly ShellScene[] = [
  { label: "한 묶음", summary: "2개", note: "장치 하나가 한 번에 자료 2개를 읽는다. 한 칸에 든 작은 네모를 세면 자료 수를 알 수 있다." },
  { label: "한 장치에서 8회 누적", summary: "2 × 8 = 16개", note: "한 장치에서 묶음을 8번 읽은 뒤에야 값을 갱신한다. 가로 한 줄이 한 장치의 몫이다." },
  { label: "장치 4개", summary: "2 × 8 × 4 = 64개", note: "네 장치를 합치면 한 번 갱신할 때 쓰는 자료가 64개다. 같은 64개의 평균을 얻으려면 장치 사이에서 이미 평균을 냈는지까지 확인해야 한다." },
];

const ROUNDS = Array.from({ length: 8 }, (_, index) => index);
const DEVICES = Array.from({ length: 4 }, (_, index) => index);

export default function DeviceGridViz() {
  return (
    <SceneShell
      eyebrow="한 갱신의 자료 수"
      title="한 번 갱신할 때 쓰는 자료는 모두 몇 개일까?"
      description="가로로는 누적 횟수를, 세로로는 장치 수를 센다. 묶음마다 크기와 가중치는 같다고 본다 (가정)."
      ariaLabel="묶음 2개, 누적 8회, 장치 4개를 곱한 64개의 자료 격자"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-1">
          {DEVICES.map((device) => (
            <div key={device} className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-1">
              <span className={`text-xs ${active === 2 || device === 0 ? "font-semibold" : "text-muted-foreground/50"}`}>장치 {device + 1}</span>
              <div className="grid grid-cols-8 gap-1">
                {ROUNDS.map((round) => {
                  const lit = active === 2 || (device === 0 && (active === 1 || round === 0));
                  return (
                    <div key={round} className={`flex h-7 items-center justify-center gap-px rounded-sm border sm:h-9 ${lit ? "border-primary" : "border-border/40"}`}>
                      <span className="h-3 w-[32%] rounded-[1px]" style={{ backgroundColor: lit ? "#2563eb" : "#cbd5e1", opacity: lit ? 1 : 0.4 }} />
                      <span className="h-3 w-[32%] rounded-[1px]" style={{ backgroundColor: lit ? "#2563eb" : "#cbd5e1", opacity: lit ? 1 : 0.4 }} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    />
  );
}
