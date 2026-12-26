import SceneShell from "./SceneShell";

// 40칸 중 스택 아래까지 검사해야 하는 4칸은 설명용 가정이다.
// 논문 3.1절의 측정값은 본문에서 별도로 다룬다.
const CELLS = 40;
const DEPENDENT = new Set([6, 17, 23, 34]);
const STEPS = [1, 2, 3] as const;

const SCENES = [
  {
    label: "매번 전부 검사",
    summary: "40칸씩 세 번",
    note: "칸 하나가 어휘에 든 토큰 하나다. 토큰을 고를 때마다 후보 전부를 문법에 넣어 보면 매번 40칸을 검사한다(가정).",
  },
  {
    label: "위치별로 미리 분류",
    summary: "36칸 저장 · 4칸 보류",
    note: "현재 규칙에서 위치가 같으면 스택 아래를 보지 않아도 판정할 수 있는 토큰이 많다. 허용과 거부를 모두 기록하고, 아래까지 봐야 하는 칸은 점선으로 남긴다.",
  },
  {
    label: "남은 칸만 검사",
    summary: "4칸씩 세 번",
    note: "회색 36칸은 해당 위치에 저장한 결과를 쓰고 점선 4칸만 다시 검사한다(가정). 막대 길이는 그림 속 칸 수의 비율이다. 논문에서 측정한 속도 향상률을 뜻하지 않는다.",
  },
  {
    label: "스택 공유",
    summary: "두 경로의 공통 부분",
    note: "스택에는 아직 닫지 않은 괄호 같은 정보를 쌓아 둔다. 문법 규칙을 재귀적으로 펼치다 경로가 나뉘어도 같은 부분을 매번 복사하지 않고 함께 가리킨다.",
  },
] as const;

function Grid({ mode }: { mode: "all" | "split" | "dependent" }) {
  return (
    <div className="grid grid-cols-10 gap-1" aria-hidden>
      {Array.from({ length: CELLS }, (_, index) => {
        const dep = DEPENDENT.has(index);
        const cls =
          mode === "all"
            ? "border-primary bg-primary/15"
            : dep
              ? `border-dashed border-primary ${mode === "dependent" ? "bg-primary/25" : ""}`
              : "border-border bg-muted/60";
        return <span key={index} className={`h-5 rounded-sm border sm:h-6 ${cls}`} />;
      })}
    </div>
  );
}

function StepBars({ share }: { share: number }) {
  return (
    <div className="mt-3 space-y-1">
      {STEPS.map((step) => (
        <div key={step} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2 text-sm">
          <span className="font-mono text-muted-foreground">{step}회째</span>
          <div className="h-3 min-w-0 rounded-sm bg-muted/40">
            <div className="h-full rounded-sm bg-primary/70" style={{ width: `${share * 100}%` }} />
          </div>
        </div>
      ))}
      <p className="pt-1 text-sm text-muted-foreground">막대 길이는 매번 문법으로 검사하는 칸 수다.</p>
    </div>
  );
}

function StackColumn({ items, caption }: { items: readonly string[]; caption: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-1 text-center">
      {items
        .slice()
        .reverse()
        .map((item, index) => (
          <span key={index} className="flex h-7 w-full max-w-16 items-center justify-center rounded border border-border font-mono text-sm">
            {item}
          </span>
        ))}
      <span className="mt-1 text-sm text-muted-foreground">{caption}</span>
    </div>
  );
}

const STACK = ["[", "[", "["] as const;

export default function XGrammarCheckSplitViz() {
  return (
    <SceneShell
      eyebrow="XGrammar의 판정 결과 재사용"
      title="다시 검사해야 할 토큰은 몇 개일까?"
      description="실제 어휘에는 토큰이 수만 개나 있다. 그림에서는 40칸 중 4칸만 스택 아래까지 확인한다(가정)."
      ariaLabel="어휘 전체를 검사할 때와 스택 맨 위의 위치별로 결과를 저장할 때의 검사량 비교"
      scenes={SCENES}
      render={(active) => {
        if (active === 3) {
          return (
            <div className="grid min-h-[14rem] grid-cols-2 items-end gap-4">
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm font-bold text-muted-foreground">복제</p>
                <div className="grid w-full grid-cols-2 gap-1">
                  <StackColumn items={STACK} caption="경로 A 사본" />
                  <StackColumn items={STACK} caption="경로 B 사본" />
                </div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm font-bold text-primary">재사용</p>
                <div className="flex flex-wrap justify-center gap-1 text-sm text-primary">
                  <span>경로 A ↘</span>
                  <span>↙ 경로 B</span>
                </div>
                <StackColumn items={STACK} caption="공통 스택 하나" />
              </div>
              <p className="col-span-2 text-center text-sm text-muted-foreground">스택에 [ 세 개를 쌓은 예시(가정)</p>
            </div>
          );
        }
        const mode = active === 0 ? "all" : active === 1 ? "split" : "dependent";
        return (
          <div className="min-h-[14rem]">
            <Grid mode={mode} />
            {active === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="mr-1 inline-block h-3 w-3 rounded-sm border border-primary bg-primary/15 align-middle" />
                매번 모든 칸 검사
              </p>
            ) : (
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span>
                <span className="mr-1 inline-block h-3 w-3 rounded-sm border border-border bg-muted/60 align-middle" />
                위치별로 저장
              </span>
              <span>
                <span className="mr-1 inline-block h-3 w-3 rounded-sm border border-dashed border-primary align-middle" />
                스택 아래까지 검사
              </span>
            </div>
            )}
            {active === 1 ? (
              <p className="mt-3 text-sm text-muted-foreground">생성 전에 회색 칸의 허용과 거부를 기록한다.</p>
            ) : (
              <StepBars share={active === 0 ? 1 : DEPENDENT.size / CELLS} />
            )}
          </div>
        );
      }}
    />
  );
}
