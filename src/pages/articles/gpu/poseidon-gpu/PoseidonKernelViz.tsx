import { StableSceneStack } from "@/components/viz/StableSceneStack";
import StepViz, { type StepDef } from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "같은 입력이라도 상수와 행렬을 확인한다",
    tabLabel: "설정 확인",
    body: "17로 나눈 나머지를 쓰는 교육용 예다. 상태와 상수는 각각 (1, 2, 3)이고 지수는 5다. 섞을 때 쓸 행렬도 정해 둔다. 실제 보안용 설정에는 쓰지 않는다.",
  },
  {
    label: "첫 단계는 칸마다 상수를 더한다",
    tabLabel: "ARK",
    body: "입력 (1, 2, 3)에 상수 (1, 2, 3)을 같은 위치끼리 더하면 (2, 4, 6)이다. 상수가 달라지면 뒤의 계산과 뿌리값이 달라질 수 있다.",
  },
  {
    label: "S박스에서 다섯 제곱을 구한다",
    tabLabel: "S박스",
    body: "이 예는 전체 라운드라서 세 칸을 모두 다섯 제곱한다. 17로 나눈 나머지는 (15, 4, 7)이다. 부분 라운드라면 미리 정한 칸에만 적용한다.",
  },
  {
    label: "마지막으로 행렬이 세 칸을 서로 섞는다",
    tabLabel: "섞기",
    body: "행마다 세 칸의 값에 해당 계수를 곱해 더한다. 17로 나눈 나머지를 쓰면 (15, 4, 7)이 (9, 10, 7)로 바뀐다. 칸을 여러 스레드가 맡았다면 먼저 모두 준비될 때까지 기다린다.",
  },
  {
    label: "부모는 두 자식의 해시가 나올 때까지 기다린다",
    tabLabel: "트리의 층",
    body: "독립된 여덟 잎의 해시는 함께 계산할 수 있다. 부모마다 두 자식이 모두 준비된 뒤에 계산한다. 뿌리로 갈수록 동시 작업 수가 8개, 4개, 2개, 1개로 준다.",
  },
  {
    label: "기준값과 일치한 상태만 센다",
    tabLabel: "검증과 시간",
    body: "1,024개 중 검증을 통과한 1,020개를 2ms로 나누면 초당 510,000개다. 실패한 네 개까지 넣으면 초당 512,000개로 잘못 센다.",
  },
] as const satisfies readonly StepDef[];

const COLORS = [
  "border-sky-300 bg-sky-50 dark:border-sky-800 dark:bg-sky-950/30",
  "border-violet-300 bg-violet-50 dark:border-violet-800 dark:bg-violet-950/30",
  "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30",
] as const;

function Values({ values, labels }: { values: readonly string[]; labels?: readonly string[] }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {values.map((value, index) => (
        <div key={`${value}-${index}`} className={`rounded-xl border p-3 text-center ${COLORS[index]}`}>
          {labels ? <span className="block text-[10px] text-muted-foreground">{labels[index]}</span> : null}
          <strong className="text-base">{value}</strong>
        </div>
      ))}
    </div>
  );
}

function DownArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 py-1 text-primary/75">
      {label ? <span className="text-[10px] font-semibold">{label}</span> : null}
      <span aria-hidden className="text-xl">↓</span>
    </div>
  );
}

function Scene({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <div className="rounded-xl border-2 border-rose-300 bg-rose-50 p-3 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
          유한체 F₁₇에서의 교육용 계산
        </div>
        <Values values={["1", "2", "3"]} labels={["0번 칸", "1번 칸", "2번 칸"]} />
        <DownArrow label="이 정보까지 같아야 같은 계산" />
        <div className="flex flex-wrap justify-center gap-2">
          {["유한체 F₁₇", "폭 3", "α=5", "상수 (1,2,3)", "행렬의 요약값", "판본"].map((item) => (
            <span key={item} className="rounded-full border border-border bg-muted/20 px-3 py-1.5 text-xs font-semibold">{item}</span>
          ))}
        </div>
        <p className="text-xs leading-5 text-muted-foreground">설정의 요약값이 다르면 같은 이름을 써도 두 계산을 구별한다.</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="w-full max-w-xl space-y-3 text-center">
        <Values values={["1", "2", "3"]} labels={["x₀", "x₁", "x₂"]} />
        <div className="grid grid-cols-3 gap-2 text-xs font-bold text-primary">
          <span>+ 1</span><span>+ 2</span><span>+ 3</span>
        </div>
        <DownArrow label="mod 17" />
        <Values values={["2", "4", "6"]} labels={["x₀+C₀", "x₁+C₁", "x₂+C₂"]} />
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <Values values={["2", "4", "6"]} />
        <DownArrow label="각 칸을 다섯 제곱한 뒤 17로 나눈 나머지" />
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            ["2⁵=32", "32 mod 17 = 15"],
            ["4⁵=1,024", "1,024 mod 17 = 4"],
            ["6⁵=7,776", "7,776 mod 17 = 7"],
          ].map(([power, reduced], index) => (
            <div key={power} className={`rounded-xl border p-3 ${COLORS[index]}`}>
              <strong className="block text-sm">{power}</strong>
              <span className="mt-1 block text-xs text-muted-foreground">{reduced}</span>
            </div>
          ))}
        </div>
        <Values values={["15", "4", "7"]} labels={["s₀", "s₁", "s₂"]} />
      </div>
    );
  }

  if (step === 3) {
    const rows = [
      ["1·15 + 1·4 + 1·7", "26 mod 17", "9"],
      ["1·15 + 2·4 + 3·7", "44 mod 17", "10"],
      ["1·15 + 3·4 + 2·7", "41 mod 17", "7"],
    ] as const;
    return (
      <div className="w-full max-w-2xl space-y-3">
        <p className="text-center text-xs font-semibold text-primary">M × (15, 4, 7)ᵀ mod 17</p>
        {rows.map(([sum, reduced, output], index) => (
          <div key={sum} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl border border-border bg-muted/15 p-3">
            <div className="min-w-0 text-left">
              <strong className="block break-words text-xs sm:text-sm">{sum}</strong>
              <span className="text-[11px] text-muted-foreground">{reduced}</span>
            </div>
            <span className={`grid h-11 w-11 place-items-center rounded-lg border font-black ${COLORS[index]}`}>{output}</span>
          </div>
        ))}
        <p className="text-center text-xs text-muted-foreground">다음 상태는 (9, 10, 7)이다.</p>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="w-full max-w-2xl space-y-4 text-center">
        <div className="grid grid-cols-8 gap-1">
          {Array.from({ length: 8 }, (_, index) => <span key={index} className="grid h-10 min-w-0 place-items-center rounded-md border border-sky-300 bg-sky-50 text-[10px] font-bold dark:border-sky-800 dark:bg-sky-950/30">L{index}</span>)}
        </div>
        <DownArrow label="여덟 잎의 해시를 한 번에 계산한다." />
        <div className="flex items-center justify-center gap-2 text-xs font-black sm:text-sm">
          {["8", "4", "2", "뿌리 1개"].map((value, index) => (
            <div key={value} className="flex items-center gap-2">
              <span className="rounded-lg border border-border bg-muted/20 px-3 py-2">{value}</span>
              {index < 3 ? <span aria-hidden className="text-primary">→</span> : null}
            </div>
          ))}
        </div>
        <div className="grid gap-2 text-left text-xs sm:grid-cols-2">
          <p className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/30"><strong>같은 층</strong><span className="mt-1 block text-muted-foreground">서로 독립이면 함께 계산한다.</span></p>
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/30"><strong>다음 층</strong><span className="mt-1 block text-muted-foreground">두 자식이 모두 끝나면 시작한다.</span></p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-4 text-center">
      <div className="grid grid-cols-3 gap-2">
        {[["시도", "1,024"], ["불일치", "4"], ["전체 시간", "2ms"]].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-muted/15 p-3">
            <strong className="block text-lg">{value}</strong>
            <span className="text-[10px] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
      <p className="text-sm font-semibold text-muted-foreground">검증 통과 = 1,024 − 4 = 1,020개</p>
      <p className="rounded-xl border-2 border-primary/30 bg-primary/5 px-3 py-4 text-lg font-black text-primary">1,020 ÷ 0.002 = 초당 510,000개</p>
      <div className="grid gap-2 text-left text-xs sm:grid-cols-3">
        {[
          ["설정", "유한체와 상수의 요약값"],
          ["대조", "CPU와 회로의 뿌리값"],
          ["전체 시간", "전송과 계산, 동기화"],
        ].map(([title, detail]) => (
          <p key={title} className="rounded-lg border border-border p-3"><strong>{title}</strong><span className="mt-1 block text-muted-foreground">{detail}</span></p>
        ))}
      </div>
    </div>
  );
}

export function PoseidonKernelViz() {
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
