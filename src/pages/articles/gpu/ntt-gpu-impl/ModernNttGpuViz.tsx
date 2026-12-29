import { StableSceneStack } from "@/components/viz/StableSceneStack";
import StepViz, { type StepDef } from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "같은 변환인지 입력 조건부터 확인한다",
    tabLabel: "입력 조건",
    body: "유한체와 길이, 단위근과 영역, 변환 방향, 순서, 코셋과 정규화 규칙을 맞춘다. 실행 코드의 커밋 식별자도 적는다.",
  },
  {
    label: "스레드마다 한 쌍씩 맡는다",
    tabLabel: "두 입력",
    body: "길이 8에서 1단계의 거리는 2다. 스레드 번호 3을 2로 나누면 몫과 나머지가 모두 1이다. 5번과 7번을 읽고 쓴다.",
  },
  {
    label: "회전 인자를 곱한 뒤 합과 차를 구한다",
    tabLabel: "나비 연산",
    body: "17로 나눈 나머지로 계산한다. 첫 입력이 3, 둘째 입력이 2, 회전 인자가 4면 둘째 입력에 4를 곱해 8을 얻는다. 합은 11이고 차는 12다. 다음 단계는 이 두 값이 나올 때까지 기다린다.",
  },
  {
    label: "출력 순서를 맞춘다",
    tabLabel: "순서 바꾸기",
    body: "길이 8이면 번호를 세 비트로 쓴다. 3번의 011₂를 뒤집으면 110₂인 6번이다. CT와 GS 중 무엇을 쓰느냐에 따라 순서를 바꾸는 시점이 달라도 결과에 순서를 표시한다.",
  },
  {
    label: "정답을 확인한 뒤 전송량을 잰다",
    tabLabel: "검증과 측정",
    body: "원소가 여덟 개이고 하나에 32바이트다. 세 단계마다 전역 메모리에서 한 번씩 읽고 쓰면 2×8×32×3=1,536바이트를 요청한다. 단계를 합치면 요청량이 줄 수 있다. 실측값은 따로 기록한다.",
  },
] as const satisfies readonly StepDef[];

function DownArrow() {
  return <span aria-hidden className="mx-auto grid h-8 w-8 place-items-center text-xl text-primary/70">↓</span>;
}

function Scene({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <div className="flex flex-wrap justify-center gap-2">
          {["유한체 F₁₇", "N=8", "정변환", "원래 순서", "코셋 없음", "판본 고정"].map((tag) => <span key={tag} className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-semibold">{tag}</span>)}
        </div>
        <DownArrow />
        <div className="grid grid-cols-8 overflow-hidden rounded-xl border border-border bg-muted/20">
          {[0,1,2,3,4,5,6,7].map((n) => <span key={n} className="grid h-11 place-items-center border-r border-border text-xs font-bold last:border-r-0">x{n}</span>)}
        </div>
        <p className="text-xs leading-5 text-muted-foreground">같은 조건에서 같은 칸끼리 비교한다.</p>
      </div>
    );
  }

  if (step === 1) {
    const pairs = [[0,2],[1,3],[4,6],[5,7]];
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <p className="text-xs font-semibold text-primary">1단계 · 거리 2 · 스레드 4개</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {pairs.map(([a,b], t) => <div key={t} className={`rounded-xl border p-3 ${t===3 ? "border-primary bg-primary/5" : "border-border bg-muted/15"}`}><p className="text-xs text-muted-foreground">스레드 {t}</p><strong className="mt-2 block text-sm">({a}, {b})</strong></div>)}
        </div>
        <div className="mx-auto max-w-sm rounded-xl border border-dashed border-primary/40 px-4 py-3 text-xs leading-5"><strong>t=3</strong><br />나머지 j=1 · 몫 g=1<br />첫 칸 2×2×1+1=5 · 짝은 5+2=7</div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="w-full max-w-xl space-y-4 text-center">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
          <div className="rounded-xl border border-sky-300 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950/30"><p className="text-xs text-muted-foreground">첫 입력</p><strong>u = 3</strong></div>
          <span className="text-lg text-primary">±</span>
          <div className="rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30"><p className="text-xs text-muted-foreground">둘째 입력 × 회전 인자</p><strong>4×2 = 8</strong></div>
        </div>
        <DownArrow />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30"><p className="text-xs text-muted-foreground">합</p><strong>3+8 = 11</strong></div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30"><p className="text-xs text-muted-foreground">차를 17로 나눈 나머지</p><strong>−5 ≡ 12</strong></div>
        </div>
        <p className="rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200">두 결과가 나오면 다음 단계로 간다.</p>
      </div>
    );
  }

  if (step === 3) {
    const order = [0,4,2,6,1,5,3,7];
    return (
      <div className="w-full max-w-2xl space-y-5 text-center">
        <p className="text-xs font-semibold text-primary">세 비트의 순서 뒤집기</p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {order.map((to, from) => <div key={from} className={from===3 ? "rounded-lg border-2 border-primary bg-primary/5 p-2" : "rounded-lg border border-border bg-muted/15 p-2"}><span className="block text-xs text-muted-foreground">{from.toString(2).padStart(3,"0")}</span><span className="my-1 block text-xs text-primary">↓</span><strong className="text-xs">{to.toString(2).padStart(3,"0")}</strong></div>)}
        </div>
        <p className="text-sm font-bold">3번 칸 011₂ → 110₂ = 6</p>
        <p className="text-xs leading-5 text-muted-foreground">순서를 바꾸는 일을 다른 단계와 합쳐도 결과가 원래 순서인지 번호의 비트를 뒤집은 순서인지 밝혀야 한다.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-4 text-center">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[["읽기와 쓰기","2"],["원소","8"],["바이트","32"],["단계","3"]].map(([label,value]) => <div key={label} className="rounded-xl border border-border bg-muted/15 p-3"><strong className="block text-lg">{value}</strong><span className="whitespace-nowrap text-xs text-muted-foreground">{label}</span></div>)}
      </div>
      <p className="text-lg font-black text-primary">2 × 8 × 32 × 3 = 1,536B</p>
      <div className="grid gap-2 text-left text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/30"><strong>정답</strong><span className="mt-1 block text-muted-foreground">DFT·복원·합성곱</span></div>
        <div className="rounded-lg border border-sky-300 bg-sky-50 p-3 dark:border-sky-800 dark:bg-sky-950/30"><strong>전송량</strong><span className="mt-1 block text-muted-foreground">요청량과 실측량</span></div>
        <div className="rounded-lg border border-violet-300 bg-violet-50 p-3 dark:border-violet-800 dark:bg-violet-950/30"><strong>시간</strong><span className="mt-1 block text-muted-foreground">준비 뒤 중앙값과 p95·전체 시간</span></div>
      </div>
    </div>
  );
}

export function ModernNttGpuViz() {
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
