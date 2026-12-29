import { StableSceneStack } from "@/components/viz/StableSceneStack";
import StepViz, { type StepDef } from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "스칼라를 작은 자리로 나눈다",
    tabLabel: "자릿값으로 자르기",
    body: "여덟 스칼라에서 낮은 세 비트씩만 읽는다. 실제로는 모든 윈도에서 같은 일을 한다. 마지막 윈도가 짧으면 범위 밖 비트는 가린다.",
  },
  {
    label: "같은 자릿값의 점을 한 줄로 모은다",
    tabLabel: "같은 값 모으기",
    body: "한 통을 여러 작업이 동시에 덮어쓰지 않도록 읽은 값과 원래 점 번호를 함께 정렬한다.",
  },
  {
    label: "통마다 담당 작업을 하나씩 둔다",
    tabLabel: "통 배정",
    body: "B1에는 P0, P3, P7을 더한다. B2에는 P1, P5를, B3에는 P2, P6를 더한다. 값이 0인 P4는 이 윈도에서 건너뛴다.",
  },
  {
    label: "뒤에서부터 누적해 1·2·3배를 만든다",
    tabLabel: "누적합",
    body: "B3와 B3+B2, B3+B2+B1을 모두 더하면 B1+2B2+3B3이다. 점을 더하는 것만으로 각 통의 가중치를 반영한다.",
  },
  {
    label: "높은 윈도부터 합친다",
    tabLabel: "자리 합치기",
    body: "윈도 폭은 세 비트다. 앞의 결과를 두 배로 만드는 일을 세 번 반복하고 다음 윈도의 결과를 더한다. 밑이 8인 호너 방식이다.",
  },
  {
    label: "정답이 같을 때만 전체 시간을 비교한다",
    tabLabel: "시간 비교",
    body: "커널 2ms에 전송과 검증 5ms를 더하면 GPU에서는 7ms가 걸린다. 같은 구간에서 CPU가 10ms 걸리면 전체 속도는 약 1.43배다.",
  },
] as const satisfies readonly StepDef[];

const PAIRS = [
  ["P0", "1"], ["P1", "2"], ["P2", "3"], ["P3", "1"],
  ["P4", "0"], ["P5", "2"], ["P6", "3"], ["P7", "1"],
] as const;

const buckets = [
  { name: "B1", points: ["P0", "P3", "P7"], tone: "border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-800 dark:bg-sky-950/30 dark:text-sky-100" },
  { name: "B2", points: ["P1", "P5"], tone: "border-violet-300 bg-violet-50 text-violet-950 dark:border-violet-800 dark:bg-violet-950/30 dark:text-violet-100" },
  { name: "B3", points: ["P2", "P6"], tone: "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100" },
] as const;

function Pair({ point, digit }: { point: string; digit: string }) {
  return (
    <span className="grid h-12 w-12 flex-none place-items-center rounded-full border border-border bg-background text-center shadow-sm">
      <span className="text-[10px] font-bold leading-none">{point}</span>
      <span className="text-[10px] leading-none text-primary">값 {digit}</span>
    </span>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden className="mx-auto grid h-8 w-8 flex-none place-items-center text-xl font-light text-primary/70">{down ? "↓" : "→"}</span>;
}

function BucketRow({ name, points, tone }: (typeof buckets)[number]) {
  return (
    <div className={`flex min-w-0 items-center gap-2 rounded-xl border px-3 py-2 ${tone}`}>
      <strong className="w-7 flex-none text-sm">{name}</strong>
      <span className="min-w-0 text-xs font-semibold">{points.join(" + ")}</span>
    </div>
  );
}

function Scene({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="w-full space-y-5 text-center">
        <p className="text-xs font-semibold text-primary">낮은 세 비트에서 읽은 값</p>
        <div className="mx-auto flex max-w-xl flex-wrap justify-center gap-2">
          {PAIRS.map(([point, digit]) => <Pair key={point} point={point} digit={digit} />)}
        </div>
        <p className="text-xs leading-5 text-muted-foreground">먼저 같은 윈도에서 읽은 값을 점마다 붙인다.</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="w-full max-w-2xl space-y-4">
        <div className="flex flex-wrap justify-center gap-2">
          {PAIRS.filter(([, digit]) => digit !== "0").map(([point, digit]) => <Pair key={point} point={point} digit={digit} />)}
        </div>
        <Arrow down />
        <div className="grid gap-2 sm:grid-cols-3">
          {buckets.map((bucket) => <BucketRow key={bucket.name} {...bucket} />)}
        </div>
        <p className="text-center text-xs text-muted-foreground">같은 통에 더할 점의 번호가 연이어 놓인다.</p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
        {buckets.map((bucket, index) => (
          <div key={bucket.name} className={`rounded-xl border p-4 text-center ${bucket.tone}`}>
            <p className="text-[10px] font-semibold uppercase tracking-wide">작업 {index + 1}</p>
            <p className="mt-2 text-lg font-black">{bucket.name}</p>
            <div className="my-2 h-px bg-current opacity-20" />
            <p className="text-xs font-semibold leading-5">{bucket.points.join(" + ")}</p>
          </div>
        ))}
        <p className="text-center text-xs leading-5 text-muted-foreground sm:col-span-3">통끼리는 동시에 계산할 수 있다. 한 통 안에서 점을 더하는 순서는 담당 작업이 정한다.</p>
      </div>
    );
  }

  if (step === 3) {
    const rows = ["S3 = B3", "S2 = B3 + B2", "S1 = B3 + B2 + B1"];
    return (
      <div className="w-full max-w-xl space-y-3 text-center">
        <p className="text-xs font-semibold text-primary">큰 번호에서 작은 번호로</p>
        {rows.map((row, index) => (
          <div key={row} className="mx-auto flex max-w-md items-center gap-3">
            <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{index + 1}</span>
            <div className="min-w-0 flex-1 rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm font-bold">{row}</div>
          </div>
        ))}
        <Arrow down />
        <div className="rounded-xl border-2 border-primary/40 bg-primary/5 px-4 py-3 text-sm font-black text-primary">S1 + S2 + S3 = B1 + 2B2 + 3B3</div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="w-full max-w-2xl">
        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
          <div className="rounded-xl border border-violet-300 bg-violet-50 px-5 py-4 text-center dark:border-violet-800 dark:bg-violet-950/30"><p className="text-[10px] text-muted-foreground">높은 윈도</p><strong>R₁</strong></div>
          <Arrow down={true} />
          <div className="rounded-xl border border-border bg-muted/20 px-5 py-4 text-center"><p className="text-[10px] text-muted-foreground">두 배로 세 번</p><strong>R₁ × 2³</strong></div>
          <Arrow down={true} />
          <div className="rounded-xl border border-sky-300 bg-sky-50 px-5 py-4 text-center dark:border-sky-800 dark:bg-sky-950/30"><p className="text-[10px] text-muted-foreground">낮은 윈도 더하기</p><strong>+ R₀</strong></div>
        </div>
        <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">이 과정을 가장 높은 자리부터 가장 낮은 자리까지 반복한다.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <div className="rounded-xl border border-border bg-muted/20 p-4 text-center"><p className="text-[10px] text-muted-foreground">CPU 전체</p><strong className="text-lg">10ms</strong></div>
        <span className="text-xs font-bold text-muted-foreground">대비</span>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-center dark:border-emerald-800 dark:bg-emerald-950/30"><p className="text-[10px] text-muted-foreground">GPU 전체</p><strong className="text-lg">7ms</strong></div>
      </div>
      <div className="grid gap-2 text-center text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-border p-3"><strong>커널 2ms</strong><span className="mt-1 block text-muted-foreground">분해부터 합산까지</span></div>
        <div className="rounded-lg border border-border p-3"><strong>전송 3ms</strong><span className="mt-1 block text-muted-foreground">GPU로 보내기</span></div>
        <div className="rounded-lg border border-border p-3"><strong>수신과 검증 2ms</strong><span className="mt-1 block text-muted-foreground">결과 확인과 저장</span></div>
      </div>
      <p className="rounded-lg border border-dashed border-primary/40 p-3 text-center text-sm font-bold text-primary">전체 속도 = 10 ÷ 7 ≈ 1.43배</p>
    </div>
  );
}

export function ModernMsmGpuViz() {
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
