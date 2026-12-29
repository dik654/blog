import SceneShell from "./SceneShell";

/**
 * 본문 대응: #data-movement — 같은 8 KiB tile을 두 층의 상한으로 나눈 시간.
 * 128×32×2 B = 8,192 B. 3,350 GB/s ÷ 132 ≈ 25.4 GB/s → 약 0.32 µs.
 * 128 B × 1.7 GHz = 217.6 GB/s → 약 37.6 ns. 둘 다 측정값이 아니라 상한 계산.
 */
const BYTES = 128 * 32 * 2;
const GLOBAL_NS = BYTES / (3350 / 132);
const SHARED_NS = BYTES / (128 * 1.7);
const AXIS_NS = 340;

const SCENES = [
  { label: "타일의 크기", summary: "128 × 32 × 2 B = 8 KiB", note: "128 × 32칸에 값이 4,096개다. FP16 값 하나가 2바이트이므로 전체는 8,192바이트, 곧 8KiB다. 두 곳에서 같은 양을 옮기는 시간을 계산한다." },
  { label: "전역 메모리", summary: "3.35 TB/s ÷ 132 → 약 0.32 µs", note: "칩 전체의 대역폭을 SM 132개에 똑같이 나누면 한 곳에 약 25.4GB/s가 돌아간다. 실제로는 한 곳의 몫이 정해져 있지 않다." },
  { label: "공유 메모리", summary: "128 B × 1.7 GHz → 약 37.6 ns", note: "뱅크 충돌이 없어 SM 하나가 클록당 128바이트씩 계속 받을 수 있다고 하자. 초당 217.6GB이므로 8KiB를 옮기는 데 약 37.6ns가 걸린다." },
  { label: "어디서 오래 걸릴까", summary: "약 0.323 µs ÷ 약 37.6 ns ≈ 8.6배", note: "두 막대의 길이 차이를 보면 전역 메모리를 먼저 살펴볼 이유가 보인다. 속도의 상한을 적용한 예다. 레지스터는 명령이 직접 쓸 값을 담는 곳이어서 같은 방식으로 계산하지 않는다." },
] as const;

function Row({ label, detail, ns, value }: { label: string; detail: string; ns: number | null; value: string }) {
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-xs sm:text-sm">
        <span className="font-semibold">{label}</span>
        <span className="font-mono font-bold">{value}</span>
      </div>
      <div className="mt-1 h-4 rounded-sm bg-muted/40">
        {ns !== null && <div className="h-full rounded-sm" style={{ width: `${(ns / AXIS_NS) * 100}%`, backgroundColor: "#2563eb" }} />}
      </div>
      <p className="mt-1 font-mono text-[11px] leading-5 text-muted-foreground">{detail}</p>
    </div>
  );
}

export default function TierTimeViz() {
  return (
    <SceneShell
      eyebrow="같은 타일의 두 경로"
      title="같은 8KiB를 옮겨도 걸리는 시간이 다르다"
      description="타일은 한 번에 다루는 행렬 조각이다. FP16 값 하나는 2바이트다. GPU에서 연산을 맡는 SM이 이 예에는 132개 있다. 두 막대는 같은 시간 눈금을 쓴다."
      ariaLabel="8KiB 타일을 전역 메모리와 공유 메모리에서 최대 속도로 보낼 때의 시간 비교"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <svg viewBox="0 0 340 62" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label="128 × 32칸짜리 타일 한 장">
            <text x={170} y={11} textAnchor="middle" fontSize={11} fill="#64748b">128</text>
            <text x={18} y={38} textAnchor="middle" fontSize={11} fill="#64748b">32</text>
            <rect x={30} y={16} width={280} height={44} rx={3} fill={active === 0 ? "#2563eb" : "#94a3b8"} fillOpacity={0.25} stroke={active === 0 ? "#2563eb" : "#94a3b8"} strokeWidth={1} />
            <text x={170} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">타일 하나 · 8KiB</text>
          </svg>
          <div className="mt-4 space-y-3">
            <Row label="전역 → 공유" detail={active >= 1 ? "8,192 B ÷ 약 25.4 GB/s" : "아직 계산 전"} ns={active >= 1 ? GLOBAL_NS : null} value={active >= 1 ? "약 0.32 µs" : "−"} />
            <Row label="공유 → 레지스터" detail={active >= 2 ? "8,192 B ÷ 217.6 GB/s" : "아직 계산 전"} ns={active >= 2 ? SHARED_NS : null} value={active >= 2 ? "약 37.6 ns" : "−"} />
          </div>
        </div>
      )}
    />
  );
}
