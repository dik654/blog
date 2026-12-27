import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release-gate Little의 법칙 — N = λW, 32 = 128k IOPS × 250µs.
 * 1초 ÷ 250µs = 4,000번, 32 × 4,000 = 128,000. 마지막 장면은 완료율이 128k에서
 * 더 오르지 않는다는 가정 아래 64 ÷ 128,000 = 500µs.
 */
type Scene = { label: string; summary: string; note: string; inFlight: number };

const SCENES: readonly Scene[] = [
  { label: "처리 중인 요청은 평균 32개다", summary: "N = 32", inFlight: 32, note: "한 칸은 제출한 뒤 아직 끝나지 않은 입출력 요청 하나다. 평균 32개가 동시에 기다리거나 실행 중이다." },
  { label: "평균 250 µs가 걸린다", summary: "250 µs 동안 평균 32건 완료", inFlight: 32, note: "요청 하나가 제출부터 완료까지 평균 250 µs 머문다. 같은 시간 동안 평균 32건이 끝나고 그만큼 새 요청이 들어온다." },
  { label: "1초 동안의 처리량을 구한다", summary: "32 × 4,000 = 128,000 IOPS", inFlight: 32, note: "1초에는 250 µs가 4,000번 들어간다. 32건씩 4,000번이면 초당 128,000건이다. 반대로 128,000에 0.00025초를 곱하면 처음의 32개가 나온다." },
  { label: "요청 수만 64개로 늘린다", summary: "64 ÷ 128,000 = 500 µs", inFlight: 64, note: "완료율이 초당 128,000건으로 유지된다고 가정한다. 요청을 32개 더 넣어도 대기만 늘어 평균 체류 시간이 500 µs로 두 배가 된다." },
];

const COLS = 16;
const ROWS = 4;

export default function LittleLawViz() {
  return (
    <SceneShell
      eyebrow="대기열 깊이와 지연"
      title="처리 중인 요청 수를 평균 체류 시간으로 나눠 초당 완료 건수를 구한다"
      description="IOPS는 초당 완료한 입출력 요청 수, µs는 100만분의 1초다. 안정 상태에서 평균값을 비교하는 식이다. 가장 느린 요청의 지연이나 짧은 시간에 몰리는 요청은 따로 잰다."
      ariaLabel="처리 중인 요청 평균 32개, 평균 체류 250마이크로초, 초당 128,000 IOPS의 관계와 처리 중인 요청만 64개로 늘렸을 때"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const showRate = active >= 1;
        const showSecond = active === 2;
        return (
          <div className="min-w-0">
            <div className="mx-auto grid max-w-[480px] gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }} aria-hidden>
              {Array.from({ length: COLS * ROWS }, (_, i) => {
                const filled = i < scene.inFlight;
                const waiting = i >= 32 && filled;
                return (
                  <span
                    key={i}
                    className="aspect-square rounded-sm border"
                    style={{
                      backgroundColor: filled ? (waiting ? "#fde68a" : "#2563eb") : "transparent",
                      borderColor: filled ? (waiting ? "#d97706" : "#1d4ed8") : "#cbd5e1",
                    }}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm align-middle" style={{ backgroundColor: "#2563eb" }} />처음부터 처리 중이던 32개</span>
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border align-middle" style={{ backgroundColor: "#fde68a", borderColor: "#d97706" }} />늘어난 32개 (완료율은 그대로)</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md border border-border bg-background px-1 py-2">
                <p className="text-xs text-muted-foreground">N 처리 중</p>
                <p className="font-mono text-sm font-bold">{scene.inFlight}</p>
              </div>
              <div className="rounded-md border border-border bg-background px-1 py-2">
                <p className="text-xs text-muted-foreground">W 머무는 시간</p>
                <p className="font-mono text-sm font-bold">{showRate ? (active === 3 ? "500µs" : "250µs") : "?"}</p>
              </div>
              <div className="rounded-md border border-border bg-background px-1 py-2">
                <p className="text-xs text-muted-foreground">λ 완료율</p>
                <p className="font-mono text-sm font-bold">{active >= 2 ? "128k/s" : showRate ? "32/250µs" : "?"}</p>
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-xs text-muted-foreground">
              {showSecond ? "1s ÷ 250µs = 4,000 → 32 × 4,000 = 128,000" : active === 3 ? "W = N ÷ λ = 64 ÷ 128,000 = 500µs" : "N = λ × W"}
            </p>
          </div>
        );
      }}
    />
  );
}
