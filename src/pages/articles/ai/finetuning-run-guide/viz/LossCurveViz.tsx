import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: failures(9절). 손실 곡선 네 모양과 진단.
 * 곡선은 모양을 보이려고 수식으로 만든 가상 곡선이다(예상 형태, 실제 학습 결과가 아니다). 가로 0~250스텝(자료 1,200건 ÷ 16 × 3에폭 = 225스텝 가정), 세로 손실 0~4.
 */
const W = 460;
const H = 230;
const L = 44;
const R = 12;
const T = 14;
const B = 34;
const STEPS = 250;
const YMAX = 4;

const px = (s: number) => L + (s / STEPS) * (W - L - R);
const py = (v: number) => T + (1 - Math.min(v, YMAX) / YMAX) * (H - T - B);
const wiggle = (s: number, k: number) => 0.06 * Math.sin(s * 0.9 + k) + 0.04 * Math.sin(s * 2.3 + k * 3);

type Fn = (s: number) => number;
const path = (fn: Fn) =>
  Array.from({ length: 51 }, (_, i) => i * 5)
    .map((s, i) => `${i === 0 ? "M" : "L"}${px(s).toFixed(1)} ${py(fn(s)).toFixed(1)}`)
    .join(" ");

interface Curve {
  label: string;
  summary: string;
  note: string;
  train: Fn;
  val: Fn;
  marks: readonly { s: number; v: number; text: string; dx?: number; dy?: number }[];
}

const CURVES: readonly Curve[] = [
  {
    label: "정상",
    summary: "둘 다 내려가 나란히 감",
    note: "첫 손실은 1~3 근처에서 시작해 빠르게 내려가다 완만해지고, 검증 손실이 학습 손실보다 조금 위에서 같이 내려갑니다. 이 모양이 기준입니다.",
    train: (s) => 0.9 + 1.2 * Math.exp(-s / 45) + wiggle(s, 1),
    val: (s) => 1.0 + 1.1 * Math.exp(-s / 50),
    marks: [{ s: 6, v: 2.2, text: "첫 손실 1~3", dx: 8, dy: -6 }],
  },
  {
    label: "안 내려감",
    summary: "처음 값에서 가로로 감",
    note: "스텝이 지나도 손실이 처음 값에 머뭅니다. 학습률이 너무 낮거나, 어댑터가 모델에 붙지 않았거나, 손실이 걸리는 토큰이 거의 없는 경우를 순서대로 의심합니다.",
    train: (s) => 2.1 - 0.0008 * s + wiggle(s, 2),
    val: (s) => 2.15 - 0.0006 * s,
    marks: [{ s: 130, v: 2.5, text: "스텝이 가도 그대로", dx: -70, dy: -8 }],
  },
  {
    label: "갑자기 오름",
    summary: "한 스텝에서 위로 튐",
    note: "잘 내려가던 손실이 한 스텝에서 튀어 오릅니다. 학습률이 크거나, 16비트 수치가 넘쳤거나, 이상한 묶음이 하나 들어온 경우입니다. 기울기 노름 로그와 같이 봅니다.",
    train: (s) => (s < 120 ? 0.95 + 1.15 * Math.exp(-s / 45) + wiggle(s, 3) : 3.6 + 0.3 * Math.sin(s)),
    val: (s) => (s < 120 ? 1.05 + 1.1 * Math.exp(-s / 50) : 3.7),
    marks: [{ s: 120, v: 3.7, text: "튄 스텝", dx: -62, dy: 4 }],
  },
  {
    label: "검증만 오름",
    summary: "학습은 내려가고 검증은 위로",
    note: "학습 손실은 계속 내려가는데 검증 손실이 바닥을 찍고 다시 오릅니다. 외우기 시작한 것이므로 바닥 근처의 체크포인트를 쓰고, 에폭이나 중복 자료를 점검합니다.",
    train: (s) => 0.25 + 1.9 * Math.exp(-s / 55) + wiggle(s, 4) * 0.5,
    val: (s) => 0.95 + 1.2 * Math.exp(-s / 45) + 0.0000185 * Math.pow(Math.max(0, s - 90), 2) * 3,
    marks: [{ s: 90, v: 1.1, text: "검증 최저", dx: -64, dy: 30 }],
  },
];

const SCENES: readonly ShellScene[] = CURVES.map((c) => ({ label: c.label, summary: c.summary, note: c.note }));

export default function LossCurveViz() {
  return (
    <SceneShell
      eyebrow="학습 곡선"
      title="손실 곡선의 네 모양과 먼저 볼 곳"
      description="가로는 학습 스텝, 세로는 손실입니다. 실선은 학습 손실, 점선은 검증 손실이고 곡선은 모양을 보이려고 만든 가상 곡선입니다."
      note="예상 형태이며 실제 학습 결과가 아닙니다."
      ariaLabel="손실 곡선 네 모양 장면 선택"
      scenes={SCENES}
      render={(active) => {
        const c = CURVES[active];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${c.label} 손실 곡선`} className="h-auto w-full">
            {[0, 1, 2, 3, 4].map((v) => (
              <g key={v}>
                <line x1={L} x2={W - R} y1={py(v)} y2={py(v)} stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} />
                <text x={L - 6} y={py(v) + 4} textAnchor="end" fontSize={11} fill="currentColor" fillOpacity={0.7}>
                  {v}
                </text>
              </g>
            ))}
            {[0, 50, 100, 150, 200, 250].map((s) => (
              <text key={s} x={px(s)} y={H - 16} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>
                {s}
              </text>
            ))}
            <text x={(L + W - R) / 2} y={H - 3} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>
              스텝
            </text>
            <path d={path(c.train)} fill="none" stroke="#2563eb" strokeWidth={1.25} />
            <path d={path(c.val)} fill="none" stroke="#dc2626" strokeWidth={1.25} strokeDasharray="5 3" />
            <line x1={W - 140} x2={W - 118} y1={T + 8} y2={T + 8} stroke="#2563eb" strokeWidth={1.25} />
            <text x={W - 114} y={T + 12} fontSize={11} fill="currentColor">
              학습
            </text>
            <line x1={W - 78} x2={W - 56} y1={T + 8} y2={T + 8} stroke="#dc2626" strokeWidth={1.25} strokeDasharray="5 3" />
            <text x={W - 52} y={T + 12} fontSize={11} fill="currentColor">
              검증
            </text>
            {c.marks.map((m) => (
              <text key={m.text} x={px(m.s) + (m.dx ?? 0)} y={py(m.v) + (m.dy ?? 0)} fontSize={11} fontWeight={700} fill="currentColor">
                {m.text}
              </text>
            ))}
          </svg>
        );
      }}
    />
  );
}
