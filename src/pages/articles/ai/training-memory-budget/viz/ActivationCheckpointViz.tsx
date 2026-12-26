import StepViz from "@/components/ui/step-viz";

const steps = [
  {
    label: "값 64개",
    body: "자료 2개에 토큰이 4개씩 있고, 토큰 하나를 숫자 8개로 나타낸다. 한 층의 출력에 담긴 숫자는 2×4×8=64개다.",
  },
  {
    label: "층당 128B",
    body: "BF16으로 저장하면 값 하나에 2바이트가 든다. 한 층에서 나온 숫자 64개는 64×2B=128B를 차지한다.",
  },
  {
    label: "모두 저장",
    body: "입력 x₀는 빼고 9개 층의 출력 x₁부터 x₉까지 센다. 모두 저장하면 9×128B=1,152B가 필요하다.",
  },
  {
    label: "기준점 3개",
    body: "세 층씩 묶어 각 구간의 시작값 x₀, x₃, x₆만 남긴다. 마지막 출력으로 손실을 구하고 나면 나머지 값은 버린다.",
  },
  {
    label: "한 구간 복원",
    body: "역방향 계산 직전에 x₆에서 x₇, x₈, x₉를 다시 구한다. 이 모형에서 가장 많이 쓸 때는 기준점 3개와 복원한 값 3개로 모두 6칸이다.",
  },
] as const;

// x₀는 첫 입력이다. 배열 인덱스와 그림의 아래첨자를 일치시킨다.
const labels = Array.from("₀₁₂₃₄₅₆₇₈₉", (digit) => `x${digit}`);

function stateFor(step: number, index: number) {
  if (index === 0 && step < 3) return "input";
  if (step < 2) return "empty";
  if (step === 2) return "saved";
  if (index === 0 || index === 3 || index === 6) return "anchor";
  return step === 4 && index >= 7 ? "recomputed" : "discarded";
}

const status = {
  input: "입력",
  empty: "출력",
  saved: "저장",
  anchor: "기준점",
  recomputed: "복원",
  discarded: "버림",
} as const;

export default function ActivationCheckpointViz() {
  return (
    <StepViz steps={steps}>
      {(step) => (
        <div className="w-full min-w-0 max-w-4xl space-y-4">
          <div className="grid min-w-0 gap-2 sm:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-border/75 bg-background p-3">
              <p className="text-xs font-semibold text-muted-foreground">
                층 출력 하나의 모양
              </p>
              <p className="mt-1 break-words font-mono text-sm font-bold">
                2 × 4 × 8 = 64개
              </p>
            </div>
            <div className="min-w-0 rounded-xl border border-primary/30 bg-primary/[0.04] p-3">
              <p className="text-xs font-semibold text-primary">
                층 출력 하나의 크기
              </p>
              <p className="mt-1 break-words font-mono text-sm font-bold">
                64개 × 2B = 128B
              </p>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-3 gap-1.5 xl:grid-cols-10">
            {labels.map((label, index) => {
              const state = stateFor(step, index);
              return (
                <div
                  key={label}
                  className={`min-w-0 rounded-lg border px-0.5 py-1 text-center ${index === 0 ? "col-span-3 xl:col-span-1" : ""} ${
                    state === "saved"
                      ? "border-primary/50 bg-primary/15"
                      : state === "anchor"
                        ? "border-emerald-600/50 bg-emerald-500/15"
                        : state === "recomputed"
                          ? "border-amber-600/50 bg-amber-500/15"
                          : "border-border/70 bg-muted/20 text-muted-foreground"
                  }`}
                >
                  <p className="text-sm font-bold">{label}</p>
                  <p className="text-xs leading-4">{status[state]}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span>초록색은 계속 보관하는 기준점이다.</span>
            <span>주황색은 역방향 계산 직전에 복원한 값이다.</span>
          </div>
        </div>
      )}
    </StepViz>
  );
}
