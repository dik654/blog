import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release-gate — speedup은 같은 end-to-end 경계에서 잰다.
 * 본문 예: baseline 100ms 중 kernel chain 20ms, 나머지 80ms. Kernel chain 10배 → 2ms.
 * candidate 최소 80 + 2 = 82ms, S = 100 / 82 ≈ 1.22.
 */
const REST = 80;
const KERNEL = 20;
const FACTOR = 10;
const FAST_KERNEL = KERNEL / FACTOR;
const BASELINE = REST + KERNEL;
const CANDIDATE = REST + FAST_KERNEL;
const SPEEDUP = (BASELINE / CANDIDATE).toFixed(2);
const SCALE = BASELINE;

const SCENES = [
  {
    label: "기존 전체 경로",
    summary: `${REST} + ${KERNEL} = ${BASELINE} ms`,
    note: `입력 준비부터 검증 결과를 기록하기까지 ${BASELINE}ms가 걸린다. 이 중 GPU에 맡길 작업은 ${KERNEL}ms이고 나머지는 ${REST}ms다.`,
  },
  {
    label: "커널만 열 배 빨라지면",
    summary: `${KERNEL} → ${FAST_KERNEL} ms`,
    note: `${KERNEL}ms 구간만 줄고 나머지 ${REST}ms는 그대로다. 새 구현에 걸리는 시간은 최소 ${REST}+${FAST_KERNEL}=${CANDIDATE}ms다.`,
  },
  {
    label: "전체 속도 향상",
    summary: `S = ${BASELINE} / ${CANDIDATE} ≈ ${SPEEDUP}배`,
    note: `커널이 열 배 빨라도 전체 속도는 최대 약 ${SPEEDUP}배다. 두 경우 모두 같은 검증기가 승인한 증명만 센다.`,
  },
] as const;

function Segment({ width, color, label, dashed = false }: { width: number; color: string; label: string; dashed?: boolean }) {
  return (
    <div
      className={`flex h-full min-w-0 items-center justify-center overflow-hidden border font-mono text-[11px] font-bold ${dashed ? "border-dashed" : ""}`}
      style={{ width: `${(width / SCALE) * 100}%`, borderColor: color, backgroundColor: dashed ? "transparent" : `${color}22`, color }}
    >
      {label}
    </div>
  );
}

export default function EndToEndSpeedupViz() {
  return (
    <SceneShell
      eyebrow="전체 속도 향상"
      title="20ms를 2ms로 줄이면 전체는 얼마나 빨라질까"
      description="두 막대의 시간 단위는 밀리초다. 보라색은 GPU에 맡긴 커널 시간이고 회색은 나머지 시간이다. 예시로 정한 값이다."
      ariaLabel="100ms 중 20ms만 열 배 빨라질 때 전체 시간 82ms와 속도 향상 약 1.22배"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-3">
          <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-center gap-2 text-xs">
            <span className="font-bold">기존 구현</span>
            <div className="flex h-8 min-w-0 gap-px">
              <Segment width={REST} color="#64748b" label={`${REST}`} />
              <Segment width={KERNEL} color="#7c3aed" label={`${KERNEL}`} />
            </div>
            <span className="text-right font-mono font-bold">{BASELINE} ms</span>
          </div>
          <div className={`grid grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-center gap-2 text-xs ${active === 0 ? "opacity-30" : ""}`}>
            <span className="font-bold">새 구현</span>
            <div className="flex h-8 min-w-0 gap-px">
              <Segment width={REST} color="#64748b" label={`${REST}`} />
              <Segment width={FAST_KERNEL} color="#7c3aed" label="" />
              <Segment width={KERNEL - FAST_KERNEL} color="#94a3b8" label="" dashed />
            </div>
            <span className="text-right font-mono font-bold">{active === 0 ? "?" : `≥${CANDIDATE} ms`}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className={`rounded-lg border p-2 ${active === 2 ? "border-border" : "border-border/40 opacity-40"}`}>
              <span className="block text-[11px] text-muted-foreground">커널만 비교</span>
              <strong className="font-mono text-sm">{KERNEL} / {FAST_KERNEL} = {FACTOR}배</strong>
            </div>
            <div className={`rounded-lg border p-2 ${active === 2 ? "border-primary bg-primary/5" : "border-border/40 opacity-40"}`}>
              <span className="block text-[11px] text-muted-foreground">같은 경계의 전체로 보면</span>
              <strong className="font-mono text-sm">{BASELINE} / {CANDIDATE} ≈ {SPEEDUP}배</strong>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">새 구현에서 보라색 띠는 {FAST_KERNEL}ms다. 점선은 줄어든 {KERNEL - FAST_KERNEL}ms다.</p>
        </div>
      )}
    />
  );
}
