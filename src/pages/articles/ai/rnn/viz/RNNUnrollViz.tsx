import VizFrame from "@/components/viz/VizFrame";

const STEPS = [
  { input: "x₁ = 1", before: "h₀ = 0", state: "h₁ ≈ 0.462" },
  { input: "x₂ = 0", before: "h₁ ≈ 0.462", state: "h₂ ≈ 0.354" },
  { input: "x₃ = 1", before: "h₂ ≈ 0.354", state: "h₃ ≈ 0.654" },
] as const;

export default function RNNUnrollViz() {
  return (
    <VizFrame
      eyebrow="한 층에서 세 번 계산"
      title="같은 셀을 세 번 쓰고 상태는 차례로 넘긴다"
      description="각 줄의 새 상태가 바로 다음 줄의 직전 상태가 된다. 입력이 하나 더 오면 맨 아래에 줄이 하나 더 생긴다."
      note="한 층에서 일어난 계산을 시간 순서대로 늘어놓았다. 새 층을 쌓거나 뒤에서부터 읽는 계산을 더할 때는 가중치가 더 필요하다."
    >
      <div className="mx-auto max-w-lg text-center text-sm tabular-nums">
        <p className="font-bold">세 번 모두 같은 가중치와 편향</p>
        <p className="mt-1 flex flex-wrap justify-center gap-x-3">
          <span>Wₓₕ = 0.5</span><span>Wₕₕ = 0.8</span><span>bₕ = 0</span>
        </p>
        <p className="my-4 border-y border-border py-3 font-bold text-primary">hₜ = tanh(0.8hₜ₋₁ + 0.5xₜ)</p>
        <ol>
          {STEPS.map((step, index) => (
            <li key={step.input}>
              <div className="grid grid-cols-[1fr_1.5rem_1fr] items-center">
                <div>
                  <div className="font-bold">{step.input}</div>
                  <div>{step.before}</div>
                </div>
                <span aria-hidden="true">→</span>
                <div className="border border-primary/60 py-2">
                  <div>새 상태</div>
                  <strong className="text-primary">{step.state}</strong>
                </div>
              </div>
              {index < STEPS.length - 1 && (
                <div className="py-2 text-muted-foreground">↙ 직전 상태로 전달</div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </VizFrame>
  );
}

const WEIGHTS = [
  { label: "입력 가중치", shape: "20 × 10", count: 200 },
  { label: "순환 가중치", shape: "20 × 20", count: 400 },
  { label: "편향", shape: "20 × 1", count: 20 },
] as const;

export function WeightCountViz() {
  return (
    <VizFrame
      eyebrow="D = 10 · H = 20"
      title="한 셀에 가중치 600개와 편향 20개가 들어간다"
      description="막대의 길이는 학습할 숫자의 개수에 비례한다. 편향 벡터는 하나로 두었다."
      note="기본 설정의 PyTorch RNNCell은 편향 벡터를 두 개 둔다. 이때는 200 + 400 + 20 + 20 = 640개다."
    >
      <div className="space-y-4 text-sm tabular-nums">
        {WEIGHTS.map(({ label, shape, count }) => (
          <div key={label}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span>{label} ({shape})</span>
              <strong>{count}개</strong>
            </div>
            <div className="mt-1 h-3 bg-muted">
              <div className="h-full bg-primary" style={{ width: `${count / 4}%` }} />
            </div>
          </div>
        ))}
        <p className="border-t border-border pt-3 text-right font-bold text-primary">200 + 400 + 20 = 620개</p>
      </div>
    </VizFrame>
  );
}

export function DirectionViz() {
  return (
    <VizFrame
      eyebrow="두 번째 위치에서 읽을 수 있는 입력"
      title="뒤에서부터 읽으면 세 번째 입력도 두 번째 위치에 닿는다"
      description="순방향은 왼쪽에서, 역방향은 오른쪽에서 가운데로 온다. 양방향 모델은 가운데에서 두 상태를 합친다."
      note="지금 두 번째 입력까지 도착했다면 순방향 계산은 끝낼 수 있다. 역방향 계산에는 세 번째 입력도 필요하다."
    >
      <div className="mx-auto max-w-lg space-y-5 text-center text-sm">
        {["순방향", "역방향"].map((label, i) => (
          <div key={label}>
            <p className="mb-2 font-bold">{label}</p>
            <div className="grid grid-cols-[1fr_1.5rem_1fr_1.5rem_1fr] items-center">
              <span className={i === 0 ? "border-y border-border py-2" : "text-muted-foreground"}>{i === 0 ? "x₁ = 1" : "미사용"}</span>
              <span>{i === 0 ? "→" : ""}</span>
              <strong className="bg-primary/10 py-2 text-primary">x₂ = 0</strong>
              <span>{i === 1 ? "←" : ""}</span>
              <span className={i === 1 ? "border-y border-border py-2" : "text-muted-foreground"}>{i === 1 ? "x₃ = 1" : "미사용"}</span>
            </div>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
