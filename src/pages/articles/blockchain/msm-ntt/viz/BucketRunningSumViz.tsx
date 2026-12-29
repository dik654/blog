import SceneShell from "./SceneShell";

/**
 * 본문 대응: #parallel-frontier — bucket 합 뒤 큰 digit부터 running sum을 누적하는 가중합.
 * w=2 window 하나의 bucket B1, B2, B3. 목표 1·B1 + 2·B2 + 3·B3.
 * R: B3 → B3+B2 → B3+B2+B1, 합계: B3 → 2B3+B2 → 3B3+2B2+B1.
 */
const BUCKETS = [3, 2, 1] as const;

/** 장면별 [B3, B2, B1]의 running sum 포함 여부와 누적 합계의 계수 */
const STATES = [
  { running: [0, 0, 0], total: [0, 0, 0] },
  { running: [1, 0, 0], total: [1, 0, 0] },
  { running: [1, 1, 0], total: [2, 1, 0] },
  { running: [1, 1, 1], total: [3, 2, 1] },
] as const;

const SCENES = [
  { label: "통 번호만큼 더한다", summary: "1·B1 + 2·B2 + 3·B3", note: "2번 통 B2의 점은 두 번, 3번 통 B3의 점은 세 번 더해야 한다. 빈칸 수가 각 통에 필요한 횟수다." },
  { label: "B3부터 시작한다", summary: "R = B3 · 합계 = B3", note: "누적합 R에 번호가 가장 큰 B3을 넣는다. 그 R을 합계에 한 번 더한다." },
  { label: "B2를 R에 더한다", summary: "R = B3+B2 · 합계 = 2B3+B2", note: "R에 B2를 보탠 뒤 그 값을 합계에 더한다. B3은 두 번째, B2는 첫 번째다. 앞에서 R을 구해야 이번 계산을 시작할 수 있다." },
  { label: "B1까지 더한다", summary: "합계 = 3B3 + 2B2 + B1", note: "통마다 필요한 횟수만큼 모두 채웠다. 점에 통 번호를 따로 곱하지 않아도 가중치가 붙는다. 매번 앞에서 구한 누적합을 기다려야 한다." },
] as const;

function Cells({ count, filled, color }: { count: number; filled: number; color: string }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }, (_, k) => (
        <span
          key={k}
          className="h-5 w-5 rounded-sm border"
          style={{ borderColor: color, backgroundColor: k < filled ? color : "transparent" }}
        />
      ))}
    </div>
  );
}

export default function BucketRunningSumViz() {
  return (
    <SceneShell
      eyebrow="가중합"
      title="큰 통부터 누적하면 몇 번씩 더해질까"
      description="2비트짜리 윈도 하나의 통 세 개를 합친다. 오른쪽 한 칸은 해당 통을 합계에 한 번 더했다는 뜻이다."
      ariaLabel="B3, B2, B1의 누적합을 다시 더해 3B3 + 2B2 + B1을 구하는 과정"
      scenes={SCENES}
      render={(active) => {
        const state = STATES[active];
        return (
          <div className="space-y-2">
            <div className="grid grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] gap-2 text-xs text-muted-foreground">
              <span>통</span>
              <span>R에 포함</span>
              <span>합계에 더한 횟수</span>
            </div>
            {BUCKETS.map((b, row) => (
              <div key={b} className="grid grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 rounded-lg border border-border bg-background px-2 py-2">
                <span className="font-mono text-sm font-bold">B{b}</span>
                <span className={`font-mono text-xs ${state.running[row] ? "font-bold text-[#2563eb]" : "text-muted-foreground"}`}>
                  {state.running[row] ? "포함" : "아직"}
                </span>
                <div className="flex items-center gap-2">
                  <Cells count={b} filled={state.total[row]} color="#2563eb" />
                  <span className="font-mono text-xs">{state.total[row]}/{b}</span>
                </div>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
