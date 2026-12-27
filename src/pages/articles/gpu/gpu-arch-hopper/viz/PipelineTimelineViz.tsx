import SceneShell from "./SceneShell";

/**
 * 본문 대응: #tma — T_stage = max(T_copy, T_compute), T_pipe ≈ T_fill + (L−1)T_stage + T_drain.
 * 본문 예: copy 3µs, compute 5µs. 그림은 L = 4 tiles와 shared buffer 2개를 가정한다.
 * 겹침 없음: 4 × (3 + 5) = 32µs.
 * 두 buffer 겹침: copy 0–3(b0), 3–6(b1), 8–11(b0), 13–16(b1) / compute 3–8, 8–13, 13–18, 18–23 → 23µs.
 * tile 3의 copy는 buffer 0을 읽는 tile 1 compute가 8µs에 끝날 때까지 기다린다(6µs에 시작하면 덮어씀).
 */
const COPY = 3;
const COMPUTE = 5;
const TILES = 4;

type Bar = { tile: number; start: number; end: number; buffer: 0 | 1 };

const SERIAL_COPY: Bar[] = Array.from({ length: TILES }, (_, i) => ({ tile: i + 1, start: i * (COPY + COMPUTE), end: i * (COPY + COMPUTE) + COPY, buffer: 0 }));
const SERIAL_COMPUTE: Bar[] = SERIAL_COPY.map((bar) => ({ ...bar, start: bar.end, end: bar.end + COMPUTE }));

const OVERLAP_COPY: Bar[] = [
  { tile: 1, start: 0, end: 3, buffer: 0 },
  { tile: 2, start: 3, end: 6, buffer: 1 },
  { tile: 3, start: 8, end: 11, buffer: 0 },
  { tile: 4, start: 13, end: 16, buffer: 1 },
];
const OVERLAP_COMPUTE: Bar[] = [
  { tile: 1, start: 3, end: 8, buffer: 0 },
  { tile: 2, start: 8, end: 13, buffer: 1 },
  { tile: 3, start: 13, end: 18, buffer: 0 },
  { tile: 4, start: 18, end: 23, buffer: 1 },
];

const SCENES = [
  { label: "차례로 처리하면", summary: "4 × (3 + 5) = 32µs", mode: "serial", note: "타일 하나를 옮기고 계산한 뒤에 다음 타일을 옮긴다. 타일마다 3 µs와 5 µs를 더하면 네 타일에 32 µs가 걸린다. 두 단계를 겹치기 어려우면 이 합에 가까워진다." },
  { label: "버퍼 두 벌로 겹치면", summary: "3 + 3 × 5 + 5 = 23µs", mode: "overlap", note: "1번을 계산하면서 다른 버퍼에 2번을 옮긴다. 처음 3 µs가 지나면 더 긴 계산 단계가 쉬지 않고 5 µs마다 타일 하나를 끝낸다. 처음 3 µs와 마지막 계산 5 µs를 따로 세면 3 + 3 × 5 + 5 = 23 µs다. 단순히 4 × 5로 구한 20 µs보다 길다." },
  { label: "덮어쓰기를 막으려면", summary: "3번의 복사는 8 µs에 시작", mode: "hazard", note: "1번과 3번 타일은 같은 0번 버퍼를 쓴다. 2번 복사가 끝난 6 µs에 3번 복사를 시작하면 1번을 덮어쓴다. 배리어의 회차를 보고 1번 계산이 끝난 8 µs에 시작한다. 이 예에서는 계산이 더 오래 걸려 이 대기가 전체 시간을 늘리지는 않는다." },
] as const;

const W = 360;
const H = 168;
const LEFT = 68;
const RIGHT = 350;
const MAX_T = 32;
const COPY_Y = 34;
const COMPUTE_Y = 82;
const BAR_H = 30;
const AXIS_Y = 128;
const tx = (t: number) => LEFT + (t / MAX_T) * (RIGHT - LEFT);
const fill = (buffer: 0 | 1) => (buffer === 0 ? "#2563eb" : "#0d9488");
const ticks = [0, 8, 16, 23, 32];
/** 두 buffer 경우를 식의 세 항으로 나눈 구간(가정): 첫 copy, 3번의 5µs 간격, 마지막 compute. */
const SPANS = [
  { from: 0, to: 3, label: "처음 3" },
  { from: 3, to: 18, label: "(4−1) × 5 = 15" },
  { from: 18, to: 23, label: "끝 5" },
] as const;

function Bars({ bars, y, dim, mono }: { bars: Bar[]; y: number; dim?: number; mono: boolean }) {
  return (
    <>
      {bars.map((bar) => (
        <g key={`${y}-${bar.tile}`} opacity={dim === undefined || dim === bar.tile ? 1 : 0.35}>
          <rect x={tx(bar.start)} y={y} width={tx(bar.end) - tx(bar.start) - 1} height={BAR_H} rx={3} fill={mono ? "#64748b" : fill(bar.buffer)} />
          <text x={(tx(bar.start) + tx(bar.end)) / 2} y={y + 19} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">{`t${bar.tile}`}</text>
        </g>
      ))}
    </>
  );
}

export default function PipelineTimelineViz() {
  return (
    <SceneShell
      eyebrow="복사와 계산"
      title="긴 단계가 간격을 정하고 처음과 끝에는 시간이 더 든다"
      description="가로축은 시간(µs)이다. 위는 TMA가 공유 메모리로 타일을 옮기는 구간, 아래는 워프 그룹이 계산하는 구간이다. 타일 네 개(t1~t4)와 버퍼 두 벌로 복사 3 µs, 계산 5 µs를 가정한다."
      note={
        <>
          색으로 버퍼를 구별한다. <span className="font-semibold text-[#2563eb]">파랑</span>은 0번, <span className="font-semibold text-[#0d9488]">청록</span>은 1번이다. 회색은 겹침이 없는 경우다.
        </>
      }
      ariaLabel="타일 네 개를 차례로 복사하고 계산하면 32마이크로초, 버퍼 두 벌로 두 단계를 겹치면 23마이크로초가 걸리는 시간표"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const serial = scene.mode === "serial";
        const hazard = scene.mode === "hazard";
        const end = serial ? 32 : 23;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[600px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={LEFT - 8} y={COPY_Y + 19} textAnchor="end" fontSize={12} fontWeight={700} fill="#64748b">복사</text>
            <text x={LEFT - 8} y={COMPUTE_Y + 19} textAnchor="end" fontSize={12} fontWeight={700} fill="#64748b">계산</text>
            <Bars bars={serial ? SERIAL_COPY : OVERLAP_COPY} y={COPY_Y} mono={serial} dim={hazard ? 3 : undefined} />
            <Bars bars={serial ? SERIAL_COMPUTE : OVERLAP_COMPUTE} y={COMPUTE_Y} mono={serial} dim={hazard ? 1 : undefined} />
            {hazard && (
              <g>
                <rect x={tx(6)} y={COPY_Y - 1} width={tx(9) - tx(6)} height={BAR_H + 2} rx={3} fill="none" stroke="#dc2626" strokeWidth={1.25} strokeDasharray="3 2" />
                <text x={tx(7.6)} y={COPY_Y - 6} textAnchor="end" fontSize={12} fontWeight={700} fill="#dc2626">6 µs 시작 ✗</text>
                <line x1={tx(8)} x2={tx(8)} y1={COPY_Y - 4} y2={COMPUTE_Y + BAR_H + 4} stroke="#dc2626" strokeWidth={1} />
                <text x={tx(8.4)} y={COPY_Y - 6} textAnchor="start" fontSize={12} fontWeight={700} fill="#2563eb">8 µs 시작 ✓</text>
              </g>
            )}
            {!serial && !hazard && (
              <g fontSize={11} fill="#475569">
                {SPANS.map((span) => (
                  <g key={span.label}>
                    <line x1={tx(span.from) + 1} x2={tx(span.to) - 1} y1={COMPUTE_Y + BAR_H + 6} y2={COMPUTE_Y + BAR_H + 6} stroke="#475569" strokeWidth={1} />
                    <text x={(tx(span.from) + tx(span.to)) / 2} y={COMPUTE_Y + BAR_H + 18} textAnchor="middle">{span.label}</text>
                  </g>
                ))}
              </g>
            )}
            <line x1={LEFT} x2={RIGHT} y1={AXIS_Y + 8} y2={AXIS_Y + 8} stroke="#94a3b8" strokeWidth={1} />
            {ticks.map((t) => (
              <g key={t}>
                <line x1={tx(t)} x2={tx(t)} y1={AXIS_Y + 4} y2={AXIS_Y + 12} stroke="#94a3b8" strokeWidth={1} />
                <text x={tx(t)} y={AXIS_Y + 26} textAnchor="middle" fontSize={12} fontWeight={t === end ? 700 : 400} fill={t === end ? "#0f766e" : "#64748b"}>{t}</text>
              </g>
            ))}
            <line x1={tx(end)} x2={tx(end)} y1={COPY_Y - 2} y2={AXIS_Y + 8} stroke="#0f766e" strokeWidth={1} strokeDasharray="3 3" />
          </svg>
        );
      }}
    />
  );
}
