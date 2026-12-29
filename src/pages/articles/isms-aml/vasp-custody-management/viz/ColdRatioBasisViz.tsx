import SceneShell from "./SceneShell";

// 같은 달의 마지막 닷새를 가정한다. 자산별 기준 환산액은 고정하고
// 매일 확인한 콜드 월렛의 수량으로 그날의 보관 비율을 계산한다.
const X = { total: 100, basis: 1 };
const Y = { total: 10, basis: 20 };
const STORED = [
  { x: 90, y: 8 },
  { x: 80, y: 8 },
  { x: 90, y: 7 },
  { x: 80, y: 8 },
  { x: 90, y: 8 },
] as const;

const SAMPLE_DAY = 2;
const sample = STORED[SAMPLE_DAY];
const totalValue = X.total * X.basis + Y.total * Y.basis;
const DAILY = STORED.map(({ x, y }) => ((x * X.basis + y * Y.basis) / totalValue) * 100);
const QTY_RATIO = ((sample.x + sample.y) / (X.total + Y.total)) * 100;
const pct = (v: number) => `${v.toFixed(1)}%`;

const SCENES = [
  {
    label: "개수로 세면",
    summary: `콜드 97 / 110개 = ${pct(QTY_RATIO)}`,
    note: "셋째 날 콜드 월렛에 든 X 90개와 Y 7개를 더하면 97개다. 전체 110개 중 88.2%지만 두 종류의 자산은 가치가 다르다. 이 비율로 보관 기준을 판단할 수 없다.",
  },
  {
    label: "경제적 가치로 세면",
    summary: `콜드 230 / 300 = ${pct(DAILY[SAMPLE_DAY])}`,
    note: "한 개당 기준 환산액을 X는 1원, Y는 20원으로 가정한다. 셋째 날 콜드 월렛에 든 자산은 90원과 140원을 합해 230원이다. 전체 300원의 약 76.7%로 80%에 미달한다.",
  },
  {
    label: "월말만 보면",
    summary: `셋째 날 ${pct(DAILY[SAMPLE_DAY])} · 월말 ${pct(DAILY[DAILY.length - 1])}`,
    note: "가로축 아래 두 수는 그날 콜드 월렛에 든 X와 Y의 수량이다. 기준 환산액은 닷새 내내 같다. 둘째 날과 넷째 날은 240원으로 정확히 80%이고 셋째 날은 230원으로 미달한다. 월말의 83.3%만 봐서는 그 차이를 놓친다.",
  },
] as const;

function SplitBar({ label, cold, total, scale }: { label: string; cold: number; total: number; scale: number }) {
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_5.5rem] items-center gap-2 text-xs">
      <span className="font-semibold">{label}</span>
      <div className="flex h-4 min-w-0 overflow-hidden rounded-sm border border-border" style={{ width: `${(total / scale) * 100}%` }}>
        <div className="h-full" style={{ width: `${(cold / total) * 100}%`, backgroundColor: "#2563eb" }} />
        <div className="h-full flex-1" style={{ backgroundColor: "#cbd5e1" }} />
      </div>
      <span className="text-right font-mono">{cold} / {total}</span>
    </div>
  );
}

function Holdings({ byValue }: { byValue: boolean }) {
  const rows = byValue
    ? [
        { label: "자산 X", cold: sample.x * X.basis, total: X.total * X.basis },
        { label: "자산 Y", cold: sample.y * Y.basis, total: Y.total * Y.basis },
      ]
    : [
        { label: "자산 X", cold: sample.x, total: X.total },
        { label: "자산 Y", cold: sample.y, total: Y.total },
      ];
  const cold = rows.reduce<number>((s, r) => s + r.cold, 0);
  const total = rows.reduce<number>((s, r) => s + r.total, 0);
  const ratio = (cold / total) * 100;
  const pass = ratio >= 80;
  return (
    <div className="space-y-2">
      <p className="text-[11px] text-muted-foreground">{byValue ? "기준 환산액 가정 · X 1원, Y 20원" : "서로 다른 자산의 개수를 단순히 더한 값"}</p>
      {rows.map((r) => (
        <SplitBar key={r.label} label={r.label} cold={r.cold} total={r.total} scale={total} />
      ))}
      <SplitBar label="합계" cold={cold} total={total} scale={total} />
      <div className="relative mt-3 h-6 rounded-sm border border-border">
        <div className="h-full" style={{ width: `${ratio}%`, backgroundColor: !byValue ? "#64748b" : pass ? "#16a34a" : "#dc2626" }} />
        <div className="absolute inset-y-0 border-l border-dashed" style={{ left: "80%", borderColor: "#0f172a" }} />
      </div>
      <div className="flex justify-between text-[11px]">
        <span className="font-mono font-bold">{byValue ? "가치 비율" : "수량 비율"} {pct(ratio)}</span>
        <span className="text-muted-foreground">{byValue ? (pass ? "80% 이상" : "80% 미만") : "판정에 쓰지 않음"}</span>
      </div>
    </div>
  );
}

function Daily() {
  const W = 320;
  const H = 157;
  const base = 122;
  const top = 22;
  const min = 70;
  const max = 88;
  const y = (v: number) => base - ((v - min) / (max - min)) * (base - top);
  const pad = 30;
  const step = (W - pad) / DAILY.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label="같은 달 마지막 닷새의 보관 비율은 83.3%, 80%, 76.7%, 80%, 83.3%다. 셋째 날만 80%에 미달한다.">
      <line x1={pad - 4} x2={W} y1={y(80)} y2={y(80)} stroke="#0f172a" strokeWidth={1} strokeDasharray="4 3" />
      <text x={2} y={y(80) + 4} fontSize={11} fill="#475569">80%</text>
      {DAILY.map((v, i) => {
        const cx = pad + step * i + step / 2;
        const pass = v >= 80 - 1e-9;
        return (
          <g key={i}>
            <line x1={cx} x2={cx} y1={y(v)} y2={base} stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 2" />
            <circle cx={cx} cy={y(v)} r={5} fill={pass ? "#16a34a" : "#dc2626"} />
            <text x={cx} y={y(v) + (pass ? -8 : 17)} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">{v.toFixed(1)}</text>
            <text x={cx} y={base + 13} textAnchor="middle" fontSize={11} fill="#475569">{i + 1}일차</text>
            <text x={cx} y={base + 27} textAnchor="middle" fontSize={11} fill="#64748b">{STORED[i].x} · {STORED[i].y}</text>
            {i === DAILY.length - 1 ? (
              <rect x={cx - 23} y={top - 6} width={46} height={base - top + 37} fill="none" stroke="#2563eb" strokeWidth={1} />
            ) : null}
          </g>
        );
      })}
      <text x={W - 1} y={top - 10} textAnchor="end" fontSize={11} fontWeight={700} fill="#2563eb">월말</text>
      <line x1={0} x2={W} y1={base} y2={base} stroke="#94a3b8" strokeWidth={1} />
      <text x={2} y={12} fontSize={11} fill="#64748b">세로축 70%부터</text>
    </svg>
  );
}

export default function ColdRatioBasisViz() {
  return (
    <SceneShell
      eyebrow="콜드월렛 80%"
      title="110개 중 97개를 따로 보관해도 왜 기준에 못 미칠까?"
      description="파란 부분은 콜드 월렛에 보관한 몫이다. 가상자산업감독규정 제9조의 계산을 보여 주려고 같은 달 마지막 닷새의 보관 수량을 바꿔 보았다. 예시의 두 자산은 전월 말일까지 최근 1년간의 일평균 원화환산액을 각각 1원과 20원으로 가정한다."
      ariaLabel="수량 비율과 경제적 가치로 계산한 비율을 비교하고 닷새 중 80%에 못 미친 날을 찾는다"
      scenes={SCENES}
      render={(active) => (active === 2 ? <Daily /> : <Holdings byValue={active === 1} />)}
    />
  );
}
