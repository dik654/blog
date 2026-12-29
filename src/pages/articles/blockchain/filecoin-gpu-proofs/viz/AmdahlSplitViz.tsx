import SceneShell from "./SceneShell";

/**
 * 본문 대응: #accelerator-split — f=0.4, s=4 (설명용 수치).
 * 남는 시간 = (1−f) + f/s = 0.6 + 0.1 = 0.7 → S ≤ 1/0.7 ≈ 1.43배.
 * s가 한없이 커져도 남는 시간은 0.6 → 1/0.6 ≈ 1.67배를 넘지 못한다 (같은 식의 산술).
 */
const F = 0.4;
const S = 4;
const REST = 1 - F; // 0.6

const X0 = 16;
const SPAN = 328;
const px = (t: number) => X0 + t * SPAN;
const BAR_Y = 40;
const BAR_H = 34;

const GRAY = "#64748b";
const VIOLET = "#7c3aed";
const MUTED = "#94a3b8";

const SCENES = [
  { label: "기존 실행 시간을 둘로 나눈다", summary: "1 = 0.6 + 0.4", accel: F, note: "기존 CPU 실행 시간을 1로 둔다. 그중 GPU로 처리할 수 있는 몫은 40%(f = 0.4)다. 나머지 60%는 캐시 입출력과 회로 합성, 검증에 쓴다." },
  { label: "한 구간만 네 배 빨라지면", summary: "0.6 + 0.4/4 = 0.7 → 약 1.43배", accel: F / S, note: "GPU로 옮긴 구간이 네 배 빨라지면(s = 4) 이 부분에 걸리는 시간이 0.4에서 0.1로 준다. 전체 시간은 0.7이므로 전체 속도는 최대 약 1.43배다." },
  { label: "그 구간이 거의 사라지면", summary: "남은 0.6 → 1/0.6 ≈ 1.67배", accel: 0, note: "s가 커져 보라색 구간이 0에 가까워져도 회색 구간은 0.6이다. 이 예시에서 전체 속도는 약 1.67배가 한계다. 파일코인의 실제 비율은 작업에 따라 달라진다." },
] as const;

export default function AmdahlSplitViz() {
  return (
    <SceneShell
      eyebrow="일부만 가속할 때"
      title="가속하지 못한 부분이 전체 속도의 한계를 정한다"
      description="기존 시간에서 GPU에 맡기는 비중을 f, 그 구간이 빨라진 배수를 s라 한다. 예시에서는 f = 0.4, s = 4다."
      ariaLabel="기존 시간 1에서 0.6을 남겨 두고 0.4만 줄였을 때의 전체 시간과 속도의 한계"
      scenes={SCENES}
      render={(active) => {
        const accel = SCENES[active].accel;
        const total = REST + accel;
        return (
          <svg viewBox="0 0 360 150" className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={BAR_Y - 22} fontSize={13} fontWeight={700} fill="#334155">{active === 0 ? "기존 CPU 실행" : "일부를 GPU로 처리"}</text>
            <rect x={px(0)} y={BAR_Y} width={px(1) - px(0)} height={BAR_H} rx={3} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 2" />
            <rect x={px(0) + 0.5} y={BAR_Y + 0.5} width={px(REST) - px(0) - 1} height={BAR_H - 1} rx={3} fill={GRAY} fillOpacity={0.8} />
            <text x={(px(0) + px(REST)) / 2} y={BAR_Y + 15} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">그대로인 몫 0.6</text>
            <text x={(px(0) + px(REST)) / 2} y={BAR_Y + 28} textAnchor="middle" fontSize={13} fill="#ffffff">입출력 · 회로 합성 · 검증</text>
            {accel > 0 && (
              <rect x={px(REST) + 0.5} y={BAR_Y + 0.5} width={px(REST + accel) - px(REST) - 1} height={BAR_H - 1} rx={3} fill={VIOLET} fillOpacity={0.8} />
            )}
            {accel > 0 && (
              <text x={(px(REST) + px(REST + accel)) / 2} y={BAR_Y + 21} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">{accel === F ? "가속할 몫 0.4" : "0.1"}</text>
            )}
            {active > 0 && (
              <text x={(px(REST + accel) + px(1)) / 2} y={BAR_Y + 21} textAnchor="middle" fontSize={13} fill={MUTED}>{active === 1 ? "절약한 0.3" : "0.4 → 거의 0"}</text>
            )}
            <line x1={px(total)} x2={px(total)} y1={BAR_Y - 5} y2={BAR_Y + BAR_H + 8} stroke="#334155" strokeWidth={1} />
            <text x={px(total)} y={BAR_Y - 8} textAnchor={active === 0 ? "end" : "middle"} fontSize={13} fontWeight={700} fill="#334155">합계 {total.toFixed(1)}</text>
            {[0, 0.6, 1].map((t) => (
              <text key={t} x={px(t)} y={BAR_Y + BAR_H + 18} textAnchor={t === 0 ? "start" : t === 1 ? "end" : "middle"} fontSize={13} fill={GRAY}>{t}</text>
            ))}
            <text x={180} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={active === 0 ? GRAY : VIOLET}>
              {active === 0 && "기존 속도 = 1배"}
              {active === 1 && "S ≤ 1 / 0.7 ≈ 1.43배"}
              {active === 2 && "S < 1 / 0.6 ≈ 1.67배"}
            </text>
          </svg>
        );
      }}
    />
  );
}
