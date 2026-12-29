import SceneShell from "./SceneShell";

/**
 * 본문 대응: #time-step — 한 step 동안 가장 빠른 파동이 cell 길이의 몇 배를 가는지가 Courant number C다.
 * |u|+c = 30 + 330 = 360m/s, Δx = 0.01m.
 * 10μs → 3.6mm (C 0.36) · 13.9μs → 5.0mm (C 0.5) · 30μs(가정) → 10.8mm (C 1.08).
 * 0.5cm cell(가정): 0.5 × 0.005 ÷ 360 = 6.94μs → 1ms ÷ 6.94μs = 144 step.
 */
const SPEED = 360;
const CELL_MM = 10;
const UNIT = 80; // SVG에서 1cm(한 cell)의 길이
const X0 = 20;
const Y = 58;
const H = 44;

const SCENES = [
  { label: "첫 단계 10µs", summary: "3.6mm · C = 0.36", dtUs: 10, note: "360m/s에 0.00001초를 곱하면 0.0036m다. 3.6mm는 셀 길이 10mm의 0.36배다. 쿠랑수 0.36은 목표 0.5 안에 든다." },
  { label: "상한 약 13.9µs", summary: "5.0mm · C = 0.5", dtUs: 0.5 * 0.01 / SPEED * 1e6, note: "목표 쿠랑수 0.5는 한 단계에 셀 길이의 절반까지만 간다는 뜻이다. 0.5×0.01÷360초, 곧 약 13.9µs 동안 신호가 점선까지 5mm를 간다. 그래서 10µs를 골랐다." },
  { label: "30µs씩 가면 어떨까?", summary: "10.8mm · C = 1.08", dtUs: 30, note: "신호가 10.8mm를 가서 한 칸을 넘는다. 쿠랑수 1.08은 목표의 두 배보다 크다. 한 번에 참조하는 이웃 범위보다 멀리 가면 계산이 실제 전파를 따라가지 못할 수 있다." },
  { label: "셋째 칸이 절반 길이라면?", summary: "약 6.9µs씩 144단계", dtUs: 0, note: "셋째 칸이 0.5cm라면 시간 간격은 0.5×0.005÷360초로 제한된다. 모든 칸에 이 상한을 반올림하지 않고 쓰면 1ms에 144단계가 든다. 10µs를 쓰면 셋째 칸에서 쿠랑수가 0.72가 된다." },
] as const;

function fmt(value: number) {
  return value.toFixed(1);
}

function Reach({ dtUs }: { dtUs: number }) {
  const mm = SPEED * dtUs * 1e-3; // m/s × μs = μm → mm
  const courant = mm / CELL_MM;
  const end = X0 + UNIT + courant * UNIT;
  const over = courant > 0.5 + 1e-9;
  const color = over ? "#dc2626" : "#2563eb";
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={X0 + i * UNIT} y={Y} width={UNIT} height={H} fill={i === 1 ? "#eff6ff" : "#f8fafc"} stroke="#94a3b8" strokeWidth={1} />
          <text x={X0 + i * UNIT + UNIT / 2} y={Y + H / 2 + 4} textAnchor="middle" fontSize={15} fontWeight={700} fill="#334155">C{i + 1}</text>
        </g>
      ))}
      <line x1={X0 + 1.5 * UNIT} x2={X0 + 1.5 * UNIT} y1={Y - 22} y2={Y} stroke="#0f766e" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={X0 + 1.5 * UNIT} x2={X0 + 1.5 * UNIT} y1={Y + H} y2={Y + H + 8} stroke="#0f766e" strokeWidth={1} strokeDasharray="3 3" />
      <text x={X0 + 1.5 * UNIT} y={Y + H + 22} textAnchor="middle" fontSize={14} fill="#0f766e">C = 0.5</text>
      <text x={X0 + 2 * UNIT + 6} y={Y + H + 22} textAnchor="start" fontSize={14} fill="#64748b">C = 1</text>
      <line x1={X0 + UNIT} x2={end} y1={Y - 16} y2={Y - 16} stroke={color} strokeWidth={1.25} />
      <circle cx={X0 + UNIT} cy={Y - 16} r={2.5} fill={color} />
      <path d={`M ${end} ${Y - 16} l -6 -4 v 8 z`} fill={color} />
      <text x={X0 + UNIT} y={Y - 30} fontSize={15} fontWeight={700} fill={color}>
        {`${fmt(mm)}mm · C = ${courant.toFixed(2)}`}
      </text>
      <text x={180} y={Y + H + 44} textAnchor="middle" fontSize={14} fill="#64748b">한 칸의 길이는 10mm다.</text>
    </>
  );
}

const WIDTHS = [1, 1, 0.5, 1] as const;

function MinCell() {
  const widths: readonly number[] = WIDTHS;
  const starts = widths.reduce<number[]>((acc, w, i) => [...acc, i === 0 ? 40 : acc[i - 1] + widths[i - 1] * UNIT], []);
  const limits = widths.map((w) => (0.5 * w * 0.01) / SPEED * 1e6);
  const min = Math.min(...limits);
  return (
    <>
      {widths.map((w, i) => {
        const tight = limits[i] === min;
        return (
          <g key={i}>
            <rect x={starts[i]} y={Y - 30} width={w * UNIT} height={H + 12} fill={tight ? "#fef2f2" : "#f8fafc"} stroke={tight ? "#dc2626" : "#94a3b8"} strokeWidth={1} />
            <text x={starts[i] + (w * UNIT) / 2} y={Y - 8} textAnchor="middle" fontSize={15} fontWeight={700} fill="#334155">C{i + 1}</text>
            <text x={starts[i] + (w * UNIT) / 2} y={Y + 10} textAnchor="middle" fontSize={13} fill="#64748b">{w === 1 ? "1cm" : "0.5cm"}</text>
            <text x={starts[i] + (w * UNIT) / 2} y={Y + H + 2} textAnchor="middle" fontSize={14} fontWeight={tight ? 700 : 400} fill={tight ? "#dc2626" : "#64748b"}>{`${fmt(limits[i])}μs`}</text>
          </g>
        );
      })}
      <text x={180} y={Y + H + 28} textAnchor="middle" fontSize={15} fontWeight={700} fill="#dc2626">{`전체 Δt ≈ ${fmt(min)}μs`}</text>
      <text x={180} y={Y + H + 48} textAnchor="middle" fontSize={14} fill="#64748b">{`1ms ÷ (1ms / 144) = ${Math.round(1000 / min)}단계`}</text>
    </>
  );
}

export default function CflReachViz() {
  return (
    <SceneShell
      eyebrow="쿠랑수와 길이"
      title="한 단계에 파동은 얼마나 갈까"
      description="가장 빠른 신호가 360m/s로 가는 거리를 길이 1cm인 셀 위에 그렸다. 이동 거리를 셀 길이로 나눈 값이 쿠랑수 C다."
      note="화살표는 둘째 칸 왼쪽 면에서 출발한다. 30µs와 길이 0.5cm인 셀은 한계를 보이기 위한 가정이다. 일차원 압축성 유동의 명시적 계산에 한정한 예다."
      ariaLabel="시간 간격에 따른 신호의 이동 거리와 가장 짧은 셀에 맞춰 시간 간격을 줄이는 예"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 160" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active < 3 ? <Reach dtUs={SCENES[active].dtUs} /> : <MinCell />}
        </svg>
      )}
    />
  );
}
