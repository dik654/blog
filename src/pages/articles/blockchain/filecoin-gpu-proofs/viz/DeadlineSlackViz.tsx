import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release-gate — D=100분, queue 10 + execution p95 60 + verify 5 = 75분,
 * retry 15 + ops 5 = 20분 → 95분, slack 5분. Candidate p95 66분이면 101분 → slack −1분.
 */
const D = 100;
const MAX = 110;

const X0 = 16;
const SPAN = 328;
const px = (m: number) => X0 + (m / MAX) * SPAN;
const BAR_Y = 46;
const BAR_H = 34;

interface Part {
  key: string;
  label: string;
  min: number;
  color: string;
}

const base = (p95: number): readonly Part[] => [
  { key: "queue", label: "대기", min: 10, color: "#64748b" },
  { key: "exec", label: "실행 p95", min: p95, color: "#7c3aed" },
  { key: "verify", label: "검증", min: 5, color: "#0f766e" },
  { key: "retry", label: "재시도", min: 15, color: "#d97706" },
  { key: "ops", label: "운영", min: 5, color: "#b45309" },
];

const SCENES = [
  { label: "대기·실행·검증", summary: "10 + 60 + 5 = 75분", parts: 3, p95: 60, note: "자원을 기다리는 시간의 95백분위수는 10분이다. 입출력과 단계 조정을 포함한 실행 시간의 95백분위수(p95)가 60분이고 별도 검증에 5분이 걸리면 합계는 75분이다." },
  { label: "재시도와 운영까지", summary: "75 + 15 + 5 = 95분 → 5분 남음", parts: 5, p95: 60, note: "다른 경로로 한 번 이상 다시 시도할 시간 15분과 지연의 변동에 대비한 운영 여유 5분을 더 잡는다. 100분까지 5분이 남으므로 시간 조건을 충족한다." },
  { label: "실행 p95가 66분이면", summary: "101분 → 1분 초과", parts: 5, p95: 66, note: "실행 시간의 95백분위수가 6분 늘면 마감을 1분 넘긴다. 평균 커널 시간이 줄어도 후보를 채택하지 않는다. 여기서 쓴 값은 예시다. 실제 마감은 네트워크 설정에서 확인한다." },
] as const;

export default function DeadlineSlackViz() {
  return (
    <SceneShell
      eyebrow="마감 여유"
      title="마감까지 몇 분이나 남을까"
      description="가로축은 분이다. 대기·실행·검증에 필요한 시간에 재시도와 운영에 쓸 여유를 더한다. 예시의 마감선 D는 100분이다."
      ariaLabel="대기와 실행, 검증, 재시도, 운영에 쓸 시간을 더해 마감인 100분과 비교한 결과"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const parts = base(scene.p95).slice(0, scene.parts);
        const starts = parts.map((_, i) => parts.slice(0, i).reduce<number>((sum, p) => sum + p.min, 0));
        const total = parts.reduce<number>((sum, p) => sum + p.min, 0);
        const slack = D - total;
        const over = slack < 0;
        return (
          <svg viewBox="0 0 360 156" className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {parts.map((p, i) => {
              const x = px(starts[i]);
              const w = px(starts[i] + p.min) - x;
              const narrow = w < 34;
              return (
                <g key={p.key}>
                  <rect x={x + 0.5} y={BAR_Y} width={w - 1} height={BAR_H} rx={3} fill={p.color} fillOpacity={0.82} />
                  <text x={x + w / 2} y={BAR_Y + 15} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">{p.min}</text>
                  {!narrow && <text x={x + w / 2} y={BAR_Y + 30} textAnchor="middle" fontSize={13} fill="#ffffff">{p.label}</text>}
                  {narrow && <text x={x + w / 2} y={BAR_Y + BAR_H + 15} textAnchor="middle" fontSize={13} fill={p.color}>{p.label}</text>}
                </g>
              );
            })}
            {!over && slack > 0 && active > 0 && (
              <rect x={px(total) + 0.5} y={BAR_Y} width={px(D) - px(total) - 1} height={BAR_H} rx={2} fill="#16a34a" fillOpacity={0.18} stroke="#16a34a" strokeWidth={1} />
            )}
            {over && (
              <rect x={px(D)} y={BAR_Y - 4} width={px(total) - px(D)} height={BAR_H + 8} fill="none" stroke="#dc2626" strokeWidth={1.25} />
            )}
            <line x1={px(D)} x2={px(D)} y1={BAR_Y - 22} y2={BAR_Y + BAR_H + 4} stroke="#334155" strokeWidth={1.25} />
            <text x={px(D)} y={BAR_Y - 26} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">D = 100</text>
            {[0, 25, 50, 75, 100].map((t) => (
              <text key={t} x={px(t)} y={BAR_Y + BAR_H + 34} textAnchor={t === 0 ? "start" : "middle"} fontSize={13} fill="#64748b">{t}</text>
            ))}
            <text x={px(MAX)} y={BAR_Y + BAR_H + 34} textAnchor="end" fontSize={13} fill="#64748b">분</text>
            <text x={180} y={148} textAnchor="middle" fontSize={13} fontWeight={700} fill={over ? "#dc2626" : active === 0 ? "#64748b" : "#16a34a"}>
              {active === 0 && "쌓은 시간 75분 · 아직 여유를 넣지 않음"}
              {active === 1 && "100 − 95 = 5분 · 통과"}
              {active === 2 && "100 − 101 = −1분 · 보류"}
            </text>
          </svg>
        );
      }}
    />
  );
}
