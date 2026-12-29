import { useState } from "react";

const CUTS = [
  { code: "순서", label: "무엇이 먼저인가" },
  { code: "시도", label: "같은 시도인가" },
  { code: "메모리", label: "언제 버려도 되나" },
  { code: "시간", label: "전체 몇 ms인가" },
] as const;

function Arrow({ label, down = false }: { label?: string; down?: boolean }) {
  return <div className="flex min-h-7 shrink-0 items-center justify-center gap-1 text-xs text-muted-foreground"><span>{label}</span>{down ? <span>↓</span> : <><span className="hidden sm:inline">→</span><span className="sm:hidden">↓</span></>}</div>;
}

function Node({ title, detail, active = false }: { title: string; detail: string; active?: boolean }) {
  return <div className={`min-w-0 rounded-xl border p-4 ${active ? "border-primary bg-primary/10" : "border-border bg-background"}`}><strong className="block break-words text-sm">{title}</strong><span className="mt-1 block break-words text-xs leading-5 text-muted-foreground">{detail}</span></div>;
}

function OrderScene() {
  const stages = [
    ["증인", "입력에서 값 생성"],
    ["NTT", "다항식 표현 변환"],
    ["MSM", "커밋값 생성"],
    ["대화 기록", "다음 질문값 확정"],
    ["평가 증명", "질문값으로 계산"],
    ["검증", "검증 결과 기록"],
  ];
  return <><p className="text-sm font-bold leading-6">플롱크에서는 커밋값을 대화 기록에 넣어야 다음 질문값을 구할 수 있다.</p><div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">{stages.slice(0, 3).map(([title, detail], i) => <div className="contents" key={title}><Node title={title} detail={detail} active={i === 2} />{i < 2 ? <Arrow label="버퍼" /> : null}</div>)}</div><div className="my-2 flex justify-center sm:justify-end sm:pr-[9%]"><Arrow label="커밋값 기록" down /></div><div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:[direction:rtl] sm:[&>div>*]:[direction:ltr] sm:[&>div>div>span.hidden]:rotate-180">{stages.slice(3).map(([title, detail], i) => <div className="contents" key={title}><Node title={title} detail={detail} active={i === 0} />{i < 2 ? <Arrow label={i === 0 ? "질문값" : "증명"} /> : null}</div>)}</div></>;
}

function GenerationScene() {
  return <><p className="text-sm font-bold leading-6">데이터와 질문값은 같은 시도에서 나와야 한다.</p><div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center"><Node title="NTT 완료" detail="성공 · 시도 42" active /><Arrow label="비교" /><Node title="대화 기록" detail="질문값 β · 시도 41" /></div><div className="mt-4 rounded-xl border border-rose-400/50 bg-rose-500/5 p-4"><strong className="text-sm text-rose-700 dark:text-rose-300">ready = false</strong><p className="mt-1 text-xs leading-5 text-muted-foreground">42번째 시도의 데이터와 41번째 시도의 질문값은 함께 쓸 수 없다. 잘못된 버퍼를 버리고 같은 시도의 선행 작업부터 복구한다.</p></div></>;
}

function LivenessScene() {
  const rows = [
    { name: "A · 8 GB", start: 0, span: 5, tone: "bg-violet-500/25 border-violet-400/60" },
    { name: "B · 6 GB", start: 3, span: 5, tone: "bg-sky-500/25 border-sky-400/60" },
    { name: "C · 4 GB", start: 6, span: 3, tone: "bg-amber-500/25 border-amber-400/60" },
  ];
  return <><p className="text-sm font-bold leading-6">버퍼는 만든 때부터 마지막으로 읽는 작업이 끝날 때까지 사용 중이다.</p><div className="mt-4 grid grid-cols-[4.5rem_1fr] items-end gap-3"><span className="text-xs font-bold text-muted-foreground">시각 τ</span><div className="grid grid-cols-9 text-center text-xs text-muted-foreground">{Array.from({length: 9}, (_, i) => <span key={i}>{i}</span>)}</div></div><div className="mt-2 space-y-3">{rows.map(row => <div key={row.name} className="grid grid-cols-[4.5rem_1fr] items-center gap-3"><span className="text-xs font-bold">{row.name}</span><div className="grid h-9 grid-cols-9 gap-0.5 rounded-lg bg-muted p-1">{Array.from({length: 9}, (_, i) => <span key={i} className={`rounded-sm border ${i >= row.start && i < row.start + row.span ? row.tone : "border-transparent"}`} />)}</div></div>)}</div><div className="mt-4 rounded-xl border border-primary/40 bg-primary/5 p-4"><strong className="text-sm">A 8GB + B 6GB = 최대 14GB</strong><p className="mt-1 text-xs leading-5 text-muted-foreground">시각 3부터 5 직전까지 A와 B를 함께 쓴다. 세 버퍼의 합은 18GB이고 가장 큰 버퍼 하나는 8GB다.</p></div></>;
}

function CriticalPathScene() {
  return <><p className="text-sm font-bold leading-6">독립된 두 작업은 함께 시작할 수 있다. 두 결과를 모두 쓰는 작업은 늦게 끝나는 쪽을 기다린다.</p><div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto_1.3fr_auto_1fr] sm:items-center"><Node title="A · 4 ms" detail="공통 선행 작업" active /><Arrow label="분기" /><div className="grid gap-2"><Node title="B · 6 ms" detail="나중에 끝남" active /><Node title="C · 3 ms" detail="먼저 끝남" /></div><Arrow label="합류" /><Node title="D · 2 ms" detail="모두 끝난 뒤 실행" active /></div><div className="mt-4 rounded-xl border border-primary/40 bg-primary/5 p-4"><strong className="text-sm">4 + max(6, 3) + 2 = 12 ms</strong><p className="mt-1 text-xs leading-5 text-muted-foreground">차례로 더하면 15ms다. 가장 긴 한 단계는 6ms이고 두 작업을 겹친 전체 시간은 12ms다.</p></div></>;
}

const SCENES = [OrderScene, GenerationScene, LivenessScene, CriticalPathScene];

export function ProofPipelineDagViz() {
  const [active, setActive] = useState(0);
  const Scene = SCENES[active];
  const move = (delta: number) => setActive((value) => (value + delta + CUTS.length) % CUTS.length);

  return (
    <figure data-viz="proof-pipeline-dag" tabIndex={0} onKeyDown={(event) => { if (event.target !== event.currentTarget && (event.key === " " || event.key === "Enter")) return; if (event.key === "ArrowRight" || event.key === " " || event.key === "Enter") { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }} className="overflow-hidden rounded-2xl border border-border bg-card" aria-labelledby="proof-pipeline-viz-title">
      <figcaption className="border-b border-border p-5 sm:p-6" id="proof-pipeline-viz-title"><p className="text-xs font-black tracking-[0.15em] text-primary">한 번의 증명 시도</p><p className="mt-2 text-lg font-bold">증명 하나를 만드는 네 가지 조건</p><p className="mt-1 text-sm leading-6 text-muted-foreground">앞 단계의 결과와 시도 번호를 확인하고 버퍼와 시간을 계산한다. 좌우 화살표 키로 장면을 바꿀 수 있다.</p></figcaption>
      <div className="grid grid-cols-4 gap-1 border-b border-border bg-muted/30 p-2 sm:gap-2 sm:p-3" role="tablist" aria-label="증명 생성 단계">
        {CUTS.map((cut, index) => <button key={cut.code} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`min-w-0 rounded-lg px-1 py-2 text-center ${active === index ? "bg-background text-primary shadow-sm" : "text-muted-foreground"}`}><span className="block text-xs font-black">{index + 1} · {cut.code}</span><span className="mt-1 hidden text-xs font-bold sm:block">{cut.label}</span></button>)}
      </div>
      <div data-viz-canvas className="p-5 sm:p-6"><Scene /><div className="mt-5 border-t border-border pt-4 text-xs leading-5 text-muted-foreground"><strong className="text-foreground">기록할 항목</strong> 회로 · 참조 문자열 · 대화 기록 · 구현 판본 · 입력 시드 · 동기화 시점 · 검증 결과</div></div>
    </figure>
  );
}
