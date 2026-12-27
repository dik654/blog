import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mechanism — 가정한 두 상한(1TB/s, 1TFLOP/s)으로 그린 roofline.
 * 64 FLOP ÷ 768B = 1/12 FLOP/B → 10¹² B/s × 1/12 = 약 83.3GFLOP/s.
 * 두 상한이 만나는 점: 1TFLOP/s ÷ 1TB/s = 1 FLOP/B.
 * 가로·세로 모두 로그 눈금이며 눈금 한 칸이 4배다.
 */
const BW = 1000; // GB/s, 가정
const PEAK = 1000; // GFLOP/s, 가정
const AI = 1 / 12;
const ATTAIN = BW * AI;

const W = 400;
const H = 236;
const PL = 50;
const PR = 10;
const PT = 18;
const PB = 40;
const X_MIN = -5; // log2(1/32)
const X_MAX = 5; // log2(32)
const Y_MIN = Math.log2(PEAK / 32);
const Y_MAX = Math.log2(PEAK * 2);

const sx = (ai: number) => PL + ((Math.log2(ai) - X_MIN) / (X_MAX - X_MIN)) * (W - PL - PR);
const sy = (g: number) => H - PB - ((Math.log2(g) - Y_MIN) / (Y_MAX - Y_MIN)) * (H - PT - PB);

const X_TICKS: readonly (readonly [number, string])[] = [
  [1 / 16, "1/16"],
  [1 / 4, "1/4"],
  [1, "1"],
  [4, "4"],
  [16, "16"],
];
const Y_TICKS: readonly (readonly [number, string])[] = [
  [62.5, "62.5G"],
  [250, "250G"],
  [1000, "1T"],
];

const BAND = "#2563eb";
const ROOF = "#475569";
const POINT = "#d97706";
const GRID = "#e2e8f0";
const TEXT = "#64748b";

const SCENES = [
  { label: "두 상한", summary: "경사선 1 TB/s · 수평선 1 TFLOP/s", note: "파란 경사선은 대역폭이 정하는 상한이다. 1바이트당 연산 수가 많을수록 같은 1 TB/s에서 가능한 계산 속도가 비례해 오른다. 회색 수평선은 연산 상한 1 TFLOP/s다. 두 값은 연습용 가정이다." },
  { label: "덧셈 64번의 위치", summary: "1/12 FLOP/B → 약 83.3 GFLOP/s", note: "연산 집약도 1/12에서 위로 올라가면 파란 경사선에 먼저 닿는다. 10¹² B/s × 1/12 FLOP/B ≈ 83.3 GFLOP/s다. 1 TFLOP/s보다 작으므로 이상적인 정상 상태에서는 전송 속도가 먼저 한계에 닿는다." },
  { label: "두 상한이 만나는 점", summary: "1TFLOP/s ÷ 1TB/s = 1 FLOP/B", note: "두 선이 만나는 연산 집약도 1 FLOP/B가 교점(ridge point)이다. 왼쪽에서는 경사선이, 오른쪽에서는 수평선이 처리량 상한을 정한다." },
  { label: "점의 이동", summary: "전송량 증가와 캐시 재사용", note: "같은 연산에서 실제 전송량이 늘면 연산 집약도가 줄어 점이 왼쪽으로 간다. 캐시 재사용으로 HBM 전송량이 줄면 HBM 기준의 점은 오른쪽으로 갈 수 있다. 화살표는 방향만 나타낸다." },
] as const;

export default function RooflineCeilingViz() {
  return (
    <SceneShell
      eyebrow="루프라인의 두 상한"
      title="1/12 FLOP/B에서는 어느 선에 먼저 닿을까?"
      description="가로축은 1바이트당 연산 수인 연산 집약도(FLOP/B)이고 세로축은 가능한 계산 속도(FLOP/s)다. 두 축 모두 한 칸마다 값이 네 배가 되는 로그 눈금이다. 낮은 쪽이 처리량 상한이다."
      note="83.3 GFLOP/s는 장치가 최대 속도로 일할 때의 상한이다. 64개만 맡긴 실제 커널에는 요청을 시작하고 메모리 응답을 기다리는 시간도 든다."
      ariaLabel="루프라인에서 연산 집약도 1/12일 때의 처리량 상한과 두 선의 교점"
      scenes={SCENES}
      render={(active) => {
        const xRidge = sx(PEAK / BW);
        const yPeak = sy(PEAK);
        const px = sx(AI);
        const py = sy(ATTAIN);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {X_TICKS.map(([v, label]) => (
              <g key={label}>
                <line x1={sx(v)} x2={sx(v)} y1={PT} y2={H - PB} stroke={GRID} strokeWidth={1} />
                <text x={sx(v)} y={H - PB + 14} textAnchor="middle" fontSize={11} fill={TEXT}>{label}</text>
              </g>
            ))}
            {Y_TICKS.map(([v, label]) => (
              <g key={label}>
                <line x1={PL} x2={W - PR} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1} />
                <text x={PL - 6} y={sy(v) + 3.5} textAnchor="end" fontSize={11} fill={TEXT}>{label}</text>
              </g>
            ))}
            <text x={(PL + W - PR) / 2} y={H - 6} textAnchor="middle" fontSize={11} fill={TEXT}>연산 집약도 (FLOP/B)</text>
            <text x={12} y={PT + 4} fontSize={11} fill={TEXT}>FLOP/s</text>
            <line x1={PL} x2={W - PR} y1={H - PB} y2={H - PB} stroke="#94a3b8" strokeWidth={1} />

            <line x1={sx(1 / 32)} y1={sy(BW / 32)} x2={xRidge} y2={yPeak} stroke={BAND} strokeWidth={1.25} />
            <line x1={xRidge} y1={yPeak} x2={sx(32)} y2={sy(BW * 32)} stroke={BAND} strokeWidth={1} strokeDasharray="3 3" opacity={0.6} />
            <line x1={sx(1 / 32)} y1={yPeak} x2={xRidge} y2={yPeak} stroke={ROOF} strokeWidth={1} strokeDasharray="3 3" opacity={0.6} />
            <line x1={xRidge} y1={yPeak} x2={W - PR} y2={yPeak} stroke={ROOF} strokeWidth={1.25} />
            <text x={sx(1 / 4) - 4} y={sy(BW / 4) - 6} textAnchor="end" fontSize={11} fontWeight={700} fill={BAND}>1TB/s 상한</text>
            <text x={W - PR} y={yPeak - 7} textAnchor="end" fontSize={11} fontWeight={700} fill={ROOF}>계산 1TFLOP/s</text>

            {active >= 1 && (
              <g>
                <line x1={px} x2={px} y1={H - PB} y2={py} stroke={POINT} strokeWidth={1} strokeDasharray="2 2" />
                <circle cx={px} cy={py} r={4.5} fill={POINT} />
                <text x={px - 8} y={py - 10} textAnchor="end" fontSize={11.5} fontWeight={700} fill={POINT}>1/12 → 약 83.3G</text>
              </g>
            )}
            {active >= 2 && (
              <g>
                <circle cx={xRidge} cy={yPeak} r={4.5} fill="none" stroke={ROOF} strokeWidth={1.25} />
                <text x={xRidge + 8} y={yPeak + 16} fontSize={11.5} fontWeight={700} fill={ROOF}>ridge point 1 FLOP/B</text>
              </g>
            )}
            {active === 3 && (
              <g>
                <line x1={px - 8} y1={py} x2={px - 30} y2={py} stroke={POINT} strokeWidth={1.25} />
                <path d={`M ${px - 30} ${py} l 5 -3.5 v 7 z`} fill={POINT} />
                <text x={px - 34} y={py + 4} textAnchor="end" fontSize={11} fill={POINT}>byte↑</text>
                <line x1={px + 8} y1={py} x2={px + 30} y2={py} stroke={POINT} strokeWidth={1.25} />
                <path d={`M ${px + 30} ${py} l -5 -3.5 v 7 z`} fill={POINT} />
                <text x={px + 34} y={py + 4} fontSize={11} fill={POINT}>캐시 재사용(HBM 기준)</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
