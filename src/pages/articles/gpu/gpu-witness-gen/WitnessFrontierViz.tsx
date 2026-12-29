import { useState } from "react";

const CUTS = [
  ["순서", "값은 어디서 오나"],
  ["시간", "얼마나 겹치나"],
  ["공간", "무엇을 보관하나"],
  ["검증", "몇 개가 맞았나"],
] as const;

function Arrow({ label }: { label?: string }) {
  return <div className="flex min-h-7 items-center justify-center gap-1 text-[11px] text-muted-foreground"><span>{label}</span><span className="hidden sm:inline">→</span><span className="sm:hidden">↓</span></div>;
}

function Node({ level, title, detail, active = false }: { level: string; title: string; detail: string; active?: boolean }) {
  return <div className={`min-w-0 rounded-xl border p-4 ${active ? "border-primary bg-primary/10" : "border-border bg-background"}`}><span className="text-xs font-black text-primary">{level}</span><strong className="mt-1 block break-words text-sm">{title}</strong><span className="mt-1 block text-xs leading-5 text-muted-foreground">{detail}</span></div>;
}

function DagScene() {
  return <><p className="text-sm font-bold leading-6">입력 x=3으로 두 값을 구한다. 두 결과가 준비되면 out을 계산한다.</p><div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center"><Node level="L0" title="x = 3과 상수 5" detail="바로 쓸 수 있는 입력" /><Arrow label="독립 계산" /><div className="grid gap-2"><Node level="L1" title="a = x² = 9" detail="x만 사용" active /><Node level="L1" title="b = x + 5 = 8" detail="x와 상수 5 사용" active /></div><Arrow label="두 값 대기" /><Node level="L2" title="out = a · b = 72" detail="두 값이 모두 필요하다" /></div><p className="mt-4 rounded-xl border border-border bg-muted/20 p-4 text-xs leading-5 text-muted-foreground"><strong className="text-foreground">제약식 검사</strong> 그림은 72를 만드는 순서다. 제약식은 계산한 값들이 관계를 만족하는지 확인한다.</p></>;
}

function SpanScene() {
  return <><p className="text-sm font-bold leading-6">별도의 연산 여덟 개를 네 작업자가 나눠도 세 단계는 차례로 처리해야 한다.</p><div className="mt-5 space-y-4"><div><div className="flex justify-between text-xs font-bold"><span>작업량의 하한</span><span>W/P = 8/4 = 2단계</span></div><div className="mt-2 h-7 overflow-hidden rounded-full bg-muted"><div className="h-full w-2/3 rounded-full bg-sky-500/30" /></div></div><div><div className="flex justify-between text-xs font-bold"><span>가장 긴 경로</span><span>D = 3단계</span></div><div className="mt-2 h-7 overflow-hidden rounded-full bg-muted"><div className="h-full w-full rounded-full bg-violet-500/30" /></div></div></div><div className="mt-5 rounded-xl border border-primary/40 bg-primary/5 p-4"><strong className="text-sm">T₄ ≥ max(2, 3) = 3단계</strong><p className="mt-1 text-xs leading-5 text-muted-foreground">세 단계는 이상적인 하한이다. 커널을 시작하고 전송하거나 메모리를 기다리는 시간도 든다.</p></div></>;
}

function BytesScene() {
  const parts = [
    ["중간값", "320 B", "37%", "bg-violet-400"],
    ["명령", "96 B", "11%", "bg-sky-400"],
    ["상수", "64 B", "7%", "bg-emerald-400"],
    ["임시 공간", "128 B", "15%", "bg-amber-400"],
    ["실행 환경", "256 B", "30%", "bg-rose-400"],
  ];
  return <><p className="text-sm font-bold leading-6">k번째 단계에서 동시에 쓰는 장치의 실제 할당량을 더한다.</p><div className="mt-5 flex h-9 overflow-hidden rounded-lg border border-border" aria-label="메모리 864바이트의 쓰임새">{parts.map(([name, , width, tone]) => <span key={name} className={`${tone}`} style={{width}} title={name} />)}</div><div className="mt-4 grid gap-2 sm:grid-cols-2">{parts.map(([name, bytes, , tone]) => <div key={name} className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs"><span className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${tone}`} />{name}</span><strong>{bytes}</strong></div>)}</div><div className="mt-4 rounded-xl border border-primary/40 bg-primary/5 p-4"><strong className="text-sm">320 + 96 + 64 + 128 + 256 = 864 B</strong><p className="mt-1 text-xs leading-5 text-muted-foreground">남겨 둔 원소 열 개는 32바이트씩 320바이트다. 장치의 정렬 조건을 반영한 할당량이다.</p></div></>;
}

function GateScene() {
  return <><p className="text-sm font-bold leading-6">최종 증명 검증까지 통과한 결과만 센다.</p><div className="mt-5 overflow-hidden rounded-xl border border-border"><div className="flex h-12"><div className="flex w-[98%] items-center justify-center bg-emerald-500/20 text-xs font-bold">98개 승인</div><div className="w-[2%] min-w-2 bg-rose-500/35" aria-label="2개 실패" /></div><div className="flex justify-between border-t border-border bg-background px-4 py-3 text-xs"><span>입력 100개 중 실패 2개</span><strong>전체 0.5초</strong></div></div><div className="mt-4 rounded-xl border border-primary/40 bg-primary/5 p-4"><strong className="text-sm">98개 ÷ 0.5초 = 초당 196개</strong><p className="mt-1 text-xs leading-5 text-muted-foreground">실패와 재시도, CPU 전환에 든 시간도 전체 시간에 넣는다.</p></div></>;
}

const SCENES = [DagScene, SpanScene, BytesScene, GateScene];

export function WitnessFrontierViz() {
  const [active, setActive] = useState(0);
  const Scene = SCENES[active];
  const move = (delta: number) => setActive((value) => (value + delta + CUTS.length) % CUTS.length);

  return (
    <figure data-viz="witness-frontier" tabIndex={0} onKeyDown={(event) => { if (event.key === "ArrowRight" || (event.target === event.currentTarget && (event.key === " " || event.key === "Enter"))) { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }} className="not-prose my-8 overflow-hidden rounded-2xl border border-border bg-card">
      <figcaption className="border-b border-border p-5 sm:p-6">
        <p className="text-xs font-black tracking-[0.15em] text-primary">x=3 · 증인 계산 한 건</p>
        <p className="mt-2 text-lg font-bold">값을 만드는 순서부터 검증된 처리량까지</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">계산 순서와 시간, 메모리와 검증 결과를 차례로 본다. 좌우 화살표 키로 장면을 바꿀 수 있다.</p>
      </figcaption>
      <div className="grid grid-cols-4 gap-1 border-b border-border bg-muted/30 p-2 sm:gap-2 sm:p-3" role="tablist" aria-label="증인 계산의 네 장면">
        {CUTS.map(([code, label], index) => <button key={code} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`min-w-0 rounded-lg px-1 py-2 text-center ${active === index ? "bg-background text-primary shadow-sm" : "text-muted-foreground"}`}><span className="block text-xs font-black">{index + 1} · {code}</span><span className="mt-1 hidden text-xs font-bold sm:block">{label}</span></button>)}
      </div>
      <div data-viz-canvas className="p-5 sm:p-6">
        <Scene />
        <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-muted-foreground"><strong className="text-foreground">함께 남길 기록</strong> 회로 식별자와 입력 판본, 유한체 표현, 실행 계획과 구현의 커밋, 검증 결과</p>
      </div>
    </figure>
  );
}
