import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #environment — RocksDB commit 2dc6bc5의 소스 기본값.
 * write buffer 64MiB · 최대 2개, L0 slowdown 20개 · stop 36개, pending compaction soft 64GiB · hard 256GiB.
 * 눈금은 각 지표의 선형 축이며, 기본값의 존재는 대상 workload 적합성의 증거가 아닙니다.
 */
const L0_MAX = 40;
const L0_SLOW = 20;
const L0_STOP = 36;
const PENDING_MAX = 300;
const PENDING_SOFT = 64;
const PENDING_HARD = 256;

const pct = (value: number, max: number) => `${(value / max) * 100}%`;

function Tick({ at, max, label, tone }: { at: number; max: number; label: string; tone: "amber" | "rose" }) {
  return (
    <div className="absolute inset-y-0" style={{ left: pct(at, max) }}>
      <div className={`h-full border-l ${tone === "amber" ? "border-amber-600" : "border-rose-600"}`} />
      <span
        className={`absolute top-full mt-1 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] font-bold ${
          tone === "amber" ? "text-amber-700 dark:text-amber-300" : "text-rose-700 dark:text-rose-300"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export default function StallDefaultsViz() {
  return (
    <VizFrame
      eyebrow="쓰기 제한의 기본값"
      title="같은 지표에서 지연과 중단 기준을 어떻게 읽을까?"
      description="록스디비의 2dc6bc5 판본에서 쓰는 기본값이다. 이 값이 실제 서비스에 맞는지는 따로 확인해야 한다."
      note="정리가 밀리면 새 쓰기를 늦추거나 멈춘다. 오른쪽 끝의 L0 파일 40개와 300GiB는 그림의 크기를 정하기 위한 숫자다."
    >
      <div className="space-y-7" role="img" aria-label="쓰기 버퍼는 64MiB씩 최대 두 개다. L0 파일 수가 20개면 지연되고 36개면 중단된다. 병합 대기량은 64GiB와 256GiB가 기준이다.">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <strong className="text-sm">쓰기 버퍼</strong>
            <span className="font-mono text-xs text-muted-foreground">64MiB × 최대 2개</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">이 줄은 버퍼의 크기와 개수만 보여 준다. 쓰기 제한 기준은 아래 두 줄에서 비교한다.</p>
          <div className="mt-2 grid max-w-xs grid-cols-2 gap-2">
            {[0, 1].map((slot) => (
              <div key={slot} className="rounded-md border border-primary/60 bg-background px-2 py-2 text-center font-mono text-xs">64MiB</div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <strong className="text-sm">L0 파일 수</strong>
            <span className="text-xs text-muted-foreground">20개에서 늦춤, 36개에서 멈춤</span>
          </div>
          <div className="relative mt-2 h-6 rounded-sm border border-border bg-background">
            <div className="absolute inset-y-0 bg-amber-500/25" style={{ left: pct(L0_SLOW, L0_MAX), width: pct(L0_STOP - L0_SLOW, L0_MAX) }} />
            <div className="absolute inset-y-0 right-0 bg-rose-500/25" style={{ left: pct(L0_STOP, L0_MAX) }} />
            <Tick at={L0_SLOW} max={L0_MAX} label="지연 20" tone="amber" />
            <Tick at={L0_STOP} max={L0_MAX} label="중단 36" tone="rose" />
          </div>
          <div className="mt-6 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>0</span>
            <span>40개</span>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <strong className="text-sm">병합 대기량</strong>
            <span className="text-xs text-muted-foreground">지연 64GiB, 중단 256GiB (4배)</span>
          </div>
          <div className="relative mt-2 h-6 rounded-sm border border-border bg-background">
            <div className="absolute inset-y-0 bg-amber-500/25" style={{ left: pct(PENDING_SOFT, PENDING_MAX), width: pct(PENDING_HARD - PENDING_SOFT, PENDING_MAX) }} />
            <div className="absolute inset-y-0 right-0 bg-rose-500/25" style={{ left: pct(PENDING_HARD, PENDING_MAX) }} />
            <Tick at={PENDING_SOFT} max={PENDING_MAX} label="지연 64" tone="amber" />
            <Tick at={PENDING_HARD} max={PENDING_MAX} label="중단 256" tone="rose" />
          </div>
          <div className="mt-6 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>0</span>
            <span>300GiB</span>
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
