import SceneShell from "./SceneShell";

/**
 * 본문 대응: #stage-pipeline — S ≥ ⌈L/C⌉ + 1 을 시간축 위에서 센다.
 * 설명용 가정 L = 1.2 µs, C = 0.3 µs. 미리 내면 tile k 의 load 는 [0.3k, 0.3k + 1.2], 계산은 [1.2 + 0.3k, 1.5 + 0.3k].
 * t = 1.35 (tile 0 계산 중)에 load 중인 tile 은 1·2·3·4 의 4개 → 4 + 1 = 5 stage, 5 × 32KiB = 160KiB.
 * Shared memory 상한 227 KB → 32 KB stage 최대 7개(224 KB).
 */
const L = 1.2;
const CT = 0.3;
const T_MAX = 3.0;
const X0 = 52;
const XW = 288;
const tx = (t: number) => X0 + (t / T_MAX) * XW;
const ROW_Y = 30;
const ROW_H = 17;
const BAR_H = 11;
const TILES = [0, 1, 2, 3, 4, 5] as const;
const NOW = 1.35;
const TC_Y = ROW_Y + TILES.length * ROW_H + 6;
const AXIS_Y = TC_Y + 20;
const SMEM_Y = AXIS_Y + 34;
const SMEM_MAX = 227;
const SMEM_W = XW;

interface Bar {
  tile: number;
  start: number;
  end: number;
  kind: "load" | "compute";
}

const SERIAL: readonly Bar[] = [
  { tile: 0, start: 0, end: L, kind: "load" },
  { tile: 0, start: L, end: L + CT, kind: "compute" },
  { tile: 1, start: L + CT, end: 2 * L + CT, kind: "load" },
  { tile: 1, start: 2 * L + CT, end: 2 * (L + CT), kind: "compute" },
];

const PIPELINED: readonly Bar[] = TILES.flatMap((k) => [
  { tile: k, start: CT * k, end: CT * k + L, kind: "load" as const },
  { tile: k, start: L + CT * k, end: L + CT * (k + 1), kind: "compute" as const },
]);

const SCENES = [
  { label: "같은 워프가 차례로", summary: "한 벌에 1.5µs 중 계산은 0.3µs", note: "복사에 1.2µs가 걸린 뒤 0.3µs 동안 계산한다. 다음 입력도 기다려야 한다. 텐서 코어가 계산하는 줄은 1.5µs 중 0.3µs만 칠해진다." },
  { label: "0.3µs마다 요청", summary: "1.2µs 뒤부터 계산을 이어 간다", note: "계산 한 번에 걸리는 0.3µs마다 다음 입력을 미리 요청한다. 첫 입력이 1.2µs 뒤에 오고 이후 0.3µs마다 한 벌씩 도착하면 계산이 끊기지 않는다." },
  { label: "한순간에 몇 벌일까", summary: "전송 중 네 벌과 계산 중 한 벌", note: "0번을 계산할 때 1~4번을 옮기고 있다. 1.2 ÷ 0.3 = 4벌이 오는 동안 읽고 있는 0번 칸은 덮어쓸 수 없다. 그래서 다섯 칸이 필요하다." },
  { label: "필요한 용량", summary: "5 × 32KiB = 160KiB", note: "한 칸에 A와 B가 16KiB씩이라 다섯 칸에 160KiB다. H100에서 블록당 최대 227KiB에 32KiB씩 일곱 칸이 한도다. 에필로그와 배리어를 두면 쓸 수 있는 칸이 줄어들 수 있다." },
] as const;

const C = { load: "#0284c7", compute: "#d97706", now: "#dc2626", base: "#64748b" } as const;

export default function StageTimelineViz() {
  return (
    <SceneShell
      eyebrow="버퍼 칸 수"
      title="한 벌을 계산하고 네 벌을 미리 받으려면 다섯 칸이 필요하다"
      description="가로축은 시간이고 한 줄이 입력 한 벌이다. 복사 1.2µs와 계산 0.3µs는 첫 절에서 가정한 값이다. 버퍼 한 칸은 공유 메모리에 입력 한 벌을 담는 자리다."
      ariaLabel="복사에 1.2마이크로초, 계산에 0.3마이크로초가 걸릴 때 필요한 칸을 세는 시간표"
      scenes={SCENES}
      render={(active) => {
        const bars = active === 0 ? SERIAL : PIPELINED;
        const showNow = active >= 2;
        const inFlight = (bar: Bar) => bar.start < NOW && bar.end > NOW;
        const computeBars = bars.filter((bar) => bar.kind === "compute");
        return (
          <svg viewBox="0 0 360 248" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <rect x={X0} y={6} width={14} height={9} fill={`${C.load}40`} stroke={C.load} strokeWidth={1} />
            <text x={X0 + 19} y={14} fontSize={12} fill="currentColor">복사 1.2µs</text>
            <rect x={X0 + 104} y={6} width={14} height={9} fill={C.compute} />
            <text x={X0 + 123} y={14} fontSize={12} fill="currentColor">계산 0.3µs</text>

            {TILES.map((k) => (
              <text key={k} x={X0 - 6} y={ROW_Y + k * ROW_H + BAR_H - 2} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.75}>
                tile {k}
              </text>
            ))}
            {bars.map((bar) => {
              const lit = !showNow || inFlight(bar);
              return (
                <rect
                  key={`${bar.tile}-${bar.kind}`}
                  x={tx(bar.start)}
                  y={ROW_Y + bar.tile * ROW_H}
                  width={tx(bar.end) - tx(bar.start)}
                  height={BAR_H}
                  fill={bar.kind === "load" ? `${C.load}40` : C.compute}
                  stroke={bar.kind === "load" ? C.load : C.compute}
                  strokeWidth={1}
                  opacity={lit ? 1 : 0.25}
                />
              );
            })}

            <text x={X0 - 6} y={TC_Y + BAR_H - 2} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">계산</text>
            <rect x={X0} y={TC_Y} width={XW} height={BAR_H} fill="none" stroke={C.base} strokeWidth={1} strokeDasharray="2 2" />
            {computeBars.map((bar) => (
              <rect key={`tc-${bar.tile}`} x={tx(bar.start)} y={TC_Y} width={tx(bar.end) - tx(bar.start)} height={BAR_H} fill={C.compute} opacity={showNow ? 0.35 : 1} />
            ))}

            <line x1={X0} y1={AXIS_Y} x2={X0 + XW} y2={AXIS_Y} stroke={C.base} strokeWidth={1} />
            {[0, 0.6, 1.2, 1.8, 2.4, 3.0].map((t) => (
              <g key={t}>
                <line x1={tx(t)} y1={AXIS_Y} x2={tx(t)} y2={AXIS_Y + 4} stroke={C.base} strokeWidth={1} />
                <text x={tx(t)} y={AXIS_Y + 14} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>{t.toFixed(1)}</text>
              </g>
            ))}

            {showNow ? (
              <>
                <line x1={tx(NOW)} y1={ROW_Y - 4} x2={tx(NOW)} y2={TC_Y + BAR_H + 2} stroke={C.now} strokeWidth={1.25} />
                <text x={tx(NOW) - 5} y={ROW_Y + 5 * ROW_H + BAR_H - 2} textAnchor="end" fontSize={12} fontWeight={700} fill={C.now}>지금 다섯 칸 사용</text>
              </>
            ) : null}

            <g opacity={active === 3 ? 1 : 0.15}>
              <text x={X0 - 6} y={SMEM_Y + 11} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">용량</text>
              <rect x={X0} y={SMEM_Y} width={SMEM_W} height={15} fill="none" stroke={C.base} strokeWidth={1} />
              {Array.from({ length: 7 }, (_, i) => (
                <rect
                  key={i}
                  x={X0 + (i * 32 * SMEM_W) / SMEM_MAX + 0.5}
                  y={SMEM_Y + 0.5}
                  width={(32 * SMEM_W) / SMEM_MAX - 1}
                  height={14}
                  fill={i < 5 ? `${C.load}55` : "none"}
                  stroke={C.load}
                  strokeWidth={1}
                  strokeDasharray={i < 5 ? undefined : "2 2"}
                />
              ))}
              <text x={X0} y={SMEM_Y + 29} fontSize={12} fill="currentColor">5 × 32 = 160KiB 사용</text>
              <text x={X0 + SMEM_W} y={SMEM_Y + 29} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.75}>일곱 칸까지 · 상한 227KiB</text>
            </g>
          </svg>
        );
      }}
    />
  );
}
