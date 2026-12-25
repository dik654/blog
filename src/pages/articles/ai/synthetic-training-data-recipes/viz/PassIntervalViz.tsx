/**
 * 본문 대응: sample-review 절. 표본 150건의 합격률과 95% 구간(정규 근사)을 목표 90% 선과 견준다(설명용 가정).
 * 숫자는 ../../synthetic-training-data-recipes.tsx 머리 주석과 같다: 첫 라운드 129건 86%(80.4~91.6), 둘째 라운드 138건 92%(87.7~96.3).
 */
const AXIS_MIN = 75;
const AXIS_MAX = 100;
const X0 = 24;
const X1 = 296;
const x = (v: number) => X0 + ((v - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * (X1 - X0);

const ROWS: readonly { name: string; y: number; lo: number; mid: number; hi: number }[] = [
  { name: "첫 라운드 129/150", y: 52, lo: 80.4, mid: 86, hi: 91.6 },
  { name: "둘째 라운드 138/150", y: 112, lo: 87.7, mid: 92, hi: 96.3 },
];
const TICKS = [75, 80, 85, 90, 95, 100];

export default function PassIntervalViz() {
  return (
    <figure data-viz="pass-interval" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-2 text-base font-bold leading-7">합격률의 95% 구간이 목표 90%를 걸치는가(가정)</figcaption>
      <svg viewBox="0 0 320 160" className="h-auto w-full" role="img" aria-label="첫 라운드 합격률 86퍼센트 구간 80.4에서 91.6, 둘째 라운드 92퍼센트 구간 87.7에서 96.3, 목표 90퍼센트 선">
        <line x1={x(90)} y1={22} x2={x(90)} y2={132} className="stroke-destructive" strokeWidth={1.25} strokeDasharray="4 3" />
        <text x={x(90)} y={14} textAnchor="middle" fontSize={11} className="fill-destructive">목표 90%</text>
        {ROWS.map((r) => (
          <g key={r.name}>
            <text x={X0} y={r.y - 14} fontSize={11} className="fill-foreground">{r.name}</text>
            <line x1={x(r.lo)} y1={r.y} x2={x(r.hi)} y2={r.y} className="stroke-primary" strokeWidth={1.25} />
            <line x1={x(r.lo)} y1={r.y - 6} x2={x(r.lo)} y2={r.y + 6} className="stroke-primary" strokeWidth={1.25} />
            <line x1={x(r.hi)} y1={r.y - 6} x2={x(r.hi)} y2={r.y + 6} className="stroke-primary" strokeWidth={1.25} />
            <circle cx={x(r.mid)} cy={r.y} r={4} className="fill-primary" />
            <text x={x(r.lo)} y={r.y + 20} textAnchor="middle" fontSize={10} className="fill-muted-foreground">{r.lo}</text>
            <text x={x(r.mid)} y={r.y + 20} textAnchor="middle" fontSize={10} className="fill-foreground">{r.mid}</text>
            <text x={x(r.hi)} y={r.y + 20} textAnchor="middle" fontSize={10} className="fill-muted-foreground">{r.hi}</text>
          </g>
        ))}
        <line x1={X0} y1={140} x2={X1} y2={140} className="stroke-muted-foreground" strokeWidth={1} />
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={x(t)} y1={140} x2={x(t)} y2={144} className="stroke-muted-foreground" strokeWidth={1} />
            <text x={x(t)} y={156} textAnchor="middle" fontSize={10} className="fill-muted-foreground">{t}</text>
          </g>
        ))}
      </svg>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">점은 표본 합격률이고 가로선은 95% 구간입니다. 첫 라운드는 점이 90% 아래에 있고, 둘째 라운드는 점이 위에 있어도 구간의 아래쪽이 90% 아래라서 150건으로는 목표를 넘었다고 단정하기 어렵습니다.</p>
    </figure>
  );
}
