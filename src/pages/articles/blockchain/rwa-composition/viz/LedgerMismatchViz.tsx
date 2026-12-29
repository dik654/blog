import SceneShell from "./SceneShell";

/**
 * 본문 대응: #picture — 두 장부가 같은 시각을 가리켜야 한다.
 * 입금 10.20·발행 10(가정): 112.20/100=1.122 → 112.20/110=1.02.
 * 소각 10·상환 10.20(가정): 102/90≈1.133 → 91.80/90=1.02.
 */
const BASE = 1.02;
const SCENES = [
  { label: "맞춘 상태", summary: "102 ÷ 100 = 1.02", net: 102, units: 100, stale: null, note: "같은 시각에 자산 장부의 순자산을 권리 장부의 지분 수로 나누면 개당 1.02다." },
  { label: "입금만 반영", summary: "112.20 ÷ 100 = 1.122", net: 112.2, units: 100, stale: "units", note: "자산 장부에 입금액 10.20을 더했지만 권리 장부에 발행할 지분 10개가 빠졌다. 수익이 생긴 적이 없어도 개당 가치가 일시적으로 높게 나온다." },
  { label: "발행까지 반영", summary: "112.20 ÷ 110 = 1.02", net: 112.2, units: 110, stale: null, note: "새 지분 10개까지 기록하면 개당 1.02로 돌아온다. 두 장부를 갱신한 시각이 달라 생긴 차이다." },
  { label: "소각만 반영", summary: "102 ÷ 90 ≈ 1.133", net: 102, units: 90, stale: "net", note: "이번에는 처음의 순자산 102와 발행 지분 100개로 돌아가서 10개를 소각한다. 상환할 현금 10.20을 자산 장부에서 빼지 않으면 개당 가치가 또 부풀어 보인다." },
  { label: "상환 현금까지 반영", summary: "91.80 ÷ 90 = 1.02", net: 91.8, units: 90, stale: null, note: "상환할 현금을 빼면 개당 1.02로 돌아온다. 어느 등록부가 언제 갱신됐는지 확인해야 하는 이유다." },
] as const;

const MAX = 120;
const pct = (value: number) => `${(value / MAX) * 100}%`;

function Ledger({ title, value, unit, stale, color }: { title: string; value: number; unit: string; stale: boolean; color: string }) {
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)_4.25rem] items-center gap-2 text-xs sm:text-sm">
      <span className="font-semibold">{title}</span>
      <div className="h-6 min-w-0 rounded-sm bg-muted/40">
        <div className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none" style={{ width: pct(value), backgroundColor: color }} />
      </div>
      <span className="text-right font-mono font-bold">{value % 1 === 0 ? value : value.toFixed(2)}{unit}</span>
      {stale && <span className="col-span-3 text-xs font-semibold text-red-700 dark:text-red-400">↑ 아직 갱신되지 않음</span>}
      {!stale && <span aria-hidden="true" className="col-span-3 text-xs">&nbsp;</span>}
    </div>
  );
}

export default function LedgerMismatchViz() {
  return (
    <SceneShell
      eyebrow="두 장부의 시각"
      title="자산이나 지분 중 한쪽만 먼저 기록하면 평가액이 부풀 수 있다"
      description="3절의 순자산 102와 지분 100개로 시작한다. 가상 펀드에 새로 돈을 넣거나 환매하는 수량은 10개, 1개당 가격은 1.02로 가정했다. 금액과 개수를 같은 숫자 눈금에 그렸다."
      ariaLabel="자산 장부와 권리 장부의 갱신 시점이 어긋날 때의 개당 가치"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const value = scene.net / scene.units;
        const inflated = value > BASE + 0.001;
        return (
          <div className="min-w-0">
            <div className="space-y-1">
              <Ledger title="자산 장부" value={scene.net} unit="" stale={scene.stale === "net"} color="#2563eb" />
              <Ledger title="권리 장부" value={scene.units} unit="개" stale={scene.stale === "units"} color="#64748b" />
            </div>
            <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-lg border px-3 py-2 ${inflated ? "border-red-600 bg-red-600/10" : "border-border bg-background"}`}>
              <span className="text-sm font-semibold">개당 가치</span>
              <span className="font-mono text-base font-bold">{value.toFixed(3).replace(/0$/, "")}{inflated ? " (부풀어 보임)" : " (맞음)"}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
