import { StableSceneStack } from "@/components/viz/StableSceneStack";
import StepViz, { type StepDef } from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "한 증명에 두 가지 계산이 들어간다",
    tabLabel: "입력과 출력",
    body: "MSM은 점에 각각 스칼라를 곱해 하나의 점으로 합친다. NTT는 유한체 위의 다항식 계수를 다른 배열로 변환한다.",
  },
  {
    label: "같은 통에 모을 때는 순서를 정한다",
    tabLabel: "MSM의 대기",
    body: "점마다 나눠 계산할 수 있지만 같은 자릿값에 해당하는 점은 같은 통에 모인다. 어느 작업이 통을 맡을지 정하고 마지막에 가중치를 반영해 합친다.",
  },
  {
    label: "다음 단계는 앞 단계의 출력을 읽는다",
    tabLabel: "NTT의 대기",
    body: "한 단계의 버터플라이 짝은 독립이다. 다음 단계는 앞에서 쓴 결과를 읽는다. 짝이 다른 블록에 걸치면 두 블록 모두 작업을 마쳤는지 확인해야 한다.",
  },
  {
    label: "전송 도중에도 계산할 수 있을까?",
    tabLabel: "메모리와 전송",
    body: "같은 순간에 쓰는 버퍼의 크기를 더한다. 전송 4ms와 계산 7ms가 완전히 겹치면 7ms다. 동기화 1ms를 더하면 8ms다.",
  },
  {
    label: "같은 답을 내는 장치를 비교한다",
    tabLabel: "실행 장치",
    body: "CPU와 답을 대조한다. 곡선과 변환 영역, 크기별로 전체 시간의 중앙값과 95백분위수를 잰다. 메모리가 부족하거나 단위근을 지원하지 않거나 장치 구현이 맞지 않으면 CPU에 맡긴다.",
  },
] as const satisfies readonly StepDef[];

function DownArrow() {
  return <span aria-hidden className="mx-auto grid h-8 w-8 place-items-center text-xl text-primary/70">↓</span>;
}

function Scene({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="w-full max-w-2xl space-y-3 text-center">
        <div className="mx-auto max-w-xs rounded-xl border-2 border-primary/40 bg-primary/5 px-4 py-3"><p className="text-xs text-muted-foreground">같은 증명 입력</p><strong>초기값과 SRS, 구현의 판본을 맞춘다</strong></div>
        <DownArrow />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-sky-300 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950/30"><strong>MSM</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">점과 스칼라<br />→ 점 Q 하나</p></div>
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30"><strong>NTT</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">다항식 계수<br />→ 변환한 배열</p></div>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">계산량이 커도 커널과 대기열, 목표 응답 시간은 따로 정한다.</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <div className="flex flex-wrap justify-center gap-2">
          {["P0 · d1", "P1 · d2", "P2 · d1", "P3 · d2"].map((item) => <span key={item} className="rounded-full border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-bold dark:border-sky-800 dark:bg-sky-950/30">{item}</span>)}
        </div>
        <DownArrow />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-sky-300 p-4"><p className="text-xs text-muted-foreground">담당 A</p><strong className="text-sm">B1 = P0 + P2</strong></div>
          <div className="rounded-xl border border-violet-300 p-4"><p className="text-xs text-muted-foreground">담당 B</p><strong className="text-sm">B2 = P1 + P3</strong></div>
        </div>
        <div className="mx-auto h-6 w-px bg-border" />
        <div className="mx-auto max-w-sm rounded-xl border-2 border-dashed border-amber-400 px-4 py-3 text-sm font-bold">가중합 B1 + 2B2</div>
        <p className="text-xs text-muted-foreground">통을 맡는 작업과 마지막 합산의 순서를 정해야 한다.</p>
      </div>
    );
  }

  if (step === 2) {
    const stages = [
      ["0단계", "(0↔1)  (2↔3)  (4↔5)  (6↔7)"],
      ["1단계", "(0↔2)  (1↔3)  (4↔6)  (5↔7)"],
      ["2단계", "(0↔4)  (1↔5)  (2↔6)  (3↔7)"],
    ];
    return (
      <div className="w-full max-w-2xl space-y-2 text-center">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">원소 8개를 둘씩 묶으면 log₂8 = 3단계다.</p>
        {stages.map(([name, pairs], index) => (
          <div key={name}>
            <div className="grid grid-cols-[64px_minmax(0,1fr)] items-center overflow-hidden rounded-xl border border-emerald-300 bg-emerald-50 text-left dark:border-emerald-800 dark:bg-emerald-950/30">
              <strong className="border-r border-current/15 px-3 py-3 text-xs">{name}</strong>
              <span className="min-w-0 break-words px-2 py-3 font-mono text-xs">{pairs}</span>
            </div>
            {index < stages.length - 1 ? <div className="mx-auto flex h-8 items-center justify-center"><span className="rounded-full border border-rose-300 bg-rose-50 px-3 py-0.5 text-xs font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200">앞 단계 완료 확인</span></div> : null}
          </div>
        ))}
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="w-full max-w-2xl space-y-5">
        <div>
          <p className="mb-2 text-center text-xs font-semibold">동시에 GPU 메모리에 남는 값</p>
          <div className="flex h-12 overflow-hidden rounded-xl border border-border text-xs font-bold">
            <span className="grid basis-[21%] place-items-center bg-sky-100 dark:bg-sky-950/40">밑점</span>
            <span className="grid basis-[21%] place-items-center bg-violet-100 dark:bg-violet-950/40">스칼라</span>
            <span className="grid basis-[20%] place-items-center bg-emerald-100 dark:bg-emerald-950/40">계수</span>
            <span className="grid basis-[19%] place-items-center bg-amber-100 dark:bg-amber-950/40">인자</span>
            <span className="grid basis-[19%] place-items-center bg-rose-100 dark:bg-rose-950/40">임시</span>
          </div>
        </div>
        <div className="space-y-2 text-xs font-semibold">
          <div className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-2"><span>전송</span><span className="w-[50%] rounded-md bg-sky-500/20 px-3 py-2">4ms</span></div>
          <div className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-2"><span>계산</span><span className="w-[87.5%] rounded-md bg-violet-500/20 px-3 py-2">7ms 동안 전송도 진행</span></div>
          <div className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-2"><span>대기(ms)</span><span className="ml-[87.5%] w-[12.5%] rounded-md bg-rose-500/20 px-0.5 py-2 text-center">1</span></div>
        </div>
        <p className="text-center text-sm font-black text-primary">겹칠 때 max(4, 7) + 1 = 8ms</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-3">
      {[
        ["1", "같은 계산인가?", "곡선과 유한체, 영역과 표현"],
        ["2", "정답이 같은가?", "0과 항등원, 한 곳만 1인 입력과 왕복 변환"],
        ["3", "지원되는가?", "메모리, 단위근, 구현과 장치"],
        ["4", "전체가 빠른가?", "양방향 전송 포함 중앙값과 95백분위수"],
      ].map(([n, question, detail]) => (
        <div key={n} className="grid grid-cols-[32px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-muted/15 p-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{n}</span>
          <div className="min-w-0"><strong className="text-sm">{question}</strong><p className="mt-1 break-words text-xs text-muted-foreground">{detail}</p></div>
        </div>
      ))}
      <div className="grid grid-cols-2 gap-3 pt-2 text-center text-sm font-bold"><div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">통과 → GPU</div><div className="rounded-xl border border-amber-300 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/30">실패 → CPU</div></div>
    </div>
  );
}

export function MsmNttWorkloadViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <StableSceneStack
          active={step}
          className="w-full [&>div]:flex [&>div]:items-center [&>div]:justify-center"
          scenes={STEPS.map((item, index) => <Scene key={item.label} step={index} />)}
        />
      )}
    </StepViz>
  );
}
