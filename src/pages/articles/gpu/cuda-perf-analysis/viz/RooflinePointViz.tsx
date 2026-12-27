import SceneShell from "./SceneShell";

/**
 * 본문 대응: #throughput-ledger 두 번째 공식 — P ≤ min(P_compute, I·B_memory).
 * 고정 fixture: F=120GFLOPs, Q=160GB → I=0.75 FLOP/B, B=3TB/s → memory roof 2.25TFLOP/s,
 * achieved = 120GFLOPs ÷ 0.06s = 2TFLOP/s (2 ÷ 2.25 ≈ 0.89).
 * L2 hit 0.8 가정(본문 #counter-correlation): Q≈40GB → I=3 → memory roof 9TFLOP/s.
 * P_compute는 본문에 값이 없으므로 높이를 그리지 않는다.
 */
const B_MEMORY = 3;

const W = 360;
const H = 212;
const X0 = 46;
const X1 = 340;
const Y0 = 176;
const Y1 = 22;

const NOW_I = 120 / 160;
const NOW_ROOF = NOW_I * B_MEMORY;
const NOW_ACHIEVED = 120 / 60;
const NEXT_I = 120 / 40;
const NEXT_ROOF = NEXT_I * B_MEMORY;

/** 앞 네 장면은 0.75 근처를 크게 보고, 마지막 장면만 I=3까지 축을 넓힌다. */
type Axis = { iMax: number; pMax: number; iTicks: readonly number[]; pTicks: readonly number[] };
const NEAR: Axis = { iMax: 1.1, pMax: 3.3, iTicks: [0, 0.25, 0.5, 0.75, 1], pTicks: [0, 1, 2, 3] };
const WIDE: Axis = { iMax: 3.5, pMax: 10.5, iTicks: [0, 1, 2, 3], pTicks: [0, 3, 6, 9] };

const SCENES = [
  {
    label: "메모리가 허용하는 상한은 직선으로 올라간다",
    summary: "P의 상한 = I × 3 TB/s",
    note: "연산 집약도 I는 실제로 옮긴 바이트당 유효 연산 횟수다. 대역폭이 3 TB/s로 같다면 집약도가 커질수록 초당 연산 횟수의 상한도 비례해서 올라간다. 그래서 직선이 원점에서 출발한다.",
  },
  {
    label: "현재 커널의 위치",
    summary: "120 GFLOP ÷ 160 GB = 0.75 FLOP/B",
    note: "예제에서는 I가 0.75다. 그 자리에서 세로로 올라가 직선과 만나는 높이 0.75 × 3 = 2.25 TFLOP/s가 메모리가 허용하는 상한이다.",
  },
  {
    label: "연산 속도가 메모리 상한에 가깝다",
    summary: "2 ÷ 2.25 ≈ 0.89",
    note: "60 ms에 120 GFLOP을 처리하면 초당 2 TFLOP이다. 상한 2.25 TFLOP/s의 약 89%다. 상한에 가까운 이유는 따로 살펴야 한다.",
  },
  {
    label: "연산기의 상한",
    summary: "P ≤ min(P_compute, I·B)",
    note: "연산기의 상한은 정밀도와 명령 경로가 정해지면 수평선으로 그릴 수 있다. 이 예에서는 값이 주어지지 않아 선을 그리지 않았다. 같은 집약도에서는 두 상한 중 낮은 쪽에 먼저 닿는다.",
  },
  {
    label: "L2 적중률이 0.8로 오르면 어떻게 될까?",
    summary: "40 GB → I = 3 → 상한 9 TFLOP/s",
    note: "L2에 200 GB를 요청하고 적중률만 0.8로 올랐다면 DRAM 전송량은 약 40 GB다. I는 120 ÷ 40 = 3이고 메모리 쪽 상한은 9 TFLOP/s다. 실제 속도는 다시 재야 해서 점을 찍지 않았다. 연산기의 상한이 9보다 낮다면 그쪽에 먼저 닿는다.",
  },
] as const;

export default function RooflinePointViz() {
  return (
    <SceneShell
      eyebrow="루프라인에서 읽는 성능 상한"
      title="커널이 낼 수 있는 속도와 예제의 속도를 비교한다"
      description="가로축은 바이트당 유효 연산 횟수(I), 세로축은 초당 연산 횟수다. 계산을 위해 최대 대역폭 3 TB/s, 연산량 120 GFLOP, 전송량 160 GB, 시간 60 ms를 가정했다."
      ariaLabel="집약도 0.75 FLOP/B일 때 상한 2.25와 연산 속도 2 TFLOP/s, L2 적중률 0.8일 때 집약도 3과 상한 9 TFLOP/s"
      scenes={SCENES}
      render={(active) => {
        const axis = active === 4 ? WIDE : NEAR;
        const sx = (i: number) => X0 + (i / axis.iMax) * (X1 - X0);
        const sy = (p: number) => Y0 - (p / axis.pMax) * (Y0 - Y1);
        const roofLabelI = axis.iMax * 0.32;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#94a3b8" strokeWidth={1} />
            <line x1={X0} y1={Y0} x2={X0} y2={Y1} stroke="#94a3b8" strokeWidth={1} />
            {axis.iTicks.map((i) => (
              <text key={i} x={sx(i)} y={Y0 + 14} textAnchor="middle" fontSize={10} fontWeight={i === NOW_I && active >= 1 ? 700 : 400} fill={i === NOW_I && active >= 1 ? "#2563eb" : "#64748b"}>{i}</text>
            ))}
            <text x={X1} y={Y0 + 30} textAnchor="end" fontSize={10} fill="#64748b">I (FLOP/byte)</text>
            <text x={X0 - 6} y={Y1 - 8} fontSize={10} fill="#64748b">P (TFLOP/s)</text>
            {axis.pTicks.map((p) => (
              <text key={p} x={X0 - 6} y={sy(p) + 3} textAnchor="end" fontSize={10} fill="#64748b">{p}</text>
            ))}
            {active === 4 && <text x={X0 + 4} y={Y0 + 30} fontSize={9} fill="#64748b">축 범위를 I=3까지 넓힘</text>}

            <line x1={sx(0)} y1={sy(0)} x2={sx(axis.iMax)} y2={sy(Math.min(axis.iMax * B_MEMORY, axis.pMax))} stroke="#7c3aed" strokeWidth={1.25} />
            <text x={sx(roofLabelI) + 10} y={sy(roofLabelI * B_MEMORY) + 6} fontSize={10} fontWeight={700} fill="#7c3aed">메모리 상한 = I × 3</text>

            {active >= 1 && (
              <g>
                <line x1={sx(NOW_I)} y1={Y0} x2={sx(NOW_I)} y2={sy(NOW_ROOF)} stroke="#2563eb" strokeWidth={1} strokeDasharray="3 3" />
                <circle cx={sx(NOW_I)} cy={sy(NOW_ROOF)} r={3.5} fill="#ffffff" stroke="#7c3aed" strokeWidth={1.25} />
                {active < 4 && <text x={sx(NOW_I) - 8} y={sy(NOW_ROOF) - 4} textAnchor="end" fontSize={10} fontWeight={700} fill="#7c3aed">상한 2.25</text>}
              </g>
            )}

            {active >= 2 && (
              <g>
                <circle cx={sx(NOW_I)} cy={sy(NOW_ACHIEVED)} r={4} fill="#2563eb" />
                {active < 4 && <text x={sx(NOW_I) + 9} y={sy(NOW_ACHIEVED) + 8} fontSize={10} fontWeight={700} fill="#2563eb">속도 2 (약 89%)</text>}
                {active === 4 && <text x={sx(NOW_I) + 8} y={sy(NOW_ACHIEVED) + 4} fontSize={9} fill="#2563eb">상한 2.25 · 속도 2</text>}
              </g>
            )}

            {active === 3 && (
              <g>
                <rect x={X0 + 10} y={Y1 + 2} width={150} height={32} rx={6} fill="#ffffff" stroke="#d97706" strokeWidth={1} strokeDasharray="4 3" />
                <text x={X0 + 85} y={Y1 + 15} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309">연산기 상한 값 미정</text>
                <text x={X0 + 85} y={Y1 + 28} textAnchor="middle" fontSize={9} fill="#64748b">수평 상한, 높이는 그리지 않음</text>
              </g>
            )}

            {active === 4 && (
              <g>
                <line x1={sx(NEXT_I)} y1={Y0} x2={sx(NEXT_I)} y2={sy(NEXT_ROOF)} stroke="#0f766e" strokeWidth={1} strokeDasharray="3 3" />
                <circle cx={sx(NEXT_I)} cy={sy(NEXT_ROOF)} r={3.5} fill="#ffffff" stroke="#0f766e" strokeWidth={1.25} />
                <text x={sx(NEXT_I) - 8} y={sy(NEXT_ROOF) - 2} textAnchor="end" fontSize={10} fontWeight={700} fill="#0f766e">상한 9</text>
                <line x1={sx(NOW_I) + 6} y1={Y0 - 10} x2={sx(NEXT_I) - 6} y2={Y0 - 10} stroke="#0f766e" strokeWidth={1} />
                <polygon points={`${sx(NEXT_I) - 6},${Y0 - 13} ${sx(NEXT_I)},${Y0 - 10} ${sx(NEXT_I) - 6},${Y0 - 7}`} fill="#0f766e" />
                <text x={(sx(NOW_I) + sx(NEXT_I)) / 2} y={Y0 - 15} textAnchor="middle" fontSize={9} fill="#0f766e">160 → 40 GB 가정 · 속도는 재측정</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
