import { StableSceneStack } from "@/components/viz/StableSceneStack";
import StepViz, { type StepDef } from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "배열의 숫자보다 먼저 표현 이름을 확인한다",
    tabLabel: "배열 형식",
    body: "숫자 1, 2, 3만 보고는 계수인지 지점별 값인지 알 수 없다. 0으로 한 칸을 채워 길이를 4로 맞춘 예다. 유한체와 형식, 계산 지점과 순서, 증명 시도 번호를 기록한다.",
  },
  {
    label: "계산 지점을 세 배로 옮긴다",
    tabLabel: "계수 조정",
    body: "f=1+2X의 계수 (1, 2)에 차수별로 3의 거듭제곱을 곱하면 (1, 6)이다. 새 계수에 NTT를 적용하면 원래 다항식에 3ωʲ을 넣은 값을 얻는다.",
  },
  {
    label: "같은 지점에서 구한 두 값을 곱한다",
    tabLabel: "지점별 곱",
    body: "각 지점에서 두 다항식의 값을 곱한 뒤 계수로 되돌리면 순환 합성곱을 얻는다. 두 배열의 길이가 같아도 지점이나 순서가 다르면 잘못된 값을 곱하게 된다.",
  },
  {
    label: "계수를 높은 차수부터 계산한다",
    tabLabel: "호너법",
    body: "f=1+2X+3X²에 2를 넣어 호너법으로 계산하면 3, 8, 17이 차례로 나온다. 조립제법으로 얻는 몫은 8+3X이고 나머지는 17이다. 한 번에 한 값씩 앞의 결과가 나와야 한다.",
  },
  {
    label: "표현과 정답이 맞은 결과만 처리량에 센다",
    tabLabel: "검증",
    body: "네 작업에서 각각 1,024개를 검증했다. 커널 실행에 2ms가 걸렸다면 초당 2,048,000개다. 전송과 동기화, 대체 경로를 포함한 전체 시간은 따로 비교한다.",
  },
] as const satisfies readonly StepDef[];

function DownArrow() {
  return <span aria-hidden className="mx-auto grid h-8 w-8 place-items-center text-xl text-primary/70">↓</span>;
}

function Scene({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <div className="mx-auto flex max-w-sm justify-center gap-2 rounded-xl border-2 border-primary/30 bg-primary/5 p-4 text-lg font-black"><span>[1, 2, 3, 0]</span><span className="text-muted-foreground">숫자 배열</span></div>
        <p className="text-xs font-semibold text-rose-600 dark:text-rose-300">숫자만으로는 계수인지 값인지 알 수 없다</p>
        <DownArrow />
        <div className="flex flex-wrap justify-center gap-2">
          {["유한체 F", "계수", "N=4", "지점 집합 Ω", "일반 순서", "7번째 시도"].map((tag) => <span key={tag} className="rounded-full border border-border bg-muted/20 px-3 py-1.5 text-xs font-semibold">{tag}</span>)}
        </div>
        <p className="text-xs leading-5 text-muted-foreground">배열의 설명과 실제 값의 요약값을 묶어 커널이 받을 수 있는 자료인지 확인한다.</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="w-full max-w-xl space-y-3 text-center">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-sky-300 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950/30"><p className="text-[10px] text-muted-foreground">f(X)=1+2X</p><strong>계수 (1, 2)</strong></div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30"><p className="text-[10px] text-muted-foreground">옮길 배수</p><strong>g = 3</strong></div>
        </div>
        <DownArrow />
        <div className="rounded-xl border-2 border-violet-300 bg-violet-50 px-4 py-3 dark:border-violet-800 dark:bg-violet-950/30"><p className="text-xs text-muted-foreground">aᵢ × gⁱ</p><strong className="text-lg">(1×1, 2×3) = (1, 6)</strong></div>
        <DownArrow />
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950/30"><strong>Ω에서 NTT</strong><p className="mt-1 text-xs text-muted-foreground">→ f(3ω⁰), f(3ω¹), …</p></div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
          <div className="rounded-xl border border-sky-300 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-950/30"><p className="text-[10px] text-muted-foreground">gΩ에서 f의 값</p><strong>[f₀ f₁ f₂ f₃]</strong></div>
          <span className="text-lg font-bold text-primary">×</span>
          <div className="rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30"><p className="text-[10px] text-muted-foreground">같은 gΩ에서 h의 값</p><strong>[h₀ h₁ h₂ h₃]</strong></div>
        </div>
        <DownArrow />
        <div className="grid grid-cols-4 overflow-hidden rounded-xl border border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30">
          {[0,1,2,3].map((i) => <span key={i} className="grid h-12 place-items-center border-r border-current/15 text-xs font-bold last:border-r-0">f{i}h{i}</span>)}
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <p className="rounded-lg border border-emerald-300 p-3"><strong>같은 지점과 순서</strong><span className="mt-1 block text-muted-foreground">역변환 뒤 순환 합성곱</span></p>
          <p className="rounded-lg border border-rose-300 p-3"><strong>다른 지점이나 순서</strong><span className="mt-1 block text-muted-foreground">길이가 같아도 거절</span></p>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <p className="text-xs font-semibold text-primary">f=1+2X+3X² · z=2</p>
        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
          {["h₂=3", "h₁=3×2+2=8", "h₀=8×2+1=17"].map((value, index) => <div key={value} className="flex flex-col items-center gap-2 sm:flex-row"><span className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm font-bold">{value}</span>{index<2 ? <><span aria-hidden className="text-primary sm:hidden">↓</span><span aria-hidden className="hidden text-primary sm:inline">→</span></> : null}</div>)}
        </div>
        <div className="mx-auto h-6 w-px bg-border" />
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30"><p className="text-[10px] text-muted-foreground">조립제법의 몫</p><strong>q(X)=8+3X</strong></div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30"><p className="text-[10px] text-muted-foreground">나머지=f(2)</p><strong>r=17</strong></div>
        </div>
        <p className="text-xs text-muted-foreground">(X−2)(3X+8)+17이 f(X)와 같은지 검산한다.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-4 text-center">
      <div className="grid grid-cols-3 gap-2">
        {[["작업 수","4"],["작업당 원소","1,024"],["커널","2ms"]].map(([label,value]) => <div key={label} className="rounded-xl border border-border bg-muted/15 p-3"><strong className="block text-lg">{value}</strong><span className="text-[10px] text-muted-foreground">{label}</span></div>)}
      </div>
      <p className="text-lg font-black text-primary">4 × 1,024 ÷ 0.002 = 초당 2,048,000개</p>
      <div className="grid gap-2 text-left text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/30"><strong>형식과 지점</strong><span className="mt-1 block text-muted-foreground">잘못된 형식 거절</span></div>
        <div className="rounded-lg border border-sky-300 bg-sky-50 p-3 dark:border-sky-800 dark:bg-sky-950/30"><strong>검산</strong><span className="mt-1 block text-muted-foreground">복원과 나머지</span></div>
        <div className="rounded-lg border border-violet-300 bg-violet-50 p-3 dark:border-violet-800 dark:bg-violet-950/30"><strong>전체 시간</strong><span className="mt-1 block text-muted-foreground">전송과 동기화, 대체 실행</span></div>
      </div>
    </div>
  );
}

export function ModernPolyOpsViz() {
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
