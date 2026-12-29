import SceneShell from "./SceneShell";

/**
 * 본문 대응: #recurrence-map — f=1+2X+3X², z=2에서 Horner는 h₂=3 → h₁=8 → h₀=17.
 * 같은 사슬의 중간값이 synthetic division의 몫 계수 q₁=3, q₀=8이고 마지막 값이 remainder r=17=f(2).
 * 마지막 장면의 사슬 네 개(서로 다른 polynomial·point)는 batch 모양을 보이려는 가정이다.
 */
const A: readonly number[] = [1, 2, 3];
const Z = 2;

const SCENES = [
  {
    label: "높은 차수부터 한 칸씩 계산한다",
    summary: "h₂=3 → h₁=8 → h₀=17",
    note: "최고차항의 계수 3부터 시작한다. 직전 결과에 2를 곱하고 다음 계수를 더한다. 3×2+2=8이고 8×2+1=17이므로 f(2)=17이다.",
  },
  {
    label: "스레드 세 개로 나누면",
    summary: "h₀을 계산하려면 h₁이 필요하다",
    note: "계수 세 개에 스레드를 하나씩 배정해 동시에 시작해도 h₀을 구할 때는 h₁이, h₁을 구할 때는 h₂가 필요하다. 이 점화식에서는 직전 결과 없이 다음 값을 계산할 수 없다.",
  },
  {
    label: "같은 순서로 몫을 구한다",
    summary: "q = 8+3X, r = 17",
    note: "앞에서 얻은 3과 8은 몫 3X+8의 계수이고 마지막 17은 나머지 f(2)다. (X−2)(3X+8)+17을 전개하면 원래 식이 나온다. 나머지가 y와 같아야 f−y가 X−z로 나누어떨어진다.",
  },
  {
    label: "나란히 돌릴 수 있는 것은 사슬끼리",
    summary: "작업 안에서는 순서 유지",
    note: "여러 다항식이나 지점을 묶으면 서로 독립인 계산 네 개를 함께 진행할 수 있다. 각 계산에서 h₂, h₁, h₀의 순서는 같다. 여러 작업을 묶거나 앞 구간의 계산을 합칠 때는 추가 연산과 임시 공간의 비용, 어느 크기부터 이득인지 잰다.",
  },
] as const;

const H_VALUES: readonly number[] = [3, 8, 17];

function Arrow({ dashed = false }: { dashed?: boolean }) {
  return <span aria-hidden className={`grid place-items-center text-base ${dashed ? "text-muted-foreground/60" : "text-primary"}`}>→</span>;
}

function Chain() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)_1.25rem_minmax(0,1fr)] items-stretch gap-1">
      {H_VALUES.map((value, index) => {
        const degree = 2 - index;
        const expr = index === 0 ? `a₂ = ${A[2]}` : `${H_VALUES[index - 1]}×${Z}+${A[degree]}`;
        return [
          <div key={`c${index}`} className="rounded-lg border border-border bg-background px-1 py-2 text-center">
            <span className="block text-[10px] text-muted-foreground">순서 {index + 1}</span>
            <span className="block font-mono text-xs">{expr}</span>
            <strong className="block font-mono text-base">h{["₂", "₁", "₀"][index]}={value}</strong>
          </div>,
          index < 2 ? <Arrow key={`a${index}`} /> : null,
        ];
      })}
    </div>
  );
}

function Threads() {
  const rows = [
    { name: "스레드 a₂", state: "h₂ = 3", ready: true },
    { name: "스레드 a₁", state: "h₁ = h₂×2+2 → h₂ 필요", ready: false },
    { name: "스레드 a₀", state: "h₀ = h₁×2+1 → h₁ 필요", ready: false },
  ];
  return (
    <ul className="space-y-2">
      {rows.map((row) => (
        <li key={row.name} className="grid grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs sm:text-sm">
          <span className="font-semibold">{row.name}</span>
          <span className="min-w-0 font-mono">{row.state}</span>
          <span className={`rounded-md border px-2 py-0.5 text-xs font-bold ${row.ready ? "border-emerald-600 text-emerald-700 dark:text-emerald-400" : "border-dashed border-amber-600 text-amber-700 dark:text-amber-400"}`}>
            {row.ready ? "계산 가능" : "아직 불가"}
          </span>
        </li>
      ))}
    </ul>
  );
}

function SyntheticTable() {
  const cols = [
    { top: "3", mid: "", bottom: "3", role: "q₁" },
    { top: "2", mid: "+3×2=6", bottom: "8", role: "q₀" },
    { top: "1", mid: "+8×2=16", bottom: "17", role: "r" },
  ];
  return (
    <div className="mx-auto max-w-md">
      <div className="grid grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] gap-x-2 gap-y-1 text-center font-mono text-sm">
        <span className="text-left text-xs text-muted-foreground">f 계수</span>
        {cols.map((col) => <span key={`t${col.role}`}>{col.top}</span>)}
        <span className="text-left text-xs text-muted-foreground">z=2</span>
        {cols.map((col) => <span key={`m${col.role}`} className="text-xs text-muted-foreground">{col.mid || "↓"}</span>)}
        <span className="border-t border-border pt-1 text-left text-xs text-muted-foreground">결과</span>
        {cols.map((col) => (
          <strong key={`b${col.role}`} className={`border-t border-border pt-1 ${col.role === "r" ? "text-amber-700 dark:text-amber-400" : "text-blue-700 dark:text-blue-400"}`}>{col.bottom}</strong>
        ))}
        <span />
        {cols.map((col) => <span key={`r${col.role}`} className="text-xs text-muted-foreground">{col.role === "r" ? "나머지" : `몫 ${col.role}`}</span>)}
      </div>
    </div>
  );
}

function Batch() {
  return (
    <div className="space-y-1.5">
      {[1, 2, 3, 4].map((job) => (
        <div key={job} className="grid grid-cols-[3.5rem_minmax(0,1fr)_1rem_minmax(0,1fr)_1rem_minmax(0,1fr)] items-center gap-1 text-xs">
          <span className="text-muted-foreground">작업 {job}</span>
          {["h₂", "h₁", "h₀"].map((name, index) => [
            <span key={name} className="rounded-md border border-border bg-background py-1 text-center font-mono">{name}</span>,
            index < 2 ? <span key={`${name}a`} aria-hidden className="text-center text-primary">→</span> : null,
          ])}
        </div>
      ))}
      <p className="pt-1 text-center text-xs text-muted-foreground">↕ 사슬끼리는 동시에 · → 사슬 안은 차례대로</p>
    </div>
  );
}

export default function HornerChainViz() {
  return (
    <SceneShell
      eyebrow="계산 순서"
      title="호너법에서는 직전 결과가 있어야 다음 칸을 계산한다"
      description="f=1+2X+3X²에 2를 넣는다. 화살표는 앞의 결과가 필요하다는 뜻이다."
      ariaLabel="호너법의 순서, 스레드의 대기와 조립제법, 독립적인 네 작업"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          {active === 0 ? <Chain /> : active === 1 ? <Threads /> : active === 2 ? <SyntheticTable /> : <Batch />}
        </div>
      )}
    />
  );
}
