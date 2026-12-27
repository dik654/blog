import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: how-to-read 절 — "실업률만 내려가고 더 넓은 지표가 그대로이면 … 넷이 함께 내려갔으면".
 * 앞 두 그림과 같은 100명 보기(E=60, U=9, 잠재 노동력 8)에서 실업자 한 명이 움직이는 두 경우.
 * 일을 구함: LU1 8/69=11.6%, LU3 16/77=20.8%.
 * 찾기를 그만둠(여전히 일하고 싶고 당장 가능하다고 가정 → 잠재 노동력): LU1 8/68=11.8%, LU3 17/77=22.1%.
 */
const BASE = { e: 60, u: 9, p: 8 };

const CASES = [
  { e: 60, u: 9, p: 8 },
  { e: 61, u: 8, p: 8 },
  { e: 60, u: 8, p: 9 },
] as const;

const lu1 = (c: { e: number; u: number }) => (c.u / (c.e + c.u)) * 100;
const lu3 = (c: { e: number; u: number; p: number }) => ((c.u + c.p) / (c.e + c.u + c.p)) * 100;

const SCENES = [
  {
    label: "출발점",
    summary: "LU1 13.0% · LU3 22.1%",
    note: "앞 그림의 100명 가운데 취업자 60명, 실업자 9명, 잠재 노동력 8명이다. 일하고 싶고 당장 가능해도 구직 활동이 없었던 사람 등이 잠재 노동력에 들어간다. LU1은 9 ÷ 69, 잠재 노동력까지 세는 LU3은 (9 + 8) ÷ 77이다.",
  },
  {
    label: "실업자 한 명이 일자리를 구했다",
    summary: "LU1 11.6% · LU3 20.8%",
    note: "실업자 한 명이 취업자가 된다. 노동력 69명은 그대로고 분자만 줄어 LU1은 8 ÷ 69다. LU3도 (8 + 8) ÷ 77로 함께 내려간다. 두 숫자가 같은 방향으로 움직인다.",
  },
  {
    label: "실업자 한 명이 구직을 그만뒀다",
    summary: "LU1 11.8% · LU3 22.1%",
    note: "처음으로 돌아가 실업자 한 명이 구직을 그만둔 경우를 본다. 일하고 싶고 지금 가능하다고 가정하면 노동력에서 빠져 잠재 노동력에 들어간다. LU1은 분자와 분모가 함께 줄어 8 ÷ 68이다. LU3은 (8 + 9) ÷ 77로 처음과 같다. 취업한 사람은 없다.",
  },
] as const;

const SCALE = 25;
const C_RATE = "#0ea5e9";
const C_BASE = "#475569";

function Count({ label, value, before }: { label: string; value: number; before: number }) {
  const diff = value - before;
  return (
    <div className="rounded-lg border border-border bg-background px-2 py-2 text-center">
      <span className="block text-xs text-muted-foreground">{label}</span>
      <span className="block font-mono text-base font-bold">{value}명</span>
      <span className={`block text-xs font-semibold ${diff === 0 ? "text-muted-foreground/60" : "text-sky-700 dark:text-sky-400"}`}>
        {diff === 0 ? "변화 없음" : `${diff > 0 ? "+" : "−"}${Math.abs(diff)} (${before}명에서)`}
      </span>
    </div>
  );
}

function RateBar({ label, sub, value, base }: { label: string; sub: string; value: number; base: number }) {
  const width = (value / SCALE) * 100;
  const marker = (base / SCALE) * 100;
  const same = Math.abs(value - base) < 0.05;
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_7.5rem] items-center gap-2 text-xs sm:grid-cols-[5.5rem_minmax(0,1fr)_8.5rem] sm:text-sm">
      <span className="leading-tight">
        <span className="block font-bold">{label}</span>
        <span className="block text-[11px] text-muted-foreground">{sub}</span>
      </span>
      <svg viewBox="0 0 100 16" preserveAspectRatio="none" className="h-4 w-full min-w-0" aria-hidden>
        <rect x={0} y={0} width={100} height={16} rx={2} fill="#94a3b8" opacity={0.18} />
        <rect x={0} y={0} width={width} height={16} rx={2} fill={C_RATE} opacity={0.85} />
        <line x1={marker} x2={marker} y1={0} y2={16} stroke={C_BASE} strokeWidth={1} strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="text-right font-mono">
        <span className="font-bold">{value.toFixed(1)}%</span>{" "}
        <span className="text-[11px] text-muted-foreground">{same ? "그대로" : `${value < base ? "↓" : "↑"} ${base.toFixed(1)}%에서`}</span>
      </span>
    </div>
  );
}

export default function TwoDeclinesViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const labels = SCENES.map((s) => s.label);

  return (
    <VizFrame
      eyebrow="같은 하락, 두 경로"
      title="넓은 지표를 함께 보면 두 경우를 구별할 수 있다"
      description="앞 그림과 같은 100명에서 실업자 한 명의 상태만 달라진다. 점선은 처음 값이다."
      note="100명은 설명용 예시로 실제 자료가 아니다. 구직을 그만둔 사람이 여전히 일하고 싶고 지금 가능하다고 가정했다. LU3은 실업자와 잠재 노동력의 합을 노동력과 잠재 노동력의 합으로 나눈다(73항 (c))."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="실업자 한 명이 일을 구한 경우와 찾기를 그만둔 경우의 LU1과 LU3 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={CASES.map((c, i) => (
            <div key={i} className="min-w-0">
              <div className="grid grid-cols-3 gap-2">
                <Count label="일하는 사람" value={c.e} before={BASE.e} />
                <Count label="실업자" value={c.u} before={BASE.u} />
                <Count label="잠재 노동력" value={c.p} before={BASE.p} />
              </div>
              <div className="mt-4 space-y-3">
                <RateBar label="LU1" sub={`${c.u} ÷ ${c.e + c.u}`} value={lu1(c)} base={lu1(BASE)} />
                <RateBar label="LU3" sub={`${c.u + c.p} ÷ ${c.e + c.u + c.p}`} value={lu3(c)} base={lu3(BASE)} />
              </div>
              <p className="mt-2 text-right text-[11px] text-muted-foreground">막대 끝 = {SCALE}%</p>
            </div>
          ))}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={SCENES.map((s) => s.note)} />
      </div>
    </VizFrame>
  );
}
